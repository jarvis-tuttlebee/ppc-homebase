/* Shared Homebase helpers: archive (30-day soft-delete), dark mode, toast, Settings panel. */
(function (global) {
  const ARCHIVE_URL = '/api/archive';
  const ARCHIVE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  const DARK_KEY = 'ppc-dark-mode';
  const ARCHIVE_OPEN_KEY = 'ppc-archive-open';

  const COLUMN_LABELS = {
    backlog: 'To Do',
    active: 'Active',
    done: 'Done',
    waiting: 'To Do' // legacy Waiting → To Do
  };
  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function uid() {
    return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function purge(items) {
    const cutoff = Date.now() - ARCHIVE_TTL_MS;
    return (Array.isArray(items) ? items : []).filter(e => {
      if (!e || !e.deletedAt) return false;
      const t = new Date(e.deletedAt).getTime();
      return !Number.isNaN(t) && t >= cutoff;
    });
  }

  async function loadArchive() {
    const res = await fetch(ARCHIVE_URL);
    const data = await res.json().catch(() => ({}));
    const raw = data.items || [];
    const items = purge(raw);
    if (items.length !== raw.length) await saveArchive(items);
    return items;
  }

  async function saveArchive(items) {
    await fetch(ARCHIVE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: purge(items) })
    });
  }

  async function archivePush({ source, item, restoreMeta, label }) {
    const items = await loadArchive();
    const entry = {
      id: uid(),
      source,
      deletedAt: new Date().toISOString(),
      label: label || (item && (item.title || item.body)) || 'Untitled',
      restoreMeta: restoreMeta || {},
      item
    };
    if (typeof entry.label === 'string' && entry.label.length > 80) {
      entry.label = entry.label.replace(/<[^>]+>/g, '').slice(0, 80);
    }
    items.unshift(entry);
    await saveArchive(items);
    return entry;
  }

  async function archiveRecover(id) {
    const items = await loadArchive();
    const idx = items.findIndex(e => e.id === id);
    if (idx < 0) return null;
    const [entry] = items.splice(idx, 1);
    await saveArchive(items);
    return entry;
  }

  function ensureToastEl() {
    let el = document.getElementById('ppcToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ppcToast';
      el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:100000;background:#2C2C2C;color:#F7F5F2;font-family:DM Sans,sans-serif;font-size:13px;padding:10px 14px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.2);max-width:92vw;opacity:0;transition:opacity 0.2s;pointer-events:none;display:flex;align-items:center;gap:12px;';
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(msg) {
    const el = ensureToastEl();
    el.innerHTML = '';
    const text = document.createElement('span');
    text.textContent = msg;
    el.appendChild(text);
    el.style.pointerEvents = 'none';
    el.style.opacity = '1';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.style.opacity = '0'; }, 3400);
  }

  /** Toast with an Undo action (default ~5.5s). onUndo runs once if tapped. */
  function showUndoToast(msg, onUndo, ms) {
    const el = ensureToastEl();
    el.innerHTML = '';
    const text = document.createElement('span');
    text.textContent = msg;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Undo';
    btn.style.cssText = 'font:inherit;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;font-size:11px;border:none;background:transparent;color:#F7F5F2;text-decoration:underline;cursor:pointer;padding:4px 2px;';
    let used = false;
    const finish = (run) => {
      if (used) return;
      used = true;
      clearTimeout(showUndoToast._t);
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      if (run && typeof onUndo === 'function') {
        try { onUndo(); } catch (err) { console.warn('Undo failed:', err); }
      }
    };
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      finish(true);
    });
    el.appendChild(text);
    el.appendChild(document.createTextNode(' '));
    el.appendChild(btn);
    el.style.pointerEvents = 'auto';
    el.style.opacity = '1';
    clearTimeout(showToast._t);
    clearTimeout(showUndoToast._t);
    showUndoToast._t = setTimeout(() => finish(false), ms != null ? ms : 5500);
  }

  const PIN_KEY = 'ppc-homebase-pin';
  const PIN_UNLOCK_KEY = 'ppc-homebase-unlocked';

  function getTeamPin() {
    try { return localStorage.getItem(PIN_KEY) || ''; }
    catch (_) { return ''; }
  }

  function setTeamPin(pin) {
    const next = String(pin || '').trim();
    try {
      if (next) localStorage.setItem(PIN_KEY, next);
      else localStorage.removeItem(PIN_KEY);
    } catch (_) {}
  }

  function isPinUnlocked() {
    try { return sessionStorage.getItem(PIN_UNLOCK_KEY) === '1'; }
    catch (_) { return false; }
  }

  function setPinUnlocked(on) {
    try {
      if (on) sessionStorage.setItem(PIN_UNLOCK_KEY, '1');
      else sessionStorage.removeItem(PIN_UNLOCK_KEY);
    } catch (_) {}
  }

  function ensurePinGateStyles() {
    if (document.getElementById('ppcPinGateStyles')) return;
    const s = document.createElement('style');
    s.id = 'ppcPinGateStyles';
    s.textContent = `
.ppc-pin-gate{position:fixed;inset:0;z-index:200000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(247,245,242,0.96);font-family:DM Sans,sans-serif}
.ppc-pin-card{width:min(360px,100%);background:#fff;border:1px solid #E2DDD5;border-radius:12px;padding:28px 24px 22px;box-shadow:0 16px 40px rgba(44,44,44,0.1)}
.ppc-pin-card h1{margin:0 0 6px;font-family:Forma DJR Display,Poppins,sans-serif;font-size:22px;font-weight:700;color:#2C2C2C;letter-spacing:-0.02em}
.ppc-pin-card p{margin:0 0 18px;font-size:13px;line-height:1.45;color:#6B7A8D}
.ppc-pin-card input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;letter-spacing:0.18em;text-align:center;padding:12px 14px;border:1px solid #E2DDD5;border-radius:8px;background:#fff;color:#2C2C2C}
.ppc-pin-card input:focus{outline:none;border-color:#2C2C2C}
.ppc-pin-actions{display:flex;gap:8px;margin-top:14px}
.ppc-pin-actions button{flex:1;font:inherit;font-size:13px;font-weight:600;padding:11px 12px;border-radius:8px;cursor:pointer;border:1px solid #2C2C2C;background:#2C2C2C;color:#fff}
.ppc-pin-error{min-height:18px;margin-top:10px;font-size:12px;color:#a33d3d;text-align:center}
body.dark .ppc-pin-gate{background:rgba(16,14,23,0.96)}
body.dark .ppc-pin-card{background:#191621;border-color:rgba(71,133,137,0.28)}
body.dark .ppc-pin-card h1{color:#F7F5F2}
body.dark .ppc-pin-card p,.ppc-pin-card .ppc-pin-error{color:#A19DB0}
body.dark .ppc-pin-card input{background:#0D0B12;border-color:rgba(71,133,137,0.28);color:#F7F5F2}
`;
    document.head.appendChild(s);
  }

  function mountPinGate() {
    const pin = getTeamPin();
    if (!pin || isPinUnlocked()) return;
    if (document.getElementById('ppcPinGate')) return;
    ensurePinGateStyles();
    applyStoredDark();
    const gate = document.createElement('div');
    gate.id = 'ppcPinGate';
    gate.className = 'ppc-pin-gate';
    gate.innerHTML = '<div class="ppc-pin-card" role="dialog" aria-modal="true" aria-label="Team PIN">'
      + '<h1>PPC Homebase</h1>'
      + '<p>Enter the team PIN to continue. Ask Jarvis if you do not have it.</p>'
      + '<input id="ppcPinInput" type="password" inputmode="numeric" autocomplete="current-password" maxlength="32" placeholder="••••">'
      + '<div class="ppc-pin-actions"><button type="button" id="ppcPinUnlock">Unlock</button></div>'
      + '<div class="ppc-pin-error" id="ppcPinError"></div>'
      + '</div>';
    document.body.appendChild(gate);
    const input = gate.querySelector('#ppcPinInput');
    const err = gate.querySelector('#ppcPinError');
    const unlock = () => {
      if ((input.value || '') === pin) {
        setPinUnlocked(true);
        gate.remove();
      } else {
        err.textContent = 'Incorrect PIN';
        input.select();
      }
    };
    gate.querySelector('#ppcPinUnlock').onclick = unlock;
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        unlock();
      }
    });
    setTimeout(() => input.focus(), 50);
  }

  function renderPinSettings(host) {
    if (!host) return;
    let section = host.querySelector('[data-ppc-pin-settings]');
    if (!section) {
      section = document.createElement('div');
      section.dataset.ppcPinSettings = '1';
      section.className = 'ppc-settings-section';
      section.innerHTML = '<h3>Team PIN</h3>'
        + '<p class="ppc-archive-sub" style="margin:0 0 10px">Optional lock for this browser. Leave blank to turn off. Unlock lasts until the tab session ends.</p>'
        + '<input type="password" id="ppcPinSettingsInput" maxlength="32" placeholder="Set or change PIN" '
        + 'style="width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:10px 12px;border:1px solid #E2DDD5;border-radius:8px;margin-bottom:8px">'
        + '<div style="display:flex;gap:8px">'
        + '<button type="button" class="ppc-settings-btn" id="ppcPinSaveBtn">Save PIN</button>'
        + '<button type="button" class="ppc-settings-btn" id="ppcPinClearBtn">Clear PIN</button>'
        + '</div>';
      const darkSection = host.querySelector('.ppc-settings-section');
      if (darkSection && darkSection.parentNode) darkSection.parentNode.insertBefore(section, darkSection.nextSibling);
      else host.appendChild(section);
      section.querySelector('#ppcPinSaveBtn').onclick = () => {
        const val = section.querySelector('#ppcPinSettingsInput').value;
        if (!String(val || '').trim()) {
          showToast('Enter a PIN first, or use Clear');
          return;
        }
        setTeamPin(val);
        setPinUnlocked(true);
        section.querySelector('#ppcPinSettingsInput').value = '';
        showToast('Team PIN saved on this device');
      };
      section.querySelector('#ppcPinClearBtn').onclick = () => {
        setTeamPin('');
        setPinUnlocked(false);
        section.querySelector('#ppcPinSettingsInput').value = '';
        showToast('Team PIN cleared');
      };
    }
  }

  function isDark() {
    return localStorage.getItem(DARK_KEY) === '1';
  }

  function applyStoredDark() {
    const on = isDark();
    document.body.classList.toggle('dark', on);
    return on;
  }

  function setDark(on) {
    localStorage.setItem(DARK_KEY, on ? '1' : '0');
    document.body.classList.toggle('dark', !!on);
    document.querySelectorAll('[data-ppc-dark-toggle]').forEach(btn => {
      btn.textContent = on ? 'Dark mode · On' : 'Dark mode · Off';
    });
    return !!on;
  }

  function toggleDark() {
    return setDark(!isDark());
  }

  function plannerWhere(item) {
    if (!item) return 'Annual Planner';
    const mi = item.m;
    let month = 'timeline';
    if (typeof mi === 'number') {
      const calMonth = (6 + mi) % 12;
      month = MONTH_SHORT[calMonth];
    }
    if (typeof item.day === 'number') return 'Annual Planner → ' + month + ' ' + item.day;
    return 'Annual Planner → ' + month;
  }

  function kanbanWhere(item) {
    const col = item && item.column;
    return 'Task Board → ' + (COLUMN_LABELS[col] || col || 'Board');
  }

  function marketingWhere(meta) {
    const kind = (meta && meta.kind) || 'idea';
    if (kind === 'prep') return 'Marketing → Preparation';
    if (kind === 'exec') return 'Marketing → Execution';
    if (kind === 'review') return 'Marketing → Content Review';
    if (kind === 'complete') return 'Marketing → Content Complete';
    if (kind === 'schedule') return 'Marketing → Calendar';
    if (kind === 'anchor') return 'Marketing → Events';
    return 'Marketing → Ideas';
  }

  async function restoreEntry(entry) {
    if (!entry || !entry.item) throw new Error('Nothing to restore');
    const item = entry.item;
    const meta = entry.restoreMeta || {};

    if (entry.source === 'kanban') {
      // Surgical upsert — avoid full-board POST clobbering concurrent Planner remirrors.
      const patch = { upsert: [item] };
      if (item && item.srcEventId) patch.showEventIds = [item.srcEventId];
      await fetch('/api/kanban/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      });
      const plannerEvents = Array.isArray(meta.plannerEvents) ? meta.plannerEvents : [];
      if (plannerEvents.length) {
        const pres = await fetch('/api/data');
        const pdata = await pres.json().catch(() => ({}));
        if (!Array.isArray(pdata.events)) pdata.events = [];
        plannerEvents.forEach(ev => {
          if (!ev || !ev.id) return;
          if (!pdata.events.some(e => e.id === ev.id)) pdata.events.push(ev);
        });
        await fetch('/api/data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(pdata)
        });
        return kanbanWhere(item) + ' + Annual Planner';
      }
      return kanbanWhere(item);
    }

    if (entry.source === 'planner') {
      const res = await fetch('/api/data');
      const data = await res.json().catch(() => ({}));
      if (!Array.isArray(data.events)) data.events = [];
      if (!item.id) item.id = 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const dup = data.events.some(e => e.id === item.id);
      if (!dup) data.events.push(item);
      await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return plannerWhere(item);
    }

    if (entry.source === 'marketing') {
      const res = await fetch('/api/marketing');
      const data = await res.json().catch(() => ({}));
      if (!data.ideas) data.ideas = [];
      if (!data.sections) data.sections = { preparation: [], execution: [], review: [], schedule: [], complete: [] };
      if (!Array.isArray(data.sections.preparation)) data.sections.preparation = [];
      if (!Array.isArray(data.sections.execution)) data.sections.execution = [];
      if (!Array.isArray(data.sections.review)) data.sections.review = [];
      if (!Array.isArray(data.sections.schedule)) data.sections.schedule = [];
      if (!Array.isArray(data.sections.complete)) data.sections.complete = [];
      if (!Array.isArray(data.anchors)) data.anchors = [];

      const kind = meta.kind || 'idea';
      if (kind === 'idea') {
        if (!data.ideas.some(i => i.id === item.id)) data.ideas.push(item);
      } else if (kind === 'prep') {
        if (!data.sections.preparation.some(c => c.id === item.id)) data.sections.preparation.push(item);
      } else if (kind === 'exec') {
        if (!data.sections.execution.some(c => c.id === item.id)) data.sections.execution.push(item);
      } else if (kind === 'review') {
        if (!data.sections.review.some(c => c.id === item.id)) data.sections.review.push(item);
      } else if (kind === 'complete') {
        if (!data.sections.complete.some(c => c.id === item.id)) data.sections.complete.push(item);
      } else if (kind === 'schedule') {
        if (!data.sections.schedule.some(c => c.id === item.id)) data.sections.schedule.push(item);
      } else if (kind === 'anchor') {
        if (!data.anchors.some(a => a.id === item.id)) data.anchors.push(item);
      }
      // Re-attach calendar pipeline link so "Open in Review/Complete" works again.
      if ((kind === 'review' || kind === 'complete') && item && item.linkedScheduleId) {
        const slot = data.sections.schedule.find(c => c && c.id === item.linkedScheduleId);
        if (slot) {
          slot.linkedPipelineId = item.id;
          slot.linkedPipelineStage = kind === 'complete' ? 'complete' : 'review';
          delete slot.skipPostReview;
        }
      }
      // Archive recover is intentional — force so a mid-flight board rev bump
      // cannot 409 and leave the item only in Archive.
      await fetch('/api/marketing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-PPC-Force-Overwrite': '1'
        },
        body: JSON.stringify(data)
      });
      return marketingWhere(meta);
    }

    throw new Error('Unknown archive source');
  }

  function ensureStyles() {
    let style = document.getElementById('ppc-homebase-styles');
    if (!style) {
      style = document.createElement('style');
      style.id = 'ppc-homebase-styles';
      document.head.appendChild(style);
    }
    style.textContent = `
.ppc-settings-overlay {
  position: fixed; inset: 0; background: rgba(20,18,16,0.28); z-index: 9000;
  opacity: 0; pointer-events: none; transition: opacity 0.18s;
}
.ppc-settings-overlay.open { opacity: 1; pointer-events: auto; }
.ppc-settings-panel {
  position: fixed; top: 0; right: 0; width: min(380px, 100vw); height: 100vh;
  background: #F7F5F2; border-left: 1px solid #E2DDD5; z-index: 9001;
  transform: translateX(100%); transition: transform 0.2s ease;
  display: flex; flex-direction: column; font-family: 'DM Sans', sans-serif;
  overscroll-behavior: contain;
}
.ppc-settings-panel.open { transform: translateX(0); }
.ppc-settings-head {
  flex-shrink: 0; padding: 22px 20px 14px; font-size: 15px; font-weight: 700; color: #2C2C2C;
  border-bottom: 1px solid #E2DDD5; letter-spacing: 0.02em;
}
.ppc-settings-close {
  position: absolute; top: 14px; right: 14px; border: none; background: transparent;
  font-size: 22px; line-height: 1; color: #6B7A8D; cursor: pointer; z-index: 2;
}
.ppc-settings-body {
  flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
.ppc-settings-section {
  padding: 16px 20px; border-bottom: 1px solid #E2DDD5;
}
.ppc-settings-section h3 {
  margin: 0 0 10px; font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #6B7A8D;
}
.ppc-settings-btn {
  display: block; width: 100%; text-align: left; padding: 10px 12px; margin-bottom: 8px;
  border: 1px solid #E2DDD5; border-radius: 8px; background: #fff; color: #2C2C2C;
  font: inherit; font-size: 12.5px; cursor: pointer;
}
.ppc-settings-btn:hover { border-color: #6B7A8D; }
.ppc-settings-btn:last-child { margin-bottom: 0; }
.ppc-settings-list { padding: 4px 0 8px; }
#ppcSettingsExtra[hidden] { display: none !important; }
.ppc-colour-toggle,
.ppc-archive-toggle,
.ppc-colour-section-toggle {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  width: 100%; margin: 0; padding: 0; border: none; background: transparent;
  font: inherit; cursor: pointer; text-align: left;
}
.ppc-colour-toggle,
.ppc-archive-toggle {
  margin: 0 0 10px; font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #6B7A8D;
}
.ppc-archive-toggle { margin-bottom: 0; }
.ppc-colour-toggle .ppc-colour-chev,
.ppc-archive-toggle .ppc-colour-chev,
.ppc-colour-section-toggle .ppc-colour-chev {
  flex-shrink: 0; font-size: 10px; color: #9a958d; width: 12px; text-align: center;
}
.ppc-colour-panel[hidden],
.ppc-archive-panel[hidden],
.ppc-colour-section-body[hidden] { display: none !important; }
.ppc-archive-panel { margin-top: 6px; }
.ppc-colour-block { margin-bottom: 8px; border: 1px solid #E2DDD5; border-radius: 8px; background: #fff; overflow: hidden; }
.ppc-colour-section-toggle {
  padding: 8px 10px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em;
  text-transform: uppercase; color: #2C2C2C;
}
.ppc-colour-section-toggle:hover { background: #faf9f7; }
.ppc-colour-section-body { padding: 2px 10px 8px; border-top: 1px solid #E2DDD5; }
.ppc-colour-row {
  display: flex; align-items: center; gap: 8px; padding: 4px 0; position: relative;
}
.ppc-colour-row span {
  flex: 1; min-width: 0; font-size: 12px; font-weight: 600; color: #2C2C2C;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.ppc-type-row {
  display: flex; align-items: center; gap: 6px; padding: 4px 0;
  border-radius: 6px;
}
.ppc-type-row.is-dragging { opacity: 0.42; }
.ppc-type-row.is-drop-before { box-shadow: inset 0 2px 0 #6B7A8D; }
.ppc-type-row.is-drop-after { box-shadow: inset 0 -2px 0 #6B7A8D; }
.ppc-type-grip {
  flex-shrink: 0; width: 16px; height: 24px; padding: 0; border: none;
  border-radius: 4px; background: transparent; color: #c4bfb6;
  font-size: 14px; line-height: 1; letter-spacing: -1px; cursor: grab;
  display: flex; align-items: center; justify-content: center;
}
.ppc-type-grip:hover { color: #6B7A8D; background: #faf9f7; }
.ppc-type-grip:active { cursor: grabbing; }
.ppc-type-moves {
  display: flex; flex-direction: column; flex-shrink: 0; width: 18px;
}
.ppc-type-move {
  width: 18px; height: 12px; padding: 0; border: none;
  border-radius: 3px; background: transparent; color: #b5b0a8;
  font-size: 8px; line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.ppc-type-move:hover { color: #2C2C2C; background: #f0ede8; }
.ppc-type-move:disabled { opacity: 0.28; cursor: default; background: transparent; }
.ppc-type-add.is-drop-target { border-color: #6B7A8D; background: #f0ede8; }
.ppc-type-input {
  flex: 1; min-width: 0; box-sizing: border-box;
  font: inherit; font-size: 12px; font-weight: 600; color: #2C2C2C;
  border: 1px solid transparent; border-radius: 5px;
  background: transparent; padding: 5px 8px;
}
.ppc-type-input:hover { border-color: #E2DDD5; background: #faf9f7; }
.ppc-type-input:focus {
  outline: none; border-color: #6B7A8D; background: #fff;
}
.ppc-type-del {
  flex-shrink: 0; width: 24px; height: 24px; padding: 0; border: none;
  border-radius: 4px; background: transparent; color: #b5b0a8;
  font-size: 16px; line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.ppc-type-del:hover { color: #8B3A3A; background: rgba(139, 58, 58, 0.08); }
.ppc-type-add {
  display: block; width: 100%; margin-top: 4px; padding: 6px 8px;
  border: 1px dashed #E2DDD5; border-radius: 6px; background: transparent;
  font: inherit; font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
  color: #6B7A8D; cursor: pointer; text-align: left;
}
.ppc-type-add:hover { border-color: #6B7A8D; color: #2C2C2C; background: #faf9f7; }
.ppc-type-add[hidden] { display: none !important; }
.ppc-type-add-form {
  display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;
}
.ppc-type-add-form .ppc-type-input {
  flex: 1 1 120px; border-color: #E2DDD5; background: #fff;
}
.ppc-type-add-save,
.ppc-type-add-cancel {
  flex-shrink: 0; padding: 5px 10px; border-radius: 5px; font: inherit;
  font-size: 11px; font-weight: 600; cursor: pointer;
}
.ppc-type-add-save {
  border: 1px solid #2C2C2C; background: #2C2C2C; color: #fff;
}
.ppc-type-add-save:hover { background: #1a1a1a; }
.ppc-type-add-cancel {
  border: 1px solid #E2DDD5; background: #fff; color: #6B7A8D;
}
.ppc-type-add-cancel:hover { border-color: #6B7A8D; color: #2C2C2C; }
.ppc-colour-swatch {
  width: 28px; height: 28px; flex-shrink: 0; border: 1px solid #E2DDD5; border-radius: 6px;
  padding: 0; cursor: pointer; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.35);
}
.ppc-colour-swatch:hover { border-color: #6B7A8D; }
.ppc-colour-swatch.is-open {
  outline: 2px solid #2C2C2C; outline-offset: 1px; border-color: #fff;
}
.ppc-colour-popover {
  position: fixed; z-index: 9500;
  width: 248px; padding: 10px; border: 1px solid #E2DDD5; border-radius: 10px;
  background: #F7F5F2; box-shadow: 0 10px 28px rgba(44,44,44,0.14);
  max-height: min(420px, calc(100vh - 24px)); overflow-y: auto;
}
.ppc-colour-popover-label {
  font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  color: #6B7A8D; margin: 0 0 8px;
}
.ppc-colour-grid {
  display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px;
}
.ppc-colour-grid button {
  width: 100%; aspect-ratio: 1; border-radius: 5px; border: 1.5px solid transparent;
  padding: 0; cursor: pointer; background-clip: padding-box;
}
.ppc-colour-grid button:hover { transform: scale(1.08); }
.ppc-colour-grid button.is-selected {
  border-color: #fff; outline: 2px solid #2C2C2C; outline-offset: -1px;
}
.ppc-archive-item {
  display: flex; gap: 10px; align-items: flex-start; padding: 12px 10px;
  border-bottom: 1px solid #E2DDD5;
}
.ppc-archive-meta { flex: 1; min-width: 0; }
.ppc-archive-title { font-size: 12.5px; font-weight: 600; color: #2C2C2C; line-height: 1.35; }
.ppc-archive-sub { font-size: 10px; color: #6B7A8D; margin-top: 3px; }
.ppc-archive-recover {
  flex-shrink: 0; border: 1px solid #E2DDD5; background: #fff; border-radius: 6px;
  padding: 6px 10px; font-size: 11px; cursor: pointer; color: #2C2C2C;
}
.ppc-archive-recover:hover { border-color: #6B7A8D; }
.ppc-archive-empty { padding: 22px 10px; font-size: 12px; color: #6B7A8D; }
body.ppc-settings-open { overflow: hidden; }
body.dark .ppc-settings-panel { background: #191621; border-left-color: rgba(71,133,137,0.28); }
body.dark .ppc-settings-head, body.dark .ppc-archive-title { color: #F7F5F2; }
body.dark .ppc-settings-head, body.dark .ppc-settings-section, body.dark .ppc-archive-item { border-color: rgba(71,133,137,0.28); }
body.dark .ppc-settings-btn, body.dark .ppc-archive-recover { background: #0D0B12; border-color: rgba(71,133,137,0.28); color: #F7F5F2; }
body.dark .ppc-archive-sub, body.dark .ppc-archive-empty, body.dark .ppc-settings-section h3,
body.dark .ppc-colour-toggle, body.dark .ppc-archive-toggle, body.dark .ppc-colour-popover-label { color: #A19DB0; }
body.dark .ppc-colour-block, body.dark .ppc-colour-popover { background: #0D0B12; border-color: rgba(71,133,137,0.28); }
body.dark .ppc-colour-section-toggle { color: #F7F5F2; }
body.dark .ppc-colour-section-toggle:hover { background: #221E2C; }
body.dark .ppc-colour-section-body { border-top-color: rgba(71,133,137,0.28); }
body.dark .ppc-colour-row span { color: #F7F5F2; }
body.dark .ppc-type-input { color: #F7F5F2; }
body.dark .ppc-type-input:hover { background: #221E2C; border-color: rgba(71,133,137,0.28); }
body.dark .ppc-type-input:focus { background: #0D0B12; border-color: #5BA3A8; }
body.dark .ppc-type-del { color: #A19DB0; }
body.dark .ppc-type-del:hover { color: #d48a8a; background: rgba(212, 138, 138, 0.12); }
body.dark .ppc-type-grip { color: #5D5968; }
body.dark .ppc-type-grip:hover { color: #A19DB0; background: #221E2C; }
body.dark .ppc-type-move:hover { color: #F7F5F2; background: #221E2C; }
body.dark .ppc-type-row.is-drop-before { box-shadow: inset 0 2px 0 #A19DB0; }
body.dark .ppc-type-row.is-drop-after { box-shadow: inset 0 -2px 0 #A19DB0; }
body.dark .ppc-type-add.is-drop-target { border-color: #5BA3A8; background: #221E2C; }
body.dark .ppc-type-add { border-color: rgba(71,133,137,0.28); color: #A19DB0; }
body.dark .ppc-type-add:hover { border-color: #5BA3A8; color: #F7F5F2; background: #221E2C; }
body.dark .ppc-type-add-form .ppc-type-input { background: #0D0B12; border-color: rgba(71,133,137,0.28); }
body.dark .ppc-type-add-save { border-color: #F7F5F2; background: #F7F5F2; color: #0D0B12; }
body.dark .ppc-type-add-cancel { background: #0D0B12; border-color: rgba(71,133,137,0.28); color: #A19DB0; }
body.dark .ppc-colour-swatch.is-open { outline-color: #F7F5F2; }
body.dark .ppc-colour-grid button.is-selected { outline-color: #F7F5F2; }
body.dark { background: #100E17; color: #F7F5F2; }
body.dark .header,
body.dark .nav-row,
body.dark .toolbar { background: #0D0B12; border-color: rgba(71,133,137,0.28); }
body.dark .nav-link { color: #A19DB0; border: none; background: transparent; }
body.dark .nav-link:hover,
body.dark .nav-link.active { color: #F7F5F2; background: transparent; }
body.dark .nav-settings-btn { color: #A19DB0; border: none; background: transparent; }
body.dark .nav-settings-btn:hover { color: #F7F5F2; background: transparent; }
body.dark .header-title,
body.dark .sub,
body.dark .board,
body.dark .section-title,
body.dark .section-row { color: #F7F5F2; }
`;
  }

  function sourceLabel(source) {
    if (source === 'kanban') return 'Task Board';
    if (source === 'planner') return 'Annual Planner';
    if (source === 'marketing') return 'Marketing';
    return source || 'Unknown';
  }

  function daysLeft(deletedAt) {
    const left = ARCHIVE_TTL_MS - (Date.now() - new Date(deletedAt).getTime());
    return Math.max(0, Math.ceil(left / (24 * 60 * 60 * 1000)));
  }

  let _opts = { onRefresh: null, onAfterRecover: null };

  function isArchiveOpen() {
    try { return localStorage.getItem(ARCHIVE_OPEN_KEY) === '1'; }
    catch (e) { return false; }
  }

  function setArchiveOpen(open) {
    try { localStorage.setItem(ARCHIVE_OPEN_KEY, open ? '1' : '0'); }
    catch (e) { /* ignore */ }
  }

  function syncArchiveToggle(count) {
    const toggle = document.getElementById('ppcArchiveToggle');
    const panel = document.getElementById('ppcArchivePanel');
    if (!toggle || !panel) return;
    const open = isArchiveOpen();
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    const label = toggle.querySelector('.ppc-archive-label');
    const chev = toggle.querySelector('.ppc-colour-chev');
    if (label) {
      let n = count;
      if (typeof n !== 'number') {
        const m = (label.textContent || '').match(/·\s*(\d+)\s*$/);
        n = m ? Number(m[1]) : 0;
      }
      label.textContent = n > 0 ? 'Archive · ' + n : 'Archive';
    }
    if (chev) chev.textContent = open ? '▾' : '▸';
  }

  async function renderArchiveList() {
    const list = document.getElementById('ppcArchiveList');
    if (!list) return;
    list.innerHTML = '';
    let items = [];
    try { items = await loadArchive(); }
    catch (e) {
      syncArchiveToggle(0);
      list.innerHTML = '<div class="ppc-archive-empty">Could not load archive.</div>';
      return;
    }
    syncArchiveToggle(items.length);
    if (!items.length) {
      list.innerHTML = '<div class="ppc-archive-empty">Nothing in the archive. Deleted items stay here for 30 days.</div>';
      return;
    }
    items.forEach(entry => {
      const row = document.createElement('div');
      row.className = 'ppc-archive-item';
      const meta = document.createElement('div');
      meta.className = 'ppc-archive-meta';
      const title = document.createElement('div');
      title.className = 'ppc-archive-title';
      title.textContent = entry.label || 'Untitled';
      const sub = document.createElement('div');
      sub.className = 'ppc-archive-sub';
      sub.textContent = sourceLabel(entry.source) + ' · ' + daysLeft(entry.deletedAt) + 'd left';
      meta.appendChild(title);
      meta.appendChild(sub);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ppc-archive-recover';
      btn.textContent = 'Recover';
      btn.onclick = async () => {
        btn.disabled = true;
        try {
          // Restore first — only drop from Archive after the board write succeeds.
          // Otherwise a 409/network blip would destroy the only recoverable copy.
          const where = await restoreEntry(entry);
          const recovered = await archiveRecover(entry.id);
          showToast('Recovered to ' + where.replace(/^Recovered to /, ''));
          if (typeof _opts.onAfterRecover === 'function') {
            await _opts.onAfterRecover(recovered || entry);
          }
          await renderArchiveList();
        } catch (err) {
          console.warn('Recover failed:', err);
          showToast('Recover failed');
          btn.disabled = false;
        }
      };
      row.appendChild(meta);
      row.appendChild(btn);
      list.appendChild(row);
    });
  }

  function openSettings() {
    ensureStyles();
    ensureDom();
    applyStoredDark();
    document.body.classList.add('ppc-settings-open');
    document.getElementById('ppcSettingsOverlay').classList.add('open');
    document.getElementById('ppcSettingsPanel').classList.add('open');
    const darkBtn = document.querySelector('[data-ppc-dark-toggle]');
    if (darkBtn) darkBtn.textContent = isDark() ? 'Dark mode · On' : 'Dark mode · Off';
    renderArchiveList();
    renderPinSettings(document.getElementById('ppcSettingsPanel'));
    if (typeof _opts.onSettingsOpen === 'function') {
      try { _opts.onSettingsOpen(document.getElementById('ppcSettingsPanel')); }
      catch (err) { console.warn('Settings extra failed:', err); }
    }
  }

  function closeSettings() {
    document.body.classList.remove('ppc-settings-open');
    const o = document.getElementById('ppcSettingsOverlay');
    const p = document.getElementById('ppcSettingsPanel');
    if (o) o.classList.remove('open');
    if (p) p.classList.remove('open');
  }

  function ensureSettingsEscape() {
    if (ensureSettingsEscape._bound) return;
    ensureSettingsEscape._bound = true;
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const panel = document.getElementById('ppcSettingsPanel');
      if (!panel || !panel.classList.contains('open')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      closeSettings();
    }, true);
  }

  function ensureDom() {
    ensureSettingsEscape();
    const existing = document.getElementById('ppcSettingsPanel');
    if (existing && existing.querySelector('#ppcSettingsBody') && existing.querySelector('#ppcArchiveToggle')) {
      ensureStyles();
      return;
    }
    if (existing) existing.remove();
    const oldOverlay = document.getElementById('ppcSettingsOverlay');
    if (oldOverlay) oldOverlay.remove();
    ensureStyles();
    const overlay = document.createElement('div');
    overlay.className = 'ppc-settings-overlay';
    overlay.id = 'ppcSettingsOverlay';
    overlay.onclick = closeSettings;
    const panel = document.createElement('div');
    panel.className = 'ppc-settings-panel';
    panel.id = 'ppcSettingsPanel';
    const archiveOpen = isArchiveOpen();
    panel.innerHTML = `
      <button type="button" class="ppc-settings-close" aria-label="Close">&times;</button>
      <div class="ppc-settings-head">Settings</div>
      <div class="ppc-settings-body" id="ppcSettingsBody">
        <div class="ppc-settings-section">
          <h3>Preferences</h3>
          <button type="button" class="ppc-settings-btn" data-ppc-dark-toggle>Dark mode · Off</button>
          <button type="button" class="ppc-settings-btn" data-ppc-refresh>Refresh</button>
        </div>
        <div class="ppc-settings-section" id="ppcSettingsExtra" hidden></div>
        <div class="ppc-settings-section" style="border-bottom:none;">
          <button type="button" class="ppc-archive-toggle" id="ppcArchiveToggle" aria-expanded="${archiveOpen ? 'true' : 'false'}">
            <span class="ppc-archive-label">Archive</span>
            <span class="ppc-colour-chev">${archiveOpen ? '▾' : '▸'}</span>
          </button>
          <div class="ppc-archive-panel" id="ppcArchivePanel"${archiveOpen ? '' : ' hidden'}>
            <div class="ppc-settings-list" id="ppcArchiveList"></div>
          </div>
        </div>
      </div>
    `;
    panel.querySelector('.ppc-settings-close').onclick = closeSettings;
    panel.querySelector('[data-ppc-dark-toggle]').onclick = () => toggleDark();
    panel.querySelector('[data-ppc-refresh]').onclick = async () => {
      closeSettings();
      if (typeof _opts.onRefresh === 'function') await _opts.onRefresh();
      else location.reload();
    };
    panel.querySelector('#ppcArchiveToggle').onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = !isArchiveOpen();
      setArchiveOpen(next);
      syncArchiveToggle();
    };
    panel.addEventListener('wheel', e => { e.stopPropagation(); }, { passive: true });
    panel.addEventListener('touchmove', e => { e.stopPropagation(); }, { passive: true });
    document.body.appendChild(overlay);
    document.body.appendChild(panel);
  }

  function mountSettings(opts) {
    _opts = opts || {};
    ensureStyles();
    applyStoredDark();
    ensureDom();
    mountPinGate();

    let btn = document.getElementById('settingsBtn');
    if (!btn) {
      const nav = document.querySelector('.nav-row');
      if (nav) {
        if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-settings-btn';
        btn.id = 'settingsBtn';
        btn.title = 'Settings';
        btn.setAttribute('aria-label', 'Settings');
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
        nav.appendChild(btn);
      }
    }
    if (btn) {
      btn.onclick = (e) => { e.preventDefault(); openSettings(); };
    }
  }

  /** ~50 Homebase-family accents for Settings colour picker (muted brand tones). */
  const BRAND_COLOUR_PALETTE = [
    '#2C2C2C', '#404040', '#505050', '#6e6e6e', '#6B7A8D', '#556070',
    '#564A5E', '#6B5A9C', '#433674', '#9585c2', '#7a62af', '#302460',
    '#4E6E6C', '#3a7048', '#3a6e72', '#478589', '#2d5658', '#4a8a5c',
    '#C29A3B', '#d4763b', '#baa920', '#8a6a1a', '#d4c140', '#8e7c6c',
    '#90a0b1', '#3f4853', '#2a3036', '#a89688', '#746250', '#5a4834',
    '#3d5a80', '#4a6fa5', '#2f4a6e', '#6a8499',
    '#7a4450', '#8b5a6b', '#6b3a4a', '#a66d7a',
    '#a65d3f', '#8b4a32', '#c47a5a', '#8A5A3B', '#b86b5c',
    '#5c6b3a', '#6e7a45', '#4a5530',
    '#2f6f6a', '#1e7a72', '#3a3f6e', '#4a5080'
  ];

  let openColourPopover = null;
  let projectTypesSettingsOpen = true;
  let colourPopoverDocBound = false;

  function closeColourPopovers() {
    if (openColourPopover) {
      openColourPopover.remove();
      openColourPopover = null;
    }
    document.querySelectorAll('.ppc-colour-swatch.is-open').forEach(el => el.classList.remove('is-open'));
  }

  function ensureColourPopoverClose() {
    if (colourPopoverDocBound) return;
    colourPopoverDocBound = true;
    document.addEventListener('click', () => closeColourPopovers());
  }

  function fgForBg(hex) {
    const h = String(hex || '').replace('#', '');
    if (h.length < 6) return '#fff';
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '#fff';
    return (0.299 * r + 0.587 * g + 0.114 * b) > 160 ? '#2C2C2C' : '#fff';
  }

  function positionColourPopover(pop, anchorBtn) {
    const rect = anchorBtn.getBoundingClientRect();
    const pad = 8;
    pop.style.visibility = 'hidden';
    pop.style.left = '0px';
    pop.style.top = '0px';
    const w = pop.offsetWidth || 248;
    const h = pop.offsetHeight || 280;
    let left = rect.right - w;
    let top = rect.bottom + 6;
    if (left < pad) left = pad;
    if (left + w > window.innerWidth - pad) left = Math.max(pad, window.innerWidth - w - pad);
    if (top + h > window.innerHeight - pad) top = rect.top - h - 6;
    if (top < pad) top = pad;
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    pop.style.visibility = '';
  }

  /**
   * Shared Task Board / Annual Planner settings: rename / recolour / add / remove project types.
   * opts: {
   *   getCats,
   *   onRename(cat, label),
   *   onColor(cat, hex),
   *   onAdd?(label, bg) → cat|null,
   *   onDelete?(cat) → boolean,
   *   onRefresh?(),
   *   onAfterChange?()
   * }
   */
  function renderProjectTypeSettings(host, opts) {
    if (!host || !opts || typeof opts.getCats !== 'function') return;
    ensureStyles();
    ensureColourPopoverClose();
    closeColourPopovers();
    host.hidden = false;

    const refresh = () => {
      if (typeof opts.onRefresh === 'function') opts.onRefresh();
      else if (typeof global.PPC.openSettings === 'function') global.PPC.openSettings();
    };
    const after = () => {
      if (typeof opts.onAfterChange === 'function') opts.onAfterChange();
    };

    const typesToggle = document.createElement('button');
    typesToggle.type = 'button';
    typesToggle.className = 'ppc-colour-toggle';
    typesToggle.innerHTML = '<span>Project types</span><span class="ppc-colour-chev">' +
      (projectTypesSettingsOpen ? '▾' : '▸') + '</span>';
    const typesBody = document.createElement('div');
    typesBody.className = 'ppc-colour-panel';
    typesBody.hidden = !projectTypesSettingsOpen;
    typesToggle.addEventListener('click', e => {
      e.stopPropagation();
      projectTypesSettingsOpen = !projectTypesSettingsOpen;
      typesBody.hidden = !projectTypesSettingsOpen;
      typesToggle.querySelector('.ppc-colour-chev').textContent =
        projectTypesSettingsOpen ? '▾' : '▸';
      if (!projectTypesSettingsOpen) closeColourPopovers();
    });
    host.appendChild(typesToggle);
    host.appendChild(typesBody);

    const cats = opts.getCats() || [];
    cats.forEach(cat => {
      if (!cat || !cat.id) return;
      const row = document.createElement('div');
      row.className = 'ppc-type-row';

      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'ppc-colour-swatch';
      swatch.title = 'Choose colour · ' + (cat.label || cat.id);
      swatch.setAttribute('aria-label', 'Choose colour for ' + (cat.label || cat.id));
      swatch.style.background = cat.bg || '#6B7A8D';
      swatch.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = swatch.classList.contains('is-open');
        closeColourPopovers();
        if (wasOpen) return;
        swatch.classList.add('is-open');
        const pop = document.createElement('div');
        pop.className = 'ppc-colour-popover';
        pop.addEventListener('click', ev => ev.stopPropagation());
        pop.addEventListener('wheel', ev => ev.stopPropagation(), { passive: true });
        const lab = document.createElement('div');
        lab.className = 'ppc-colour-popover-label';
        lab.textContent = 'Brand colours';
        pop.appendChild(lab);
        const grid = document.createElement('div');
        grid.className = 'ppc-colour-grid';
        BRAND_COLOUR_PALETTE.forEach(hex => {
          const sw = document.createElement('button');
          sw.type = 'button';
          sw.title = hex;
          sw.style.background = hex;
          if (hex.toLowerCase() === String(cat.bg || '').toLowerCase()) sw.classList.add('is-selected');
          sw.addEventListener('click', ev => {
            ev.stopPropagation();
            if (typeof opts.onColor === 'function') opts.onColor(cat, hex);
            swatch.style.background = hex;
            closeColourPopovers();
            after();
          });
          grid.appendChild(sw);
        });
        pop.appendChild(grid);
        document.body.appendChild(pop);
        openColourPopover = pop;
        positionColourPopover(pop, swatch);
      });

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'ppc-type-input';
      input.value = cat.label || cat.id;
      input.maxLength = 48;
      input.setAttribute('aria-label', 'Rename ' + (cat.label || cat.id));
      const commitRename = () => {
        const next = (input.value || '').trim().slice(0, 48);
        if (!next) {
          input.value = cat.label || cat.id;
          return;
        }
        if (next === (cat.label || cat.id)) return;
        if (typeof opts.onRename === 'function') opts.onRename(cat, next);
        input.value = cat.label || next;
        after();
      };
      input.addEventListener('keydown', e => {
        e.stopPropagation();
        if (e.key === 'Enter') {
          e.preventDefault();
          input.blur();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          input.value = cat.label || cat.id;
          input.blur();
        }
      });
      input.addEventListener('blur', commitRename);
      input.addEventListener('click', e => e.stopPropagation());

      row.appendChild(swatch);
      row.appendChild(input);

      if (typeof opts.onDelete === 'function') {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'ppc-type-del';
        del.setAttribute('aria-label', 'Remove ' + (cat.label || cat.id));
        del.title = cats.length <= 1 ? 'Keep at least one project type' : 'Remove type';
        del.textContent = '\u00d7';
        del.disabled = cats.length <= 1;
        if (cats.length <= 1) del.style.opacity = '0.35';
        del.addEventListener('click', e => {
          e.stopPropagation();
          if (cats.length <= 1) return;
          Promise.resolve(opts.onDelete(cat)).then(ok => { if (ok) refresh(); });
        });
        row.appendChild(del);
      }

      typesBody.appendChild(row);
    });

    if (typeof opts.onAdd === 'function') {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'ppc-type-add';
      addBtn.textContent = '+ Add type';
      addBtn.addEventListener('click', e => {
        e.stopPropagation();
        const wrap = document.createElement('div');
        wrap.className = 'ppc-type-add-form';
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'ppc-type-input';
        inp.placeholder = 'New type name';
        inp.maxLength = 48;
        const save = document.createElement('button');
        save.type = 'button';
        save.className = 'ppc-type-add-save';
        save.textContent = 'Add';
        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 'ppc-type-add-cancel';
        cancel.textContent = 'Cancel';
        const used = new Set((opts.getCats() || []).map(c => String(c.bg || '').toLowerCase()));
        const defaultBg = BRAND_COLOUR_PALETTE.find(h => !used.has(h.toLowerCase())) || '#6B7A8D';
        const finish = ok => {
          if (ok) {
            const label = (inp.value || '').trim().slice(0, 48);
            if (!label) {
              inp.focus();
              return;
            }
            Promise.resolve(opts.onAdd(label, defaultBg)).then(created => {
              if (!created) {
                inp.focus();
                return;
              }
              after();
              refresh();
            });
            return;
          }
          wrap.remove();
          addBtn.hidden = false;
        };
        save.addEventListener('click', ev => {
          ev.stopPropagation();
          finish(true);
        });
        cancel.addEventListener('click', ev => {
          ev.stopPropagation();
          finish(false);
        });
        inp.addEventListener('keydown', ev => {
          ev.stopPropagation();
          if (ev.key === 'Enter') {
            ev.preventDefault();
            finish(true);
          } else if (ev.key === 'Escape') {
            ev.preventDefault();
            finish(false);
          }
        });
        inp.addEventListener('click', ev => ev.stopPropagation());
        wrap.appendChild(inp);
        wrap.appendChild(save);
        wrap.appendChild(cancel);
        addBtn.hidden = true;
        addBtn.insertAdjacentElement('afterend', wrap);
        inp.focus();
      });
      typesBody.appendChild(addBtn);
    }
  }

  global.PPC = {
    archivePush,
    archiveRecover,
    loadArchive,
    restoreEntry,
    showToast,
    showUndoToast,
    applyStoredDark,
    setDark,
    toggleDark,
    isDark,
    openSettings,
    closeSettings,
    mountSettings,
    mountPinGate,
    getTeamPin,
    setTeamPin,
    renderProjectTypeSettings,
    closeColourPopovers,
    fgForBg,
    BRAND_COLOUR_PALETTE,
    plannerWhere,
    kanbanWhere,
    marketingWhere
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      try { mountPinGate(); } catch (_) {}
    });
  } else {
    try { mountPinGate(); } catch (_) {}
  }
})(window);
