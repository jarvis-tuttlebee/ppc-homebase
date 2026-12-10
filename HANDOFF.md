# HANDOFF

Update this at the end of every session touching this repo, whether that's
Claude Code, Cowork, or Cursor. Keep entries short. Newest session at the top.

Canonical clone (Proton Drive only):
`C:\Users\jarvi\Proton Drive\jarvis.tuttlebee\My files\Coding Projects\ppc-homebase`

Live: https://ppc-homebase.pressplaycollective.workers.dev
Deploy only when Jarvis asks (`npx wrangler deploy`). Never deploy a folder whose
page versions are **behind** live.

---

## 2026-12-10 — Deployed dark mode matched to My Dashboard (Claude Code, PC)

### Live
- Worker Version ID: `13e49d5e-1835-4142-a4f7-cb88628e2fe0`
- Marketing **`0.12.119`**, Planner **`2.10.20`**, Kanban **`1.10.21`**
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)

### Why
Jarvis: Homebase dark mode should use the same dark theme as their personal
dashboard (`My Dashboard`, matched to the Obsidian vault theme).

### What
Every `body.dark` rule (index, planner, kanban, marketing, `js/ppc-homebase.js`,
`js/ppc-select.js`) remapped from the old navy palette to the dashboard's:
bg `#100E17`, surface `#191621`, nav/inset `#0D0B12`, text `#F7F5F2`,
text-2 `#A19DB0`, borders `rgba(71,133,137,0.28/0.16)`, teal accent `#5BA3A8`.
Derived extras: hover `#221E2C`, soft text `#CCC9D1`, faint `#5D5968`,
strong border `rgba(71,133,137,0.45)`. Light mode untouched.

### Safe for cards?
Yes — CSS only.

### Open / next
Marketing has no dark styling for its section bars and filter pills (they
stay light in dark mode). Wrangler OAuth on the PC had expired; re-logged in.

---

## 2026-11-09 — Deployed Unscheduled lanes: one card per row 0.12.118 (Claude Code, PC)

### Live
- Worker Version ID: `0d3a7819-46ed-4eb5-88b2-dd2ef3a26816`
- Marketing **`0.12.118`** (Kanban/Planner unchanged)
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)
- `origin/main` matches this tip (ff-only) after this entry

### Why
Jarvis: the 0.12.117 lane layout wrapped several smaller cards per row
inside a lane — looked scattered.

### What
`.cal-unsched-lane-cards` is now `flex-direction: column` (was
`flex-wrap: wrap`) and its `.cal-slot` cards are `width: 100%` — one card
per row per lane, matching Content Preparation's card stack exactly.
Bumped the per-lane scroll cap 220px → 300px to fit a few full-width rows
before scrolling.

### Safe for cards?
Yes — CSS only.

### Open / next
Hard-refresh Marketing. Confirm Unscheduled lanes read as a clean one-card
column per group.

---

## 2026-11-09 — Deployed Events→Projects rename + Unscheduled lane layout 0.12.117 (Claude Code, PC)

### Live
- Worker Version ID: `b9f018f0-7040-46b8-8d58-df244f84c469`
- Marketing **`0.12.117`** (Kanban/Planner unchanged)
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)
- `origin/main` matches this tip (ff-only) after this entry

### What
1. **Events → Projects.** The calendar's Events toolbar button, its
   dropdown ("Active events" → "Active projects", "+Add event" → "+Add
   project"), the add/edit panel (heading, "Edit event" tooltips, toasts
   "Event saved"/"Event deleted"), and the Ideas/Prep/Calendar "Event" prop
   row are all relabelled "Project(s)". Left unchanged on purpose: the
   Event/Release/Cadence sub-type labels (still describe *what kind* of
   project it is), the "Event night" field, and the Settings "Event types"
   colour section — those are the type taxonomy, not the feature name.
2. **Unscheduled tray lane layout.** The Type/Layer/Project groups built in
   0.12.114 now render as side-by-side lane columns (title bar tinted to
   the group's colour + its own scrollable card area) instead of flat
   header rows — same visual language as the Content Preparation board's
   lanes (reuses `hexWash()`/`accentTextColor()` the same way
   `renderPrepLane()` does). `unscheduledGroups()`, the Group-by toggle, and
   drag/drop are unchanged.

### Safe for cards?
Yes — copy + layout only. No KV shape change.

### Open / next
Hard-refresh Marketing. Smoke: open the Projects dropdown + add/edit panel;
switch Type/Layer/Project in Unscheduled and confirm lanes render/scroll
correctly; drag a card into/out of Unscheduled.

---

## 2026-11-09 — Deployed fix: Ideas grid delete button on photo cards 0.12.115 (Claude Code, PC)

### Live
- Worker Version ID: `4af71b17-4ffc-43ca-b4e8-4ff006f8c66e`
- Marketing **`0.12.115`** (Kanban/Planner unchanged)
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)
- `origin/main` matches this tip (ff-only) after this entry

### Why
Jarvis reported: can't delete Idea cards that have a photo.

### What
`.ideas-grid-del` (the × button) had no `z-index`. `.ideas-grid-thumb`
(only rendered when the idea has a photo) is `position: relative` and is
appended to the card *after* the delete button — same stacking level, later
in DOM order, so the thumbnail was painting over the delete button and
eating the click. One-line fix: `.ideas-grid-del { z-index: 2; }` (matches
the existing `.card-delete` convention used everywhere else in this file).
Board-view idea cards and Prep cards were already unaffected (their delete
buttons already had an explicit z-index, or their thumb isn't `position`d).

### Safe for cards?
Yes — CSS only, no data/shape change.

### Open / next
Hard-refresh Marketing. Smoke: delete an Idea card that has a photo, from
the grid view.

---

## 2026-11-09 — Deployed Unscheduled tray grouping 0.12.114 (Claude Code, PC)

### Live
- Worker Version ID: `fbea5014-56ca-45e5-af16-f683db640423`
- Marketing **`0.12.114`** (Kanban/Planner unchanged)
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)
- `origin/main` matches this tip (ff-only) after this entry

### What
Calendar Unscheduled tray was one flat bag of chips. Added a small **Type ·
Layer · Event** segmented control above it — cards now render grouped under
a swatch + label + count per group (sorted sensibly per mode; cards with no
value land in a trailing "No …" bucket, never dropped). Choice persists in
localStorage (`ppc-marketing-unsched-group`), defaults to **Layer**. New
helper `unscheduledGroups(cards, mode)` reuses existing format/layer/anchor
label+colour helpers — no new filtering, drag/drop, or collapse behaviour
touched.

### Safe for cards?
Yes — display-only reorganisation of cards already in the tray. No KV shape
change.

### Open / next
Hard-refresh Marketing. Smoke: switch Type/Layer/Event, drag a card in/out
of Unscheduled, confirm a card with no layer/event/type lands in its "No …"
bucket.

---

## 2026-11-09 — Deployed Marketing 0.12.113 + Planner range bars 1.10.20/2.10.19 (Claude Code, PC)

### Live
- Worker Version ID: `546d48c0-b456-45ff-badb-63cb5db3b5c0`
- Marketing **`0.12.113`** · Kanban **`1.10.20`** · Planner **`2.10.19`**
- Deployed from `claude/dreamy-hopper-3ydimr` (Proton Drive clone)
- `origin/main` matches this tip (ff-only) after this entry

### What
Ships both of the undeployed slices below in one go: Unscheduled calendar
card → **Back to Ideas**, and the Planner **range-bar restyle** (10-06, was
already on `main` but never deployed until now).

### Open / next
Hard-refresh Marketing + Planner (Cmd/Ctrl+Shift+R). Smoke Back to Ideas on
an Unscheduled card; check Planner Calendar range bars render with the new
highlighter style.

---

## 2026-11-09 — Unscheduled calendar card → Back to Ideas (Claude Code cloud, not deployed)

### Branch
- `claude/dreamy-hopper-3ydimr` (from `main`) · Marketing **`0.12.113`** (Kanban/Planner unchanged)
- `main` also carries undeployed Planner **`2.10.19`** range-bar restyle (see entry below)

### What
Calendar card panel gets **Back to Ideas** when the card is in Unscheduled
(no publish date), has content or a pipeline/idea link, isn't a Discover pin,
and isn't Posted. Confirm → content goes to the Ideas board and the calendar
card is **deleted** (no archive / undo — the content lives on as the idea).
- Idea still on the board (`sourceIdeaId`) → reused, link cleared.
- Otherwise idea rebuilt from the slot (body, images, layer, why, event,
  plan, hook etc.); reuses `sourceIdeaId` unless another card still claims it.
- Shared link (`reviewVideoUrl`) appended to the idea body as plain text.
- Fixed `pipelineCardToIdea`: Prep optional fields (hook, script, …) were
  never copied (unreachable code after `return`). Also affects Prep → Back to Ideas.

### Safe for cards?
Yes — no KV migrate. Smoke-tested locally (wrangler dev): three link types,
empty Need / dated card show no button, state persists across reload.

### Open / next
Deploy when asked, hard-refresh Marketing, then ff-only `main`.

---

## 2026-10-06 — Range bars restyled (Claude Code cloud, not deployed)

### Branch
- `claude/trusting-cray-bqmke4` · Planner **`2.10.19`** (Kanban/Marketing unchanged)

### What
Planner Calendar range bars are now a category-colour tint ("highlighter")
instead of empty grey boxes: solid edge + title + "N days" on the start day,
rounded cap on the end day, title faded at each new week row, label runs
along the bar instead of clipping. Dark mode text fixed.

### Open / next
Deploy when asked, then ff-only `main`.

---

## 2026-10-06 — Deployed date ranges (Mac, from Claude Code cloud branch)

### Live
- Worker Version ID: `7cbbb13c-3949-44e4-97d0-589306a2e8da`
- Marketing **`0.12.112`** · Kanban **`1.10.20`** · Planner **`2.10.18`**
- Deployed from `claude/trusting-cray-bqmke4` (Mac clone `~/ppc-homebase-deploy`)
- `origin/main` matches this tip (ff-only) after this entry

### Open / next
Hard-refresh Planner + Task Board. Spot-check: add an End date on a card,
see the bar on the Planner Calendar tab.

---

## 2026-10-06 — Date ranges on Task Board + Planner (Claude Code cloud)

### Branch
- `claude/trusting-cray-bqmke4` (from `main` = live 0.12.112)
- Kanban **`1.10.20`** · Planner **`2.10.18`** · Marketing unchanged **`0.12.112`**

### What
Cards/events can span dates. New optional field `dueEndDate` (inclusive last
day) alongside `dueDate` (start), on Kanban cards and Planner events, mirrored
both ways.
- Task Board panel: **+ End date** next to Due date (row relabels to Start
  date; × returns to a single date). Card meta shows `12 Oct → 15 Oct`.
- Planner panel: new **End date** row. With no exact date set, the range starts
  on the item's day cell.
- Planner Calendar: ranged items render as a bar across every day they cover,
  in fixed lanes per week row; label repeats at the start of each week row.
  Drag the start segment to move the whole range (length kept); dropping into
  Unassigned / Any clears the range.
- Task Board panel save now sends cleared `dueDate` / `dueEndDate` / `project`
  as `null` (server patch merges, so omitted keys never cleared before).

### Safe for cards?
Yes — additive field, no KV migrate. Old cards have no `dueEndDate` and render
as before.

### Open / next
1. Overview tab still lists ranged items by start month only

---

## 2026-09-23 — Deployed consistency audit 0.12.112 (Cursor Cloud)

### Live
- Worker Version ID: `3739300f-87ea-40b8-92dd-dbe2c4c0e82f`
- Marketing **`0.12.112`** · Kanban **`1.10.19`** · Planner **`2.10.17`**
- Deployed from `cursor/homebase-consistency-audit-5f6c`
- `origin/main` matches this tip (ff-only) after this entry

### What
Full consistency pass: Planner `saveToCloud` fix, Archive/Complete restore,
Kanban patch-safe deletes/saves, Escape/Undo parity, Review → Preparation,
empty-board localStorage resurrection, Home Settings + dark mode, Archive
recover-before-drop.

### Safe for cards?
Yes — no KV migrate. Hard-refresh all pages (Cmd/Ctrl+Shift+R).

### Open / next
Hard-refresh. Spot-check: Settings rename on Planner, Kanban delete Undo,
Marketing Complete delete, Home ⚙ Settings.

---

## 2026-09-23 — Consistency audit fixes 0.12.112 (Cursor Cloud)

### Shipped in 0.12.112
- Superceded by live deploy (Worker `3739300f-87ea-40b8-92dd-dbe2c4c0e82f`).

### What
Full top-to-bottom consistency pass. Fixed:

1. Planner Settings called undefined `saveToCloud` (real fn was `saveToFireplace`) — project types / auto-assign never synced
2. Content Complete archive + restore; Archive recover uses force so `_rev` can’t 409
3. Undo toasts on Planner/Kanban deletes (Marketing already had them)
4. Kanban delete / panel save / drag use patch + localStorage (no full-board clobber)
5. Escape closes panels + Settings on all boards
6. Complete delete sets `skipPostReview` (no Review backfill zombie)
7. Calendar delete clears Complete links too
8. Review “Back to Preparation” (Execution is retired)
9. Empty Kanban cloud board no longer resurrected from localStorage
10. Panel close silent-saves all modes; focus sync flushes dirty first
11. Cloud sync failure toasts on Planner/Kanban
12. Archive Recover restores **before** removing from Archive (no silent loss on fail)
13. Review/Complete recover re-links calendar slot + clears `skipPostReview`
14. Home mounts Settings + applies dark mode

### Safe for cards?
Yes — additive flags (`skipPostReview` already existed). No KV migrate.

### Open / next
1. Preview on `:8787` (smoke done in Cloud)
2. Deploy when asked; then ff-only `main`
3. Follow-ups: shared staff list (Marketing ↔ Kanban); remaining full `saveBoard` paths for project reorder; Prep-by-layer (CONTENT-LAYERS-PLAN Phase C); Marketing `_rev`-style guards for Planner blob

---

## 2026-09-23 — Audit pass 2 (findings only, no fix)

### Live / clone
- Live Marketing still **`0.12.110`**; this branch tip is Marketing **`0.12.111`**
  (`cursor/homebase-consistency-audit-5f6c` fixes not re-reported)

### What
Second consistency audit beyond the in-flight save/archive/undo/Escape work.
Top NEW bugs: Complete delete → Review backfill; calendar delete leaves Complete
links; Review “Back to Execution”; kanban empty-cloud→localStorage resurrection;
kanban `saveBoard` vs patch race; archive kanban restore full POST; marketing
`closePanel` drops non-schedule edits; focus sync discards dirty marketing.

### Safe for cards?
N/A — audit only, no deploy.

### Open / next
Pick fixes from the Cloud Agent findings list (prefer pipeline + save races).

---

## 2026-09-21 — Live KV: Posted archive → Content Review

### Live
- Marketing still **`0.12.110`** (Worker `b261f30a-86fe-4942-be05-889768b2029d`)
- KV `_rev` **2078** after this move

### What
Moved **17** posted Complete cards into **Content Review** (calendar stays Posted). Skipped 13 Pinterest lite pins and 3 empty Posted slots (no body/media). Complete is empty until Jarvis marks reviews done.

### Open / next
Hard-refresh Marketing. Expand Content Review.

---

## 2026-09-21 — Deployed Marketing 0.12.110 (Cursor Cloud)

### Live
- Worker Version ID: `b261f30a-86fe-4942-be05-889768b2029d`
- Marketing **`0.12.110`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- Deployed from `cursor/posted-to-content-review-4e81`
- `origin/main` matches this tip (ff-only) after this entry

### What
Posted calendar cards go to **Content Review** (not straight to Complete). Mark **Posted** → Review copy for outcome/tweaks → **Mark complete** → Content Complete. Calendar stays Posted. Existing Posted Complete entries migrate into Review on load unless already `reviewedComplete`.

### Safe for cards?
Yes — calendar slots stay. New flags: `reviewedComplete` on Complete, `skipPostReview` if a Review card is deleted while Posted.

### Open / next
Hard-refresh Marketing (Cmd/Ctrl+Shift+R) so the version label shows **v0.12.110**. Then mark a card Posted and confirm it lands in Content Review.

---

## 2026-09-21 — Posted → Content Review 0.12.110 (Cursor Cloud)

### Shipped in 0.12.110
- Superceded by live **`0.12.110`** (same branch).

### What
Posted calendar cards go to **Content Review** (not straight to Complete).

1. Mark a calendar card **Posted** → it stays on the calendar (teal wash) and a working copy appears in Content Review.
2. Log outcome / tweaks there, then **Mark complete** → Content Complete.
3. Calendar panel **Open in Review** jumps to that copy.
4. Existing Posted cards currently sitting in Complete (never reviewed) move into Review on next load. Cards already marked complete from Review stay in Complete (`reviewedComplete`).

### Safe for cards?
Yes — calendar slots stay. Review copies use existing pipeline fields. New flags: `reviewedComplete` on Complete, `skipPostReview` if a Review card is deleted while Posted.

### Open / next
1. Preview on `:8787`
2. Deploy when asked; then ff-only `main`
3. Hard-refresh Marketing so the version label shows **v0.12.110**

---

## 2026-09-21 — Deployed Marketing 0.12.109 (Cursor)

### Live
- Worker Version ID: `633061df-748d-41ab-8951-9da8a3b69450`
- Marketing **`0.12.109`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- Deployed from `cursor/ideas-move-unscheduled-cal-d899`
- `origin/main` matches this tip (ff-only) after this entry

### What
Add to calendar from Ideas, Preparation, Exec, or Review **moves** the card onto Calendar / Unscheduled — one working copy, not a duplicate. Empty publish date parks in Unscheduled. Hook / Script pills sit under Production plan.

### Safe for cards?
Yes — `hook` / `script` are new optional fields. Existing Ideas/Prep already on a calendar date leave those boards on next load.

### Open / next
Hard-refresh Marketing (Cmd/Ctrl+Shift+R) so the version label shows **v0.12.109**.

---

## 2026-09-21 — Ideas move + Unscheduled + Hook/Script pills 0.12.108 (Cursor)

### Shipped in 0.12.109
- Superceded by live **`0.12.109`** (same branch).

### What
1. **Add to calendar from Ideas moves the card** — it leaves Content Ideas instead of staying as a linked duplicate. Existing dated Ideas copies prune on load.
2. **Empty publish date parks in Unscheduled** — no more “pick a publish date” block. Date field starts empty. Prep (and Ideas) can land on the calendar without inventing a day.
3. **Hook / Script pills** under Production plan (Ideas, Prep, Calendar pipeline notes). Same layout as Products / Location / Requirements. More pills can be added later via `PREP_OPTIONAL_SECTIONS`.

### Safe for cards?
Yes — `hook` / `script` are new optional fields; calendar still owns dated cards. Ideas already on a calendar date leave the Ideas board on next load.

### Open / next
1. Preview on `:8787` (done locally)
2. Deploy when asked; then ff-only `main`

---

## 2026-09-17 — Deployed Marketing 0.12.107 (Cursor Cloud)

### Live
- Worker Version ID: `1c09d7d5-33b9-4fe6-9f38-aea939aaa188`
- Marketing **`0.12.107`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- Deployed from `cursor/mobile-cal-chrome-f0e6`
- `origin/main` matches this tip (ff-only) after this entry

### What
Compact mobile calendar chrome: date + ‹ Today › on one row; Week/Month, Types,
People, and Events on the next. Mix chips use Acq / Id / Conv; week-range label
and save status hide on phones. Desktop also folds Events into the tools row.

### Safe for cards?
Yes — display / layout only. No KV shape change.

### Open / next
Hard-refresh Marketing (Cmd/Ctrl+Shift+R) so the version label shows **v0.12.107**.

---

## 2026-09-17 — Deployed Marketing 0.12.106 (Cursor Cloud)

### Live
- Worker Version ID: `e01e5e92-36cf-4efd-b79c-e96e3863c322`
- Marketing **`0.12.106`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- Deployed from `cursor/reorder-card-types-f0e6`
- `origin/main` matches this tip (ff-only) after this entry

### What
Card-type reorder, idea multi-photo, multi-format one card (Idea + Prep), extras park in Unscheduled on Add to calendar.

### Safe for cards?
Yes — extra formats are stored on the same idea/prep card (`extraFormats`). Calendar extras are new Unscheduled slots; existing dated cards are unchanged.

### Open / next
Hard-refresh Marketing (Cmd/Ctrl+Shift+R) so the version label shows **v0.12.106**.

---

## 2026-09-17 — Prep format multi-select 0.12.106 (Cursor Cloud)

### Local (not deployed)
- Marketing **`0.12.106`** on `cursor/reorder-card-types-f0e6`
- Live still **`0.12.102`**
- Also includes 0.12.103–0.12.105 (reorder, multi-photo, multi-format cards)

### What
Preparation uses the same multi-format picker as Ideas (checkboxes + chips). The menu portals out of the side panel so extra formats are actually tappable. Titles stay on one card; extras still park in Unscheduled on Add to calendar.

### Open / next
Preview on `:8787`. Deploy not requested.

---

## 2026-09-17 — Multi-format one card + Unscheduled extras 0.12.105 (Cursor Cloud)

### Local (not deployed)
- Marketing **`0.12.105`** on `cursor/reorder-card-types-f0e6`
- Live still **`0.12.102`** (Kanban `1.10.17` · Planner `2.10.16`)
- `origin/main` still matches live 0.12.102 — do not ff until this ships
- Also includes card-type reorder (0.12.103) and idea multi-photo (0.12.104)

### What
Choosing several formats on an Idea or Prep card keeps **one card**. Titles sit next to each other (e.g. `IG Post · IG Reel`). Add to calendar places the first format on the date and parks the rest as filled cards in **Unscheduled**, so they do not have to be added one-by-one from Prep.

### Safe for cards?
Yes — extra formats are stored on the same idea/prep card (`extraFormats`). Calendar extras are new Unscheduled slots with copied body/photos; existing dated cards are unchanged.

### Open / next
Preview on `:8787`. Deploy not requested.

---

## 2026-09-17 — Idea multi-photo carousel 0.12.104 (Cursor Cloud)

### Local (not deployed)
- Marketing **`0.12.104`** on `cursor/reorder-card-types-f0e6`
- Live still **`0.12.102`**
- Also includes card-type reorder from 0.12.103

### What
Ideas can hold up to 10 photos (`images[]`). Add another / drop / paste appends. Left/right arrows (and ←/→) page through them on the idea panel, grid thumbs, and board wells. Cover `imageData` stays in sync so Prep/calendar still show a photo.

### Open / next
Preview on `:8787`. Deploy not requested.

---

## 2026-09-16 — Reorder Marketing card types 0.12.103 (Cursor Cloud)

### Local (not deployed)
- Marketing **`0.12.103`** on `cursor/reorder-card-types-f0e6`
- Live still **`0.12.102`** (Kanban `1.10.17` · Planner `2.10.16`)
- `origin/main` still matches live 0.12.102 — do not ff until this ships

### What
Settings → **Card types**: rearrange formats per pillar (up/down, drag grip, Alt/⌘+arrows).
Order persists as `formatOrder` in KV. New custom types still append; move them up after adding.

### Open / next
1. Preview on `:8787` before deploy
2. Hard-refresh Marketing after deploy

---

## 2026-09-16 — Deployed week mix Scheduled/Posted 0.12.99 (Cursor Cloud)

### Live
- Worker Version ID: `7d9715c1-f6af-405a-8d38-f4dfda15c139`
- Marketing **`0.12.99`** · Kanban / Planner unchanged
- Deployed from `cursor/week-mix-scheduled-posted-d899`
- `origin/main` matches this tip (ff-only); PR #18 merged

### What
Week mix left count fills only **Scheduled** or **Posted** (Need / Editing / Preparing do not).

### Safe for cards?
Yes — display only. Hard-refresh Marketing (Cmd/Ctrl+Shift+R).

### Open / next
Confirm Identity ~2/2 on 13–19 Sep after hard-refresh.

---


## Keep the clone current (agents: run this, do not ask Jarvis)

Do this **at session start** (before other work) **and again when writing the
HANDOFF entry**. The point is the Proton Drive folder cannot sit on an old
branch while live moves on GitHub / the Worker.

### 1. Fetch + read versions

```bash
git fetch origin
```

Then read `APP_VERSION` from live **and** this folder:

- live `/marketing`, `/kanban`, `/planner`
- local `public/marketing.html`, `public/kanban.html`, `public/planner.html`

### 2. If local is behind live — switch this folder onto the live tip

Find the `origin/*` branch whose `public/marketing.html` `APP_VERSION` matches
**live** (often a `cursor/…` branch if `main` lagged). Prefer `origin/main`
when it already matches live.

If the working tree has unique uncommitted work, **park a copy** (e.g.
`_backup-local-<version>/`) then restore tracked files and check out the live
branch. Do not `reset --hard` over unparked work. Do not deploy the old tree.

If `.git/index.lock` exists and no `git` process is running, it is a stale
Proton Drive lock — delete it and retry.

```bash
git switch -C <live-branch> --track origin/<live-branch>
```

### 3. After a deploy (Mac/PC) — move `main` to that tip

Merging git does **not** touch KV cards. Fast-forward only (no force-push):

```bash
git checkout main
git merge --ff-only <deployed-branch>
git push origin main
git checkout <deployed-branch>
```

Record in the HANDOFF entry: live Version ID, page versions, **and** whether
`origin/main` now matches live. If you cannot push, say so in **Open / next**.

### 4. One Homebase line

- New work branches off the live tip (`main` once it matches live).
- Do not keep a second long-lived Marketing branch as the “real” product.
- Cloud agents: start from latest `main` **after** confirming its Marketing
  version equals live; if `main` is behind, check out the matching live branch
  and flag “fast-forward `main`” in Open / next.

---

## 2026-09-16 — Deployed unified Marketing page 0.12.102 (Cursor)

### Live
- Worker Version ID: `bb2a1669-2ded-46e7-9f4f-4733c0675ce7`
- Marketing **`0.12.102`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- `origin/main` matches this tip (ff-only from `cursor/unified-marketing-page-a3fe`)

### What
One Marketing scroll: Calendar (top) → Ideas → Prep → Review → Complete. Calendar/Pipeline tabs removed. Sticky section headers.

### Open / next
Hard-refresh Marketing. Try collapsing Calendar to reach Ideas/Prep. Next: post-Posted Review (opt-in B).

---

## 2026-09-16 — Unified Marketing page preview (Cursor)

### Local (not deployed)
- Marketing **`0.12.102`** on `cursor/unified-marketing-page-a3fe`
- Live still **`0.12.101`**

### What
One Marketing scroll: **Content Calendar** (top, sticky header) → Ideas → Prep → Review → Complete. Calendar/Pipeline tabs hidden. Jump helpers expand+scroll Calendar instead of switching modes.

### Open / next
1. Preview with Jarvis before deploy
2. Deploy when approved

---

## 2026-09-16 — Deployed Event on pipeline + Execution retirement 0.12.101 (Cursor)

### Live
- Worker Version ID: `d47b8d21-1c8b-41bf-abd9-e7aee02ab771`
- Marketing **`0.12.101`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- `origin/main` matches this tip (ff-only from `cursor/pipeline-event-and-restructure-a3fe`)

### What
Ideas + Prep **Event** field (same anchors as calendar). Execution retired from Pipeline when empty; leftover Exec → Prep on load; Prep Execute button removed. North star: Calendar-first; Review later = post-Posted opt-in (B) → Complete.

### Open / next
Hard-refresh Marketing. Smoke Event on Ideas/Prep → calendar.

---

## 2026-09-16 — Pipeline Event field + Execution retirement (phase 1) (Cursor)

### Local (not deployed)
- Marketing **`0.12.101`** on `cursor/pipeline-event-and-restructure-a3fe`
- Live still **`0.12.100`**

### Direction (north star)
Calendar-first Marketing. Pipeline slim: **Ideas → Prep → (Calendar) → Review (post-Posted, opt-in) → Complete**. Drop Execution as a board stage (planning lives on calendar). Horizontal calendar↔ideas swipe is a later polish idea only.

### What (this slice)
1. **Event** on Ideas + Prep panels (same anchors as calendar; calendar label Campaign → Event).
2. Event carries through Prepare, calendar place, and bi-directional sync.
3. **Execution** retired from Pipeline UI when empty; leftover Exec cards migrate into Prep on load. Prep **Execute** button removed.

### Open / next
1. Smoke Event on Ideas/Prep → Add to calendar shows Event
2. Review rethink (option B: opt-in after Posted → lessons → Complete)
3. Deploy when asked

---

## 2026-09-16 — Deployed calendar × deletes card 0.12.100 (Cursor)

### Live
- Worker Version ID: `cda8bf7d-9a32-4d19-ab88-fab34431780f`
- Marketing **`0.12.100`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- `origin/main` matches this tip (ff-only from `cursor/unscheduled-delete-card-a3fe`, includes live 0.12.99 week mix)

### What
Filled calendar/Unscheduled **×** deletes the card (no blank Need leftover). Panel Clear content unchanged.

### Open / next
Hard-refresh Marketing (Ctrl+Shift+R). Smoke Unscheduled ×.

---

## 2026-09-16 — Calendar × deletes card (not blank Need) (Cursor)

### Local (not deployed)
- Marketing **`0.12.100`** on `cursor/unscheduled-delete-card-a3fe`
- Live still **`0.12.98`**
- Skipped **0.12.99** — owned by `cursor/week-mix-scheduled-posted-d899` (week mix Scheduled/Posted only)

### What
Filled calendar/Unscheduled **×** now **deletes** the card (was “Clear content (keep Need slot)” → blank Need leftover). Panel **Clear content** still keeps an empty Need when wanted. Undo toast on delete.

### Open / next
1. Smoke Unscheduled × + panel Clear content
2. Deploy when asked (coordinate with week-mix 0.12.99 if that merges first)

---

## 2026-09-16 — Deployed Prep Back to Ideas + mobile fixes 0.12.98 (Cursor)

### Live
- Worker Version ID: `4bae6cd3-065d-4256-b72c-8099af2224ae`
- Marketing **`0.12.98`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- `origin/main` matches this tip (ff-only from `cursor/prep-mobile-info-a3fe`)

### What
Prep **Back to Ideas** button. Mobile prep board: level column title rules + wider layer info pop.

### Open / next
Hard-refresh Marketing (Ctrl+Shift+R). Smoke Prep → Back to Ideas on phone + desktop.

---

## 2026-09-16 — Prep Back to Ideas + mobile info pop (Cursor)

### Local (not deployed)
- Marketing **`0.12.98`**
- Live still **`0.12.96`**
- `origin/main` matches live

### What
1. Prep panel **Back to Ideas** — returns a prep card to the Ideas board (reuses `sourceIdeaId`, calendar slot rewired to `ideas` stage).
2. Prep mobile: fixed-height layer headers + wider info pop on ≤700px (from earlier this session).

### Open / next
1. Smoke Prep → Back to Ideas + calendar-linked card
2. Deploy when asked

---

## 2026-09-16 — Prep mobile: level column rules + wider info pop (Cursor)

### Local (not deployed)
- Marketing **`0.12.97`**
- Live still **`0.12.96`**
- `origin/main` matches live

### What
Prep board mobile: fixed-height layer headers so the rule under each column title stays level (wrapping vs empty Conversion). Layer (i) pop on ≤700px opens as a ~320px fixed panel with larger type — no more thin vertical strip inside the column.

### Open / next
1. Smoke Pipeline → Content Preparation on phone width
2. Deploy when asked

---

## 2026-09-15 — Deployed mix chips 0.12.96 (Cursor)

### Live
- Worker Version ID: `e46f1178-da26-445b-925f-22e21e3248e2`
- Marketing **`0.12.96`** · Kanban **`1.10.17`** · Planner **`2.10.16`**
- `origin/main` should match this tip after the post-deploy ff-only push

### What
Calendar mix chips live: Acquisition / Identity / Conversion (default **2 / 2 / 1**), cream 24px pills, month-only week wash. Make today / Post today gone.

### Open / next
Hard-refresh Marketing (Ctrl+Shift+R). Set **Layer** on dated cards so the chips fill.

---

## 2026-09-15 — Smaller mix pills; week-view wash off (Cursor)

### Local (not deployed)
- Marketing **`0.12.96`**
- Live still **`0.12.91`**

### What
Target pills 24px (was 32). Sage week wash is **month only** — week view already is the focused week, so no row tint.

### Open / next
Deploy when asked

---

## 2026-09-15 — Mix chip target easier to tap (Cursor)

### Local (not deployed)
- Marketing **`0.12.95`**
- Live still **`0.12.91`**

### What
Whole Acquisition / Identity / Conversion chip opens the editor. Target is a cream pill (same family as Week/Month), sage focus, no underline / no blue highlight.

### Open / next
1. Smoke tap + type a target
2. Deploy when asked

---

## 2026-09-15 — Mix chips replace Make/Post today (Cursor)

### Local (not deployed)
- Marketing **`0.12.94`**
- Live still **`0.12.91`**

### What
The week mix is the boxes above the calendar, not a caption on Sunday. **Make today / Post today** → **Acquisition n/2 · Identity n/2 · Conversion n/1** for the focused week. Default **2 / 2 / 1** every week until you edit that week (click the number after `/`). No percentages. Month: click a week row to focus it. Needs · 7d stays.

### Open / next
1. Smoke Calendar week + month; edit a target
2. Deploy when asked

---

### Local (not deployed)
- Marketing **`0.12.93`**
- Live still **`0.12.91`**

### What
Replaced Stories/Post-Reel scoreboard. Each week: **Acquisition · Identity · Conversion** as `have/target`. Default **2 / 2 / 1**. Click the target to edit that week. Dated layered cards count (Needs included); Reel+TikTok deduped.

### Open / next
1. Smoke Calendar; click a target number
2. Deploy when asked

---

## 2026-09-15 — Week targets: layers primary, formats as how (Cursor)

### What
Planning pass. Stories/Post/Reel strip (0.12.92) is a stub. Next build: **editable layer counts** on each calendar week.

1. **Primary:** Acquisition / Identity / Conversion — click to change this week. Steady default **2 / 2 / 0**. Conversion you raise on sell weeks. Never zero Identity on a drop week.
2. **Counts, not typed %** — % is just the mix of those three numbers
3. **What counts:** dated cards with a layer (including stories). Same Reel+TikTok = one piece
4. **How (later):** Story vs Post vs Reel on the card. Quiet “one Post/Reel if you can” — not the headline quota

### Open / next
1. Jarvis confirm 2 / 2 / 0 default (or different numbers)
2. Rebuild week strip as editable layers; drop frozen Stories/Post-Reel as the scoreboard

---

## 2026-09-15 — Calendar week cadence strip (Cursor)

### Local (not deployed)
- Marketing **`0.12.92`** on `cursor/content-layers-plan-d899`
- Live still **`0.12.91`** — do not deploy over live until asked

### What
Each calendar week shows locked cadence: **Stories n/4** (floor 2) and **Post/Reel n/1** (must-hit). Layer short name appears when a Post/Reel is filled. Empty Needs and TikTok-only do not fill the make. Same-file Reel+TikTok still counts as one make.

### Open / next
1. Smoke `/marketing` Calendar month + week
2. Deploy when asked; then ff-only `main` to this tip

---

## 2026-09-15 — Weekly cadence: 1 IG Post or Reel must-hit (Cursor)

### What
Updated lock in `CONTENT-LAYERS-PLAN.md`. IG Post/Reel stays on the board; easier execution (not skipping IG) is how 6h/week works. TikTok is usually the **same Reel**.

1. **Must-hit:** **1 IG Post or Reel every week** (aim = floor)
2. **Stories:** aim 4 (content days); floor 2
3. **TikTok:** cross-post the Reel when it is a Reel — not a second shoot. Unique TikTok = stretch
4. **Layers:** rotate Identity / Acquisition on that one make. Conversion only when selling
5. Time-out: never drop the Post/Reel → then TikTok cross-post → then stories to 2

### Open / next
1. Make execution easier so the weekly Post/Reel is survivable (templates / shorter edits / one file two platforms)
2. Phase B UI: Stories n/4 + one make slot (Post or Reel); same-file TikTok ≠ second layer hit

---

## 2026-09-15 — Proton Drive clone synced to live 0.12.91 (Cursor)

### What
Canonical Proton Drive folder was still on `cursor/calendar-clear-miro-nav-8504` with **local** Marketing **0.12.48** (Add Photo, never deployed). Live is **0.12.91**. Checked out `cursor/content-layers-plan-d899` so this clone matches live. Did **not** deploy.

Standing **Keep the clone current** block is now at the top of this file (also `.cursor/rules/handoff.mdc` + `AGENTS.md`): agents `git fetch`, match live `APP_VERSION`, check out the live tip, and after deploy ff-only push `main`. Jarvis should not have to remember this.

### Now
- Branch: `cursor/content-layers-plan-d899`
- Marketing **`0.12.91`**, Task Board **`1.10.17`**, Planner **`2.10.16`**, `ppc-homebase.js?v=18`
- Parked the old local marketing.html at `_backup-local-0.12.48-add-photo/` (Add Photo is **not** on live)

### Open / next
1. Work from this branch — do not deploy the old 0.12.48 tree
2. Optional: delete Proton conflict HTML in `public/` and dump/backup folders

---

## 2026-09-14 — Deploy Marketing 0.12.91 (Cursor Cloud)

### What
Deployed `cursor/content-layers-plan-d899` (Format multi-select dropdown, no Category/Pillar, richer Prep layer info).
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version ID: `17a41481-27f8-4e53-98a5-f91857368b16`
- Marketing **0.12.91** — **LIVE**

Hard-refresh Marketing (Cmd/Ctrl+Shift+R).

---

## 2026-09-14 — Richer Prep layer info popovers (Cursor Cloud)

### Why
i buttons were too thin — needed who it’s for, examples, and easy mistakes.

### What (Marketing **0.12.91**, not deployed)
Each Prep layer popover now includes: job blurb, deck arrow, who it’s for, good examples, easy mistakes, and a short Why reminder.

### Safe for cards?
Yes — UI copy only. Hard-refresh after deploy.

---

## 2026-09-14 — Prep layer info (i) buttons (Cursor Cloud)

### Why
Jarvis asked earlier for an info control on each Prep layer column explaining what that layer is for — it had not shipped yet.

### What (Marketing **0.12.90**, not deployed)
1. Each Prep lane title (Audience acquisition / Brand identity / Conversion / No layer) has an **i** button
2. Click opens a short blurb from the branding deck (job + discovery→recognition etc.)
3. Click outside or Escape closes

### Safe for cards?
Yes — UI only. Hard-refresh after deploy.

---

## 2026-09-14 — Format dropdown multi-select; hide Category/Pillar (Cursor Cloud)

### Why
Format should stay a dropdown (not chips), still allow multi-select. Category (Ideas) and Pillar (Prep+) are redundant once Format implies pillar.

### What (Marketing **0.12.89**, not deployed)
1. Idea **Format** = multi-select dropdown (grouped by pillar); Save still fans out one card per format
2. Removed **Category** from Idea panel; removed **Pillar** from Prep / Exec / Review / Calendar panels
3. Pillar/`cat` set under the hood from the selected format (`pillar::format` keys)
4. Prep+ keeps a single Format dropdown (flat across pillars) — **0.12.89** fixes Format row not being appended
5. `ppc-select.js?v=9` — multi-select + group headers

### Safe for cards?
Yes — same fields; UI only. Hard-refresh after deploy.

---

## 2026-09-14 — Deploy Marketing 0.12.87 (Cursor Cloud)

### What
Deployed branch `cursor/content-layers-plan-d899` (multi-format fan-out + Why spacing).
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version ID: `b768ee5d-7666-4c1c-b4ed-99f1b92b7fe3`
- Marketing **0.12.87** — **LIVE** (includes **0.12.86** Why spacing)

Hard-refresh Marketing (Cmd/Ctrl+Shift+R).

---

## 2026-09-14 — Multi-format Idea fan-out (Cursor Cloud)

### Why
One idea often ships as IG Reel + TikTok + newsletter / site — need a card per format on the board and calendar.

### What (Marketing **0.12.87** — **LIVE**)
1. Idea **Format** is multi-select chips (all pillars; composite `pillar::format` keys)
2. **Save** keeps the primary format on the open card and clones a sibling Idea per extra format (same body / Why / Layer / image)
3. **Prepare** with multiple formats creates one Prep card per format
4. Hint under Format: “Select one or more — Save makes a card for each format.”

### Safe for cards?
Additive — still one `format` per card; no schema change. Hard-refresh after deploy.

---

## 2026-09-14 — Why/Intention spacing under Idea (Cursor Cloud)

### Why
Idea box sat too tight against the Why / Intention label.

### What (Marketing **0.12.86** — **LIVE** via 0.12.87)
`#whyBlock { margin-top: 28px }` so Idea → Why has clear breathing room.

### Safe for cards?
Yes — CSS only. Hard-refresh after deploy.

---

## 2026-09-14 — Idea Format dropdown + No layer lane (Cursor Cloud)

### Why
Format pills on Ideas were inconsistent with Category / Layer dropdowns.
Prep “Other” column was unclear.

### What (Marketing **0.12.84** — **LIVE**)
1. Idea **Format** is a dropdown (same control as Category / Layer)
2. Prep holding lane renamed **No layer** (cards without a layer yet)
3. Deployed: Version ID `3980d58e-29dd-4cb4-b671-67df340accdf`
   https://ppc-homebase.pressplaycollective.workers.dev

### Safe for cards?
Yes — UI only; `contentLayer` / `contentWhy` unchanged. Hard-refresh Marketing.

---

## 2026-09-14 — Layers + Why in Marketing pipeline (Cursor Cloud)

### Why
Louis / team: every post needs intention; layer = job category; Why = what it says.
Prep thinking should be by layer, not by IG/TikTok columns.

### What (Marketing **0.12.83**, not deployed)
1. Prep columns → Audience acquisition / Brand identity / Conversion
2. **Layer** prop under Format on Ideas / Prep / Calendar (Prepare requires it)
3. **Why / Intention** under Idea text (and on calendar pipeline pane)
4. Removed throwaway `content-layers-preview.html` mock page
5. Category + Format unchanged

### Open / next
1. Smoke + Jarvis review on local `/marketing`
2. Hook pill (Reels/TikTok) later; week layer targets later
3. Deploy from Mac/PC when ready

### Safe for cards?
Yes — additive fields (`contentLayer`, `contentWhy`); existing cards land in Prep “Other” until layered.

---

## 2026-09-14 — Content layers taxonomy locked (Cursor Cloud)

### Why
Clarify deck language before any Marketing UI work. Avoid parallel taxonomies.

### Decision
Layers = **1. Audience acquisition · 2. Brand identity · 3. Conversion**
(adjust later if needed). World building / Retention as Prep names set aside for now.

### What
1. Updated `CONTENT-LAYERS-PLAN.md` with locked names + plain-English jobs
2. Mock preview was the wrong artifact (removed in follow-up)

### Safe for cards?
Yes — docs only.

---

## 2026-09-12 — Content layers plan (Cursor Cloud)

### Why
Team feedback + branding deck: stop “pretty → post” without intention. Deck
cadence table is outdated; near-daily posting needs editable layer mix.

### What (plan only — no product code)
1. Wrote `CONTENT-LAYERS-PLAN.md` — layers, Intention/Why, Hook pill
   (Reels/TikTok), Prep-by-layer, weekly layer targets, build phases A–D
2. Steady default mix ~45% Identity / ~35% Acquisition / ~20% Conversion
3. **Did not implement or deploy**

### Open / next
1. Jarvis reviews plan; resolve open questions in the doc
2. Implement Phase A when ready (Layer + Why + Hook pill)

### Safe for cards?
Yes — docs only.

---

## 2026-09-12 — Promote live line to `main` (Cursor Cloud)

### Why
`main` was stuck on Jul 28 (Marketing **0.4.2**) while live Homebase ran from
the `cursor/marketing-mobile-ux-2e5d` stack (Marketing **0.12.82**). That made
Claude Code / new branches easy to start from the wrong trunk.

### What (git only — no deploy)
1. Fast-forward `main` to match the live marketing tip (byte-identical
   `public/marketing.html` to production **0.12.82**)
2. Document: branch off `main` going forward; one Homebase trunk
3. **Did not deploy** — live Worker/KV/R2 untouched. Cards stay in `PLANNER_KV`

### Safe for cards?
Yes. This is a GitHub branch tip update only. Board data is not in git.

### Follow-ups (not in this PR)
- Week-swipe polish PR #14 still separate (conflicts; live already has partial
  `draggable = !IS_TOUCH` on prep cards)
- Old draft PR stack (#1–#13) is historical; new work should PR into `main`

### For Claude Code
```bash
git fetch origin && git checkout main && git pull
```

---

## 2026-09-11 — Make cards show slot labels (Cursor Cloud)

### Live
- (deploy pending)
- Marketing **`0.12.82`**
- Hard-refresh → Calendar Make strip

### What
1. Make reminders use slot labels (format + needLabel), not raw idea text
2. Matches calendar Need / filled-slot labelling

---

## 2026-09-10 — Calendar Content link + Update log (Cursor Cloud)

### Live
- Version ID: `0158dc20-2662-4099-b982-2f3f35828a07`
- Marketing **`0.12.81`**
- Hard-refresh → open a calendar card

### What
1. Replaced shot/edited media drop with **Content** link under Publish date
2. Added **Update log** (bullet notes) under Status
3. Discover pin preview pane unchanged

---

## 2026-09-10 — Clear Make when Scheduled (Cursor Cloud)

### Live
- Version ID: `b06244af-c9ab-4cac-b3bb-6af6452b2f77`
- Marketing **`0.12.80`**
- Hard-refresh → Calendar → set Status to Scheduled

### What
1. Moving a card to **Scheduled** or **Posted** clears its Make-by reminder
2. Make strips / “Make today” chips no longer show for Scheduled/Posted cards
3. Existing Scheduled cards drop Make on load/normalize

---

## 2026-09-10 — Calendar statuses renamed (Cursor Cloud)

### Live
- Version ID: `c1543835-b56e-4987-8a5a-4f9adde8f7bc`
- Marketing **`0.12.79`**
- Hard-refresh → Calendar card Status

### What
1. Statuses: **Need → Preparing → Shooting → Editing → Scheduled → Posted**
2. Legacy Prep→Preparing, Execute→Shooting on load

---

## 2026-09-10 — Week pan no fade (Cursor Cloud)

### Live
- Version ID: `84fb1919-5ee8-4e46-ba82-b0f82dc76256`
- Marketing **`0.12.77`**
- Hard-refresh → Calendar → Week → drag mid-week

### What
1. Days in the week pan strip no longer fade/white-out outside the anchored Sun–Sat

---

## 2026-09-09 — Calendar→pipeline sync + Content Complete (Cursor Cloud)

### Live
- Version ID: `aab6926f-2e2f-455f-b155-8c2a5200cfa3`
- Marketing **`0.12.75`**
- Hard-refresh → Calendar / Pipeline

### What
1. Calendar Save / open / live Format+Pillar sync body/format/notes to linked Prep/Exec/Review/Ideas
2. Heal stale `linkedPipelineId` via `linkedScheduleId` or shared `sourceIdeaId`
3. **Content Complete** — mark calendar **Posted** to archive (clears Prep/Exec/Review); backfill on load

### How finished works
Ideas → Prep → Exec → Review → Calendar (Review→Calendar removes the Review card). Calendar status: Need → Prep → Execute → Scheduled → **Posted**. Posted moves the linked pipeline card into **Content Complete** (history of what shipped).

### Open / next
1. Hard-refresh; open the ODS Film calendar card once (or Save) — Prep should show IG Story / ODS Film
2. Mark Posted → appears under Content Complete

---

## 2026-09-09 — Calendar slot label + Duplicate (Cursor Cloud)

### Live
- Version ID: `0224611f-7dab-4c9c-a530-f73e641c2156`
- Marketing **`0.12.73`**
- Hard-refresh → Calendar

### What
1. **Slot label** stays on filled calendar cards; short label preferred over long idea body on the calendar
2. Right-click calendar card → **Duplicate** (same day; independent copy, no shared pipeline link)
3. Empty Need duplicates preserve `slotMoved` so event quota pruning stays correct

### Open / next
1. Hard-refresh; set Slot label on a filled card; right-click → Duplicate

---

## 2026-09-09 — Ideas grid only (Cursor Cloud)

### Live
- Version ID: `152be0b6-7fcc-4d0c-a01f-a1d72d63d240`
- Marketing **`0.12.71`**
- Hard-refresh → Pipeline → Ideas

### What
1. Removed Board / List Ideas layout toggle — Ideas is always **grid**

---

## 2026-09-09 — Prepare moves off Ideas; keep calendar progress (Cursor Cloud)

### Live
- Version ID: `703c73a0-18de-43d2-b370-687069e69872`
- Marketing **`0.12.70`**
- Hard-refresh → Pipeline → Ideas list/grid → Prepare

### What
1. Prepare always leaves Ideas (list/grid/board), including calendar-linked ideas
2. Stop resurrecting prepared Ideas from calendar slots already in Prep/Exec/Review
3. Pipeline→calendar sync **merges** notes so empty Prep fields don’t wipe calendar progress
4. Re-Prepare opens existing Prep card (no duplicate)

### Open / next
1. Hard-refresh; Prepare from list/grid — idea leaves Ideas, Prep opens; calendar notes intact

---

## 2026-09-09 — Prep/Execute calendar notes independent (Cursor Cloud)

### Live
- Version ID: `ffc98a39-94d9-44f1-8129-f776984b0075`
- Marketing **`0.12.69`**
- Hard-refresh → Calendar → Pipeline notes

### What
1. Prep **Production plan** and Execute **How to execute** are separate fields (no longer synced)
2. Execute stores `executionHowTo`; clearing one box no longer clears the other

---

## 2026-09-09 — EOD (Cursor Cloud)

### Live
- Marketing **`0.12.68`** — Version ID `9ff5ba3e-abd5-42a0-a58c-9b69abfeb402`
- https://ppc-homebase.pressplaycollective.workers.dev/marketing.html (hard-refresh)
- PR #13 on `cursor/marketing-mobile-ux-2e5d`

### Shipped today (session)
1. Add-to-calendar uses Homebase **ppc-date**; **Save** places when dates form is open
2. Calendar panes **full-width**; Pipeline notes **Idea → Prep → Execute** (+ How to execute + pills)
3. Pipeline note fields **auto-expand** + **fmt bars** (bold / list / etc.)

### Open / next
- None blocking — session closed clean

---

## 2026-09-09 — Calendar pipeline notes: auto-size + fmt bars (Cursor Cloud)

### Live
- Version ID: `9ff5ba3e-abd5-42a0-a58c-9b69abfeb402`
- Marketing **`0.12.68`**
- Hard-refresh → Calendar → Pipeline notes

### What
1. Pipeline note fields are rich contenteditables that **grow to fit** existing text
2. Bold / italic / underline / bullets / clear — same fmt bar as Prep/Exec cards

---

## 2026-09-09 — Restore How to execute in calendar notes (Cursor Cloud)

### Live
- Version ID: `e360b967-54f0-4195-abfa-d7f3cb1d38e4`
- Marketing **`0.12.67`**
- Hard-refresh → Calendar → Pipeline notes

### What
1. Execute section again has **How to execute** text box (+ optional pills)
2. Still Idea → Prep (Production plan) → Execute; plan/how-to share `productionPlan` and stay in sync

---

## 2026-09-09 — Calendar pipeline notes: Idea / Prep / Execute (Cursor Cloud)

### Live
- Version ID: `5b1345d8-72a5-450a-b254-1bf839be9d36`
- Marketing **`0.12.66`**
- Hard-refresh → Calendar card → Pipeline notes

### What
1. Pipeline notes are three peer sections: **Idea** → **Prep** → **Execute**
2. Idea = idea text; Prep = Production plan; Execute = + Products / Location / Requirements pills

### Open / next
1. Hard-refresh; confirm section order Idea / Prep / Execute

---

## 2026-09-09 — Save places on calendar when dates form open (Cursor Cloud)

### Live
- Version ID: `279d7d01-cf7b-4253-a866-31a3e20c112b`
- Marketing **`0.12.65`**
- Hard-refresh Marketing → Pipeline

### What
1. With Add to calendar dates open, **Save changes** also places/updates the calendar link (same as Place on calendar)
2. Save button label becomes **Save & place on calendar** while the form is open
3. New placements jump to the calendar card (same as date updates)

### Open / next
1. Hard-refresh; open Add to calendar → set dates → Save changes → should land on calendar

---

## 2026-09-09 — Calendar card: full-width panes + Prep/Exec notes (Cursor Cloud)

### Live
- Version ID: `3b94c697-56a7-461b-8850-ccd8a2623d53`
- Marketing **`0.12.64`**
- Hard-refresh Marketing → Calendar card

### What
1. **From pipeline** / **Shot / edited content** stack full-width (no 50/50 split)
2. Pipeline notes: **Prep** (Idea) + **Execution** (How to execute) with **+ Products / + Location / + Requirements** pills
3. Outcome / Tweaks stay under Shot content Review (removed from pipeline notes dump)

### Open / next
1. Hard-refresh; expand panes — full card width; pipeline notes match Exec pills
2. Queued: Save Changes vs Place on calendar bug report

---

## 2026-09-09 — Add-to-calendar branded ppc-date + Save closes (Cursor Cloud)

### Live
- Version ID: `a4e3b584-3eda-45fe-a6cf-460a656b9830`
- Marketing **`0.12.63`**
- Hard-refresh Marketing → Pipeline → Add to calendar

### What
1. Add to calendar Publish / Make by use Homebase **ppc-date** (no native OS dark picker)
2. **Save changes** closes the Marketing panel (Ideas / Prep / Exec / Review / Schedule), same as Task Board
3. Fixed dead `savePanelEdits` calls → `savePanel`

### Open / next
1. Hard-refresh; Add to calendar → confirm light ppc-date menu; Save changes → panel closes

---

## 2026-09-09 — Execution: how-to + optional sections (Cursor Cloud)

### Live
- Version ID: `75d51f38-8205-4103-b254-5461b4215a08`
- Marketing **`0.12.62`**
- Hard-refresh Marketing → Execution

### What
1. Exec panel core = **How to execute** (programs, editing, steps)
2. Products / Location / Requirements are optional **+ pills** — add only when needed
3. Removed Exec date/time (use calendar publish + make-by instead)

### Open / next
1. Hard-refresh; open Exec card; confirm pills + how-to field

---

## 2026-09-09 — Add to calendar: publish + make-by (Cursor Cloud)

### Live
- Version ID: `b60cb045-06e5-4f80-a658-3f75dc282e4d`
- Marketing **`0.12.61`**
- Hard-refresh Marketing → Pipeline

### What
1. Add to calendar (Ideas / Prep / Exec / Review): **Publish date** + optional **Make by**
2. Works from any phase — no need to reach Review first; card stays in pipeline
3. Linked cards: **Edit dates** to change publish / make-by; badge shows Make date when set

### Open / next
1. Hard-refresh; Add to calendar with both dates; confirm Make strip on calendar day

---

## 2026-09-09 — Add to calendar from pipeline (Cursor Cloud)

### Live
- Version ID: `0f122120-f2bf-4209-9b52-9ca4fcd81a61`
- Marketing **`0.12.60`**
- Hard-refresh Marketing → Pipeline

### What
1. Ideas / Prep / Exec / Review panels: **Add to calendar** → pick a date → live link on that day
2. Card stays in the pipeline; calendar slot mirrors progress (same link as Need-fill)
3. If already linked, button shows the date badge and jumps to the calendar card

### Open / next
1. Hard-refresh; open a Prep card → Add to calendar → Place → confirm both sides stay linked

---

## 2026-09-09 — Sticky pipeline section titles (Cursor Cloud)

### Live
- Version ID: `dd1f5d2d-c657-4468-a48c-bd25540f126b`
- Marketing **`0.12.59`**
- Hard-refresh Marketing → Pipeline

### What
1. Section headers (Content Ideas / Preparation / Execution / Review / Calendar) stick while you scroll that section
2. Tap the stuck title to collapse without scrolling back up

### Open / next
1. Hard-refresh; open Prep, scroll down, confirm title stays and can minimize

---

## 2026-09-09 — Prep cards newest-first (Cursor Cloud)

### Live
- Version ID: `749214de-953f-4f47-9cdc-065a1e604f21`
- Marketing **`0.12.58`**
- Hard-refresh Marketing → Preparation

### What
1. Preparation lane cards sorted by most recently moved into Prep (`movedAt`, then `createdAt`)

### Open / next
1. Prepare a new idea; confirm it appears at the top of its lane

---

## 2026-09-09 — Calendar weekday labels scroll with days (Cursor Cloud)

### Live
- Version ID: `be138b90-c245-45b1-ba85-fc1d315f0588`
- Marketing **`0.12.57`**
- Hard-refresh Marketing → Calendar (narrow / phone)

### What
1. Removed detached SUN–SAT header that stayed put while the week grid scrolled
2. Each day column now shows its own weekday + date (Wed / 9) so swipe keeps context

### Open / next
1. Hard-refresh; swipe week view on phone and confirm Wed moves with the 9th

---

## 2026-09-09 — Pipeline no-photo card consistency (Cursor Cloud)

### Live
- Version ID: `446d99ce-5511-46e4-9dfd-aeb82f4500cf`
- Marketing **`0.12.56`**
- Hard-refresh Marketing → Preparation / Execution / Review

### What
1. Prep / Exec / Review / Unscheduled list cards: no empty “No image” boxes
2. Text-only cards keep accent wash + left border (same idea as Ideas List/Grid + calendar)
3. Mild Ideas List max-width on desktop so rows don’t stretch forever

### Open / next
1. Hard-refresh; check Prep lanes with mixed photo / text-only cards

---

## 2026-09-09 — Ideas List/Grid text-first cards (Cursor Cloud)

### Live
- Version ID: `ff1908fc-d8a2-4179-b4da-313e1c9d5766`
- Marketing **`0.12.55`**
- Hard-refresh Marketing → Pipeline → Content Ideas

### What
1. List/Grid: no empty photo boxes when an idea has no image
2. Text-only cards use calendar-style left accent + wash
3. **Add photo** on those cards opens the system picker; panel Photo well is optional (tap / drop / paste)
4. Empty-state copy frames the TikTok-style flow: jot idea → Prepare when ready

### Open / next
1. Hard-refresh; check List + Grid on phone with mixed photo / text-only ideas

---

## 2026-09-09 — Ideas Board / List / Grid views (Cursor Cloud)

### Live
- Version ID: `0e6b0cb3-d3f0-4527-82fc-7b888e7c0197`
- Marketing **`0.12.54`**
- Hard-refresh Marketing → Pipeline → Content Ideas

### What
1. Content Ideas: segmented **Board · List · Grid** toggle (matches Week/Month chrome)
2. List = scrollable rows; Grid = tidy image cards; Board = existing mood board
3. Preference saved in localStorage

### Open / next
1. Hard-refresh Marketing → Pipeline → Content Ideas; flick views on phone + desktop

---

## 2026-09-09 — Team polish pack (Cursor Cloud)

### Live
- Version ID: `2174cb2a-3494-49a4-bbb5-eeaf2667a1b0`
- Marketing **`0.12.53`**, Task Board / Planner / Home use `ppc-homebase.js?v=18`
- Hard-refresh all Homebase pages

### What
1. Prep cards: long-press touch drag between lanes
2. Undo toast on idea/prep/exec/review delete and Need content clear
3. Calendar triage strip (Make today / Post today / Needs · 7d) + last saved
4. People filter on calendar assignees
5. Ideas empty state; lazy-loaded board thumbnails
6. Optional Team PIN in Settings (session unlock) on all Homebase pages

### Open / next
1. Hard-refresh all pages; set Team PIN in Settings if desired
2. Cloudflare Access still recommended for internet-facing lock

---

## 2026-09-09 — Calendar header cleanup on mobile (Cursor Cloud)

### Live
- Version ID: `9d1150de-b3bd-4e5d-a4fa-712c39fc2937`
- Marketing **`0.12.52`**
- Hard-refresh Marketing → Calendar on phone

### What
1. Events row → single **Events** dropdown (list + Add event), matching Types
2. Mobile nav: date on its own row; Week/Month + Types left, ‹ Today › right

### Open / next
1. Hard-refresh Marketing → Calendar on phone

---

## 2026-09-09 — Mobile panel ✕ no longer overlaps Pillar (Cursor Cloud)

### Live
- Version ID: `255cd403-376c-4d3c-aca0-ae24d6aeafb0`
- Marketing **`0.12.51`**
- Hard-refresh Marketing on phone

### What
1. Extra top padding in the card panel so the close control clears Pillar/Format

### Open / next
1. Hard-refresh Marketing on phone

---

## 2026-09-09 — Mobile: tap outside to close cards (Cursor Cloud)

### Live
- Version ID: `8d784300-f65b-4a2a-8959-5edc8418f69b`
- Marketing **`0.12.50`**
- Hard-refresh Marketing on phone

### What
1. Card panel no longer covers the full phone width — left dim strip dismisses the card
2. Larger ✕ close control; overlay listens for touchend; mobile hint says tap outside

### Open / next
1. Hard-refresh Marketing on phone and confirm tap-outside closes calendar/idea cards

---

## 2026-09-09 — Marketing mobile Ideas + schedule panes (Cursor Cloud)

### Note
- Hotfix: declared missing `IS_TOUCH` / schedule-pane keys (startup ReferenceError blanked the board). Now **0.12.49**.

### Live
- Version ID: `534f94a6-f0dd-42da-8559-ceec3fc27d1a`
- Marketing **`0.12.49`** (deployed this session)
- Synced from prior live baselines: Marketing **0.12.47**, Task Board **1.10.17**, Planner **2.10.16**, `ppc-homebase.js?v=17`
- Hard-refresh Marketing on phone

### What
1. Content Ideas board: real finger pan, card drag, and pinch-zoom (was mouse-only)
2. Calendar card panel: minimise/expand on **From pipeline** and **Shot / edited content** (prefs saved; phones default collapsed)
3. Mobile UX: full-width side panel, larger nav/tool tap targets, always-show delete on touch, Home menu tap targets

### Open / next
1. Hard-refresh Marketing on phone — confirm Ideas pan/drag and pane toggles
2. Prep/Exec HTML5 drag on touch still limited (separate pass if needed)

---
## 2026-09-07 — Deploy: Marketing Calendar fix + project-type safety (Cursor)

### Live
- Version ID: `bb0d617a-1d68-453b-9ef5-35bf3987fb24`
- Marketing **`0.12.44`**, Task Board **`1.10.12`**, Planner **`2.10.16`**, `ppc-homebase.js?v=14`
- Hard-refresh Marketing (and Board/Planner)

### What
1. Marketing Calendar blank screen — missing `});` after schedule-notes forEach
2. Also ships: project-type delete race + safe refile (no card wipe)

### Open / next
1. Confirm Marketing → Calendar shows grid after hard-refresh

---

## 2026-09-07 — Fix blank Marketing Calendar (Cursor)

### Local (not deployed)
- Marketing **`0.12.44`**

### What
1. Missing `});` after schedule-notes `fields.forEach` (from ppc-date datetime work) — JS parse error blanked the whole Calendar view

### Open / next
1. Deploy when asked; hard-refresh Marketing → Calendar

---

## 2026-09-07 — Fix project-type delete race + safe refile (Cursor)

### Local (not deployed)
- Task Board **`1.10.12`**, Planner **`2.10.16`**, `ppc-homebase.js?v=14`

### What
1. Deleting a project type **never deletes cards/projects** — they keep their place and are refiled under another type
2. Save completes before Settings refreshes (fixes Personal Milestones bouncing back)
3. Timeline event writes refresh cats so they can’t overwrite a delete

### Open / next
1. Soak / deploy when asked

---

## 2026-09-07 — Deploy: Homebase date pickers + prior local work (Cursor)

### Live
- Version ID: `0fbd2c4e-4d63-4980-acff-541acb18786c`
- Task Board **`1.10.11`**, Planner **`2.10.15`**, Marketing **`0.12.43`**, `ppc-select.js?v=8`
- Hard-refresh all pages

### What
1. Project Start/End use Homebase **ppc-date** (no native OS dark calendar)
2. Marketing schedule note shoot-date also uses ppc-date + time
3. Includes prior: project edit dates, status↔column sync, overview projects

### Open / next
1. Hard-refresh; open Edit project → Start/End should be cream/sage Homebase calendar

---

## 2026-09-07 — Deploy: project dates + status/column sync (Cursor)

### Live
- Version ID: `229a1212-3a80-47ba-aba0-20bc64d33f3b`
- Task Board **`1.10.10`**, Planner **`2.10.14`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/kanban and `/planner`

### What
1. Right-click project → Edit (dates) / Delete; Overview uses date range + cards
2. Status ↔ Column synced (Complete ⇄ Done)

### Open / next
1. Hard-refresh; set project dates; smoke Complete/Done once each

---

## 2026-09-07 — Project dates + status/column sync (Cursor)

### Local (not deployed)
- Task Board **`1.10.10`**, Planner **`2.10.14`**

### What
1. Right-click project → **Edit project…** (name, type, description, start/end dates) or Delete
2. New project modal also has start/end dates
3. Overview shows a project in a month if its date range overlaps **or** it has cards there
4. Task Board: Status ↔ Column stay in sync (Complete ⇄ Done; drag to Done marks complete; status dot too)

### How to use
1. Hard-refresh `/kanban` + `/planner`
2. Right-click a project → Edit → set Start/End → check Overview months
3. On a card: set Status Complete **or** Column Done — one change updates both

### Open / next
1. Soak locally; deploy when asked

---

## 2026-09-07 — Overview shows projects, not every card (Cursor)

### Local (not deployed)
- Planner **`2.10.13`**

### What
1. Overview per category: **project pills** (cards with a project fold into one name) + month-level standalone items
2. Day/week-placed cards without a project stay on **Calendar** only
3. Click project (2+ cards) expands the card list; single-card project opens that card
4. Complete Tasks uses the same grouping

### How to use
1. Hard-refresh `/planner` → **v2.10.13**
2. Overview: see projects under Events / Collections / etc.; switch to Calendar for day cards

### Open / next
1. Soak locally; deploy when asked

---

## 2026-09-07 — Deploy: type add/delete + right-click project delete (Cursor)

### Live
- Version ID: `7855a9c8-e49c-47c9-8ce7-9d9c60fcc92a`
- Planner **`2.10.12`**, Task Board **`1.10.9`**, `ppc-homebase.js?v=13`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/planner and `/kanban`

### What
1. Settings → Project types: add / remove / rename / colour
2. Task Board: right-click project row → Delete project…

### Open / next
1. Hard-refresh; smoke add/remove type + right-click delete

---

## 2026-09-07 — Project type add/delete + right-click project delete (Cursor)

### Local (not deployed)
- Planner **`2.10.12`**, Task Board **`1.10.9`**, `ppc-homebase.js?v=13`

### What
1. Settings → Project types: **+ Add type** and **×** remove (confirm; in-use items reassigned). Keep ≥1 type.
2. Task Board: **right-click** a project row → **Delete project…** (confirm; tasks return to Misc). Tooltip: “Right-click to delete”.

### How to use
1. Hard-refresh `/planner` + `/kanban`
2. Settings → Project types → add/remove
3. Right-click a project section header → Delete project…

### Open / next
1. Soak locally; deploy when asked

---

## 2026-09-07 — Deploy: Project types + overview Complete Tasks (Cursor)

### Live
- Version ID: `d28cd389-4d75-40c1-9536-d47c4f6be33a`
- Planner **`2.10.11`**, Task Board **`1.10.8`**, `ppc-homebase.js?v=12`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/planner and `/kanban`

### What
1. Settings → **Project types** (rename + colour) on Task Board + Annual Planner; shared `cats` on `/api/data`
2. Overview: completed pills → **Complete Tasks** below Add section

### Open / next
1. Hard-refresh both pages; confirm versions + Project types + Complete Tasks

---

## 2026-09-07 — Project types settings + overview Complete Tasks (Cursor)

### Local (not deployed)
- Planner **`2.10.11`**, Task Board **`1.10.8`**, shared `ppc-homebase.js?v=12`
- Marketing live still **`0.12.42`**

### What
1. **Settings → Project types** on Task Board + Annual Planner: rename + recolour (brand swatch picker). Shared via `PPC.renderProjectTypeSettings`.
2. Types persist on planner `/api/data` `cats`; Task Board loads/saves the same list so both stay aligned.
3. Overview: completed pills leave category rows; month **Complete Tasks** block sits below **Add section**.

### How to use
1. `npm run dev` → hard-refresh `/planner` (v2.10.11) and `/kanban` (v1.10.8)
2. Settings → Project types: rename / pick colour; confirm both boards match
3. Overview: mark a pill Complete → it drops into Complete Tasks under Add section

### Open / next
1. Soak locally; deploy when asked
2. Optional later: add/remove project types from Settings (Add section still creates customs)

---

## 2026-08-21 — EOD: Ideas board UX restored (Cursor)

### Live
- Marketing **`0.12.42`** — `619d7392-658e-4675-a9f5-d7dfe6b7600b`
- https://ppc-homebase.pressplaycollective.workers.dev/marketing (hard-refresh)

### Today’s arc (Ideas)
1. Restored full-width Ideas + even Reshuffle/Fit + drop/paste (**0.12.38–0.12.39**)
2. Dropped Select/Hand (**0.12.40**)
3. Tried pan-by-default / no wheel scroll (**0.12.41**) — felt wrong for card move
4. Settled: drag card moves card; empty space / Space pans; Ctrl+scroll zooms (**0.12.42**)

### What’s live now (Ideas)
- Full width like Prep/Exec/Review
- Drag card = move; empty space / hold Space = pan
- Reshuffle + Fit evenly spread; Ctrl+scroll / +/- zoom; plain wheel inert
- Drop/paste onto card or panel Image well

### Keep
- Canonical path: Proton Drive only
- KV backup `marketing-backup:2026-08-18-rev754` until soak done
- Earlier calendar stack (0.12.35–0.12.37) still in force

### Open / next
1. Soak **0.12.42** after hard-refresh
2. Commit/push Proton tree when asked
3. Drop rev754 backup after soak

### Vault
- Session summary: `Jarvis-Vault/3. AIOS/3.1 History/Session Summary — Marketing Ideas Board UX Restored — 21-08-26.md`

---

## 2026-08-21 — Deploy Marketing 0.12.42: drag card moves card again (Cursor)

### Live
- Marketing **`0.12.42`** — `619d7392-658e-4675-a9f5-d7dfe6b7600b`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What
1. **Drag a card** moves that card again (0.12.41 pan-over-cards reverted)
2. **Drag empty space** (or hold Space over a card) pans the view
3. Plain wheel still does nothing on Ideas; Ctrl+scroll / +/- zoom

### Open / next
1. Hard-refresh live → confirm **v0.12.42**
2. Smoke: hover card → drag moves only that card

---

## 2026-08-21 — Deploy Marketing 0.12.41: Ideas pan-by-default (Cursor)

### Live
- Marketing **`0.12.41`** — `fb79fa89-a65b-49d8-9ca1-2fd1ff1d21a3`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What
1. Ideas: **drag pans the view** (including over cards); **Alt+drag** moves a card; click opens
2. Plain wheel on Ideas does nothing (no up/down scroll/pan); **Ctrl+scroll** / +/- still zoom
3. Space still pans

### Open / next
1. Hard-refresh live → confirm **v0.12.41**
2. Smoke: drag pans; Alt+drag moves; wheel doesn’t scroll the board

---

## 2026-08-21 — Deploy Marketing 0.12.40: drop Select/Hand (Cursor)

### Live
- Marketing **`0.12.40`** — `e634c095-cca2-479c-8ca8-9f2b586079ee`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What
1. Removed Select/Hand toggle (they did the same thing)
2. Drag card = move; empty space / hold **Space** = pan; Ctrl+scroll / +/- = zoom
3. Includes 0.12.38–0.12.39 Ideas fixes: full width, even Reshuffle/Fit, drop/paste onto cards

### Open / next
1. Hard-refresh live → confirm **v0.12.40**
2. Smoke Ideas: no Select/Hand chrome; Space pans over cards

---

## 2026-08-21 — Marketing 0.12.39: Ideas spread + Ctrl+scroll zoom (Cursor)

### Local
- Marketing **`0.12.39`** (not deployed)
- Builds on **0.12.38** full-width Ideas board

### What
1. **Reshuffle** + **Fit** evenly spread cards across the board (masonry pack), not a stacked pile
2. Zoom via **Ctrl/Cmd+scroll** (or pinch) and **+/-** — plain wheel pans
3. Drop/paste image onto whole idea card or panel Image well; left/up drag expands the board

### How to use
1. Hard-refresh local `:8787/marketing` → **v0.12.39**
2. Pipeline → Content Ideas → Reshuffle / Fit; Ctrl+scroll to zoom
3. Drop or paste an image onto a card or the open panel Image area

### Open / next
1. Soak locally; deploy when asked

---

## 2026-08-21 — Marketing 0.12.38: restore Ideas board UX (Cursor)

### Local
- Marketing **`0.12.38`** (not deployed)
- Calendar/status from **0.12.37** unchanged

### What
1. Ideas board **full width** again (dropped 920px gutters from 0.12.28)
2. **Reshuffle** scatters cards across the visible board (not tight grid pack)
3. Drop/paste onto an idea card no longer also creates a duplicate (stopPropagation on drop zones)

### How to use
1. `npm run dev` → http://127.0.0.1:8787/marketing → Pipeline → Content Ideas
2. Hard-refresh; confirm **v0.12.38**
3. Smoke: full width, drag sticks, Reshuffle scatters, drop image on empty card = that card only

### Open / next
1. Soak locally; deploy when asked

---

## 2026-08-21 — EOD (Cursor)

### Live
- Marketing **`0.12.37`** — `1ecb4776-bf6e-45d6-b7cc-1361bbf37083`
- https://ppc-homebase.pressplaycollective.workers.dev/marketing (hard-refresh)

### Today’s arc
1. Project home → Proton Drive `ppc-homebase`
2. Deployed **0.12.34** (Ideas drag, Unscheduled, Campaign above notes) then ported media + Posted wash → **0.12.35**
3. Ported remaining cloud-agent calendar gaps from `cursor/calendar-manual-media-a933` → **0.12.36** (not a full branch merge)
4. Fixed status not sticking → **0.12.37**

### What’s live now (calendar)
- Two-column Need panel (pipeline | shot/edited media)
- Media without pipeline; Link above Review / Outcome / Tweaks (collapsible; `reviewNotes`)
- Posted teal wash + Types Posted chip; Make row click; wipe-guard allows one-card delete
- Status: immediate save; cycleable chip on empty Needs too

### Keep
- Canonical path: Proton Drive only (Desktop = cold backup)
- KV backup `marketing-backup:2026-08-18-rev754` until soak done

### Open / next
1. Soak smoke on live after hard-refresh
2. Commit/push Proton tree when asked
3. Drop rev754 backup after soak

### Vault
- Session summary: `Jarvis-Vault/3. AIOS/3.1 History/Session Summary — Marketing Calendar Gaps Live & Status Fix — 21-08-26.md`

---

## 2026-08-21 — Deploy Marketing 0.12.37: status change fix (Cursor)

### Live
- Version ID: `1ecb4776-bf6e-45d6-b7cc-1361bbf37083`
- Marketing **`0.12.37`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What
1. Status changes persist immediately (`saveData` on setPublishStatus — was lost when closePanel cancelled the debounce)
2. Panel save no longer clobbers in-memory status when the select is empty/out of sync
3. Empty Needs show a cycleable status chip; Posted wash applies whenever status is Posted

### Open / next
1. Hard-refresh `/marketing` — change Status on a card; badge should update and stick after reload

---

## 2026-08-21 — Deploy Marketing 0.12.36: fill calendar gaps from cloud branch (Cursor)

### Live
- Version ID: `7328a09b-d4bc-4dba-a492-1b1995b1d285`
- Marketing **`0.12.36`** — ported missing pieces from `cursor/calendar-manual-media-a933` (0.12.23 tip) onto live 0.12.35 tree; not a full branch redeploy
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### Gaps filled vs 0.12.35
1. Three collapsible sections under Link: **Review** (`reviewNotes`), **Content outcome**, **Tweaks** — headings always visible; bodies collapse; auto-open when content exists
2. Matched card layout on both pipeline + shot panes; stack to one column on narrow screens
3. Types menu: **Posted** chip inside Types; Show all restores types + posted (standalone Hide posted removed)
4. Worker wipe-guard allows single filled-card deletes; `removeScheduleCard` force-syncs
5. `.gitignore` backup patterns from branch

### Already present (kept)
- Two-column panel + media without pipeline, Posted teal wash, Make row click, Make hidden when Posted, Campaign above Pipeline notes, Ideas drag, Unscheduled drop

### Backup
- Keep `marketing-backup:2026-08-18-rev754` until after soak

### Open / next
1. Hard-refresh live `/marketing` — confirm **v0.12.36**
2. Smoke: two columns, media drop, three accordions, Posted chip, delete filled card (no wipe toast)

---

## 2026-08-21 — Deploy Marketing 0.12.35 (Cursor)

### Live
- Version ID: `ecc39c3e-80ba-490b-8478-6acb144aa7e9`
- Marketing **`0.12.35`** — uploaded `/marketing.html` from Proton Drive home
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
1. Calendar Needs: direct media / add content (side-by-side pipeline + shot/edited well)
2. Posted/Done: faded teal-green whole-card wash
3. Kept Ideas drag, Unscheduled drop, Campaign above Pipeline notes

### Open / next
1. Hard-refresh live `/marketing` — confirm **v0.12.35**
2. Soak: drop media on a Need; mark a card Posted and check the wash

---

## 2026-08-21 — Marketing 0.12.35: calendar media + Posted wash (Cursor)

### Local
- Marketing **`0.12.35`** (deployed — see entry above)
- Ported from `origin/cursor/calendar-manual-media-a933` onto Proton **0.12.34** tree (not a full branch merge)

### What
1. Calendar Needs: side-by-side panel — pipeline / Choose content on the left; **Shot / edited content** drop-paste well, Link, outcome, tweaks on the right
2. Posted/Done cards: faded teal-green whole-card wash (`cal-slot--posted`), checkmark badge, assignee hidden
3. Kept **0.12.34** UX: Ideas card drag, Unscheduled drop, Campaign dropdown above Pipeline notes

### How to use
1. Hard-refresh live `/marketing` → confirm **v0.12.35**
2. Open a Need → drop media in the right pane (or Choose from Pipeline on the left)
3. Mark a card Posted → whole card should wash teal and fade

### Open / next
1. Soak live after hard-refresh

---

## 2026-08-21 — Deploy Marketing 0.12.34 from Proton (Cursor)

### Live
- Version ID: `cf3fcb26-1dfc-4bfd-a927-da4329280a04`
- Marketing **`0.12.34`** — uploaded `/marketing.html` from Proton Drive home
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
1. Ideas: individual card drag (canvas grows; Space pans over cards)
2. Calendar: drag cards to **Unscheduled**
3. Schedule panel: **Campaign** dropdown above Pipeline notes

### Open / next
1. Hard-refresh live `/marketing` — confirm v0.12.34.
2. ~~Port from `origin/cursor/calendar-manual-media-a933` onto this tree → **0.12.35**~~ — done locally; deploy when asked.

---

## 2026-08-21 — Project home → Proton Drive (Cursor)

### Canonical path (use this only)
`C:\Users\jarvi\Proton Drive\jarvis.tuttlebee\My files\Coding Projects\ppc-homebase`

### What we did
1. Desktop + Proton were on the **same git commit** (`cca9c0e`); Desktop alone
   had uncommitted Marketing **0.12.34** (Ideas drag, Unscheduled drop, Campaign).
2. Backed up Proton’s prior `marketing.html` + `HANDOFF.md` to
   `_migrate-backup-20260821-122321/`.
3. Copied Desktop’s working `public/marketing.html` + `HANDOFF.md` → Proton.
4. Agent workspace root switched to the Proton path.

### Keep safe
1. **Open Cursor on the Proton folder** (File → Open Folder → path above). Do not
   keep editing `Desktop\Press Play Collective\ppc-homebase`.
2. Leave Desktop clone as a cold backup for a few days; don’t dual-edit.
3. Proton Drive sync can lag — after big edits wait for sync, or prefer git
   push so GitHub is the real backup.
4. Live is still **0.12.32**; local Proton is **0.12.34** (uncommitted). Deploy
   from Proton when ready: `npx wrangler deploy`.
5. Still missing vs memory (neither copy had them): inline **Add content** on
   Needs, **Done/Posted** faded green card wash — restore next on this tree.

### Open / next
1. Confirm Cursor is opened on Proton `ppc-homebase`.
2. `npm run dev` from Proton → soak **0.12.34**.
3. Restore Add content + Done-card wash; deploy when asked.

---

## 2026-08-21 — Campaign dropdown above Pipeline notes (Cursor)

### Local
- Branch: `cursor/calendar-clear-miro-nav-8504`
- Marketing **`0.12.34`** (not deployed; includes pending **0.12.33** Unscheduled drop)

### What
1. Schedule panel: **Campaign** is a plain dropdown (anchor list) above
   **Pipeline notes** — no collapsible Campaign section, no “Campaign anchor”
   sub-label.
2. Same `anchorId` field / save path as before.

### How to use
1. Hard-refresh `/marketing` on `:8787`.
2. Open a calendar card — Campaign sits under Scheduled content, above Pipeline notes.

### Open / next
1. Soak with Unscheduled drop (**0.12.33**) + this layout; deploy when asked.

---

## 2026-08-21 — Drag calendar cards to Unscheduled (Cursor)

### Local
- Branch: `cursor/calendar-clear-miro-nav-8504`
- Marketing **`0.12.33`** (not deployed)

### What
1. Calendar cards can be dragged into the **Unscheduled** queue — clears
   publish date, keeps content / Need, marks `slotMoved` so quotas won’t wipe it.
2. Drop target highlight on Unscheduled; expands if collapsed. Lead-up day is
   vacated when a linked card leaves a date.

### How to use
1. Hard-refresh `/marketing` (local `:8787` or deploy first).
2. Drag a day card onto **Unscheduled** — toast + card appears in the queue.
3. Drag back onto a day to re-date.

### Open / next
1. Soak on `:8787`; deploy when asked (`npx wrangler deploy`).
2. Live still **0.12.32** until deploy.

---

## 2026-08-21 — Deploy Marketing 0.12.32 (Cursor)

### Live
- Version ID: `dc399d01-c872-4f45-9b8f-5af434319cac`
- Marketing **`0.12.32`** — uploaded `/marketing.html`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
1. Ideas: grab a card moves **that card** (Space still pans over cards)
2. No more auto-pack on load/delete/Prepare — positions stick
3. Drag grows canvas + edge-pans; **Reshuffle** packs on demand

### Open / next
1. Hard-refresh Marketing and confirm one card can be dragged and stays after reload.

---

## 2026-08-21 — Ideas board: move cards individually (Cursor)

### Local
- Branch: `cursor/calendar-clear-miro-nav-8504`
- Marketing **`0.12.32`** (deployed same day)

### What
1. Grabbing a card always moves **that card** (Hand no longer steals the drag;
   hold Space to pan over cards).
2. Stopped auto-packing on load / delete / Prepare — layouts were being
   restacked whenever cards looked “sparse”, so individual placement never stuck.
3. Drag is no longer clamped to the tiny viewport plane; the canvas grows and
   the view edge-pans so you can place a card anywhere. **Reshuffle** still
   packs on demand.

### How to use
1. Hard-refresh live `/marketing` (or local `:8787`).
2. Drag one Ideas card away from the cluster; reload — it should stay put.

### Open / next
1. Soak live **0.12.32**.

---

## 2026-08-17 — Delete leftover ppc-planner-worker folder (Cursor)

### What
- Removed stale local copy `…/Press Play Collective/ppc-planner-worker` (no `.git`; leftover from the 31 Jul rename).
- Live worker was already `ppc-homebase` only — old `ppc-planner` URL still 404.
- Left `ppc-homebase` and `personal-planner-worker` untouched.

### Open / next
1. Hard-refresh Task Board + Planner. Delete Ode to Sirens once more — should stay gone on both.

---

## 2026-08-13 — Deploy Task Board 1.10.7 + Planner 2.10.10 (Cursor)

### Live
- Version ID: `72201271-a9e5-4dbb-869e-db985bef7107`
- Uploaded `/kanban.html` + `/planner.html` + `/js/ppc-homebase.js` (Worker included)
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/kanban → **`v1.10.7`**
- Planner **`2.10.10`**. Marketing unchanged **`0.12.31`**.

### What shipped
1. Delete Task Board card also deletes linked Annual Planner event (Archive restores both)
2. Ghost remirror blocked via `hiddenEventIds`
3. Add card at top of columns

### Open / next
1. Hard-refresh Task Board + Planner. Delete Ode to Sirens once more — should stay gone on both.

---

## 2026-08-13 — Ghost Task Board card + Add card at top (Cursor)

### What
- **Ode to Sirens** kept coming back after delete: Annual Planner remirrors any dated timeline event onto the Task Board. Delete now records `hiddenEventIds` so that event stays on the calendar but is not recreated as a card. Worker `/api/kanban/patch` rejects remirror upserts for hidden ids. Archive recover clears the hide.
- **Add card** moved to the **top** of each Task Board column (was at the bottom).
- Versions: Task Board **`1.10.6`** · Planner **`2.10.10`**. Local only — not deployed.

### How to use
1. Hard-refresh `/kanban` (and `/planner` if that tab is open).
2. Delete **Ode to Sirens** once more — it should stay gone. Calendar copy is untouched.
3. Recover from Settings → Archive if you want the Task Board card back.

### Open / next
1. Soak on `:8787`; deploy when asked (`npx wrangler deploy` — needs Worker + kanban + planner).
2. Live still Marketing **0.12.31** / Task Board **1.10.5** until deploy.

---

## 2026-08-08 — EOD handoff (Cursor)

### Live
- Marketing: https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.31`**
- Version ID: `915b1c4e-c3e3-41bf-81b4-29d5fd2bc254`
- Branch: `cursor/calendar-clear-miro-nav-8504` (pushed @ `7249f7b`)
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### Shipped (live)
1. Restored tip after 0.12.13 rollback (**0.12.29**)
2. Make band → open calendar card; mobile exec image scroll fix; scheduled-photo lightbox; subtler calendar × (**0.12.30**)
3. Settings → **Card types** add / rename / remove (**0.12.31**)

### Open / next
1. Soak **0.12.31**: Card types in Settings; Make click; lightbox; mobile panel scroll
2. Optional: `CLOUDFLARE_API_TOKEN` in Cursor cloud secrets so agents can deploy
3. PR #11 ready for review/merge when soak passes
4. Untracked local junk (dumps / `_ux-review` / edit-conflict html) — do not commit

---

## 2026-08-07 — Deploy Marketing 0.12.31 (Cursor)

### Live
- Version ID: `915b1c4e-c3e3-41bf-81b4-29d5fd2bc254` — Marketing **`0.12.31`**
- Branch: `cursor/calendar-clear-miro-nav-8504`
- Uploaded `/marketing.html` + `/js/ppc-homebase.js`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing
- Curl confirmed `APP_VERSION = '0.12.31'` (js `?v=9`)

### What shipped
- Settings → **Card types** (add / rename / remove)
- Make band → open calendar card; mobile image scroll fix; photo lightbox;
  subtler calendar × (from 0.12.30)

---

## 2026-08-07 — Settings: manage card types (Cursor)

### What
- Marketing **`0.12.31`** (local — not deployed) on `cursor/calendar-clear-miro-nav-8504`:
  - Settings → **Card types**: add / rename / remove formats per pillar
    (IG Post, Reel, Campaign, …).
  - Built-in renames via `formatLabels`; removals soft-delete via
    `removedFormats` (cards reassigned). Customs update/delete in
    `customFormats`.
  - Also includes pending **0.12.30**: Make click, mobile image scroll,
    photo lightbox, subtler calendar ×.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-07 — Make click + mobile image + photo lightbox + subtle × (Cursor)

### What
- Marketing **`0.12.30`** (local — not deployed) on `cursor/calendar-clear-miro-nav-8504`:
  1. **Make** band items open the linked calendar card (jump to publish day when set).
  2. Mobile exec panel: image no longer sticky while scrolling (desktop side-by-side still sticky).
  3. Scheduled-content thumb opens a photo lightbox (Esc / backdrop / ×).
  4. Calendar card × is quieter — transparent, format-tone colour, low opacity.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-07 — Deploy Marketing 0.12.29 (Cursor)

### Live
- Version ID: `8ee45c91-ea6a-4400-9806-3217d0df8932` — Marketing **`0.12.29`**
- Branch: `cursor/calendar-clear-miro-nav-8504`
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing
- Curl confirmed `APP_VERSION = '0.12.29'` on live.

### What shipped
- Restored full tip after accidental live rollback to 0.12.13: Types filter,
  card wash, Miro nav, Change/Clear, multi-assignee, Ideas width gutters
  (same as 0.12.28 + version bump).

### Open / next
1. Optional: add `CLOUDFLARE_API_TOKEN` to Cursor cloud secrets so agents can deploy

---

## 2026-08-07 — Live rollback found; redeploy 0.12.29 (Cursor)

### Problem
- Live was serving **`v0.12.13`** (pipeline-notes era), not **0.12.28**.
  Types filter, darker card wash, and Ideas Miro/nav features looked “missing”
  because an older Worker asset was back on production.
- Cloud agent still has **no** `CLOUDFLARE_API_TOKEN` — cannot deploy from VM
  even when the user is on PC. Deploy must run on a machine with wrangler auth
  (PC/Mac terminal) or after adding the token to the Cursor cloud env secrets.

### Fix ready
- Branch `cursor/calendar-clear-miro-nav-8504` bumped to Marketing **`0.12.29`**
  (same code as 0.12.28 + version bump so wrangler uploads a new asset).
- That tip already includes Types filter, card wash, Miro nav, Change/Clear,
  multi-assignee, Ideas width gutters.

### Deploy on PC (has wrangler login)
```bash
cd /path/to/ppc-homebase   # or fresh clone
git fetch origin
git checkout cursor/calendar-clear-miro-nav-8504
git pull origin cursor/calendar-clear-miro-nav-8504
grep APP_VERSION public/marketing.html   # expect 0.12.29
npx wrangler deploy
```
Then hard-refresh live and confirm footer **v0.12.29**.

### Open / next
1. PC deploy 0.12.29; curl/confirm live
2. Optional: add `CLOUDFLARE_API_TOKEN` to Cursor cloud secrets so agents can deploy

---

## 2026-08-06 — EOD handoff (Cursor)

### Live
- Marketing: https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.28`**
- Version ID `7141ef8e-606c-48f2-b5b7-b06f9eb1211f`
- Branch: `cursor/calendar-clear-miro-nav-8504` (base: `cursor/ideas-pipeline-ux-af1c`)
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### Shipped today (live)
1. Calendar **Change content** + **Clear content** + always-visible ×
2. Ideas Miro nav — Select/Hand (V/H), Space-drag, −/%/+/Fit, trackpad modes
3. Reshuffle fills viewport at 1:1; viewport-sized canvas (not 8000px)
4. **Multi-assignee** on calendar cards (`assignees[]`, tick picker, footer `A, B +N`)
5. **0.12.28** — Ideas height restored (380px default); board **narrowed width**
   with side gutters (`.mood-board-wrap` ~920px max, 72px total margin) so
   trackpad scroll reaches pipeline below

### Deploy (Mac only — no CF token on cloud VM)
```bash
cd ~/ppc-homebase-deploy
git checkout cursor/calendar-clear-miro-nav-8504 && git pull
npx wrangler deploy
```

### Open / next session
1. Soak **0.12.28** on real board: pipeline scroll from side margins; Ideas height OK?
2. Tune gutter width if still too tight (`calc(100% - 120px)` or smaller max-width)
3. PR #11 ready for review/merge when soak passes

---

## 2026-08-06 — Live 0.12.28 deploy confirmed (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.28`**
  (curl confirmed).
- Mac fresh clone `~/ppc-homebase-deploy` on `cursor/calendar-clear-miro-nav-8504`
  uploaded `marketing.html` (1 new asset).
- Version ID `7141ef8e-606c-48f2-b5b7-b06f9eb1211f`
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### Shipped on live
1. Ideas height restored to **380px** default (reverts 0.12.26 shrink)
2. Ideas board **narrower width** with side gutters for pipeline scroll

### Open / next
1. Soak: scroll pipeline from margins beside Ideas board; confirm height feels right

---

## 2026-08-06 — Ideas board width gutters 0.12.28 (Cursor)

### Branch
- `cursor/calendar-clear-miro-nav-8504` — Marketing **`0.12.28`**
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### What
1. **Reverted** 0.12.26 height shrink — default Ideas height back to **380px**
   (MOOD_H_MIN 220, MOOD_H_MAX 900).
2. **Narrower Ideas board width** — `.mood-board-wrap` centers the viewport +
   resize gutter at `min(920px, calc(100% - 72px))` so **side gutters** let
   trackpad scroll reach the pipeline below without panning the canvas.

### Open / next
1. ~~Mac deploy `0.12.28`~~ — live confirmed
2. Soak: scroll down pipeline from left/right margins beside Ideas board

---

## 2026-08-06 — Live 0.12.27 deploy confirmed (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.27`**
  (curl confirmed).
- Mac fresh clone `~/ppc-homebase-deploy` on `cursor/calendar-clear-miro-nav-8504`
  uploaded `marketing.html` (1 new asset).
- Version ID `54aae7a6-9200-4ede-8c3d-b8d54110f04e`
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### Shipped on live (this branch stack)
1. Calendar **Change content** + **Clear content** + always-visible ×
2. Ideas Miro nav (Select/Hand, Space-drag, −/%/+/Fit)
3. Reshuffle fills viewport; shorter Ideas board height
4. **Multi-assignee** on calendar (`assignees[]` + tick picker)

### Open / next
1. Soak multi-assignee + reshuffle on live board with real data.

---

## 2026-08-06 — Multi-assignee on Marketing calendar 0.12.27 (Cursor)

### Branch
- `cursor/calendar-clear-miro-nav-8504` — Marketing **`0.12.27`**
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### What
- Schedule cards: **`assignees[]`** (migrates legacy single `assignee`)
- Panel **Assignees** uses Task Board-style multi-tick picker (+ add/rename)
- Calendar footer shows `Name, Name` or `A, B +N`
- Task Board already had multi-assignee; Annual Planner has no assignee field

### Open / next
1. Mac deploy `0.12.27`
2. Smoke: assign 2+ people on a filled calendar Need

---

## 2026-08-06 — Ideas reshuffle + shorter board 0.12.26 (Cursor)

### Branch
- `cursor/calendar-clear-miro-nav-8504` — Marketing **`0.12.26`**
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### What
1. **Reshuffle** fills the visible Ideas viewport (adaptive columns + tighter
   gaps when crowded) instead of a small corner cluster; view resets to 1:1.
2. Ideas canvas plane is **viewport-sized** (not 8000px wide).
3. Default/max Ideas board height lowered (~34% / 48% viewport) so Preparation
   is reachable below without the Ideas section dominating the screen.

### Open / next
1. Mac deploy `0.12.26` from fresh clone on this branch.
2. Soak reshuffle with ~27 cards; drag resize gutter if height still tight.

---

## 2026-08-06 — Live 0.12.25 deploy confirmed (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.25`**
  (curl confirmed).
- Mac fresh clone `~/ppc-homebase-deploy` on `cursor/calendar-clear-miro-nav-8504`
  uploaded `marketing.html` (1 new asset).
- Version ID `c051a0d7-5358-467f-8f63-75980e0c4253`
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### Shipped on live
1. Calendar **Change content** + **Clear content** in Scheduled content block;
   always-visible card ×
2. Ideas Miro-standard nav: Select/Hand, Space-drag, trackpad/mouse modes,
   bottom −/%/+/Fit

### Open / next
1. Soak Clear/Change + Ideas nav on live board with real data.
2. Optional: add CF token to cloud env so agents can deploy.

---

## 2026-08-06 — Calendar Clear/Change + Miro Ideas nav 0.12.25 (Cursor)

### Branch
- `cursor/calendar-clear-miro-nav-8504` (from `cursor/ideas-pipeline-ux-af1c`)
- Marketing **`0.12.25`**
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/11

### What
1. Calendar filled Needs: **Change content** + **Clear content** in Scheduled
   content block (not footer-only). Card × always visible.
2. Change opens pipeline picker on filled cards; picking replaces the link.
3. Ideas canvas Miro-standard nav: Select/Hand (V/H), Space-drag pan,
   trackpad two-finger pan / pinch zoom, mouse wheel zoom + right-drag pan,
   bottom-right − / % / + / Fit, Trackpad|Mouse toggle, session persist.

### Soak
- Local `npx wrangler dev` → http://127.0.0.1:8787/marketing serves **0.12.25**
  with Change/Clear controls + mood nav chrome present in HTML.

### Open / next
1. Mac deploy after review (cloud still has no CF token).
2. Confirm Clear/Change + Ideas nav on live board with real data.

---

## 2026-08-06 — Live 0.12.24 + EOD (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing → **`v0.12.24`**
  (curl confirmed).
- Deployed from Mac fresh clone `~/ppc-homebase-deploy` on branch
  `cursor/ideas-pipeline-ux-af1c` (wrangler uploaded `marketing.html`).
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/10

### Shipped on live
1. Ideas schedule badge (Scheduled/Prep/Exec/Review · date) + jump to calendar
2. Linked ideas stay on Ideas through Prep; restore refs from `sourceIdeaId`
3. Clear content on calendar (× + panel) → empty Need
4. Ideas canvas: two-finger pan, pinch/Ctrl zoom; **Reshuffle** + **Fit**

### Deploy lesson (keep)
- Stale `~/ppc-homebase` redeployed old assets (“No updated asset files”).
- Prefer `~/ppc-homebase-deploy` (or re-clone) for Marketing deploys until that
  clone is reset to track this branch.
- Cloud VM still has **no** `CLOUDFLARE_API_TOKEN` — deploys stay Mac/PC.

### Open / next
1. Soak badge / clear / reshuffle on live board with real data.
2. Optional: add CF token to cloud env; reset or retire stale `~/ppc-homebase`.

---

## 2026-08-06 — Live deploy confirmed 0.12.24 (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing
- Marketing **`0.12.24`** — Mac fresh-clone (`~/ppc-homebase-deploy`) uploaded
  `marketing.html` (`Found 1 new or modified static asset`).
- Edge may briefly flip old/new during propagation; hard-refresh until
  header shows **v0.12.24**.

### Shipped
1. Ideas schedule badge + jump to calendar
2. Keep linked ideas through Prep; restore refs from `sourceIdeaId`
3. Clear content on calendar (× + panel)
4. Trackpad pan/pinch-zoom; Reshuffle + Fit

### Lesson
- Stale `~/ppc-homebase` kept redeploying 0.12.21 (“No updated asset files”).
- Fresh clone of `cursor/ideas-pipeline-ux-af1c` fixed it.

---

## 2026-08-06 — Deploy force bump 0.12.24 (Cursor)

### Live
- Still **`0.12.21`**. Mac deploys reported “No updated asset files” —
  local tree was still old HTML. Bumped to **`0.12.24`** so asset hash
  must change once the right branch is used.

### Deploy (Mac — fresh clone, foolproof)
```bash
cd ~
rm -rf ~/ppc-homebase-deploy
git clone https://github.com/jarvis-tuttlebee/ppc-homebase.git ppc-homebase-deploy
cd ~/ppc-homebase-deploy
git checkout cursor/ideas-pipeline-ux-af1c
grep APP_VERSION public/marketing.html   # MUST show 0.12.24
npx wrangler deploy
```
Hard-refresh live → expect **v0.12.24**. Wrangler must upload assets
(not “No updated asset files”).

### PR
- https://github.com/jarvis-tuttlebee/ppc-homebase/pull/10

---

## 2026-08-06 — EOD (Cursor) — deploy blocked, ready on Mac

### Live
- Still **`0.12.21`** — cloud VM has **no** `CLOUDFLARE_API_TOKEN` / wrangler
  login, so deploy could not run from this agent.

### Ready to ship
- Branch: **`cursor/ideas-pipeline-ux-af1c`**
- Marketing **`0.12.24`** (was 0.12.23; bump to force asset upload)
- PR: https://github.com/jarvis-tuttlebee/ppc-homebase/pull/10
- Local soak OK: schedule badge on Ideas, Clear content, Reshuffle/Fit,
  trackpad pan/zoom.

### Open / next
1. Mac fresh-clone deploy of `0.12.24` (see entry above).
2. Optional: add `CLOUDFLARE_API_TOKEN` to cloud env so agents can deploy.
3. After deploy: confirm badge / clear / reshuffle on live board.

---

## 2026-08-06 — Ideas ↔ calendar pipeline UX 0.12.23 (Cursor)

### Branch
- `cursor/ideas-pipeline-ux-af1c` — Marketing **`0.12.23`** (soaked locally).

### What
1. Ideas cards show a **Scheduled / Prep / Exec / Review · date** badge when
   linked to a calendar Need; click jumps to that calendar card.
2. Linked ideas **stay on Ideas** when Prepared (badge tracks pipeline stage).
   Older boards: missing idea refs restored from `sourceIdeaId`.
3. Calendar filled cards: **× / Clear content** unlinks Ideas/pipeline and
   leaves an empty Need (slot/date/format kept). Panel has Clear content too.
4. Ideas canvas Mac trackpad: two-finger scroll pans; pinch/Ctrl zooms.
   **Reshuffle** + **Fit** tools on the mood board.

### Soak
- Local: `npm run dev` → http://127.0.0.1:8787/marketing — verified.
- Deploy blocked in cloud (no CF token); Mac deploy pending.

---

## 2026-08-06 — Live deploy confirmed 0.12.21 (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev/marketing
- Marketing **`0.12.21`** confirmed via curl (browser may still show old
  **0.11.82** until hard-refresh).
- Deployed from Mac clone of `cursor/deploy-all-af1c`.

### Shipped
1. Calendar card colour wash
2. Types dropdown + categories + colour chips
3. Keep Ideas when linking to calendar

### Env note
- Cloud VM still has **no** `CLOUDFLARE_API_TOKEN` (user skipped). Local
  `wrangler dev` is enough for soak; deploys stay Mac/PC.
- `AGENTS.md` + `package.json` (wrangler) added on this branch for cloud setup.

### Open / next
1. Hard-refresh live if the tab still shows v0.11.82.
2. Soak Types filter + idea-link on live with real board data.

---

## 2026-08-06 — Deploy pack 0.12.21 (Cursor)

### Live
- First Mac deploy of the clone uploaded Worker but **assets unchanged** —
  live still served Marketing **0.11.82** (old). Likely wrong branch / stale
  tree on first `npx wrangler deploy`.
- Version ID from that deploy: `f1b2e987-ec47-422b-a90c-a57a77421dad`
- **Redeploy needed** from `cursor/deploy-all-af1c` at **`0.12.21`** so
  `marketing.html` actually uploads. Confirm live shows **v0.12.21**.

### What (same pack as 0.12.20)
1. Calendar card colour wash
2. Types dropdown + categories + colour chips
3. Keep Ideas when linking to calendar

### Deploy (Mac clone)
```bash
cd ~/ppc-homebase
git fetch origin
git checkout cursor/deploy-all-af1c
git pull origin cursor/deploy-all-af1c
grep APP_VERSION public/marketing.html   # expect 0.12.21
npx wrangler deploy
```

---

## 2026-08-06 — Deploy pack 0.12.20 (Cursor)

### What
- Marketing **`0.12.20`** consolidates for deploy:
  1. Calendar card colour wash (was 0.12.14)
  2. Types dropdown + pillar categories + colour chips (was 0.12.16–0.12.18)
  3. Keep Ideas when linking to calendar (was 0.12.19)
- Branch: `cursor/deploy-all-af1c`.

### Deploy
- **Blocked in cloud VM** — no `CLOUDFLARE_API_TOKEN` / wrangler login.
- Once token is set: `npx wrangler deploy` from this branch.
- Or from Mac: pull `cursor/deploy-all-af1c`, then `npx wrangler deploy`.
- Hard-refresh live `/marketing` — expect **v0.12.20**.

### Open / next
1. Add Cloudflare API token (Workers edit) to the cloud env, or deploy from Mac.
2. Confirm live v0.12.20.

---

## 2026-08-06 — Types colour chips (Cursor)

### What
- Marketing **`0.12.18`**: Types filter drops the tickboxes — each type (and
  pillar category) is a colour-wash chip matching the calendar. Click the chip
  to toggle; off = muted / struck. Categories still expand for individuals.
- Branch: `cursor/calendar-type-filter-af1c`.

### Deploy
- Soak on `:8787`. Deploy only when asked.
- Hard-refresh `/marketing` — expect **v0.12.18**.

### Open / next
1. Soak: too loud? dial wash down; too quiet? bump.
2. Deploy when happy.

---

## 2026-08-06 — Types filter categories (Cursor)

### What
- Marketing **`0.12.17`**: Types dropdown groups formats into expandable
  pillars (Organic / Email / Ads / Website…). Category checkbox turns a whole
  chunk on/off (mixed = −); expand to toggle individual types. Organic expands
  by default.
- Branch: `cursor/calendar-type-filter-af1c`.

### Deploy
- Soak on `:8787`. Deploy only when asked.
- Hard-refresh `/marketing` — expect **v0.12.17**.

### Open / next
1. Soak category collapse + bulk toggle vs individual.
2. Deploy when happy.

---

## 2026-08-06 — Calendar type filter dropdown (Cursor)

### What
- Marketing **`0.12.16`**: Types filter is a **dropdown** next to Week/Month
  (was a full chip bar — too tall). Button shows `Types` or
  `Types · N hidden`; menu has checkboxes + Show all. Same filter behaviour
  and `localStorage` key as 0.12.15.
- Branch: `cursor/calendar-type-filter-af1c`.

### Deploy
- Soak on `:8787`. Deploy only when asked.
- Hard-refresh `/marketing` — expect **v0.12.16** and a Types button in the
  calendar nav (not a chip row).

### Open / next
1. Soak dropdown open/close + filter toggles on a busy month.
2. Deploy when happy.

---

## 2026-08-06 — Calendar type filter (Cursor)

### What
- Marketing **`0.12.15`**: **Types** filter bar under Week/Month — toggle chips
  for each card format (IG Post, Story, Reel, Pinterest, TikTok, Email, Ads,
  Website, …). Off types are hidden on the calendar, prep strip, and
  Unscheduled queue. Preference persists in `localStorage`
  (`ppc-marketing-hidden-formats`). **Show all** resets.
- Branch: `cursor/calendar-type-filter-af1c` (stacks on colour-wash `0.12.14`).

### Deploy
- Soak on `:8787`. Deploy only when asked.
- Hard-refresh `/marketing` — expect **v0.12.15** and Types chips under the nav.

### Open / next
1. Soak: toggle a few types on a busy month; confirm Show all.
2. Deploy when happy (with or after the 0.12.14 wash PR).

---

## 2026-08-06 — Calendar card colour wash (Cursor)

### What
- Marketing **`0.12.14`**: calendar slots use a stronger format wash
  (`hexWash` **0.24**, was **0.12**) and a **4px** left accent bar (was 3px)
  so format colours read more distinctly when you step back — richer than
  before, still short of Google Calendar solid fills.
- Branch: `cursor/calendar-card-distinct-wash-af1c`.

### Deploy
- Local soak on `:8787` first. Deploy only when asked
  (`npx wrangler deploy` from Mac — VM still has no CF token).
- Hard-refresh `/marketing` — expect **v0.12.14** and clearer card fills.

### Open / next
1. Soak on a busy month view; tune alpha if still blendy or too loud.
2. Deploy when happy.

---

## 2026-08-05 — Pipeline notes under Scheduled content (Cursor)

### What
- Marketing **`0.12.13`**: **Pipeline notes** sits directly under **Scheduled
  content** on calendar schedule cards (above Status / Assignee / Prep by and
  Post details / Campaign). Bumped past live’s mismatched `0.12.12` label so
  deploy is easy to verify.
- Branch: `cursor/pipeline-notes-under-scheduled-9030` (PR #4).

### Deploy
- Cloud VM still has no `CLOUDFLARE_API_TOKEN`.
- From Mac: pull this branch, then `npx wrangler deploy`.
- Hard-refresh `/marketing` — expect **v0.12.13** and Pipeline notes under
  Scheduled content.

### Open / next
1. Deploy from Mac (or add CF API token for cloud agents).
2. Confirm order on a filled calendar card panel.

---

## 2026-08-04 — Add Ideas back to picker + single-use links (Cursor)

### What
- Marketing **`0.12.11`** (local preview — not deployed): calendar
  **Choose from Pipeline** now includes **Content Ideas** as well as
  Preparation / Execution / Review, and linked pipeline cards are now
  **single-use** so once a pipeline card is assigned to a calendar date it is
  hidden from other calendar pickers.

### Open / next
1. Deploy when asked.

---

## 2026-08-04 — Center pipeline calendar pill (Cursor)

### What
- Marketing **`0.12.10`** (local preview — not deployed): centered the Pipeline
  footer **Go to Calendar** pill instead of right-aligning it.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-04 — Pipeline-linked calendar fill (Cursor)

### What
- Marketing **`0.12.9`** (local preview — not deployed): schedule Need cards now
  **Choose from Pipeline** instead of Ideas-only. Choosing a Preparation /
  Execution / Review card links that pipeline card to the calendar slot, mirrors
  its current details into the slot, keeps the link through stage moves, and the
  final Review → Schedule handoff fills that exact linked calendar card.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-04 — Pipeline backflow + calendar jump (Cursor)

### What
- Marketing **`0.12.8`** (local preview — not deployed): added rich-text toolbar
  to Execution **Requirements** (bold / italic / underline / bullets / clear),
  added a **Go to Calendar** button at the bottom of Pipeline, and added
  backward moves **Execution → Preparation** and **Review → Execution** so
  cards can step back without losing entered details.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-04 — Deploy Marketing 0.12.7 + R2 live (Cursor)

### Live
- Version ID: `be558d6d-2f8e-4b59-a6a2-168d3b62d30c` — Marketing **`0.12.7`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
- **0.12.6 cleanup**: Split view removed; Today/Needs strip removed (7-day Need
  logic + digest toast kept); Review→Schedule media Need fix; Home `Marketing`
  label; Planner shared date picker.
- **0.12.7 R2**: `POST/GET /api/marketing/media` now stores new Marketing image
  uploads in R2 bucket `ppc-homebase-media` via `MEDIA_BUCKET`, and saves
  `/api/marketing/media/...` URLs on the board instead of fresh base64 payloads.
- Existing base64 images still render, so old cards do not need migration
  before the board remains usable.

---

## 2026-08-04 — Marketing cleanup pass (Cursor)

### What
- Marketing **`0.12.6`** (local preview — not deployed): removed **Split** view
  and the visible Today/Needs strip; kept the 7-day Need model and reminder
  toast. Also fixed media/link Need detection, aligned Home’s Marketing label,
  and moved Planner’s panel date onto the shared picker.

### Note
- R2 is still **not** implemented; Marketing images still live in KV/local
  board payloads. Interim rule remains: prefer Drive links over heavy dropped
  photos.

---

## 2026-08-04 — Local preview backup from live (Cursor)

### Backup
- Pulled live `/api/marketing` → `_backup-marketing-live.json` (rev **278**)
- Seeded local `:8787` with `?force=1` (local rev **30** after write)
- Board: **73** schedule, **22** ideas, anchors: Ode to Sirens, Fremantle Design
  Week, Exploration In Denim, World Building
- Summary: `_backup-summary.json` (untracked)

---

## 2026-08-04 — Deploy Marketing 0.12.5 (Cursor)

### Live
- Version ID: `a0cbead9-00e1-4082-99cd-249d715b2201` — Marketing **`0.12.5`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
- Fill from Ideas on empty Needs (in-panel picker → Prep; idea archived).

---

## 2026-08-04 — Fill from Ideas (Cursor)

### What
- Marketing **`0.12.5`**: empty Need panel **Fill from Ideas** opens an in-panel
  picker (no Pipeline jump). Picking an idea merges into the Need via
  `fillEmptyNeedSlot` (keeps id/day/format), status **Prep**, archives + removes
  the idea. Discover still hides the control. **Deployed.**

### Open / next
1. Soft-pedal Pipeline; R2 for images; Need/Today threshold soak.
2. Leave local dumps / conflict HTML untracked.

---

## 2026-08-04 — End of day (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev — Marketing **`0.12.4`**
  (Version ID `2b3f8ead-cc40-4b2c-8f1e-451e5d5561ea`)
- Branch `cursor/cloud-agent-1785725967651-xf056` pushed (`7c5af8c`)

### Shipped today
- Busy-ease Need model: Need chip only ≤7 days out or unscheduled; far slots
  stay full-strength (volume visible); no planned-collapse
- Today strip (Make / Post / Needs due — Needs due jumps + flashes, no panel)
- Hide posted (week); “Remind me 2 days before”; session digest toast
- Earlier today (0.12.1): prep-by Make band + schedule panel trust UX

### Open / next
1. Team soak on Need window + Today strip; tweak 7-day threshold if needed
2. Next pass: one-tap fill, Ideas→Need, soft-pedal Pipeline, R2 for images
3. Leave local dumps / conflict HTML untracked (do not commit)
4. Prefer Drive links over heavy dropped photos

---

## 2026-08-04 — Deploy Marketing 0.12.4 (Cursor)

### Live
- Version ID: `2b3f8ead-cc40-4b2c-8f1e-451e5d5561ea` — Marketing **`0.12.4`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
- Need model (chip ≤7d / unscheduled); Today strip; Hide posted (week);
  prep “Remind me 2 days before”; digest toast; no planned-collapse;
  Needs due jumps without opening a panel.

---

## 2026-08-04 — Drop planned collapse (Cursor)

### What
- Marketing **`0.12.4`** (local): removed “N planned · expand” — all planned
  slots stay visible. Need chip still ≤7 days / unscheduled only.

---

## 2026-08-04 — Ease pack tweaks (Cursor)

### What
- Marketing **`0.12.3`** (local): Needs due jumps + flashes nearest Need (no
  panel); planned slots full-strength again (no fade); collapse row styled like
  Homebase card-pill. Need chip still only ≤7 days / unscheduled.

### Open / next
1. Soak on `:8787`; deploy when asked.

---

## 2026-08-04 — Need model + busy-ease pack (Cursor)

### What
- Marketing **`0.12.2`** (local preview — not deployed): quiet Need until ≤7 days
  (or unscheduled); collapse far placeholders; Today strip; Hide posted (week);
  “Remind me 2 days before”; once-per-session digest toast.
- Pipeline smoke (local): Ideas→Prep→Exec→Review→Schedule functions OK;
  consumes idea; fills empty Need; UI still uses armed Save per stage.
  Local board idea count may be 21 after smoke (one idea consumed).

### Open / next
1. Soak on `:8787` — confirm quiet/collapse/Today/Hide posted/prep checkbox.
2. Deploy when asked.
3. Next pass: one-tap fill, Ideas→Need, soft-pedal Pipeline, R2.

---

## 2026-08-04 — Marketing system review (Cursor)

### What
- Live **0.12.1** walkthrough (Split / Calendar month / Pipeline / schedule
  panel / Ideas). No code deploy.
- Board reality: ~85 schedule (mostly empty Needs), 22 ideas, pipeline Prep/
  Exec empty, Make prep-by on 2 cards. Full write-up in chat.

### Open / next
1. If pursuing ease-for-busy: Today/Make digest + collapse empty Needs first.

---

## 2026-08-04 — End of day (Cursor)

### Live
- https://ppc-homebase.pressplaycollective.workers.dev — Marketing **`0.12.1`**
  (Version ID `2da01139-1e4e-4fc3-8bd1-47331493dc86`)
- Branch `cursor/cloud-agent-1785725967651-xf056` pushed (`66da06e`)

### Shipped today
- Prep-by (manual only) + sage **Make** band (drag / clear, not a second card)
- Prep date picker outlines publish day; Prep above Publish in panel
- Schedule panel trust pass: Status/Assignee/dates/Link first; sticky Save;
  Post details / Campaign / Pipeline notes collapsed; Pipeline notes editable
- Earlier: Discover event delete (`0.11.87`), Link label, Tags chips

### Open / next
1. Team soak on Make band + panel layout; tweak if friction remains
2. Optional: Settings UI for snapshot restore; R2 for images
3. Leave local dumps / conflict HTML untracked (do not commit)

---

## 2026-08-04 — Deploy schedule panel UX (Cursor)

### Live
- Version ID: `2da01139-1e4e-4fc3-8bd1-47331493dc86` — Marketing **`0.12.1`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
- Schedule panel reorder + sticky footer; collapsible Post details / Campaign /
  Pipeline notes; editable Pipeline notes.

---

## 2026-08-04 — Editable Pipeline notes on schedule (Cursor)

### What
- Marketing **`0.12.1`**: **Pipeline notes** on the schedule panel are editable
  (idea, plan, requirements, products, location, shoot date, outcome, tweaks)
  and save with the card. **Deployed.**

---

## 2026-08-04 — Schedule panel trust UX (Cursor)

### What
- Marketing **`0.12.0`**: Schedule panel reordered for less scroll — Status +
  Assignee + dates + Link first; Post details / Campaign / Pipeline notes
  collapsed. Sticky Close/Save footer. Post details auto-opens when caption,
  tags, or music exist. Preview only.

---

## 2026-08-04 — Collapsible post details (Cursor)

### What
- Marketing **`0.11.99`**: Schedule panel Caption / Tags / Music behind a
  **Post details** toggle (collapsed by default). Preview only.

---

## 2026-08-04 — Deploy prep-by Make UX (Cursor)

### Live
- Version ID: `ad142e54-f083-43ba-b894-30efeea94777` — Marketing **`0.11.98`**
- Hard-refresh https://ppc-homebase.pressplaycollective.workers.dev/marketing

### What shipped
- Prep-by manual only; Make band (sage dashed); prep above publish; release
  date outlined in prep picker; Make = drag + clear (no panel).

---

## 2026-08-04 — Make band: drag + clear only (Cursor)

### What
- Marketing **`0.11.98`**: Make reminders no longer open the schedule panel.
  Drag to move prep day; × clears prep-by. Pipeline → publish card unchanged.
  **Deployed.**

---

## 2026-08-04 — Prep above publish + release outline (Cursor)

### What
- Marketing **`0.11.97`**: Schedule panel — **Prep by** above **Publish date**.
- Prep date picker outlines the **publish/release** day (not today); opens on
  that month when prep is blank. Shared `ppc-select.js` `getOutlineDate`.
  Preview only.

---

## 2026-08-04 — Prep band softer sage, no hatch (Cursor)

### What
- Marketing **`0.11.96`**: Keep dashed **Make** band; drop diagonal stripes;
  soft sage wash (`#E7EFEC`) instead of slate. Preview only.

---

## 2026-08-04 — Prep as hatched Make band (Cursor)

### What
- Marketing **`0.11.95`**: prep reminders use a dashed slate hatch band
  (label **Make**) instead of sage mini-cards with format left bars.
  Preview only.

---

## 2026-08-04 — Prep-by manual only (Cursor)

### What
- Marketing **`0.11.94`**: no auto prep dates (publish − 2 days gone). Prep
  reminders only when you set **Prep by**. Auto-filled values cleared on load
  unless `prepByManual`. Preview only.

### Note
- Status: **Need** stays the default for empty placeholders only — not a hard
  lock on every card (user can set Prep / Execute / Scheduled / Posted).

---

## 2026-08-04 — Larger prep day reminders (Cursor)

### What
- Marketing **`0.11.93`**: prep is still a reminder (not a card), but a
  full-width day strip — “Make today” + title + “Posts …”. Preview only.

---

## 2026-08-04 — Prep as day reminder, not a card (Cursor)

### What
- Marketing **`0.11.92`**: dropped prep ghost cards (conflicted with Pipeline).
  Prep-by is a day **Make · …** cue + quiet “Make by …” on the publish card.
  Panel Prep by field kept. Preview only.

---

## 2026-08-04 — Softer prep card (no banner block) (Cursor)

### What
- Marketing **`0.11.91`**: dropped solid Preparation banner; dashed sage outline
  + larger muted “Preparation” kicker + format-coloured title. Preview only.

---

## 2026-08-04 — Prep card banner (Cursor)

### What
- Marketing **`0.11.90`**: prep cards get a solid sage **Preparation** banner
  across the top so they read clearly vs publish cards. Preview only.

---

## 2026-08-04 — Prep ghosts as full calendar cards (Cursor)

### What
- Marketing **`0.11.89`**: prep days show full **Prep** cards (shared sage
  background, dashed border, format-coloured title) instead of tiny cues.
  Drag prep card to change make-by; click opens the post. Preview only.

---

## 2026-08-04 — Local preview for prep-by (Cursor)

### Preview
- http://127.0.0.1:8787/marketing — seeded from live KV rev **263**
  (85 schedule, World Building + Ode + FDW + Exploration In Denim, 22 ideas)
- Code: Marketing **0.11.88** prep-by (not deployed yet)

---

## 2026-08-04 — Prep-by date on calendar (Cursor)

### What
- Marketing **`0.11.88`**: optional **Prep by** on schedule cards (default
  publish − 2 days for non-Discover; Discover blank until set).
- Card shows “Prep 4 Aug”; prep day gets a green **Prep · …** cue. Pipeline unchanged.

### Open / next
1. Deploy / hard-refresh — open an IG card, confirm Prep by; check cue on prep day.

---

## 2026-08-04 — Allow deleting events/cadences (Cursor)

### Live
- Version ID: `f0f2f68a-6dab-43b7-b16e-611cd803235b` — Marketing **`0.11.87`**
- Hard-refresh, delete Discover Flow again — should stay gone (Archive if needed).

### What
- “Cloud blocked a wipe” on Delete event: wipe-guard treated removing one
  cadence (Discover Flow) as catastrophic. Stale tabs already blocked by rev.
- Intentional event delete uses force overwrite; Worker no longer rejects
  single-event removals.

---

## 2026-08-04 — Link label + hashtag chips (Cursor)

### Live
- Version ID: `0087d2ae-3e2f-4ae7-9bcc-54764f2e8180` — Marketing **`0.11.86`**: field label **Link**; Tags chip
  editor (word + Enter, × remove, auto `#`).

---

## 2026-08-04 — Deployed 0.11.85 Drive placeholder (Cursor)

### Live
- Version ID: `ca03b2e0-b296-48c4-bdeb-0e6ef1cf25c9` — Marketing **`0.11.85`** (“Paste link…” placeholder)

---

## 2026-08-04 — Neutral Drive link placeholder (Cursor)

### What
- Marketing **`0.11.85`**: Drive/asset + review video URL placeholders are
  “Paste link…” (no Google Drive sample). Local only until deploy.

---

## 2026-08-04 — Deployed 0.11.84 (stale-tab + Discover card face) (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Version ID: `cca0fdce-e440-4e5b-a4c5-0f4c5b97f83b` — Marketing **`0.11.84`**
- Stale-tab rev reject + focus catch-up; Discover Drive pins show assignee/status

### Open / next
1. Hard-refresh `/marketing` — confirm **v0.11.84**; check a Posted Discover card face.

---

## 2026-08-04 — Discover cards show assignee/status (Cursor)

### What
- Pins with Drive/preview but empty caption still rendered as empty Needs
  (“View details” only) — assignee/Posted hidden. Not a Need-status removal.
- Marketing **`0.11.84`**: empty slot = no Drive/note/media; filled Discover
  cards show title, campaign, assignee, status.

### Open / next
1. Deploy with stale-tab fix (0.11.83 Worker+client) when asked.

---

## 2026-08-04 — Stale tabs refresh instead of overwriting (Cursor)

### What
- Remaining soft-LWW risk was **not** a Need-status issue. Stale tabs could
  save an older board over a newer one.
- Worker: reject `incomingRev < prevRev` with `revision_conflict`.
- Marketing **`0.11.83`**: on focus/visibility, if cloud rev is ahead → load
  latest (“Caught up with latest calendar”); stale save → refresh, don’t overwrite.
- Need status unchanged.

### Open / next
1. Deploy when asked — hard-refresh **v0.11.83**.
2. Smoke: two tabs — edit in A, focus B → B catches up; B cannot wipe A’s cards.

---

## 2026-08-04 — Deployed 0.11.82 + Worker snapshot fix (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Version ID: `0ad46798-b138-41e7-8c99-a8537d72a564`
- Marketing **`0.11.82`** + Worker light snapshots / legacy bag delete

### Open / next
1. Hard-refresh `/marketing` — confirm **v0.11.82**; create/save an event; leave tab and return.
2. Delete Obsidian conflict asset `marketing (# Edit conflict…)`.html from `public/` when tidy.

---

## 2026-08-04 — Local preview backup before deploy (Cursor)

### Backup
- Pulled live KV `marketing` (bypassed Worker 503) → `_backup-marketing-live.json`
- Seeded **local** PLANNER_KV; `wrangler dev` on `http://127.0.0.1:8787`
- Board: rev **191**, **67** schedule, **22** ideas, anchors: Discover Flow,
  Ode to Sirens, Fremantle Design Week, Exploration In Denim
- Note: no “World Building” title in cloud KV (may be browser-local only)

### Open / next
1. Confirm local `/marketing` looks right, then deploy Worker + 0.11.82 when asked.

---

## 2026-08-04 — World Building “deleted” = sync race + Worker OOM (Cursor)

### What actually happened
- Ode/FDW stayed; new **World Building** vanished in-tab, then came back on
  reopen. Not deleted — tab pulled older/failed cloud while localStorage kept it.
- Live `/api/marketing` **503 / error 1102**: snapshot bag stored up to 48 full
  boards with base64 images → Worker OOM.

### Fix (local — **deploy needed**)
- Worker: delete legacy fat `marketing-snapshots` without parsing; light
  snapshots (media stripped, max 5, separate keys); reject saves that drop anchors.
- Marketing **`0.11.82`**: dirty-guard + retry save on tab focus; sync-fail toast;
  prefer local when cloud down / fewer anchors. (Also keeps 0.11.81 no-jump.)

### Open / next
1. **Deploy** then hard-refresh — API 200 + **v0.11.82**.
2. Prefer Drive links over dropped photos (board still heavy).

---


## 2026-08-03 — EOD (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.80`** — Version ID `da843831-7c38-43c2-b968-e5616d2dc6d2`
- Board ~41 schedule / 2 anchors / 22 ideas (rev 64)

### Shipped today (high level)
- Wipe safeguards: Archive-first deletes, snapshots API, catastrophic thin
  overwrite reject; soft LWW for normal concurrent saves (no false drag toasts).
- Deleted events no longer re-seed Ode/FDW.
- Discover: lite panel, Posted sticky, preview × clear; lighter image embeds.
- Shared **ppc-date** theme on Marketing / Planner / Kanban (`ppc-select.js?v=7`).
- Empty Photoshoot colour section hidden in Settings.

### Branch / git
- `cursor/cloud-agent-1785725967651-xf056` — commits through Marketing 0.11.78
  polish; later 0.11.79–0.11.80 may be local/deployed only — commit if needed.

### Open / next
1. Confirm drag toasts gone on v0.11.80 (one Marketing tab only).
2. Optional: Settings UI for snapshot restore; Fill from Ideas; R2 for images.
3. Prefer Drive links over dropped photos for heavy assets.
4. Don’t reopen Marketing inside Obsidian while editing.

---

## 2026-08-03 — Stop false conflict toasts on drags (Cursor)

### What was built or decided
- Marketing `0.11.80` + Worker: revision mismatch no longer 409s for normal
  concurrent edits. Only **catastrophic thin overwrites** are rejected.
  Card moves debounce via `scheduleSave`; save loop won’t drop a trailing save.

### Deployed
- Version ID: `da843831-7c38-43c2-b968-e5616d2dc6d2` (Marketing 0.11.80)

### Open / next
1. Hard-refresh v0.11.80; drag several cards — no “updated elsewhere” toast.

---

## 2026-08-03 — Quiet revision retries on card moves (Cursor)

### What was built or decided
- Marketing `0.11.79`: serialize Marketing saves; on `revision_conflict` from
  overlapping drags/saves, adopt server rev and retry silently instead of
  toasting “Calendar updated elsewhere” and refreshing.

### Deployed
- Version ID: `188217ba-a51d-46e7-9726-04a32f275c67` (Marketing 0.11.79)

### Open / next
1. Hard-refresh; drag calendar cards — no false conflict toast.

---

## 2026-08-03 — Shared ppc-date theme everywhere (Cursor)

### What was built or decided
- Marketing `0.11.78` + shared `ppc-select.js?v=7`:
  - Date picker restyled to match the outline/sage calendar (selected ring,
    Clear/Today, Mo–Su).
  - Planner exact date + Kanban due date use **ppc-date** (no native OS picker).
  - Marketing datetime fields use **ppc-date + time**.

### Deployed
- Version ID: `ff8f7c71-124a-41fa-9e27-b44b6f7f3a02` (Marketing 0.11.78 + ppc-select v7)

### Open / next
1. Hard-refresh Marketing / Planner / Task Board — open any date field.

---

## 2026-08-03 — Drop Photoshoot formats from Settings (Cursor)

### What was built or decided
- Marketing `0.11.77`: Colour settings skip pillars with no formats (empty
  “Photoshoot formats” accordion). Removed live custom pillar `photoshoot`.

### Deployed
- Version ID: `690dd08b-3382-4025-95f9-5ce2fc6bb3ac` (Marketing 0.11.77)

### Open / next
1. Hard-refresh Settings → Colour settings — no empty Photoshoot formats block.

---

## 2026-08-03 — Posted sticks + lighter embeds (Cursor)

### What was built or decided
- Marketing `0.11.76`:
  - Discover/calendar **Posted** no longer gets overwritten by a stale Status
    control on Save/Close; panel select stays in sync; Close auto-saves schedule.
  - Discover preview **×** clear (from 0.11.75).
  - Embedded images shrink harder (max edge 720, JPEG ~0.72) so Ideas/Discover
    previews weigh less in KV. Prefer Drive links for the real file.

### Deployed
- Version ID: `a04ea53c-ce2f-4682-a174-657559c4b209` (Marketing 0.11.76)

### Open / next
1. Hard-refresh `/marketing` — set Discover to Posted; confirm it sticks.
2. Later: optional image URL field / R2 for Ideas if board still grows heavy.

---

## 2026-08-03 — Discover preview remove (Cursor)

### What was built or decided
- Marketing `0.11.75`: Discover post thumb gets a **×** to clear the dropped
  preview (`imageData`) so heavy embeds can be removed without deleting the card.

### Deployed
- Pending

### Open / next
1. Deploy when asked; hard-refresh `/marketing`.

---

## 2026-08-03 — Stop deleted events from resurrecting (Cursor)

### What was built or decided
- Root cause of “deleted events come back”: `seedAnchorsIfEmpty()` re-injected
  Ode + FDW whenever `anchors` was empty (refresh / conflict reload / init).
- Now a no-op; defaults only via `defaultData()` for brand-new boards.
- Marketing `0.11.74`. Cleared live calendar + events so rebuild can start clean
  (ideas kept; deleted items in Archive).

### Why Obsidian broke the board
- Obsidian’s webview kept **old localStorage** for the same origin. Pasting the
  new URL still ran recovery that preferred the fat local copy and overwrote cloud.

### Deployed
- Version ID: `0102f5b4-6398-4a28-8231-59525ec85791` (Marketing 0.11.74)

### Open / next
1. Hard-refresh Marketing (close Obsidian embed / old tabs). Confirm v0.11.74.
2. Rebuild events/cards on empty calendar.

---

## 2026-08-03 — Marketing snapshots + never silent-wipe (Cursor)

### What was built or decided
- Marketing `0.11.73` + Worker:
  - **Revision lock** (`_rev`): stale tabs can't overwrite newer cloud boards (409).
  - **Reject thin/gutting saves** (empty schedule, big card drops, losing filled cards).
  - **Cloud snapshots** on save (~15m / always on big drops). List/restore APIs.
  - Archive-first prune/event delete; client hydrate gate + conflict refresh.
  - Calendar baseline: 2 filled + Ode 6 / FDW 8 / Discover 12 Needs + 4 events.

### Deployed
- Version ID: `b4878399-70b7-4cf2-b143-6eb14fdbe96d` (Marketing 0.11.73)

### Open / next
1. **Hard-refresh** live `/marketing` (close extra tabs) — must show **v0.11.73**.
2. Smoke: edit event, drag Need, Discover status Need→Posted.
3. Optional Settings UI for snapshot restore.

---

## 2026-08-03 — Deploy Marketing 0.11.70 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.70`** — Version ID `39f7ce61-9e44-4c0d-98b0-808f3d2229ed`
- Ready removed · status save fix · Discover-lite · fill empty Need

### Deployed
- `npx wrangler deploy` — asset: marketing.html

---

## 2026-08-03 — Drop Ready status; keep Scheduled (Cursor)

### What was built or decided
- Marketing `0.11.70`: Removed **Ready** from calendar status.
  Flow is now **Need → Prep → Execute → Scheduled → Posted**
  (Discover: Need → Scheduled → Posted). Legacy `ready` migrates to
  `scheduled`. Review → Calendar lands on Scheduled.
- Save no longer forces status back to Need — respects the Status control.
  Drive/media counts as content for Need detection.

### Deployed
- Yes — Version ID `39f7ce61-9e44-4c0d-98b0-808f3d2229ed`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — Posted sticks; no Ready option.
2. Merge / commit when asked.

---

## 2026-08-03 — Discover-lite schedule panel (Cursor)

### What was built or decided
- Marketing `0.11.69`: Pinterest/Cosmos calendar cards use a **Discover-lite**
  panel — “Discover post”, note field, Drive link, drop/paste preview; hides
  Browse Ideas / Details / Music. Status options: Need → Ready → Scheduled →
  Posted (skips Prep/Execute).

### Deployed
- Pending deploy this turn

### Open / next
1. Hard-refresh `/marketing` — open a Pinterest/Cosmos Need.
2. Merge / commit when asked.

---

## 2026-08-03 — Deploy Marketing 0.11.68 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.68`** — Version ID `8c928814-898d-477d-80fb-1060e3594157`
- Review → Calendar fills empty Need (same day + format)

### Deployed
- `npx wrangler deploy` — asset: marketing.html

---

## 2026-08-03 — Fill empty Need on Schedule handoff (Cursor)

### What was built or decided
- Marketing `0.11.68`: Review → Calendar **fills** an empty Need on the same
  day + format (prefer same pillar) instead of stacking a new card.
  Keeps Need id / day / anchor; status Ready. Toast: “Filled Need on calendar”.

### Deployed
- Yes — Version ID `8c928814-898d-477d-80fb-1060e3594157`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — Schedule into a dated empty Need.
2. Merge / commit when asked.
3. Parked: Discover-lite panel for Pinterest/Cosmos.

---

## 2026-08-03 — Deploy Marketing 0.11.67 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.67`** — Version ID `f7e09f93-8d15-46f5-9879-3af98c88fada`
- Also ships `0.11.66` production statuses (Need → Prep → Execute → Ready →
  Scheduled → Posted). Other / Shoot day removed.

### Deployed
- `npx wrangler deploy` — asset: marketing.html

---

## 2026-08-03 — Remove Other / Shoot day from Marketing (Cursor)

### What was built or decided
- Marketing `0.11.67`: Removed built-in **Other** pillar and formats
  (BTS · Shoot day · Other). Shoot / content days belong on Planner +
  Task Board; Marketing stays publish-focused.
- Existing Other cards/ideas migrate to Organic.

### Deployed
- Yes — Version ID `f7e09f93-8d15-46f5-9879-3af98c88fada`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — Other gone; new status chips.
2. Merge / commit when asked.

---

## 2026-08-03 — Calendar production statuses (Cursor)

### What was built or decided
- Marketing `0.11.66`: Calendar card status is now production flow —
  **Need → Prep → Execute → Ready → Scheduled → Posted**.
  - Scheduled = queued in the social app; Posted = live/done.
  - Review → Calendar lands on **Ready** (not Scheduled).
  - Empty Needs default to **Need**; filled content bumps off Need → Prep.
  - Legacy: unscheduled/open → Need; in-progress → Execute; complete → Posted.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. Smoke: cycle status on filled card; Review→Schedule shows Ready; empty Need.
2. Deploy when asked.
3. Later: Fill from Ideas / send Need into Prep without losing the date.

---

## 2026-08-03 — Deploy Marketing 0.11.65 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.65`** — Version ID `7d7e640f-bada-44a7-9ce5-ddaad6393b2d`
- Content outcome removed from schedule panel (still in Details / Review)

### Deployed
- `npx wrangler deploy` — asset: marketing.html

---

## 2026-08-03 — Drop schedule Content outcome field (Cursor)

### What was built or decided
- Marketing `0.11.65`: Removed editable **Content outcome** from the calendar
  schedule panel — outcome stays in Review and in schedule **Details**.

### Deployed
- Yes — Version ID `7d7e640f-bada-44a7-9ce5-ddaad6393b2d`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — no Content outcome on calendar cards.
2. Merge / commit when asked.

---

## 2026-08-03 — Deploy Marketing 0.11.64 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.64`** — Version ID `b69f7c1c-f164-4a61-a773-7a29e8140845`
- Ships: Schedule Details · Prep cover thumbs · Review→Schedule caption/tags/music
  · calendar assignee/status · pillar rename · Add format · Other pillars

### Deployed
- `npx wrangler deploy` — assets: marketing.html, kanban.html, planner.html

---

## 2026-08-03 — Schedule panel Details (Cursor)

### What was built or decided
- Marketing `0.11.64`: Schedule panel **Details** toggle under Scheduled content
  expands idea · plan · requirements · execution · outcome · tweaks (carried
  from Prep → Exec → Review onto the calendar card).

### Deployed
- Yes — Version ID `b69f7c1c-f164-4a61-a773-7a29e8140845`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — Details on scheduled cards.
2. Merge / commit when asked.

---

## 2026-08-03 — Prep thumbs fill width (Cursor)

### What was built or decided
- Marketing `0.11.63`: Prep card images use `object-fit: cover` and size height
  from the real lane width (rAF) so portraits no longer leave white side bars.
  Thumb background is neutral grey, not white.
- Also: Review save now writes caption/tags/music before Schedule handoff
  (Browse Ideas hide + Add pillar Cancel `[hidden]` were already in place).

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. Smoke: drop a portrait into Prep — image fills card width.
2. Smoke: Review → Schedule carries caption/tags/music; filled calendar hides Browse Ideas.
3. Deploy when asked.

---

## 2026-08-03 — Pillar rename + Add format everywhere (Cursor)

### What was built or decided
- Marketing `0.11.62`:
  - **Rename pillars** — double-click Prep pillar title, or double-click a
    pillar option in panel selects. Built-ins use `pillarLabels` overrides;
    custom pillars update their label.
  - **+ Add format** on Prep (per open pillar), Need menu (format step),
    and Format selects (`+ Add format…`). Works for Other + custom + built-ins.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. Smoke: rename Organic; + Add format under Other; Need menu + Add format.
2. Deploy when asked (also ships pending `0.11.61` calendar assignee/status).

---

## 2026-08-03 — Calendar cards: status + assignee + View details (Cursor)

### What was built or decided
- Marketing `0.11.61`: Filled calendar cards show **View details**, Assignee,
  and status chip (Unscheduled / In progress / Scheduled / Complete).
  Panel: Assignee select (+ Add person) above Status. Staff persisted as
  `DATA.staff` (Jarvis / Louis / Gregor).
- Renamed **Loui → Louis** across Homebase (Task Board staff + migrate,
  Planner sample copy, Marketing notes). Louise unchanged.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing (+ Task Board)

### Open / next
1. Smoke: filled card footer; View details; cycle status; assign Louis; + Add.
2. Deploy when asked.
3. Parked: Fill from Ideas link, project delete, dark theme, Unassigned
   rollover, “+ Add more” dates.

---

## 2026-08-03 — Deploy schedule panel + Other pillars (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.60`** — Version ID `2848667f-3cf2-452e-8634-b4931df14374`
- Browse Ideas · publish above caption · Status bottom · Scheduled badge
- Other pillar + custom pillars (`+ Add pillar`)

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Schedule panel + Other pillars (Cursor)

### What was built or decided
- Marketing `0.11.60`:
  - Schedule card panel: **Browse Ideas** jumps to Pipeline → Content Ideas;
    Publish date moved above Caption; Status moved to bottom.
  - Filled calendar cards: status badge bottom-right — **Scheduled** / Open.
  - New **Other** pillar (BTS · Shoot day · Other formats).
  - **+ Add pillar** (Prep board, Need menu, Pillar selects) — custom pillars
    persist in KV `customPillars` (+ starter format with same name).

### Deployed
- Yes — Version ID `2848667f-3cf2-452e-8634-b4931df14374`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh live `/marketing` — Other pillar; Browse Ideas; Scheduled badge.
2. Merge / commit when asked.
3. Parked: Fill from Ideas (link a specific idea into a Need), project delete,
   dark theme, Unassigned rollover, “+ Add more” dates.

---

## 2026-08-03 — End of day (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.59`** — Version ID `f520ce76-3729-4322-9551-b84b6a46c98c`
- Branch `cursor/cloud-agent-1785725967651-xf056` pushed (`bf013d6`). Clean tree.

### Shipped today (high level)
- Colour settings + 50-swatch picker; Settings Archive accordion; scrollable Settings
- Calendar cards match planner outlines; sharper week dividers
- Black titles/dropdowns (Need menus, pillars, Status/Category)
- Website formats: Landing page · Blog · Feature page
- Event days: full column wash by event-type colour

### Open / next
1. Merge branch → `main` when ready
2. Parked earlier: Fill from Ideas, project delete UI, dark theme polish,
   Unassigned rollover, “+ Add more” dates
3. Optional: event wash only behind date number (not full column) if too strong

---

## 2026-08-03 — Deploy event day wash (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.59`** — Version ID `f520ce76-3729-4322-9551-b84b6a46c98c`
- Event days: full column wash by event-type colour (no thin pin chips).

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Event day date wash (Cursor)

### What was built or decided
- Marketing `0.11.59`: Event days wash the **whole date column** with the
  event-type colour (replacing thin pin chip bars). Event name stays as
  plain text under the date number (click to edit). Card format left-bars
  unchanged.

### Deployed
- Included in live `0.11.59` deploy above.

---

## 2026-08-03 — Deploy website format labels (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.58`** — Version ID `79af0bed-39b4-4f06-8d47-a317c4f299e5`
- Website formats: Landing page · Blog · Feature page.

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Website format labels (Cursor)

### What was built or decided
- Marketing `0.11.58`: Website formats renamed for clarity — **Design →
  Landing page**, **Features → Feature page** (ids unchanged so existing
  cards keep working). Blog unchanged.

### Deployed
- Included in live `0.11.58` deploy above.

---

## 2026-08-03 — Deploy black dropdowns (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.57`** — Version ID `af0ae94d-84eb-4edc-8432-7ed55256ae64`
- Status + Category selects: black text.

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Black dropdown text (Cursor)

### What was built or decided
- Marketing `0.11.57`: Status + Category selects use black text (`colored:
  false`) — Unscheduled/Scheduled no longer gold/teal in the panel.

### Deployed
- Included in live `0.11.57` deploy above.

---

## 2026-08-03 — Deploy black titles (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.56`** — Version ID `baed2f3d-fe9c-4ee6-abf7-40bffca3e2aa`
- Need menu / Prep lanes / Pillar selects: black titles (no coloured labels).

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Black pillar/format titles (Cursor)

### What was built or decided
- Marketing `0.11.56`: Need menu pillars + formats, Prep lane titles, and
  Pillar selects render **black** (`#2C2C2C`) — no more per-pillar/format
  text colour. Accents stay on card bars/washes + Colour settings only.

### Deployed
- Included in live `0.11.56` deploy above.

---

## 2026-08-03 — Deploy calendar outline polish (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.55`** — Version ID `a2344534-8b94-4592-ae4a-d25c3f9c38cc`
- Calendar cards: planner-style `#E2DDD5` outline; sharper week dividers.

### Deployed
- `npx wrangler deploy` — asset: `marketing.html`

---

## 2026-08-03 — Calendar cards match planner (Cursor)

### What was built or decided
- Marketing `0.11.55`: Calendar Need/content cards use planner-style
  **`#E2DDD5` outline** (empty Needs no longer transparent-border). Left
  accent bar stays format colour. Week row separators sharpened to
  `#E2DDD5` (was `#f0ede8`), including earlier-weeks nested rows.

### Deployed
- Included in live `0.11.55` deploy above.

---

## 2026-08-03 — Deploy archive accordion + 50 colours (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.54`** — Version ID `5608470d-c76d-4b5d-80c5-a96b9dbed6ab`
- Settings Archive collapsible (`0.11.53`); colour picker **50** swatches
  with clearer hue spread (steel/blue, wine/rose, terracotta, olive, teal).

### Deployed
- `npx wrangler deploy` — assets: `marketing.html`, `ppc-homebase.js`

---

## 2026-08-03 — Wider colour palette (Cursor)

### What was built or decided
- Marketing `0.11.54`: Brand colour picker expanded **30 → 50** swatches.
  Added clearer hue families (steel/blue, wine/rose, terracotta/coral,
  olive/moss, teal/indigo) so options aren’t mostly near-neighbours.

### Deployed
- Included in live `0.11.54` deploy above.

---

## 2026-08-03 — Settings Archive accordion (Cursor)

### What was built or decided
- Marketing `0.11.53` / shared `ppc-homebase.js`: Settings → **Archive** is
  collapsible (▸/▾), like Colour settings. Open/closed remembered in
  `localStorage` (`ppc-archive-open`). Header shows count when items exist
  (`Archive · 3`). Defaults collapsed.

### Deployed
- Included in live `0.11.54` deploy above.

---

## 2026-08-03 — Deploy colour popover + settings (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.52`** — Version ID `774f0d2f-b7e8-4ccf-9abe-81a708c4525b`
- Colour popover portals to `body` (not clipped by accordion). Muted sage
  `#4a8a5c`. Brand 30-swatch picker + scrollable Settings from `0.11.51`.

### Deployed
- `npx wrangler deploy` — assets: `marketing.html`, `ppc-homebase.js`

---

## 2026-08-03 — Colour popover portal (Cursor)

### What was built or decided
- Marketing `0.11.52`: Brand colour picker portals to `body` (fixed) so it
  isn’t clipped inside format accordion boxes. Bright green `#58c280`
  swapped for muted sage `#4a8a5c`.

### Deployed
- Superseded by live `0.11.52` deploy above.

---

## 2026-08-03 — Brand colour picker + settings scroll (Cursor)

### What was built or decided
- Marketing `0.11.51`: Settings panel scrolls itself (body lock + scroll
  body). **Colour settings** is a collapsible section with expandable
  Event types / per-pillar format groups.
- Native OS colour dialog replaced by a Homebase-branded popover with
  **30 palette swatches** (graphite / purple / sage / gold / neutrals).

### Deployed
- Included in live `0.11.52` deploy.

---

## 2026-08-03 — Colour settings + no day wash (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.50`** — Version ID `c7f6922a-6c23-4bb4-86a1-9da1d913fc17`
- Settings → **Colours**: edit format + event-type accents (persisted in
  marketing KV `colourPrefs`). Reset colours button.
- Removed grey lead-up / weekend day-body washes — cards carry the colour.
- Event chips / day pins use live event-type colour washes.

### Open / next
1. Hard-refresh live `/marketing` — Settings → Colours; calendar days flat.
2. Commit/push when asked.

---

## 2026-08-03 — Per-format colours (Cursor)

### What was built or decided
- Marketing `0.11.49`: Prep pillar titles stay **black** (no longer pillar-
  coloured). Each format gets its own Homebase-palette accent (~16 mid-tones
  + hash fallback for customs). Calendar Need bar/wash + Prep cards/lane
  titles use `formatColor`. Format title text on Needs stays black; event
  names keep event-type colour.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. Confirm calendar Pins/Posts/Stories/Reels/TikTok read as distinct washes.
2. Commit/push when asked.

---

## 2026-08-03 — Deploy 0.11.48 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.48`** — Version ID `dd943ee1-3cb9-407d-b715-a61e1ce4e778`
- Need cards: pillar-colour wash background.

### Open / next
1. Hard-refresh live `/marketing`.
2. Commit/push when asked.

---

## 2026-08-03 — Need chip pillar wash (Cursor)

### What was built or decided
- Marketing `0.11.48`: Need cards get a soft background wash of the left-bar
  (pillar) colour — same weight as day pins / event chips (~12% alpha).

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

---

## 2026-08-03 — Deploy 0.11.47 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.47`** — Version ID `49ef19ca-59e1-40b2-a923-dcac611dfac4`
- Default publish time 5pm + earlier 0.11.46 calendar polish.

### Open / next
1. Hard-refresh live `/marketing`.
2. Commit/push when asked.

---

## 2026-08-03 — Default publish time 5pm (Cursor)

### What was built or decided
- Marketing `0.11.47`: New calendar publish stamps default to **5:00pm**
  local (was 10am) — drag-to-day, + Need, lead-up slot create. Existing
  times still preserved on move.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Deploy 0.11.46 (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.46`** — Version ID `3bd6a1df-1e19-4cba-a6f8-2a2d621b1857`
- Ships: format title black + pillar bar; event name type colour; no day
  targets; date-range Event date hide fix; Events chips title-only; no
  event-title click on Need cards.

### Open / next
1. Hard-refresh live `/marketing`.
2. Commit/push when asked (local still dirty).

---

## 2026-08-03 — Event chips title-only (Cursor)

### What was built or decided
- Marketing `0.11.46`: Events bar chips show **title only** for all types
  (not just cadence). Date stays in hover tooltip; click opens the panel.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

---

## 2026-08-03 — Need chips: black format + pillar bar (Cursor)

### What was built or decided
- Marketing `0.11.45`: Reverted per-format chip colours (too busy). Need cards:
  format title **black**, left bar = **pillar** colour, event name keeps
  event-type colour (Event gold / Release graphite / Cadence purple).

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. Confirm black format titles + purple Organic bars; Ode event names gold.
2. Commit/push when asked.

---

## 2026-08-03 — Date range hides Event date (Cursor)

### What was built or decided
- Marketing `0.11.44`: Date range mode correctly hides the single **Event
  date** field (`.cal-anchor-field { display:flex }` was overriding
  `[hidden]`). Range = Start / End / optional Event night only.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing

### Open / next
1. New event → Date range — no orphan Event date field.
2. Commit/push when asked.

---

## 2026-08-03 — Format colours + drop day targets (Cursor)

### What was built or decided
- Marketing `0.11.43`: Calendar Need chips colour by **format** (not Organic
  pillar) — IG Post graphite, Story green, Reel gold, Pinterest purple,
  TikTok slate. Prep boards still use pillar colours.
- Removed day targets (Grid / Story / Discover right-click + cues/tints/×).
  Right-click a day = Need content menu only. Edit events via Events chips.
- Event name on Need cards is display-only again (no click → event panel);
  frees the chip for drag.

### Deployed
- Local only — hard-refresh http://127.0.0.1:8787/marketing
- Deploy when asked.

### Open / next
1. Preview format colours + no day-target menu + no event-title click.
2. Commit/push when asked.
3. Parked: Fill from Ideas, project delete UI, dark theme, Unassigned
   rollover, “+ Add more” extra dates.

---

## 2026-08-03 — End of day (Cursor)

### Live
- Site: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.41`** — Version ID `9d7c8a5d-b78e-4d9e-b7bc-bdf0e5b89e0c`
- `ppc-select.js` **v6** (date menus)

### Shipped today (high level)
- Event panel: Single night | Date range; removed Post on weekdays
- Quotas → Unscheduled Needs; drag to days; compact Unscheduled chips
- Adjacent-month overflow days (faded + editable)
- Two-step Need menu (pillar → format)
- Home menu: no dividers, tighter tracking, hover green/purple/gold
- Need cards: event-title colour by type; `format - slot label`; no Content layer
- Schedule panel: caption/tags/music load+save per card (leak fixed)
- Date pickers: portal + `.is-open` (work inside event panel)
- Re-drag Needs on lead-up days; Pinterest/Cosmos full label; no drag opacity fade
- Cadence Events chips: title only (no date)

### Open / next
1. Smoke hard-refresh home + `/marketing` (dates, drag twice, cadence chip).
2. Commit/push when asked (local git still dirty: `HANDOFF.md`,
   `public/index.html`, `public/js/ppc-select.js`, `public/marketing.html`).
3. Parked earlier: Fill from Ideas, project delete UI, dark theme, Unassigned
   rollover, “+ Add more” extra dates.

### Prefer
- Local `wrangler dev` on `:8787`; deploy only when asked.

---

## 2026-08-03 — Cadence chips without dates (Cursor)

### What was built or decided
- Marketing `0.11.41`: Events bar chips for **cadence** types show title only
  (no `· MM-DD` date span). Event / release chips unchanged.

### Deployed
- Yes — Version ID `9d7c8a5d-b78e-4d9e-b7bc-bdf0e5b89e0c`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — Discover Flow chip title-only.
2. Commit/push when asked.

---

## 2026-08-03 — Date pickers + re-drag Needs (Cursor)

### What was built or decided
- Marketing `0.11.40` / `ppc-select.js` v6: date menus portal to `body` **and**
  use `.is-open` so they actually display (v5 left them `display:none` because
  CSS required nesting under `.ppc-date.open`).
- Day-body drag no longer cancels Need slot drags on tinted days.
- Full **Pinterest/Cosmos** label; drag without opacity fade.

### Deployed
- Yes — Version ID `560e0f21-2346-4a7c-888e-6e49bc16f49a`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — event date fields must open calendars.
2. Commit/push when asked.

---

## 2026-08-03 — Full Pinterest label + drag fade fix (Cursor)

### What was built or decided
- Marketing `0.11.38`: Need glance label uses full format name
  (**Pinterest/Cosmos**, not “Pin”); prefers `formatLabel` for all formats.
- Drag no longer fades slots with opacity (was sticking grey sometimes);
  dashed outline while dragging + clearer drag-style cleanup on move/end.

### Deployed
- Local only — deploy when asked.

### Open / next
1. Hard-refresh `/marketing` — Pinterest/Cosmos full title; move a card —
   should not stay grey.
2. Commit/push when asked.

---

## 2026-08-03 — Date picker not clipped by panel (Cursor)

### What was built or decided
- `ppc-select.js` v4: date menus use **fixed** positioning + viewport clamp
  (flip left/up as needed) so End date etc. aren’t cut off by
  `cal-anchor-panel` overflow. Marketing `0.11.37`.

### Deployed
- Yes — Version ID `9ef6b05e-8f06-4cab-9e7a-f17f6f3d8115`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — open event Date range → End date calendar
   fully visible.
2. Commit/push when asked.

---

## 2026-08-03 — Schedule panel per-card fields (Cursor)

### What was built or decided
- Marketing `0.11.36`: Schedule card panel now **loads and saves** Caption,
  Tags, and Music per card (were DOM-only and leaked across opens).
  Content outcome clear/reload hardened when switching cards. Switching to
  another schedule card while the panel is open silently saves the previous.

### Deployed
- Yes — Version ID `45da494a-46d6-4cb4-8ba6-48793c5bb349`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — edit tags on one Need, open another → fields
   should match that card only; Save persists caption/tags/music.
2. Commit/push when asked.

---

## 2026-08-03 — Slot label keeps format type (Cursor)

### What was built or decided
- Marketing `0.11.35` (was 0.11.34): Need card type line shows
  **format - slot label** when a custom slot label is set.
- Removed **Content layer** from the schedule card panel (field kept in
  data if present; no longer shown or edited).

### Deployed
- Yes — Version ID `580fdfd7-83f5-4e8d-b8ee-e6089c1a22c5`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — labelled Need e.g. `IG Post - …`; no Content
   layer in card panel.
2. Commit/push when asked.

---

## 2026-08-03 — Event title colour on Need cards (Cursor)

### What was built or decided
- Marketing `0.11.33`: Event name on Need cards uses event-type colour
  directly (Event gold `#C29A3B`, Release graphite, Cadence purple) —
  was forced to black via `accentTextColor` for gold.

### Deployed
- Yes — Version ID `da79c611-03fa-4f3d-a224-851f0fdc10ea`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — “Ode to Sirens” on Needs should be gold.
2. Commit/push when asked.

---

## 2026-08-03 — Home menu tighter stack (Cursor)

### What was built or decided
- Home (`index.html`): no divider rules; tighter letter-spacing (brand-like);
  more gap between titles; hover colours — Planner green `#4E6E6C`, Task
  Board purple `#564A5E`, Marketing gold `#C29A3B`.

### Deployed
- Yes — Version ID `da79c611-03fa-4f3d-a224-851f0fdc10ea`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh home — per-title hover colours.
2. Commit/push when asked.

---

## 2026-08-03 — Two-step Need content menu (Cursor)

### What was built or decided
- Marketing `0.11.32`: Day `+` / right-click Need / Change format use a
  two-step picker — **pillar**, then **format** (includes custom formats).
  No more hardcoded 4 organic-only options. Menu clamps to viewport.

### Deployed
- Yes — Version ID `aa082a99-6615-4678-a816-ad1873456f19`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — + on a day → Organic/Email/Ads/Website → format.
2. Commit/push when asked.

---

## 2026-08-03 — Adjacent-month overflow days (Cursor)

### What was built or decided
- Marketing `0.11.31`: Month grid overflow cells show previous/next month
  dates (faded) and are fully editable — drag/drop, +, pins, targets —
  so month edges work without switching view.

### Deployed
- Yes — Version ID `56e7264f-ef81-44b7-ba8a-e5f83dc1fb92`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — Aug 31 row should show Sep 1–5 faded + usable.
2. Commit/push when asked.

---

## 2026-08-03 — Compact Unscheduled cards (Cursor)

### What was built or decided
- Marketing `0.11.30`: Unscheduled queue uses the same compact `cal-slot`
  chips as calendar days (planner Any-column scale), wrapping in a row —
  no more large thumbnail schedule-cards.

### Deployed
- Yes — Version ID `96bb65cd-6770-4b11-9c24-86f87b2493b4`
  (redeploy; assets unchanged from `aef9f559…`)
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — Unscheduled Needs should look like small pills.
2. Commit/push when asked.

---

## 2026-08-03 — Single night / Date range + drop Post on (Cursor)

### What was built or decided
- Marketing `0.11.29`: Event panel **Dates** mode — **Single night** (one Event
  date) or **Date range** (Start / End / optional Event night).
- Removed **Post on** weekdays — Needs stay unscheduled; place by dragging.
- Events chips show single date or start–end span. Defaults: Ode = single,
  FDW = range. Migrate: same start/end (+ night) → single.

### Deployed
- Yes — Version ID `eb11983f-5afc-4739-ad1d-1405796421cc`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` to verify Single night / Date range + no Post on.
2. Commit/push when asked.

---

## 2026-08-03 — Content needed + Add opens list (Cursor)

### What was built or decided
- Marketing `0.11.27`: **+ Add** under Content needed opens the format list
  immediately (no nested select click).

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Quotas → Unscheduled + no Edit event btn (Cursor)

### What was built or decided
- Marketing `0.11.26`: Content schedule quotas create **unscheduled** Need
  cards (not auto-dated). Drag from Unscheduled onto calendar days.
- Removed **Edit event** from schedule panel — edit via Events chips or
  event title on Need cards.
- Day tints follow placed cards only (no auto-spread highlights).

### Deployed
- Yes — Version ID `587baa7a-2e3a-4d23-89ab-ec9845bd64b5`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — save event quotas → Needs appear in
   Unscheduled; drag onto days; edit event via chip / event title only.
2. Commit/push when asked.

## 2026-08-03 — Calendar Need card colours (Cursor)

### What was built or decided
- Marketing `0.11.25`: Empty Need cards — **format** + left bar use pillar
  colour (Organic purple / Email green / Ads gold / Website graphite);
  **event title** uses event-type colour (Event gold / Release graphite /
  Cadence purple). Filled cards: format meta + bar match pillar too.
- Also ships `0.11.24` compact Content needed rows (+ Add).

### Deployed
- Yes — Version ID `4165dc01-981c-465a-bb9d-314cfc1931ec`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — confirm colours + compact quotas.
2. Commit/push when asked.

---

## 2026-08-03 — Content needed compact rows (Cursor)

### What was built or decided
- Marketing `0.11.24`: Content needed shows only active rows (new events:
  4 organic starters). **+ Add** picks another format (or Create format…);
  hover × removes a row.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Event content quotas (Cursor)

### What was built or decided
- Marketing `0.11.23`: Event panel **Content schedule** (renamed from Place Need
  slots). Dropped Density + single Slot format.
- Per-event **content quotas** for all Prep formats (+ Add format… →
  `customFormats`). Prep weeks (lead-up) or start→end window; Post on weekdays;
  Save spreads Need slots by format totals (still draggable).
- `+ Event` moved into Events bar chip row.
- ppc-select **double-click rename** (Type custom / When to place labels).
- Fix: schedule panel Save no longer clobbers Need body from stale `pDesc`;
  format/pillar persist; format change clears `needLabel`.

### Deployed
- Yes — Version ID `69f02512-eccb-4f90-b11e-06653200132f`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — confirm `v0.11.23`; open event → set quotas →
  Save; confirm slots; Need format Save sticks.
2. Commit/push when asked.

---

## 2026-08-03 — Need cards: no event-open on title (Cursor)

### What was built or decided
- Marketing `0.11.22`: Empty Need event-name line is display-only (no click →
  event panel). Edit events via Events chips / panel only.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Need cards: type-first + dropdown + × (Cursor)

### What was built or decided
- Marketing `0.11.21`: Empty Need cards flipped — **format/type is primary**
  (`IG Post` / `Story` / `Pin` / `Reel`), event name is secondary quiet line.
- Click the type line → same Need-format dropdown (Change format); no panel
  required. `+` add no longer auto-opens the side panel.
- Hover **×** on empty Need cards deletes (archives) the slot.

### Deployed
- Local only — deploy when asked (PC: `npx wrangler deploy`).

### Open / next
1. Hard-refresh `/marketing` — slots read type then event; click type to
   change; hover × to remove.

---

## 2026-08-03 — Need card glance labels (Cursor)

### What was built or decided
- Marketing `0.11.20`: Empty Need cards always show a short glance prefix —
  format (`IG` / `Story` / `Pin` / `Reel`) or optional `needLabel` override —
  then ` · ` + event name. Click card → schedule panel: Format + **Slot label**
  (max 24 chars). Create/migrate paths set `needLabel: ''`.

### Deployed
- Yes — Version ID `af4ede4e-92c4-4a9d-8332-95b163174e2a`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh `/marketing` — empty Ode slots read `IG · Ode…`; open a slot,
   set Slot label to `Reel` or `BTS`, Save; confirm card updates.
2. Commit/push handoff deploy note when convenient.

---

## 2026-08-03 — Twilight Indigo trial removal (Cursor)

### What was built or decided
- Section / board titles stay **Graphite** when open (no indigo flash).
- Visited Home + nav links stay graphite/slate (no browser purple).
- Trial: removed **Twilight Indigo** `#344364` from Homebase UI chrome and
  palette. Accents → Graphite `#2C2C2C`; soft washes → graphite rgba;
  week labels → Slate `#6B7A8D`. Navys row dropped from category colour
  picker. Stockists + Website pillar + Calendar swatch temporarily Graphite
  (Stockists shares with Personal — reassign if trial sticks).
- Cloud cat migration: `#344364` → `#2C2C2C` (Planner).
- Versions: Marketing `0.11.19` · Planner `2.10.9` · Task Board `1.10.5`.

### Deployed
- Yes — Version ID `0187ec1a-8b5d-4e79-ac12-c32c179774b9`
  https://ppc-homebase.pressplaycollective.workers.dev

### Open / next
1. Hard-refresh — titles stay black; no indigo/purple on nav/section open.
2. Decide: keep indigo out, and pick a distinct Stockists colour if needed.
3. Commit/push when asked.

---

## 2026-08-03 — Branch rename (Cursor)

### What was built or decided
- Renamed working branch `cursor/pressplay-logo-assets` → `cursor/homebase`
  (local + GitHub). Old remote branch deleted. Uncommitted Marketing/Planner
  work unchanged on the new name.

### Deployed
- No — git-only.

---

## 2026-08-03 — End of day (Cursor)

### Live now
- Marketing **`0.11.18`** — Version ID `1a2a5247-52c5-47fc-a1a4-319573852964`
  https://ppc-homebase.pressplaycollective.workers.dev
- Planner **`2.10.8`** · Task Board **`1.10.4`**
- Today’s Marketing ship: **ppc-date** picker + minimal empty Need slots;
  earlier calendar UX (week/month, Events chips, day marks, tint drag) is
  also on live via those deploys.

### Local vs git
- Branch `cursor/homebase` — **uncommitted**: `HANDOFF.md`,
  `public/marketing.html`, `public/js/ppc-select.js`, `public/planner.html`.
- Do **not** commit `.cursor/settings.json` or `.wrangler-deploy-check/`.
- Last commit on branch: `e71df93` (Marketing 0.11.6 / Planner 2.10.7).

### Open / next
- Commit + push when asked (Marketing 0.11.7→0.11.18 + Planner if ready).
- Smoke: empty Need one-liners, date picker in event panel, week view, day
  marks, tint drag.
- Parked: Fill from Ideas, project delete UI, dark theme, Unassigned
  rollover, cadence tune after real weeks.

### Dev
- Prefer `npx wrangler dev --port 8787 --remote` → http://127.0.0.1:8787/
- Deploy only when asked: `npx wrangler deploy`

---

## 2026-08-03 — Minimal empty Need slots (Cursor)

### What was built or decided
- Marketing `0.11.18`: Empty Need boxes are one accent title line (event name);
  no `NEED` chip / format row. Non-IG formats get a tiny `Pin`/`Story`/`Reel`
  prefix. Filled cards keep meta + Ready/Open.

### Deployed
- Yes — Version ID `1a2a5247-52c5-47fc-a1a4-319573852964`
  (https://ppc-homebase.pressplaycollective.workers.dev)

---

## 2026-08-03 — Custom date picker (Cursor)

### What was built or decided
- Marketing `0.11.17`: Event panel dates use **ppc-date** (same lift menu as
  selects) instead of the native OS date picker. Density option labels
  shortened (no duplicated weeks).

### Deployed
- Yes — Version ID `95ac453d-0a46-4614-a22a-31656139d941`
  (https://ppc-homebase.pressplaycollective.workers.dev)

---

## 2026-08-03 — Vertical stripe tint fix (Cursor)

### What was built or decided
- Marketing `0.11.16`: Multi-mark day tint uses **vertical** colour bands
  (`to right`), not horizontal.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Remove week target strip (Cursor)

### What was built or decided
- Marketing `0.11.15`: Removed calendar **Target this week** Grid/Stories/
  Discover strip — right-click day marks replace it.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Vertical day tint + date field polish (Cursor)

### What was built or decided
- Marketing `0.11.14`: Multi-mark day tint is **vertical** (not diagonal).
  Event panel date/text fields match ppc-select trigger styling.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Day mark × + multi tint (Cursor)

### What was built or decided
- Marketing `0.11.13`: Marked days get a corner **×** to clear Grid/Story/
  Discover. Multi-mark days use a split gradient so all category colours
  show in the day box (not a single tint).

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Tinted drag + day marks + event panel (Cursor)

### What was built or decided
- Marketing `0.11.12`:
  - Dragging a **cue-only tinted day** moves the highlight only (no Need box).
  - Right-click a day → Grid / Story / Discover marks (manual). Week targets
    no longer auto-paint weekdays.
  - Event panel: Place Need slots section **collapses** when unticked; density
    **+ Add density…** opens a compact add form (same pattern as + Add type).

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Drag lead-up highlights (Cursor)

### What was built or decided
- Marketing `0.11.11`: Event lead-up / cadence **highlights** move with
  placements. Drag the tinted day body or the cue chip (e.g. Ode days).
  Vacated preferred dates no longer leave empty highlighted boxes; highlight
  follows the Need on the new day.

### Deployed
- Local only — deploy when asked.

---

## 2026-08-03 — Draggable cadence slots (Cursor)

### What was built or decided
- Marketing `0.11.10`: Calendar Need / cadence slots are **draggable** onto
  other days. Drop persists date (`slotMoved`), keeps event link. Event save
  no longer wipes moved slots — tops up preferred days only when a week is
  under its posts/week count.

### Deployed
- Local only — deploy when asked.

### Open / next
1. Hard-refresh `/marketing` — drag a Pinterest Need to another day; confirm
   it sticks after reload / event re-save.
2. Commit/push when asked.

---

## 2026-08-03 — Week view + Events bar + delete (Cursor)

### What was built or decided
- Marketing `0.11.9`:
  - Calendar **Week | Month** toggle (default Week, remembered). Prev/Next
    move by week or month; taller day cells in week view.
  - **Events** chip row under the nav (next to `+ Event` area) — click a
    chip to edit days/cadence. Makes event edit discoverable.
  - **Delete** on the edit-event panel (empty Need slots removed; filled
    content stays, unlinked).

### Deployed
- Local only — deploy when asked.

### Open / next
1. Hard-refresh `/marketing` — confirm `v0.11.9`; Week view; Events chips;
   open chip → Delete / edit weekdays.
2. Commit/push when asked.

---

## 2026-08-03 — Planner collapse + event weekdays / edit (Cursor)

### What was built or decided
- Planner `2.10.8`: past months start collapsed; current (+ future) open;
  scroll to current month on load; expand refreshes empty content.
- Marketing `0.11.8`:
  - Event panel **Post on** Mon–Sun picks (`slotWeekdays`); drives Need
    placement (custom days place on every selected weekday). Format change
    resets to format defaults (Pins → MWF).
  - Saving with slots on reconciles empty auto-slots (weekday/date edits
    no longer leave orphans).
  - Edit event: click Need/slot title (linked), lead-up cue, start/end pin,
    or **Edit event** in the schedule panel.

### Deployed
- Local only — deploy when asked.

### Open / next
1. Hard-refresh `/planner` — July collapsed, August open.
2. Hard-refresh `/marketing` — open Pinterest flow via slot title → change
   weekdays → Save; confirm slots move.
3. Commit/push when asked.

---

## 2026-08-03 — Cadence pin flood fix (Cursor)

### What was built or decided
- Marketing `0.11.7`: Through/Cadence anchors no longer paint a title pin on
  every day between start→end (that looked like daily “Pinterest flow” tags).
  Pins mark start (+ end if different) only. Lead-up/cadence day cues also
  skip when that day already has a Need/slot card for the same anchor
  (removes MWF double tags next to the cards).
- Need slot placement was already correct (Pins Mon/Wed/Fri) — display only.

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `2f0618dc-bd55-419f-a4cd-8a59518f300a`
- Marketing `0.11.7`.

### Open / next
1. Hard-refresh `/marketing` — confirm `v0.11.7`; Pinterest flow Need cards
   on MWF only, no daily grey tags / no doubles on those days.
2. Commit/push when asked.

---

## 2026-07-31 — EOD (Cursor)

### What shipped today
- **Live deploy** `b0dfcc55-…` → https://ppc-homebase.pressplaycollective.workers.dev
- Marketing **`0.11.6`**:
  - Cadence / through-dates Need slots (start→end) + clearer density UI;
    format picker (Pins Mon/Wed/Fri); Type **Cadence** + **+ Add type…**;
    event-panel `ppc-select` lift menus; lead-up off clears empty slots;
    lead-up/cadence cues show event name.
  - Split width + Ideas height memory fixed (stale cloud `layoutPrefs` no
    longer overwrites live resize on save).
  - Calendar / Pipeline views full-bleed again (Split inline width no longer
    sticks when leaving Split).
- Planner **`2.10.7`**: Overview category names editable per month; panel
  Category select; Enter-to-save rename fixed (`saveToFirestore` typo).
- Task Board unchanged `1.10.4`.

### Versions (live)
- Marketing `0.11.6` · Planner `2.10.7` · Task Board `1.10.4`
- Latest deploy: `b0dfcc55-d4f7-4de8-9278-a7ffa60ac974`

### Open / next
1. Commit/push uncommitted work on `cursor/homebase` when asked
   (keep `.cursor/settings.json` local).
2. Smoke: Cadence Pins 3/wk through Jan; Split/Ideas resize survives reload;
   Calendar tab full width; Overview rename Enter.
3. Parked: Need-slot → Fill from Ideas; project delete UI; dark theme;
   Unassigned rollover; cadence tune after real posting weeks.

### Notes for next session
- Short kickoff: “continue from handoff”.
- Local: `wrangler dev --port 8787 --remote` for live KV.
- Deploy only when asked.

---

## 2026-07-31 — Overview rename Enter fix (Cursor)

### What was built or decided
- Planner `2.10.7`: Overview category rename Enter was a no-op because commit
  called missing `saveToCloud` (real helper is `saveToFirestore`) — threw before
  refresh, so the input stayed open. Fixed call + hardened Enter/Esc (keydown
  + keyup), one rename at a time, always exit edit mode.

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `e1a4f32f-b7ef-49c2-ac5d-b74cb79a0de3`
- Planner `2.10.7`.

---

## 2026-07-31 — Calendar view full width (Cursor)

### What was built or decided
- Marketing `0.11.6`: Calendar (and Pipeline) view modes no longer stay stuck
  at the Split pane width. Inline flex/width from Split resize is cleared when
  leaving Split; Calendar-only CSS forces full-bleed calendar pane.

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `3d050b6d-85e4-4229-91ea-2902321f7031`
- Marketing `0.11.6` Calendar full-width fix.

### Open / next
1. Hard-refresh `/marketing` — Calendar tab should span the page.

---

## 2026-07-31 — Split layout memory fix (Cursor)

### What was built or decided
- Marketing `0.11.5`: Split calendar width + Ideas board height now stick.
  Root cause: `saveData` preferred stale cloud `layoutPrefs` over the live
  resize vars, so any later save (idea edit, etc.) wrote the old width back.
  Fix: always sync from in-memory split/mood; rewrite localStorage keys on
  every save; re-apply pane width + Ideas height after every `renderBoard`
  / refresh / init.
- Also includes `0.11.4`: event panel `ppc-select` dropdowns + **+ Add type…**
  (`customAnchorTypes`).

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `7816d528-7c63-4245-9e37-0d0fc6c17289`
- Marketing `0.11.5` (layout memory + ppc-select/custom types).

### Open / next
1. Hard-refresh `/marketing` — confirm `v0.11.5` (not cached `v0.5.8`).
2. Drag split + Ideas height, reload — should restore.
3. + Event → lift dropdowns; Type → + Add type….
4. Commit/push when asked.

---

## 2026-07-31 — Event panel ppc-select + custom types (Cursor)

### What was built or decided
- Marketing `0.11.4`: Event add/edit panel dropdowns use shared `ppc-select`
  (Type, Slot format, When to place, Density) — lift menus, not native OS.
- Type dropdown includes **+ Add type…**; inline name form adds a custom type
  persisted on marketing DATA as `customAnchorTypes: [{id,label}]`. Built-ins
  stay Event / Release / Cadence. Pins for custom types use cadence-like
  `.cal-anchor-pin--custom` styling. `normalizeAnchorType` accepts custom ids.

### Deployed
- Superseded by `0.11.5` / `7816d528-…` (see entry above).
- Earlier: `5499df55-1791-420f-b4db-422e8596722b`

### Open / next
- Covered by `0.11.5` entry above.

---

## 2026-07-31 — Cadence slots + clearer density UI (Cursor)

### What was built or decided
- Marketing `0.11.3`: Event panel content placement redesigned.
  - **When:** Before start (lead-up) *or* Between start & end (ongoing cadence).
  - **Slot format:** IG Post / Story / Pinterest / Reel (Pinterest uses Mon/Wed/Fri).
  - Type **Cadence (ongoing)** defaults to through-dates + Pinterest.
  - Density presets: clearer Name / Weeks before start / Posts each week labels;
    weeks hidden in through mode; Add only saves a preset — Save event places slots.
- Fits “Pinterest 3×/week until January” without AI slot stuffing.
- Also ships Planner `2.10.6` (per-month overview cat rename + panel category select).

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `76b621df-991c-4f5a-9ece-a4ef1c0b3fb8`
- Removed accidental Cursor edit-conflict copy of `marketing.html` before clean redeploy.

### Open / next
1. Hard-refresh `/marketing` — confirm `v0.11.3`; create Cadence Pins through Jan.
2. Hard-refresh `/planner` — confirm `v2.10.6` overview rename + category select.
3. Commit/push when asked.

---

## 2026-07-31 — Lead-up off + planner cats (Cursor)

### What was built or decided
- Marketing `0.11.2`: Lead-up toggle lives on the **event panel** (not Need
  cards). Uncheck + Save clears empty auto lead-up slots; filled content
  stays. Day cues + empty Need slots show the event name (not just “Lead-up”).
- Planner `2.10.6`: Overview category labels editable **per month** (click
  name → rename; clear restores default). Card panel Category is a coloured
  select so you can refile pills.

### Deployed
- Local only — deploy when asked.

### Open / next
1. Smoke-test: open event → uncheck lead-up → empty slots gone; cues named.
2. Overview rename for one month only; change a pill’s category in panel.
3. Commit/push when asked.

---

## 2026-07-31 — EOD (Cursor)


### Versions (live)
- Marketing `0.11.1` · Planner `2.10.5` · Task Board `1.10.4`
- Latest deploy: `1bf23828-8623-45c4-ba97-5b605762d680`

### Open / next
1. Commit/push uncommitted Marketing/Planner/HANDOFF on
   `cursor/homebase` when asked (`.cursor/settings.json` stay local).
2. Delete old `ppc-planner-worker` folder when unlocked.
3. Calendar cadence: tune after real posting weeks; parked project delete UI /
   dark theme / Unassigned rollover.

### Notes for next session
- Short kickoff: “continue from handoff”.
- Local: `wrangler dev --port 8787 --remote` if you need production data.
- Deploy only when asked.

---

## 2026-07-31 — Marketing layout memory (Cursor)

### What was built or decided
- Marketing `0.11.1`: Split calendar width + Ideas board height now remember
  reliably. localStorage remains personal (`ppc-marketing-split-pct` /
  `ppc-marketing-mood-h`); on drag also writes `DATA.layoutPrefs` into
  marketing KV for team defaults. Restore: local first → cloud prefs →
  hardcoded defaults. Remount/`renderBoard` re-applies CSS vars.

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `1bf23828-8623-45c4-ba97-5b605762d680`
- Also ships Marketing `0.11.0` week calendar + Event lead-up, Planner
  `2.10.5` revenue-chart load-flash fix.

### Open / next
1. Hard-refresh live `/marketing` — confirm `v0.11.1`, week rows, + Event,
   Split/Ideas layout memory.
2. Hard-refresh `/planner` — confirm `v2.10.5`, no chart flash.
3. Commit/push when asked (GitHub remote now `ppc-homebase`).

---

## 2026-07-31 — Marketing week calendar + events (Cursor)

### What was built or decided
- Marketing `0.11.0`: Content Calendar uses Planner-style **week rows** —
  Earlier weeks collapsed (current month / past months), live weeks open,
  Prev/Today/Next month nav kept. **+ Event** opens create/edit panel
  (name, type Event|Release, dates, description, lead-up checkbox + rule).
- Lead-up: sparse Need `ig-post` slots on **Mon/Tue/Thu/Fri only**, ~2/week;
  Event = 3 weeks, Release = 4 weeks; **Add rule** for longer windows.
  Idempotent per anchor+date; days get Lead-up highlight cue.
- Planner `2.10.5`: hide Monthly Revenue chart until first `renderVertical`
  (kills load flash of empty chart before calendar paints).
- Cursor Agents stay keyed to the folder the chat was opened in — use
  `ppc-homebase` for new threads; old chats stay under `ppc-planner*`.

### Deployed
- Local only — deploy when asked.

### Open / next
1. Smoke-test local `/marketing` week collapse + + Event lead-up placement.
2. Smoke-test `/planner` — no revenue-chart flash on navigate from Home.
3. Deploy when asked.
4. Prefer `wrangler dev --remote` when you need live KV data locally
   (plain `wrangler dev` uses empty local KV — looks like missing/old cards).

### Notes
- GitHub remote now `https://github.com/jarvis-tuttlebee/ppc-homebase.git`
  (repo renamed; old Agents threads stay under `ppc-planner*`).

---

## 2026-07-31 — EOD (Cursor)

### What shipped today
- **PPC - HOMEBASE** rename live: worker `ppc-homebase`, URL
  https://ppc-homebase.pressplaycollective.workers.dev (`85db5e40-…`).
  Old `ppc-planner` worker deleted (404).
- **Marketing calendar** progressed through the day → live ~`0.10.3`:
  month grid (no week chrome), one Mon–Sun **Target this week** strip,
  planner-family day pills + dashed `+`, Split | Calendar | Pipeline modes,
  split resize gutter, Ideas height gutter + scroll-zoom; Review caption /
  tags / music (`0.10.0`).
- **Planner ↔ Task Board sync:** Save no longer clobbered by stale board
  fetch; undated cards → Unassigned / Any; mirrors update (not delete);
  card delete cleans planner mirrors. Planner `2.10.4` (save crash typo),
  Kanban `1.10.4`.
- **Home:** title encoding fix, master-res logo (`?v=5`), tag → Homebase /
  now **PPC - HOMEBASE**.
- Deduped bad planner/kanban mirrors earlier in the day.
- Project rule `.cursor/rules/handoff.mdc` (always apply) so new agents
  read `HANDOFF.md` first without a long kickoff prompt.
- Branch `cursor/homebase` has prior Review/calendar work
  pushed; local still has uncommitted rename + polish on top.

### Versions (live)
- Canonical: https://ppc-homebase.pressplaycollective.workers.dev
- Marketing `0.10.3` · Planner `2.10.4` · Task Board `1.10.4`
- Latest homebase deploy: `85db5e40-60a7-4976-bc4d-1411162fe681`

### Open / next
1. Open Cursor on `…/Press Play Collective/ppc-homebase` (not the old
   `ppc-planner-worker` folder); delete old folder when unlocked.
2. Rename GitHub repo when `gh` is available (remote still `ppc-planner`).
3. Commit/push remaining local changes on `cursor/homebase`
   when asked.
4. Fix title mojibake again if tabs show `PPC - HOMEBASE � …` (UTF-8 dash).
5. Calendar cadence: keep grid-first; tune after real posting weeks.
6. Parked: Need-slot → “Fill from Ideas”; project delete UI re-home;
   planner Projects/Releases; dark theme; Unassigned month rollover.

### Notes for next session
- Short kickoff is enough: “continue from handoff” — rule loads HANDOFF.
- Prefer `wrangler dev` on `:8787`; deploy only when asked.
- Format **IG Post** fills the calendar grid counter; Reels optional.

---

## 2026-07-31 — Rename to PPC - HOMEBASE (Cursor)

### What was built or decided
- Worker renamed `ppc-planner` → `ppc-homebase`. Canonical live URL is now
  https://ppc-homebase.pressplaycollective.workers.dev
- Branding already in place: titles / Home tag `PPC - HOMEBASE`; tool names
  stay Annual Planner / Task Board / Marketing. `localStorage` keys unchanged
  (`ppc-planner-data`, etc.).
- Local folder rename + GitHub rename attempted in same pass (see Deploy /
  notes below if anything failed).

### Deployed
- Live: https://ppc-homebase.pressplaycollective.workers.dev
- Version: `85db5e40-60a7-4976-bc4d-1411162fe681`
- Old worker `ppc-planner` deleted; old URL now 404.
- Local copy at `…/Press Play Collective/ppc-homebase` (in-place rename
  blocked while Cursor had the old folder open; old `ppc-planner-worker`
  may still exist — delete manually when unlocked).
- GitHub rename skipped (`gh` CLI not on PATH); remote still
  `https://github.com/jarvis-tuttlebee/ppc-planner.git`.

---

## 2026-07-31 — Ideas height + scroll-zoom (Cursor)

### What was built or decided
- Marketing `0.10.3`: Ideas board has a bottom drag gutter to resize height
  (persisted). Scroll over the board zooms (no Ctrl); drag empty space pans.
- Also ships Split horizontal resize gutter from `0.10.2`.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `e843546d-5f9f-4dc2-bfce-8c236541dcd8`

---

## 2026-07-31 — Split view resize drag (Cursor)

### What was built or decided
- Marketing `0.10.2`: Split layout has a drag gutter between Calendar and
  Pipeline (persists width %). Double-click gutter resets to default;
  arrow keys nudge when focused.

### Deployed
- Included in `e843546d-…` with `0.10.3`.

---

## 2026-07-31 — Dedupes + Marketing view modes (Cursor)

### What was built or decided
- Removed Homebase duplicates (archived first):
  - Planner: double-mirror Ode (`mir-kmir-…`), orphan Eliza event, undated
    Lock in Printer mirror.
  - Task Board: undated Manufacturer sourcing (kept planner-linked `kmir-…`).
- Marketing `0.10.1`: layout toggles **Split | Calendar | Pipeline** (persisted).
  Split uses a narrower/denser calendar so the Ideas→Review pipeline has room.
  Parked for later: Need-slot → “Fill from Ideas” side panel.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `de4c1e0f-3a49-421a-ad0b-3b23242a2baa`

---

## 2026-07-31 — Planner save crash fix (Cursor)

### What was built or decided
- Planner `2.10.4`: panel Save (and a few drag/delete paths) called a
  misspelled persist helper that did not exist → toast
  "Could not save — try again". Pointed those call sites at the real
  `saveTo*` function.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `a66fdbeb-e075-4718-b1ec-972a91a0515f`

---

## 2026-07-31 — Review caption / tags / music (Cursor)

### What was built or decided
- Marketing `0.10.0`: Content Review publish package fields — **Caption**,
  **Tags**, **Music** (before Ready to schedule). Same fields editable on
  Calendar panel after handoff. Tweaks placeholder no longer mentions caption.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `3d333a2f-e2ee-4d94-9f31-09c2faad768a`
- Removed leftover Cursor edit-conflict copy of `marketing.html` before clean redeploy.

---

## 2026-07-31 — Deploy Home + logo (Cursor)

### What was built or decided
- Deployed Home title fix, master-res logo (`?v=5`), Homebase tag, plus latest
  planner/kanban/marketing HTML.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `8b312a06-81e1-44da-b683-792aea5367ca`

---

## 2026-07-31 — Home title + logo + Homebase tag (Cursor)

### What was built or decided
- Fixed Home tab title mojibake (`ΓÇö` → proper `—`): was corrupted UTF-8
  in `index.html` (`Press Play — Home`). `:8787` is just the local port.
- Replaced tiny compressed logo (518×126 / 3KB) with master-res wordmark
  (1346×280); cache `?v=5` on Home / Planner / Kanban / Marketing.
- Tag under logo: **Internal Tools** → **Homebase**.

### Deployed
- Local only until asked (or pending prior sync deploy).

---

## 2026-07-31 - Deploy Planner 2.10.3 + Kanban 1.10.4 (Cursor)

### What was built or decided
- Deployed Planner `2.10.3` + Kanban `1.10.4` save/sync fixes (Marketing already live earlier).
- Removed leftover Cursor edit-conflict copy of `kanban.html` from `public/` before upload.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `edef956d-242d-4216-9136-dd4862f0957a`

---

## 2026-07-31 — Planner Save + board↔planner sync (Cursor)

### What was built or decided
- **Save changes bug (planner `2.10.3`):** panel save could throw on
  subtasks / then `syncDateMirrors` clobber just-saved linked pills from a
  stale board fetch. Fixed with scoped `readSubtasks`, try/catch + toast,
  `cache: 'no-store'`, `preferLocalId` so board→planner doesn't overwrite the
  pill you just saved, and relative `/api/*` URLs.
- Clearing a linked card's date parks it in **Unassigned / Any** (not deleted).
- Orphan `srcCardId` mirrors dropped when the Task Board card is gone.
- **Kanban `1.10.4`:** undated cards → Unassigned / Any; `upsertPlannerMirror`
  updates parked mirrors instead of deleting them; no race with auto-assign;
  delete card removes planner mirrors; relative APIs + `cache: 'no-store'`.

### Deployed
- Local only — deploy when asked.

---

## 2026-07-31 — Deploy Marketing 0.9.9 (Cursor)

### What was built or decided
- Deployed Marketing `0.9.9` (month grid, one weekly target, split view,
  planner-family day cells).
- Removed accidental Cursor edit-conflict copies of `marketing.html` from
  `public/` and redeployed clean.

### Deployed
- Live: https://ppc-planner.pressplaycollective.workers.dev
- Version: `1df2acfd-0b15-4fab-bcd5-9a7ff16ab15e`

---

## 2026-07-31 — Month grid, no week chrome (Cursor)

### What was built or decided
- Marketing `0.9.9`: calendar is one month grid (month name + dates), not
  stacked week sections with week-range labels. Target strip label is plain
  **Target this week** (no Jul 27–Aug 2 range).

### Deployed
- Local only.

---

## 2026-07-31 — One weekly target strip (Cursor)

### What was built or decided
- Marketing `0.9.8`: removed per-week goal / Grid·Stories·Discover strips under
  each calendar week row. Only the top **Target this week** remains.
- Week goals are Mon–Sun; form clears for the new week after Sunday ends
  (auto-refresh Monday). Past weeks keep saved numbers for day cues.

### Deployed
- Local only.

---

## 2026-07-31 — Calendar split + planner-family days (Cursor)

### What was built or decided
- Marketing `0.9.7`: desktop **split view** — Calendar sticky left, production
  pipeline (Ideas→Review) right; stacks on narrow screens.
- Day cells match **Annual Planner** family: pill cards + dashed `+` (not
  whole-day click / dashed unscheduled box). Target-day highlights + Grid /
  Story / Discover cues kept.
- Slot status is a compact **Need / Open / Ready** chip (click toggles
  scheduled); full Scheduled/Unscheduled select stays in the side panel.
- Content layer + campaign anchor use homebase `createPpcSelect`.

### Deployed
- Local only.

---

## 2026-07-31 — Editable weekly targets (Cursor)

### What was built or decided
- Marketing `0.9.6`: removed phase names (Steady grid / Ode warm-up etc.).
- **Target this week** is editable: goal note + Grid / Stories / Discover
  counts. Same controls under each week row. Stored in `DATA.weekGoals`
  keyed by week-start Sunday. Day highlights follow those numbers.

### Deployed
- Local only.

---

## 2026-07-31 — Calendar first + quiet week label (Cursor)

### What was built or decided
- Marketing `0.9.5`: **Content Calendar** moved to top of Marketing sections;
  production pipeline (Ideas → Prep → Exec → Review) stays below.
- Calendar expands by default; plan dates first, fill from pipeline under.
- Removed “Support week (unavailable)” label — that window is neutral
  **Steady grid** with 0 targets (team doesn’t need the internal reason).

### Deployed
- Local only.

---

## 2026-07-31 — Calendar-first Need content + Pinterest days (Cursor)

### What was built or decided
- Marketing `0.9.4`: **click a calendar day** → Need content menu (IG Post /
  Story / Pinterest / Reel) creates a dashed placeholder slot on that date.
- Placeholder = `needContent` + Unscheduled; fill Idea text to clear the need.
- **Pinterest** target days Mon/Wed/Fri (every second weekday) with Pin cues.
- Ode pace softened to **~1 grid/week** (~5 posts lead-up). Support week 0.
- Locked plan notes: venue shoot **Fri 7 Aug**; poster **~14 Aug** (3 weeks out);
  5–6 Ode posts max; world-building fills if capacity allows.
- `cadence.rhythm = press-play-v2`.

### Open / next
1. Hard-refresh local `/marketing`; click Aug days to place Ode slots.
2. Deploy when asked.

### Deployed
- Local only. Live still `0.9.1` (`c71f06ca-…`).

---

## 2026-07-31 — Press Play days + calendar status (Cursor)

### What was built or decided
- Marketing `0.9.3`: publish rhythm = **Mon/Thu** (+ Tue/Fri extras) —
  Press Play days only. Stories share those days (companion with grid).
- **30 Jul–3 Aug** = Support week (0 targets) — unavailable.
- Softened later phases (no 3-grid / 4-story ramps); floor stays ~2+2.
- Calendar cards: **Scheduled / Unscheduled** status dropdown (slot + panel
  + unscheduled queue), Task Board–style coloured select.
- `cadence.rhythm = press-play-v1` one-time upgrades old Tue/Fri pattern.

### Open / next
1. Smoke-test local calendar highlights on Mon/Thu + status dropdown.
2. Deploy when asked.

### Deployed
- Local only until asked. Live still `0.9.1` (`c71f06ca-…`).

---

## 2026-07-31 — Calendar target days + Review Need date (Cursor)

### What was built or decided
- Marketing `0.9.2`: publish rhythm on cadence (`Tue/Fri` grid, `Wed/Sat`
  stories; extras Sun/Mon when phase needs 3).
- Calendar day cells highlight **target** (empty) vs **filled**; Grid/Story cues.
- Review: **Need date** badge + count strip when `scheduleAt` empty.
- Aug–Sep floor ~18–20 grid posts + ~18–20 story days (phase table).
- Vault Marketing System todos for day highlight + Need date marked done.

### Open / next
1. Smoke-test local `/marketing` calendar + Review undated cards.
2. Schedule 1–2 grid posts onto Tue/Fri this week.
3. Deploy when asked; project delete UI / dark polish still parked.

### Deployed
- Local only until asked. Live still `0.9.1` (`c71f06ca-…`).

---

## 2026-07-30 — EOD (Cursor)

### What shipped today
- **Task Board** `1.10.3` — centred project titles, drag polish, typographic nav.
- **Marketing pipeline:** Review board (`0.8.0`) → month calendar (`0.9.0`) →
  **grid-first cadence** (`0.9.1`).
- **Content Review:** inspo + context + shot media + outcome/tweaks + schedule handoff.
- **Content Calendar:** month grid, Ode (4 Sep) + FDW/008 (22–25 Oct) anchors,
  phase strip, unscheduled queue; targets = **grid posts first** (solo capacity).
- Re-read Phase 2 strategy doc; shifted from 4-week release cycle to
  event-anchored + steady grid rhythm.

### Versions (live)
- Planner `2.10.2` · Task Board `1.10.3` · Marketing **`0.9.1`**
- Latest deploy: `c71f06ca-123a-44d4-8dc6-30accca48f89`
- https://ppc-planner.pressplaycollective.workers.dev

### Open / next
1. Schedule 1–2 grid posts this week; tune `cadence` after a few weeks of real output.
2. Project delete UI re-home; planner Projects/Releases parked; dark theme polish.
3. Local changes still uncommitted on `main` — commit when asked.
4. `wrangler dev` on `:8787` for local; restart if connection refused.

### Notes for next session
- Format **IG Post** fills the grid counter on the calendar.
- Reels are optional — only when you have footage.
- No intern yet: keep targets low-friction; system should reduce guilt, not add quota pressure.

---

## 2026-07-30 — Calendar cadence: grid-first (Cursor)

### What was built or decided
- Marketing `0.9.1`: phase targets retuned for **solo capacity** (no intern yet).
- Primary weekly metric = **IG grid posts** (`ig-post`), not Reels/carousels.
- Baseline ~**2 grid posts + 2 story days/week**; Reels optional/bonus when footage exists.
- Phases renamed (Steady grid, Ode warm-up, etc.); lower story targets.

### Open / next
1. Use calendar for 2–3 weeks; adjust `cadence` from real output.
2. Resume: planner delete UI, dark theme polish, commit when asked.

### Deployed
- Live: `c71f06ca-123a-44d4-8dc6-30accca48f89`
- https://ppc-planner.pressplaycollective.workers.dev/marketing
- Marketing `0.9.1` (grid-first cadence on top of `0.9.0` calendar).

---

## 2026-07-30 — Content Calendar month grid (Cursor)

### What was built or decided
- Marketing `0.9.0`: Content Calendar is a **month grid** (not a sorted list).
- **Anchors** seeded: Ode to Sirens (4 Sep), 008 @ FDW (22–25 Oct, night 24 Oct).
- **Phase strip** + per-week summary; scheduled cards on day cells; unscheduled queue.
- Schedule panel: content layer + campaign anchor link.

### Deployed
- Superseded by `0.9.1` deploy above (`c71f06ca-…`).

---

## 2026-07-30 — Content Review Board (Cursor)

### What was built or decided
- Marketing `0.8.0`: **Content Review** + minimal **Content Calendar** list.
- Exec → Review arm-then-apply (same card id). Review panel: inspo thumb,
  collapsible plan/exec context, shot/edited media well (drop/paste image or
  video poster) + Drive/video URL, Content outcome, Tweaks, Ready to schedule
  (date; pillar/format = content type).
- Review → Calendar moves card into `sections.schedule` (date-sorted list).
- Archive restore supports `review` + `schedule` kinds.
- Calendar list is functional handoff only — real calendar layout next.

### What's mid-flight / not finished
- Full calendar grid / month layout still not built (list only — works, wrong UX).
- No video binary in KV — poster image + URL only.

### Open / next
1. Build Content Calendar month layout (replace sorted list).
2. Project delete UI re-home; planner Projects/Releases parked; dark theme polish.
3. Commit when asked.

### Deployed
- Live: `044ef96d-33d6-4383-92f5-59cbcc71669e`
- https://ppc-planner.pressplaycollective.workers.dev
- Marketing `0.8.0` (Content Review + schedule list handoff).

---

## 2026-07-30 — Task Board polish + tighter nav tracking (Cursor)

### What was built or decided
- Task Board project titles centred (equal side columns).
- Project drag: 3-line grip icon; lift/scale while dragging; insert line above/below drop target.
- Home + app nav letter-spacing tightened (`0.06em`) to match body type.

### Deployed
- Live: `59491306-4ce4-4927-ba69-2a062cdb53ba`
- https://ppc-planner.pressplaycollective.workers.dev
- Task Board `1.10.3` + typographic nav + tighter tracking.

---

## 2026-07-30 — Typographic nav (Cursor)

### What was built or decided
- Removed outline pills from Home + app nav. All-caps, tracked type in black /
  slate (`#2C2C2C` / `#6B7A8D`); active = darker weight, no indigo fill.
- Home menu is a hairline-separated vertical list (site-style).
- Settings gear is borderless; dark mode matches.

### Deployed
- Included in `59491306-4ce4-4927-ba69-2a062cdb53ba`.

---

## 2026-07-30 — End of day (Cursor)

### What shipped today
- **Home** at `/` (logo + 3 pills); planner at `/planner`.
- **Pill save fix:** await full kanban patch before `syncDateMirrors()`; empty-title toast.
- **Calendar:** Sun–Sat month grid; past weeks under **Earlier weeks**; today marker.
- **Task Board:** Priority section; no legend / Board / Projects pills; coloured titles;
  `+` to add project; **Complete projects** + `::` drag reorder/complete.
- **Archive (30d)** + unified **Settings** (gear, right of nav): Archive · Dark · Refresh.
  Shared `/js/ppc-homebase.js` + `/api/archive`.
- **Logo:** black wordmark from transparent `pressplay-logo.png` (first black file was a
  solid JPEG — fixed + redeployed). Logo → `/`; Home pill removed.

### Versions (live)
- Planner `2.10.2` · Task Board `1.10.2` · Marketing `0.7.4`
- Logo fix deploy: `15d3b625-8b9b-47c9-995f-38490f4be326`
- Earlier EOD: `d3f48cc9-f64b-4a21-b7f9-099696af257c`
- https://ppc-planner.pressplaycollective.workers.dev

### Open / next
1. Project delete UI removed with Projects view — re-home if needed.
2. Old planner Projects/Releases settings still parked (hidden).
3. Kanban/Marketing dark theme is lightweight only.
4. Local changes may still be uncommitted on `main` (incl. `public/planner.html`,
   `public/js/`, logos) — commit when asked.

### Notes for next session
- Prefer local `wrangler dev` on `:8787`; deploy only when asked.
- Calendar is grid (not flat date list). Settings is gear icon, not a nav pill.
- Soft-delete goes through `PPC.archivePush` / Settings → Archive.

---

## 2026-07-30 — Black logo as Home (Cursor)

### What was built or decided
- Swapped header/home logos to `pressplay-logo-black.png` (PRESS PLAY COLLECTIVE).
- Removed Home nav pill on Planner / Task Board / Marketing; logo links to `/`.
- App name sits in the header right on Kanban/Marketing.

### Deployed
- See end-of-day entry above.

---

## 2026-07-30 — Calendar month grid (Cursor)

### What was built or decided
- Planner Calendar is a **Sun–Sat month grid** (shared DOW header, week rows,
  bleed days) — not the flat date list.
- In the current month, weeks that have fully ended collapse under
  **Earlier weeks**; expand state in `localStorage`. Today marked on the day
  number. Unassigned / Any kept.

### Deployed
- Earlier today: `20fe48c1-3aa5-422c-a949-517e47387135` (pre-logo).
- Logo + EOD deploy: see end-of-day entry.

---

## 2026-07-30 — Task Board layout + Settings icon (Cursor)

### What was built or decided
- Task Board: removed colour legend and Board/Projects nav pills.
- Section rows: no numbers/dots; project titles use category colour.
- `+` under active projects opens new-project modal; **Complete projects**
  section at bottom (`project.completed`); `::` handle reorders / drags into
  Complete (or back onto `+` / active rows to restore).
- Settings is a gear icon on the right of the nav on Planner, Task Board,
  and Marketing (not a pill).

### What's mid-flight / not finished
- Project delete UI was only on the old Projects view; not re-added yet.

### Deployed
- Included in day’s deploys — see end-of-day entry.

---

## 2026-07-30 — Homebase platform updates (Cursor)

### What was built or decided
- **Home restored** at `/` (logo + 3 pills); Annual Planner moved to
  `/planner`. Nav later: logo → `/` (Home pill removed).
- **Pill save fix:** linked pills await full kanban patch (title/body/tasks/
  project/status/dueDate) before `syncDateMirrors()`; empty title toast.
- **Calendar:** evolved to Sun–Sat month grid (flat list abandoned).
- **Priority tasks** virtual section above Misc (due-date, not complete;
  drop does not change `project`).
- **Soft-delete Archive (30d):** `/api/archive` KV + `/js/ppc-homebase.js`;
  deletes from planner/kanban/marketing archive; Recover + toast.
- **Unified Settings:** Archive · Dark mode · Refresh. Shared dark via
  `localStorage` `ppc-dark-mode`.

### What's mid-flight / not finished
- Old planner Projects/Releases settings parked (hidden), not redesigned.
- Kanban/Marketing dark theme is lightweight (shared CSS), not full polish.

### Deployed
- See end-of-day entry.

---

## 2026-07-30 — Calendar rename + Ideas restack (Cursor)

### What was built or decided
- Marketing `0.7.1`:
  - Section label **Content Schedule** → **Content Calendar** (id still
    `schedule`).
  - Prep: pillar colour dots removed; pillar + format titles centred.
  - Ideas: height-aware column pack on move-to-Prep (and forced restack) so
    remaining cards close gaps with an 8px gap and don’t overlap portraits.

### What's mid-flight / not finished
- Local only — deploy when asked.

### Next logical step
1. Smoke-test Prep headers + Ideas reshuffle after Prepare.
2. Deploy when ready.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.7.1` local).

---

## 2026-07-30 — Prep columns + shared selects (Cursor)

### What was built or decided
- Marketing `0.7.0`:
  - Removed Placement note from Prep UI (data kept if present; calendar later).
  - Prep lanes fill row width (no empty gutter). Format columns:
    Organic unchanged; Email = Campaign / Flow / Automation / Newsletter;
    Ads = Campaign / Ad sets / Ads; Website = Design / Blog / Features.
    Old format IDs migrate (email→campaign, meta-ad→campaign, website→design).
  - Shared `/js/ppc-select.js` custom select (lift menu). Coloured only when
    needed (Marketing pillar/category; Kanban category + status; Planner
    status). Format / project / column / week stay neutral.

### What's mid-flight / not finished
- Local only — deploy when asked.
- Email/Website column labels can still be tuned from feedback.

### Next logical step
1. Smoke-test Marketing Prep columns + selects; Planner/Kanban panel selects.
2. Deploy when ready.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.7.0` local).

---

## 2026-07-30 — Panel list bullets stay inside (Cursor)

### What was built or decided
- Marketing `0.6.9`: `.panel-desc` lists get left padding so bullets don’t
  render outside the field border; overflow clipped/scrollable.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.6.9` local).

---

## 2026-07-30 — Ideas open crash fix (Cursor)

### What was built or decided
- Marketing `0.6.8`: click-to-open was broken for everyone (not local-only).
  `openPanel` → `buildIdeaPanelProps` called `getElementById('pCat')` before
  the color-select was in the document → TypeError, panel never opened.
  Switched Category/Pillar wiring to `onChange` callbacks.

### What's mid-flight / not finished
- Local only — deploy when asked.

### Next logical step
1. Hard-refresh and confirm Ideas cards open.
2. Deploy when ready.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.6.8` local).

---

## 2026-07-30 — Ideas click-to-open fix (Cursor)

### What was built or decided
- Marketing `0.6.7`: Ideas cards open on any non-drag click (incl. image).
  Drag threshold now uses screen pixels (canvas-space threshold broke opens
  when zoomed out). Native image drag disabled. Image click still arms
  paste focus when opening.

### What's mid-flight / not finished
- Local only — deploy when asked.

### Next logical step
1. Hard-refresh and confirm click opens Ideas cards.
2. Deploy when ready.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.6.7` local).

---

## 2026-07-30 — Exec field collapse + Ideas open fix (Cursor)

### What was built or decided
- Marketing `0.6.6`:
  - Ideas cards: open on mouseup when not dragged (`mousedown` preventDefault
    was killing click). Image still click=paste focus, dblclick=open.
  - Execution panel: removed duplicate **Execution** notes. Stages stay
    Prep → Exec. Exec fields = Idea + Production plan (from Prep) +
    Products / Location / Requirements / Date. Legacy `executionNotes`
    fold into empty productionPlan once then deleted.
  - Canvas coords synced to 8000×5600 with viewport background.

### What's mid-flight / not finished
- Local only — deploy when asked.

### Next logical step
1. Smoke-test Ideas click-to-open + Exec panel without Execution notes.
2. Deploy when ready.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.6.6` local).

---

## 2026-07-30 — Colored Pillar/Category dropdown (Cursor)

### What was built or decided
- Marketing `0.6.5`: custom color select for Pillar (`pPillar`, `preparePillar`)
  and Ideas Category (`pCat`) — category-colored labels, no OS blue highlight,
  lift on hover/selected. Format stays native select.

### What's mid-flight / not finished
- Local only — deploy when asked.
- Production/Execution field overlap decision still pending.

### Next logical step
1. Smoke-test Pillar/Category menus on local `/marketing`.
2. Decide Production plan vs Execution notes.

### Deployed
- Still live `0.6.2` until asked (`0.6.3`–`0.6.5` local).

---

## 2026-07-30 — Ideas canvas + Prep lanes polish (Cursor)

### What was built or decided
- Marketing `0.6.4`:
  - Ideas canvas: viewport owns continuous dot background; canvas
    transparent + much larger so zoom-out doesn’t show an edge cut-off.
  - Prep format lanes: shared board with vertical column rules (not loose
    rounded cards).
  - Idea field consistent across Ideas / Prep / Exec (short, no fmt bar);
    Prep order remains Idea → Production plan → Placement note.
  - Pillar titles colored with category swatch for memory when choosing.
- Open design Q: Production plan vs Execution notes feel redundant —
  discuss before combining stages or collapsing fields.

### What's mid-flight / not finished
- Local only — deploy when asked.
- Production/Execution field overlap decision pending.

### Next logical step
1. Local smoke-test zoom-out + Prep column lines + pillar title colors.
2. Decide: keep stages, merge duplicate plan/notes fields (see chat).

### Deployed
- Still live `0.6.2` until asked to deploy (`0.6.3`–`0.6.4` local).

---

## 2026-07-30 — Ideas/Prep: Description → Idea (Cursor)

### What was built or decided
- Marketing `0.6.3`: Ideas + Prep side panel label **Description** → **Idea**;
  short height (same as Execution Idea); placeholder **Add an idea…**.
  Production plan / Placement note unchanged. Execution untouched.

### What's mid-flight / not finished
- Local only — deploy when asked. Continue Ideas + Prep → Execution polish.

### Next logical step
1. Local smoke-test Ideas + Prep panels (`wrangler dev` /marketing).
2. Deploy when ready, or next polish notes.

### Deployed
- Still live `0.6.2` (`c43e68f9-…`) until asked to deploy.

---

## 2026-07-30 — Prep polish → Execution bridge (Cursor)

### What was built or decided
- Marketing `0.6.0`:
  - Removed Prep **Duplicate** (park for Schedule/calendar — cross-format
    copies with publish-specific copy).
  - Prepare / Execute are arm-then-apply: click Prepare or Execute, then
    Enter / Ctrl+Enter (or the primary button). Plain save keeps panel open;
    click outside / Close to leave. Shift+Enter = newline while armed.
  - Execution: larger list cards; wide panel with image left; fields —
    Idea (short, from Prep body), Production plan, Execution notes,
    Products, Location, Requirements, Date/time.
  - Earlier: Ideas open UX, thumbs, Placement note rename, Prep × delete.

### What's mid-flight / not finished
- Calendar-stage Duplicate (change format + publish details).
- Full Execution polish from live testing; Review / Schedule still skeletons.
- Remaining Miro Ideas import deferred; Unassigned month-rollover parked.

### Known issues or things flagged but not fixed
- Marketing KV ~3 MB base64 images — watch growth.

### Next logical step
1. Smoke-test Prepare → Execute → exec panel fields on live.
2. Iterate Execution from feedback, or calendar Duplicate later.

### Deployed
- Version ID `c43e68f9-f422-4b67-b672-892382c86526` (0.6.2)
  → https://ppc-planner.pressplaycollective.workers.dev
---

## 2026-07-28 — EOD (Cursor)

### What was built or decided
- Marketing: Content Preparation board; Prepare inline (no modal); centred nav;
  Miro half-import earlier (27 ideas live).
- Planner: Sun–Sat weeks + bleed; Unassigned/Any (no Any column); complete sync
  + minimise; Overview prefs; drop Gantt + category legend.
- Kanban: centred nav; complete minimise; mirror/auto-assign updates.
- Deployed: `015041cb-386a-4e7b-b245-51968bfa7832`
  → https://ppc-planner.pressplaycollective.workers.dev
- Committed this EOD (marketing + planner + kanban + HANDOFF).

### What's mid-flight / not finished
- Remaining Miro import deferred.
- Unassigned month-rollover not done.
- Execution / Review / Schedule still skeletons.
- Portrait Ideas thumbnail whitespace may still need a pass.

### Known issues or things flagged but not fixed
- Marketing KV ~3 MB base64 images — watch growth.

### Next logical step
1. Continue Preparation board polish, or Unassigned rollover.
2. Pull on other machines before more edits.

---

## 2026-07-28 — Drop Gantt + legend (Cursor)

### What was built or decided
- Removed Gantt / horizontal view and Timeline/Gantt format menu.
- Removed category name/colour legend from planner heading; slim toolbar
  (Settings + Dark only). Planner `2.9.1`.

### Next logical step
- Continue Preparation board polish, or Unassigned month-rollover later.

### Deployed
- Version ID `015041cb-386a-4e7b-b245-51968bfa7832`
  → https://ppc-planner.pressplaycollective.workers.dev

---

## 2026-07-28 — Week bleed + complete sync (Cursor)

### What was built or decided
- Planner week scheme **5**: Sun–Sat weeks; trailing weeks **bleed** into the
  next month as live cells (not empty). Leading week only when Sunday is before
  the planner year (so Jul 1–4 still show). Later months don’t duplicate the
  previous month’s trailing week. July 2026 still has 5 calendar rows — that’s
  a real month grid; Aug won’t re-show the Jul 26 week.
- Complete sync both ways (status + Done column); Task Board complete cards
  minimise. Auto-assign → Unassigned / Any.
- Versions: planner `2.9.0`, kanban `1.9.2`. Not deployed.

### What's mid-flight / not finished
- Month rollover of leftover Unassigned still not done.
- Local uncommitted; deploy when asked.

### Next logical step
1. Smoke-test July weeks + Aug 1 bleed cell; complete sync both apps.
2. Deploy.

---

## 2026-07-28 — Calendar weeks + Unassigned/Any (Cursor)

### What was built or decided
- Removed week **Any** column. Renamed bottom row to **Unassigned / Any**.
- Former Any-slot cards (`week` set, `day` null) migrate to Unassigned.
- Week rows are true **Sun–Sat** calendar weeks (scheme 4); always 7 columns;
  out-of-month days are empty placeholders (no more 9–10 day week rows).
- Planner version `2.8.1`. Not deployed yet.

### What's mid-flight / not finished
- Month rollover of leftover Unassigned cards still not done.
- Local uncommitted HTML + HANDOFF.

### Known issues or things flagged but not fixed
- First load after deploy runs weekScheme 3→4 migrate once (re-bands dated
  pills; parks undated Any pills).

### Next logical step
1. Local smoke-test Week View (Jul should show proper Sun–Sat rows).
2. Deploy when ready.

---

## 2026-07-28 — Cross-app nav + planner S/M polish (Cursor)

### What was built or decided
- Unified centred nav (Home / Annual Planner / Task Board / Marketing) on
  planner + kanban (marketing already matched). Refresh removed; tab-focus
  refresh when panel closed.
- Planner: future months default to Overview; per-month Overview/Week choice
  persisted in localStorage. Complete pills minimised (`pill--complete`).
- Unassigned placement fix: await Task Board due-date clear on drop; keep
  parked mirrors with `week == null` instead of deleting them on sync.
- Versions: planner `2.8.0`, kanban `1.9.1`. Parked for later: merge
  Unassigned+Any + month rollover.

### What's mid-flight / not finished
- Local uncommitted across `index.html` / `kanban.html` / `marketing.html` /
  `HANDOFF.md`.
- Unassigned/Any merge + next-month rollover still not done.

### Known issues or things flagged but not fixed
- Base64 marketing images ~3 MB.
- Portrait Ideas thumbnail whitespace may still need a pass.
- Not deployed yet this pass — ask before `wrangler deploy`.

### Next logical step
1. Deploy when ready; smoke-test Unassigned park + Overview defaults.
2. Continue Preparation board, or tackle Unassigned/Any merge later.

---

## 2026-07-28 — Preparation UX: Prepare inline + nav polish (Cursor)

### What was built or decided
- Marketing nav pills centred; Refresh button removed.
- Auto-refresh on tab focus when side panel is closed (no hourly poll).
- Section heading colour dots removed (pillar swatches on prep board kept).
- Ideas panel: **Prepare** toggle expands Pillar + Format dropdowns inline;
  bottom button becomes **Prepare & save**; move modal deleted.
- Version `0.4.2`. Remaining Miro import deferred / out of scope.

### What's mid-flight / not finished
- Local uncommitted: `public/marketing.html` + `HANDOFF.md` (still vs `25aebb7`).
- Content Execution / Review / Schedule still skeletons.
- Portrait thumbnail whitespace on Ideas may still need a pass.

### Known issues or things flagged but not fixed
- Ideas KV payload ~3 MB base64 — watch size if library grows.
- Still no git commit/push of marketing.html / HANDOFF.

### Deployed
- Version ID `bc1b24f8-c642-4948-b465-ebdf17c76a99`
  → https://ppc-planner.pressplaycollective.workers.dev

### Next logical step
1. Confirm live shows v0.4.2 + Prepare inline (hard-refresh if needed).
2. Continue Preparation board polish, or commit/push when ready.

---

## 2026-07-28 — EOD: deploy + Miro half-import (Cursor)

### What was built or decided
- Miro half-import: **27** Content Ideas live (first 28 of 57 frame images;
  1 skipped 403). Empty body, `organic`, JPEG ≤1200 @ ~0.85; prep kept (3).
- Deployed: Version ID `2a698460-e0ae-43b8-aa04-007b664436a5`
  → https://ppc-planner.pressplaycollective.workers.dev
- Assets already matched prior Preparation deploy; worker redeployed clean.

### What's mid-flight / not finished
- Second half (~29) Miro images not imported (deferred).
- **Local uncommitted:** `public/marketing.html` + `HANDOFF.md` (Preparation
  UI + polish vs `25aebb7`). No commit/push this EOD.

### Known issues or things flagged but not fixed
- Ideas KV payload ~3 MB — watch before half-2 import.
- Portrait thumbnail whitespace may still need a pass.

### Next logical step
1. Commit/push Preparation + HANDOFF when ready.
2. Continue Preparation board (see newer entry above).

---

## 2026-07-28 — Miro Content Ideas half-import done (Cursor)

### What was built or decided
- Restored live Content Ideas from Miro Pressplay frame
  `3458764660977230640` (board `uXjVG9DCPEc=`): first 28 of 57 image items;
  **27** posted (1 skipped HTTP 403). `body: ''`, `cat: 'organic'`, JPEG max
  edge 1200 @ ~0.85 as `imageData`, packed compact mood-board grid.
- GET then POST `/api/marketing`: replaced sample ideas; kept preparation (3),
  execution/review/schedule empty. No commit.

### What's mid-flight / not finished
- Second half (~29) Miro images not imported.
- Still no git commit/push of today's marketing.html Preparation work.

### Known issues or things flagged but not fixed
- Payload ~3 MB base64 — watch size before half-2 import.

### Next logical step
- See EOD entry above.

---

## 2026-07-28 — Marketing Preparation + polish; Ideas wipe; Miro import parked (Cursor)

### What was built or decided
- **Content Preparation** shipped on `/marketing`: pillars Organic / Email / Ads /
  Website; Organic format lanes (IG Post, Reel, Story, Pinterest, TikTok).
- Marketing colour categories = pillars (not Task Board cats). TikTok = Organic
  format only.
- Move Ideas → Preparation (removes from Ideas); prep panel has production plan
  + fit note; drag between lanes; duplicate to another format.
- Empty pillars/lanes render as slim bars; lanes with cards scroll vertically.
- Ideas polish: restack on delete/move when sparse; Home nav pill; centred
  section titles; removed `001` numbers; `/` no longer triggers browser search;
  panel Image always between props and Description.
- Deployed safe init so a failed/empty cloud load does **not** POST sample data
  over real KV. Live version: `d73201e9-f470-4ae0-bcb2-32f52e9fcd0b`.

### What's mid-flight / not finished
- ~~Live Content Ideas wiped / Miro import parked~~ — half-import completed in
  session above.
- Content Execution / Review / Schedule still skeletons.
- **No git commit/push** of today's `marketing.html` / HANDOFF changes yet.

### Known issues or things flagged but not fixed
- Base64 images in KV size risk remains.
- Portrait thumbnail whitespace on Ideas may still need a pass.

### Next logical step
- See newer session entry above.

---

## 2026-07-27 — Marketing System Phase A: Content Ideas mood board (Cursor)

### What was built or decided
- New page **`/marketing`** — **Marketing System** header, five vertical
  sections (Task Board section pattern):
  1. **Content Ideas** — built: zoomable mood-board canvas with image cards,
     category-coloured cards, right-click empty space → Add card, drag image
     onto canvas or card, click image well then paste (`Ctrl+V`/`Cmd+V`),
     `+ Add idea` button, 4 sample cards, drag cards to reposition, drag empty
     space to pan, `Ctrl`+scroll to zoom, cards shrink as the idea count grows
  2. **Content Preparation** — skeleton (empty, "Coming in a later phase")
  3. **Content Execution** — skeleton
  4. **Content Review** — skeleton
  5. **Content Schedule** — skeleton
- New API **`/api/marketing`** → KV key `marketing` (ideas + reserved section
  arrays). Images stored on each card (`imageData`) with resized dimensions
  tracked for thumbnail/panel display.
- Nav links added on Annual Planner and Task Board → Marketing.
- Worker name / live URL stay **`ppc-planner`** (no hostname migration).
- No cross-links to planner or kanban yet.
- Cards now open a Task Board-style side panel for editing **Description** and
  **Category**. Category uses the PPC palette and tints the card like Task
  Board cards. Panel also shows a larger image preview.
- Portrait thumbnails were adjusted late in session to reduce side whitespace
  by matching the image well height more closely to image aspect ratio.

### What's mid-flight / not finished
- ~~Sections 2–5 not implemented — next agent picks up Content Preparation.~~
  Preparation shipped 2026-07-28; Execution / Review / Schedule remain.
- Committed/pushed as `25aebb7` after Phase A session.

### Known issues or things flagged but not fixed
- Base64 images in KV JSON will grow payload size — fine for reference
  mood-board images; move to R2/CDN if library gets large.
- Planner KV still has undated `mir-*` events (pre-existing).

### Next logical step
- See 2026-07-28 entry.

---

## 2026-07-25 — OTS Layout plan mirror spot-check (Cursor)

### What was built or decided
- Spot-checked live card **OTS - Layout plan** (`k1784776542819`, project
  Ode to Sirens, due `2026-08-07`) against Annual Planner mirror
  `mir-k1784776542819`.
- Baseline: exactly one ⇄ mirror, dates/slot match (Aug 2026 week 1 day 7).
- Live API tests (with restore): board→timeline due-date move PASS;
  timeline→board due-date move PASS; production date restored to
  `2026-08-07`.
- Cursor round-trip + GitHub push auth are confirmed working on this Mac.

### What's mid-flight / not finished
- Deploys stay manual (`npx wrangler deploy`) — unchanged.

### Known issues or things flagged but not fixed
- Planner KV still has several `mir-*` events with `srcCardId` but
  `dueDate: null` (undated mirrors left on the timeline). Not specific to
  OTS; worth a cleanup pass later if they clutter Aug/Jul views.

### Next logical step
- Hand Cursor real product work when ready. No deploy needed for this
  HANDOFF-only update.

---

## 2026-07-24 — Second agent swapped: Perplexity Computer → Cursor Pro (Claude Code)

### What was built or decided
- The second coding agent working on this repo alongside Claude Code is now
  **Cursor Pro**, not Perplexity Computer (Perplexity Pro was separately
  dropped/refunded on 2026-07-22 for research use — unrelated tool, noted
  here only to avoid confusion between the two).
- Repo cloned onto Jarvis's Mac at
  `~/Desktop/Press Play Collective/ppc-planner-worker` (deliberately outside
  the Obsidian vault — a code repo inside the vault risks iCloud sync
  conflicts and unnecessary Obsidian file indexing). Windows machine still
  has its own clone at the equivalent path; both point at the same GitHub
  remote.
- Cursor should open this exact folder and read this file first each
  session — same round-trip pattern used for any agent here: report
  understanding + flag anything mid-flight before making changes.

### What's mid-flight / not finished
- Deploys stay a single-agent/manual step (`npx wrangler deploy`) — Cursor
  and Claude Code both write code and push to GitHub, but do not deploy
  independently, to avoid version drift between the two live apps.
- ~~Jarvis to spot-check the "OTS - Layout plan" kanban card~~ — done
  2026-07-25 (see entry above).

### Known issues or things flagged but not fixed
- None new this session.

### Next logical step
- ~~Give Cursor its first read-only task~~ — done; round-trip confirmed.

---

## 2026-07-23 — Repo init (Claude Code)

### What was built or decided
- First git repo for this codebase — previously just a loose folder deployed
  straight to Cloudflare via `wrangler deploy`, no version control at all.
- Pushed initial commit to `https://github.com/jarvis-tuttlebee/ppc-planner.git`
  (`main` branch) so a second agent (Perplexity Computer) can work on this
  codebase in parallel without silently clobbering edits.
- Added `.gitignore` for `.wrangler/` (local wrangler cache/tmp, not source).

### What's mid-flight / not finished
- `public/kanban.html` (Task Board) was edited most recently (2026-07-23,
  before repo init) — worth checking `git log -p -- public/kanban.html`
  once there's more history, since this first commit has no prior diff to
  compare against.
- No CI/deploy automation from git — deploys are still manual
  (`npx wrangler deploy` from this folder). Pushing to GitHub does **not**
  automatically deploy.

### Known issues or things flagged but not fixed
- None flagged yet — this is the first tracked session.

### Next logical step
- Confirm the Perplexity agent can clone/pull from the GitHub remote and
  give it a small first task to verify the round-trip before relying on it.
- Whoever deploys next should run `wrangler deploy` manually after pulling
  latest — git and Cloudflare are not wired together.

---

## Quick reference

- **Live:** https://ppc-homebase.pressplaycollective.workers.dev
- **Deploy:** `npx wrangler deploy` from this folder (needs Node on PATH)
- **KV binding:** `PLANNER_KV` (id `2f3dc18365c2477595cc76e4f3303746`)
- **Structure:** `public/index.html` (Home), `public/planner.html` (Annual
  Planner), `public/kanban.html` (Task Board), `public/marketing.html`
  (Marketing System), `public/js/ppc-homebase.js` + `ppc-select.js`,
  `src/index.js` (Worker — `/api/data`, `/api/kanban`, `/api/kanban/patch`,
  `/api/marketing`, `/api/archive`)

