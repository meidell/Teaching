# SUMAS · Capstone Bachelors — notes for Claude

Split out of the root `CLAUDE.md` on 23 Oct 2026 (one file per course, loaded when working in this folder). The site-wide rules — shared runtime, data model, rules, secrets, conventions — stay in the root `CLAUDE.md`; read that first.

## SUMAS · Capstone "AI for Good" — Bachelors — `SUMAS/capstone-ba/`

The **Bachelors edition** of the capstone above, built 6 Oct 2026 from the
SUMAS Moodle course "2026 - Milan & Gland - Capstone: AI for Good -
Bachelors" (id 1447) as an **independent copy of `SUMAS/wind`** with its own
namespace and forums — then **reshaped on 7 Oct 2026, the first teaching
day**, on five instructions from Jan Erik: *forums and hand-ins on the site,
not Moodle · no letter-grade list on the hub · the exam is open book · the
capstone report is integrated into the site, modelled on last year's report
PDF · Week 1 is only about organising the project — eight students, two
teams of four · replace TotalEnergies with a similar Italian company active
in wind.* Everything the `SUMAS/wind` section says about the engine
(`capstone.js`, `schedule.js`, `forum.html`, `followup.html`,
`_build/count.py`, the progress denominator) still applies. What differs:

- **Own id / ns / keyPrefix `capstone-ba`**, folder `SUMAS/capstone-ba/`,
  rules block in `firebase-database-rules.json`; mirror entry in
  `/shared/config.js`; in `robots.txt`. Unlisted; the SUMAS landing page
  picks it up from `courses.json` by itself. ⚠ **The rules block grew three
  nodes on 7 Oct 2026 — `_files`, `_submissions` (copied from `omba401`) and
  `_teams` — and must be re-deployed** before the first group hour or every
  team write is refused (the pages say so; nothing is swallowed).
- ⚠ **Eight students, TWO TEAMS OF FOUR, ONE REPORT PER TEAM.** Declared in
  `schedule.js → TEAMS / TEAM_SIZE` and mirrored as `teams` in
  `courses.json`. **Team 1 may hold FIVE** since 21 Oct 2026 (Jan Erik: a
  ninth student, Tatiana): `schedule.js → TEAM_CAP = {t1:5}` and `S.cap(id)`,
  which the Week 1 picker reads instead of `TEAM_SIZE`. She was not in
  `_chat/_people`, `_teams` or any forum when the seat was opened, so she
  joins herself from `week1.html#team` once signed in. Teams form on `week1.html#team` (the picker refuses a
  fifth member, a student may move until the other team fills, may leave)
  and live at `<ns>/_teams/<t1|t2>/{name, members/<sid>{n,role,ts}}` —
  world-readable, names only; the hub paints both cards from it. The
  student's `<sid>/team` and `localStorage capstone-ba_team` remember the
  choice, but **the `_teams` node is authoritative** (`report.html`
  re-derives it on every load). Forums, self-checks and the exam stay
  individual; the three phase marks are the team's.
- **The report is `report.html` — one document per team, written on the
  site.** Eighteen sections (`r0`…`r18`) of a consulting report, a short
  guidance note under each heading, plus a four-answer **charter**
  (`c1`…`c4`, Week 1's work). ⚠ **This course never links or names last
  year's showcase report or its PDF** — Jan Erik, 7 Oct 2026: "they would
  only copy it". The sections were originally modelled on it and every
  page, the hub, the glossary, the report page and the deck notes carried
  a "last year: …" pointer; all of those were removed, and the few
  teaching passages that quoted the previous cohort's findings were
  de-attributed. Don't put the link, the "June 2026 cohort" or a
  "last year" note back into `SUMAS/capstone-ba/`. The showcase stays
  public under `/SUMAS/wind/`, where the MBA course still links it.
  `schedule.js → PHASES[].secs` names which sections each phase covers, so
  the hand-in panel counts words per phase from the same list. Data lives
  at `_teams/<t>/report/<sec> = {v,by,n,ts,owner}` and `charter/<key>`.
  **Editing model**: focus takes a lock (`lock/<sec> = {sid,n,ts}`,
  heartbeat 25 s, stale after 75 s), typing saves 1.2 s after the last
  keystroke, the page re-reads the team node every 8 s and refreshes every
  box nobody here is in; a box someone else holds is read-only with their
  name on it. Last save wins — the lock is what makes that safe; there is
  no merge and no history. **A hand-in is a snapshot**: `POST
  _teams/<t>/handin/<pid>` = `{ts,by,n,words,late,secs:{…}}` (create-once),
  plus a one-line `work/handin_<pid>` summary written into **every member's**
  node so each drawer shows it. `?team=t2` reads the other team (both teams
  can; the gate makes the page read-only for the instructor); `&v=<id>`
  reads a phase as handed in. Document view / Print renders the cover and
  the sections as a document. `handin.html?p=<id>` is the side door for a
  PDF (figures, an appendix) — the E1410 chunked uploader ported, recording
  `k` (the phase id) and `team`.
- **The dashboard's Handed in tab grew two axes** (`/shared/admin2.html`):
  a file with `k` lands in a column per hand-in kind (`courses.json →
  handins` fixes the order), and a course with `_teams` gets a team × phase
  table of snapshots above it, linking to `report.html?team=&v=`. A course
  with neither renders exactly as before.
- ⚠ **Week 1 is ORGANISING THE PROJECT, nothing else**: the brief, the plan
  table and grade weights (rendered from `schedule.js`), the team picker,
  the charter, a tools checklist, the live team presentation (no forum —
  see below), two films, fields `w1_role · w1_question · w1_group`, a six-question
  self-check on how the course works. The frameworks that used to open the
  course — the cone, trends vs uncertainties, scenarios, loops, the
  doughnut, the Ørsted case, the 2026 starting line — moved verbatim to
  **`toolkit.html`** (`data-module="toolkit"`, no `data-step`, counts for
  nothing; Week 2 assumes it has been read). The Thursday card on Week 1 is
  the slim one-line strip (`.thu.slim`); weeks 2–10 keep the full card.
  Forum **f1b was dropped** (Week 2's f2a is the same task) and **f1c moved
  to Week 2** (`wk:2`; the id is a database path and was kept), so Week 2
  has three required posts. ⚠ **Week 1 has NO forum at all** (Jan Erik,
  7 Oct 2026, the evening of the first session: "presentations to be done
  online — not in a forum"): `f1a` (introduce yourself) was removed from
  `schedule.js → FORUMS`, `forum.html`'s `BRIEFS`, `followup.html`'s
  `NUDGES` and the `courses.json` modules, and the teams **present
  themselves live on the call** instead — five minutes, four voices, the
  card on `week1.html` §1.6 (`s6`, still a `data-step` so the week total
  stayed 10). That presentation is Week 1's participation mark. Forum
  titles are therefore numbered **1–15** (f2a is "Forum 1"); the literal
  numbers in `report.html`'s section guidance, `thursday.html` and
  `week5.html` were renumbered with them — grep `Forum [0-9]` after any
  further change. `week1.html` also carries **two films** (a `.films` grid,
  no `data-step`, so it counts for nothing): euronews, *Europe bets on
  offshore wind and smart tech to cut energy costs* (May 2025, 8:00,
  `ceH6_VVmaP0`) and DW News, *EU wind power deal: how much Russian energy
  can it replace?* (Jan 2026, 6:46, `h0EgssV1i3E`) — runtimes read from
  YouTube's own metadata, never guessed; they are played in class from
  slides 6–7 of `week1-slides.html` (19 slides, embedded frames; print
  hides the frame and prints the link). `_private/week1-transcript.md` is
  the spoken script for that deck and `_private/week1-runsheet.md` is
  generated from the deck's notes — regenerate both if the deck changes.
- **Sources and a figure under every numbered report section (4 Nov 2026).**
  Jan Erik: "allow them to add their citations" and "the report/canvas asks
  for a graph. allow them to add html in a field to do that graph". Each
  `r*` section has two folded `<details>` under its text: **Sources for this
  section** (one per line, printed as a numbered list with live links in the
  document view, never counted as words) and **A figure for this section, as
  HTML** (a caption input + an HTML textarea; the preview and the document
  view draw it in an `<iframe sandbox="allow-scripts" srcdoc>` — an opaque
  origin, so a pasted script cannot reach the page, `localStorage` or the
  instructor's `jem_fb_session`; headless-tested 4 Nov 2026, `parent.localStorage`
  throws SecurityError inside it). Same record (`report/<sec>` gains
  `src`, `cap`, `fig`), same lock, saved together; the owner `<select>` and
  `load()` carry the three fields; a hand-in freezes them in `extra:{sec:{src,cap,fig}}`
  and `?v=` reads them back. Client-side caps 8,000 / 300 / 60,000 chars; the
  rules only validate `v` ≤ 40,000, so no deployment was needed. The canvas
  gets the same two boxes at the end of EVERY week's block (`EXTRA` in
  `canvas.html`, keys `src` and `fig`, `fig` drawn the same way, 20,000-char
  rule cap on `v`). Phase 1's "upload Fig. 1 as a PDF" notes now point at the
  figure box; the Commission's *European grids* page joined Week 4's reading
  list and the hub's reference list the same day.
- **The shared canvas is `canvas.html` — on the site since 8 Oct 2026, not a
  Google Doc.** The group hour's output (the scribe's table, the one line to
  bring to 18:15) is written there: one block per team per week, both blocks
  on the page, yours editable and the other team's read-only, so the class
  compares them on the screen at 18:15. It is `report.html`'s editing engine
  (lock per box with a 25 s heartbeat, stale after 75 s; save 1.2 s after the
  last keystroke; an 8 s re-read of `_teams`) pointed at
  `_teams/<t>/canvas/w<k>/<key>` — a **table row is one record** (`<box>_r<i>`,
  cells tab-joined), so four people fill four rows at once, which is what the
  Doc's tables were for. `BOXES` in `canvas.html` is the only definition of
  each week's boxes and was written from `thursday.html`'s "By 18:15 you
  have…" lists; change one and change the other. `schedule.js → CANVAS` is
  now `'canvas.html'`; the `[data-canvas]` handler in `capstone.js` and
  `thursday.html` appends `?w=<week>` and opens it in the same tab (an
  `http(s)` value would be treated as an external document again). Week 5's
  loops are written as `A → B (+)` lines; a sketch goes in the Phase 1 PDF.
  No history and no undo: last save wins, as on the report page.
  ⚠ **Table rows shifted right until 27 Oct 2026** (Alisha, Team 2: "the
  data either disappears after a few minutes or shifts one column to the
  right"). The `<tr>` carries the same `data-k` as its inputs and was picked
  up by `fields()`/`setValue()`: the 8 s poll gave it a stray `.value` (cell
  0) and each save wrote that in front, so the row moved one column right and
  its last cell fell off. Since 7 Oct, every table on every week. Fixed with
  `fsel(k)` (inputs/textareas only); a row stored with more cells than the
  table has columns now shows **↤ realign** (drops the leading cell) for its
  own team. Rows shifted without overflow, or shifted twice, have to be
  checked by eye — Week 2 of both teams was affected. A poll that left before
  your own save landed no longer overwrites it (`savedAt`).
  ⚠ **The `_teams` rules block grew a `canvas` node and must be re-deployed**
  before the next group hour, or every canvas write is refused (reported on
  the box, never swallowed). The instructor's device is read-only on both
  blocks; `followup.html` and the hub link the page.
- **The two companies are `schedule.js → COMPANIES`: Ørsted and Eni.**
  Eni (through Plenitude, with minority offshore stakes in Dogger Bank and
  Vårgrønn) is the hedged oil-and-gas major that TotalEnergies represented;
  every page, forum brief, nudge, quiz and glossary entry says Eni, and the
  Eni-specific numbers were rewritten (Plenitude ≈ 4 GW installed, 2024;
  the Week 9 signal is Plenitude's capacity against Eni's own plan). The
  `/SUMAS/wind/` course still says TotalEnergies; this course no longer
  mentions it at all. **Verify Plenitude's figures against the
  latest Eni report before Week 2; they were written from memory.**
- **The exam is OPEN BOOK** (`schedule.js → EXAM.openBook`): notes, the
  readings, the site, the team's report; not an AI, not a classmate. Stated
  on the hub, Week 9's preview, Week 10's page and logistics lists, the
  glossary ("Open book") and the Week 10 Thursday rehearsal. Its venue is
  no longer named — "online, the link is posted here when the window
  opens" — because nothing goes through Moodle; **there is no exam engine
  on the site yet**.
- **No letter-grade scale.** `SCALE` was removed from `schedule.js` and the
  hub (7 Oct 2026); the Bachelors Moodle page's A 93–100 … F 0–62 block is
  the only record of it.
- ⚠ **Meets weekly on WEDNESDAYS** (corrected 14 Oct 2026, Jan Erik: "the
  sessions are on wednesdays not thursdays"): `START = 2026-10-05`,
  `SESSION.day = 2`, `SESSION_DATES = {}`; 17:15–18:15 the student-run group
  hour (`wednesday.html`, written on **the shared canvas, `canvas.html`**,
  see below), 18:15–20:15 the class. `thursday.html` is a redirect stub that
  keeps the `#wN` hash — keep it, links to it are in students' history. The
  CSS class `.thu` on the session card was kept as an internal name. Forum
  deadlines did **not** move with the session (Forum 1 is still due
  Thursday of Week 2). Every "Thursday group hour" workbook label became
  "Wednesday group hour", in the pages and in `courses.json`.
- **Forums never close** (14 Oct 2026, Jan Erik: "write the deadline, but let
  them be open") — `omba500`'s change ported verbatim: `closed()` and
  `reClosed()` in `forum.html` return false, the chips read "… · still
  open", a late post keeps its ⏰ in `followup.html`.
- **Dates print in Geneva time.** `schedule.js → fmtDay()` shifts by the
  Zurich offset before formatting; it used the reader's timezone, so on a
  +08:00 laptop every 23:59 deadline showed one day late. Fixed here only —
  `wind` and `omba500` still have the old `fmtDay`.
- ⚠ **Week 3 is the TEAM's week (14 Oct 2026, "a logical continuation of
  week 1 and week 2 · two teams × 4")**: the Moodle content stays, framed by
  the roles from Week 1 and the numbers from Week 2. A bridge table (W1 → W2
  → W3), four role cards (`s9`; coordinator = audit protocol + one change to
  the charter's AI policy, data lead = verifies the 2010/2024 rows and picks
  $79 vs $86, model lead = the fit and the sensitivity test, editor = the AI
  log + report §3), highlighted for the signed-in student from `_teams`; a
  numbers-first doubling ladder before the formula; the time-series widget
  converts 2040 GW into a share of Week 2's 4,530 TWh; a four-assistant team
  audit; `s10` "into the report" (§3, §4, the charter). New field
  `w3_role`; the week total went 14 → 17 (count.py). Canvas BOXES[3] gained
  `team`, `rows`, `policy`; `wednesday.html#w3` was rewritten to match.
  Verified in Python: default rows fit **19.8% (R² 0.944)**, 2010/2024 move
  it most (±20% → 17.5–21.6%), $86 → $54 and $79 → $50 at 15% / 600 GW. Weeks
  4–10 are still the online-course copies; continue the same pattern. Week 1's group hour is *form the team*; its
  deck `week1-slides.html` (16 slides, N = notes, P = print) and
  `_private/week1-runsheet.md` were regenerated for the organising session.
- ⚠ **Week 5 moved, one week added (16 Nov 2026).** Jan Erik: "push week 5 to 25 nov and add an
  extra week at wednesday 20 january". `GAPS = [{after:3,weeks:1},{after:4,weeks:2},{after:7,weeks:3}]`.
  Sessions: W5 **Wed 25 Nov** · W6 2 Dec · W7 9 Dec · no class 16 Dec – 30 Dec · W8 **Wed 6 Jan 2027** ·
  W9 13 Jan · W10 (revision + exam) **Wed 20 Jan 2027**. Derived: Forum 9 Mon 23 Nov, **Phase 1 Sun 29 Nov**
  (was 15 Nov; the literal banners on index, report, week5, wednesday, phase1 and the W4/W5 decks say 29),
  Phase 2 proposal Fri 4 Dec, Phase 2 Sun 10 Jan, Forum 15 Wed 13 Jan, Phase 3 Sun 17 Jan, exam
  Mon 18 Jan 09:30 → Mon 25 Jan 09:30 2027. phase1.html's week plan is 23–29 Nov. Deck slide 1:
  W5 25 November, W6 2 December; the four deck PDFs were reprinted (same page counts).
  Supersedes the 11 Nov note below.
- ⚠ **Two more breaks (11 Nov 2026).** Jan Erik: "push class on 18 to the week after",
  "no class on 16.12 but start again on 6 january", "2nd class after x-mas 13. january".
  `schedule.js` now has `GAPS = [{after:3,weeks:1},{after:5,weeks:1},{after:8,weeks:3}]`
  (replacing `GAP_AFTER_WEEK`/`GAP_WEEKS`). Sessions: W6 **Wed 25 Nov** · W7 2 Dec · W8 9 Dec ·
  W9 **Wed 6 Jan 2027** · W10 **Wed 13 Jan 2027**. Derived deadlines: Phase 2 proposal Fri 27 Nov,
  Phase 2 Sun 13 Dec, Forum 15 Wed 6 Jan, Phase 3 Sun 10 Jan, exam Mon 11 Jan 09:30 → Mon 18 Jan
  09:30 2027 (supersedes the dates in the note below). `courses.json → schedule.dates` follows;
  the Week 6 deck's slide 1 and its PDF say 25 November; week6.html says "In Week 5 you submitted
  Phase 1". Not yet agreed with SUMAS's campus calendar.
- ⚠ **One week lost: Week 4 = Wed 4 Nov 2026 (Jan Erik, 4 Nov 2026: "week 4 is today").**
  `schedule.js → GAP_AFTER_WEEK = 3, GAP_WEEKS = 1` inside `weekMonday()`, so
  Weeks 4–10, every forum/phase deadline and the exam window sit one week
  later (W5 11 Nov · W6 18 Nov · … · W10 16 Dec; Phase 1 due **Sun 15 Nov**,
  Phase 2 proposal Fri 20 Nov, Phase 2 Sun 6 Dec, Phase 3 Sun 13 Dec, exam
  14–21 Dec — ⚠ the exam now ends 21 Dec, not resolved with SUMAS's campus
  calendar, see below). `weekOfToday()` walks the weeks instead of dividing.
  `courses.json → schedule.dates` lists the ten dates with the gap. Literal
  dates were moved on the four decks (slide 1 and the Phase 1 slide; PDFs
  reprinted), the three "Sunday 8 November" banners (now 15), `phase1.html`'s
  week plan (9–15 Nov). Tonight's session (W4) = scenario analysis first,
  then the economics deck; the grid deck is W5 on 11 Nov.
- **Euros, not pounds, for the Week 4/6 exercise figures (4 Nov 2026, Jan Erik:
  "prices in usd not pounds", then "change the currency to EUR not usd").** The Arup/DESNZ source is in pounds; every
  figure on the economics deck, the Week 4 calculator (defaults €4,770/kW ·
  €166k/MW/yr · contract €109.30), the Week 6 slider and deck, the two Week 4
  canvas boxes and the glossary's CfD entry is converted at **€1.20 per £** (1.198716)
  (open.er-api.com, 4 Nov 2026 00:02 UTC), stated once on the deck and the
  page. Model results: €113.6/MWh at 6.2 % (capital part €76.1 = 67 %);
  97/114/132/151 at 4.2/6.2/8.2/10.2 %; shocks +16/+10/+11 %, all three
  +43 % → €162; the bid exercise capex €4,080/kW: 6.0 % bids (€101.1),
  7.5 % walks (€112.7) against €109.30. UK facts that are not exercise
  inputs (£1.7 bn constraint costs, the £1.5 bn Mingyang factory, the
  auction rounds in 2012 prices) stay in pounds with ≈ € beside them.
- **The course menu, `nav.js` + `nav.css` (4 Nov 2026, "make a course menu")**
  — GEN 110's menu ported (English only): a ☰ Menu pill bottom-left on the
  19 student pages (weeks 1–10, hub, report, phase1, handin, canvas,
  wednesday, forum, toolkit, glossary; not the decks, the stubs or
  followup). `NAV` lists each week's counted sections by `data-step` with a
  short name (keep in step with the pages' h2s); ✓ from
  `capstone-ba_capdone_<mod>` / `_done_<mod>`; `week4.html#s3` scrolls to
  `[data-step="s3"]` on arrival (two retries, 300 and 1200 ms). Then the
  project pages and the two reference pages. One `<script src="nav.js"
  defer>` is the whole opt-in for a new page.
- **Grade weights 10/10/55/25 CONFIRMED by SUMAS** (Giorgia, 2 Nov 2026, on the BBA syllabus Part 2). ⚠ Same day she said the on-campus Bachelors follow the CAMPUS calendar, ending early February with the final exam — the site runs 10 weeks to the 7–14 Dec exam. Unresolved; Jan Erik to decide.
- **`stakeholders-to-systems-slides.html`** (8 Oct 2026) is a second deck on
  the Week 1 deck's engine: a 30-slide, two-hour session (18:15–20:15,
  `data-clock` per slide) on toolkit idea 4 — inventory → interactions →
  dynamics — with three canvas exercises, the course's own two loops drawn
  as SVG rings with signed arrows, the sign-counting rule, delays, Meadows'
  ladder, the boundary, the doughnut, and how it all lands in report §5.
  Not attached to a week and linked from nowhere yet; Ørsted and Eni, never
  TotalEnergies. Numbers on it are the course's own (the 70% LCOE fall);
  the Ørsted 2023 write-down is cited as a mechanism, not a figure.
- **`glossary.html`** grows with the course; 7 Oct added *Team report ·
  Charter · Hand-in · Plenitude* and turned *Closed book* into *Open book*.
- **Still on Moodle, deliberately**: the Zoom link. Week 2's two slide decks
  are on the site since 21 Oct 2026 (`w2slides/`, copied from `wind`'s
  `w2slides/` and `w1slides/`, linked as downloads from `week2.html` with a
  note that their "TotalEnergies" reads Eni here). Everything else on the site.
- ⚠ **The two folders are independent.** A fix in `wind` reaches
  `capstone-ba` only if ported by hand, and vice versa.
- ⚠ **`week4-slides.html` REWRITTEN 4 Nov 2026 (Jan Erik: "with that new prompt in
  mind, redo these slides and let them have the same style as earlier SUMAS
  slides"): 23 slides, 18:15–19:15 on 4 Nov, then the economics deck.** Every
  term defined where it is used (scenario analysis, forecast, write-down,
  cone of uncertainty, trend/uncertainty, anchor, early signal, robust /
  flexible / bet, the independence check with "orthogonal" named once),
  plain titles, the why on slide 4, one exercise (both teams' axes checked
  on the screen, canvas box `verdict`, retitled "The verdict on the axes").
  Look = MBA406's `#lect` (white stage, letter-spaced green kicker, Georgia
  title in #2C5530, dark gradient title slide with the logo, the white
  footer bar with logo · course strip · planned/now clock · n / N),
  written into this deck's own CSS (`.slide`, `.dk`, `.foot`, `.def`,
  `.badge`), same keyboard/print engine. PDF reprinted (23 pages); the
  hub's `SLIDES[4]` lists it first as "Taught". The 27 Oct notes below
  describe the previous 29-slide version.
- **Week 4 session deck (27 Oct 2026, for Wed 28 Oct, online, 18:15–20:00 —
  1 h 45 at Jan Erik's request; `schedule.js → SESSION.cls` still says 20:15
  for every week and was NOT changed)**: `week4-slides.html`, 29 slides on
  the Week 1 deck's engine, **with no speaker notes** because students
  download it — `w4slides/week4-scenario-planning.pdf` (printed from the deck
  with headless Chrome; larger print sizes added to this deck's `@media print`
  only), linked with the browser view in a `.ref` block directly under the
  Week 4 hero. Built from Jan Erik's two archived Week 4 decks (on-campus
  `Week4 Scenario_Planning.pptx`, online `Week4_Theory_Lecture.pptx`):
  Eni for TotalEnergies, no last-year references, two canvas exercises
  (19:02 the orthogonality court, team vs team; 19:40 the stress test in
  breakout rooms). Canvas `BOXES[4]` gained `verdict` and `stress`
  (thrive/survive/struggle/fail × Ørsted/Eni, 5 rows). Ørsted's figure is
  the company's own: DKK 28.4 bn of impairments in the FIRST NINE MONTHS
  of 2023 (≈ €3.8 bn; DKK 19.9 bn on Ocean Wind 1) — not "for the year" (full
  year: DKK 26.8 bn + a DKK 9.6 bn cancellation provision), and not the "$4 bn"
  the old decks used. The anchors table (55/40/35/22 % · €42/68/55/85 ·
  €180/160/60/45) is labelled illustrative. The spoken script is
  `_private/week4-transcript.md` (never committed); regenerate the PDF and the
  transcript if the deck changes.
- ⚠ **Weeks 4–6: Jan Erik TEACHES A TOPIC, the students DO THE WEEK PAGE
  (27 Oct 2026, "I'd rather they read and do week 4 and that I teach them a
  topic (with superbe slides) related to the tasks of this mandate").** Each
  session is 18:15–20:00, online, two breakout-room exercises written on the
  canvas, a downloadable PDF at the top of the week page, and a private
  spoken script in `_private/` (never committed):
  | Week | Deck | PDF | Script | Page section | Canvas boxes | New fields |
  |---|---|---|---|---|---|---|
  | 3 | `week3-slides.html` (35, added 28 Oct 2026, 18:15–20:15) — learning curves and AI as an analyst | `w3slides/week3-learning-curves-ai.pdf` | `week3-transcript.md` (≈14,000 words, word for word) | `#wright`, the existing fitter (no data-step) | the existing Week 3 boxes `fit`/`sens`, `audit`/`policy` | — |
  | 4 | `week4-economics-slides.html` (27) — how an offshore wind farm makes or loses money | `w4slides/week4-wind-farm-economics.pdf` | `week4-economics-transcript.md` | `#calc`, the wind-farm calculator (no data-step) | `shocks`, `bid` | — |
  | 5 | `week5-slides.html` (**36 since 4 Nov 2026** — rewritten the morning of the session, Jan Erik: "be more specific, explain why and what the issues will be": what a grid is / who builds and pays; three reasons it lags (timetable, regulated investment → anticipatory investment, acceptance); the queue + the Commission's four root causes and its four queue rules + flexible connection agreements; congestion mechanism and cost; negative prices mechanism; capture rate; interconnection; blackout; the **European Grids Package** 10 Dec 2025 — COM/2025/1005, TEN-E revision, permitting, five aims, the eight Energy Highways, cross-border cost-sharing, two-way CfD guidance C/2025/8479 — all read from energy.ec.europa.eu/topics/infrastructure/european-grids_en that day and quoted, not paraphrased; six issues to 2030–2040. Titles explicit per the root rule. PDF reprinted with puppeteer, 36 pages; page descriptions updated; the three films + the Commission page are linked on the week page's `#grid` section) — the grid is the bottleneck | `w5slides/week5-grid-bottleneck.pdf` | `week5-transcript.md` | `s6` team roles · `s7 #grid` table, revenue calculator, `gridq` sort | `gridbind`, `gridind` | `w5_role`, `w5_grid` |
  | 6 | `week6-slides.html` (26) — the supply chain and China | `w6slides/week6-supply-chain-china.pdf` | `week6-transcript.md` | `s7` team roles · `s8 #supply` table, price-of-security slider, `supq` sort | `dep`, `rome` | `w6_role`, `w6_supply` |
  The Week 4 scenario deck (`week4-slides.html`) is now the **self-study**
  deck, linked second; its canvas boxes `verdict`/`stress` lost their
  in-class times. The `.thu` "with Jan Erik" bullets and `wednesday.html`'s
  outlines for W4–6 describe the new topics; the group hours did not change.
  Totals (count.py): w5 13 → 18, w6 12 → 16. Glossary gained cost of capital,
  CfD, farm-down, curtailment/redispatch, negative price, capture rate,
  interconnection, connection queue, rare earths, NZIA; **Plenitude's entry
  now carries verified figures** (just over 4 GW end-2024, over 5.8 GW
  end-2025, 15 GW by 2030, Eni 65%, deconsolidated end-Sept 2026).
  **All figures came from three research passes on 27 Oct 2026 with primary
  sources where possible** and are sourced on each slide. One LCOE model
  everywhere (deck slide 7, `#calc`, the W6 slider): annuity at r over 35
  years, Arup/DESNZ 2025 inputs (£3,976/kW, £138.5k/MW/yr, 50.5%), giving
  £94.8/MWh at 6.2% (Arup's full model: £88.5); +2 pts → +16%. Exercise 2 of
  W4 uses capex £3,400/kW so 6.0% bids (£84.3) and 7.5% walks (£93.9) against
  AR7's £91.20. Flagged as unconfirmed on the slides: Borkum Riffgrund 3 /
  DolWin5 (trade press), the Mingyang factory site in Italy. ⚠ The W6 deck
  asks the class what happened when China's suspended Oct-2025 rare-earth
  controls expired on **10 Nov 2026** — the transcript tells Jan Erik to check
  on the day. No TotalEnergies anywhere (the German 2023 seabed auction is
  "oil majors among the winners").
- **One slide style for every deck (27 Oct 2026, Jan Erik: "all the slides
  for all the weeks should have the same style").** Every deck of this course
  runs on the Week 1 deck's engine. The two Week 2 readings, until then PDFs
  of the navy Moodle PowerPoints, were rebuilt as `week2-gas-wind-slides.html`
  (9) and `week2-stakeholders-slides.html` (10; not the 30-slide session deck
  `stakeholders-to-systems-slides.html`), Eni throughout and the original
  deck's numbers corrected as in omba500's Week 2 notes; their PDFs were
  printed over the same `w2slides/` file names, so no link changed. Reading
  decks hide the session clock in the footer (`.hud` CSS). **Each week's
  slides are listed in its "Learning focus · required materials" card**
  (`<h3>Slides</h3>` before `<h3>Read</h3>`; Week 2 "Slides · read both"), as
  well as at the top of Weeks 4–6 and on the hub cards (`SLIDES` in
  `index.html`). A new deck must be added in all three places. Weeks 1
  and 7–10 have no deck in a learning-focus card (Week 3 got one on 28 Oct 2026) (Week 1 has no such card;
  `week1-slides.html` is the instructor's session deck with notes).

- **Week 3 deck (28 Oct 2026, Jan Erik: "there are no slides for week 3? if not add them and give me a transcript for two hours")**: `week3-slides.html`, 35 slides, generated from `week6-slides.html`'s head and engine (the build script lived in the session scratchpad, not in `_build/`; edit the HTML directly from now on). Every number is computed from the page's own fitter rows (19.8 %, R² 0.94; ±20 % per row; 2040 at 600 GW: 58.5 / 49.7 / 41.8 from $79) or sourced on the slide (Wright 1936, Nagy 2013, Way 2022, IRENA 2023 falls 90/70/63 %, UK AR5, Mata v. Avianca, Ørsted Q3/FY 2023, Vinuesa, TOP500 Nov 2024, Google Aug 2025). The exercises use the existing Week 3 canvas boxes, so `canvas.html` did not change. The script is `_private/week3-transcript.md`; it says to check Ørsted's full-year figures in the 2023 annual report before speaking. Linked in all three places (top of `week3.html`, its learning-focus card, `index.html` `SLIDES[3]`). Week 3's Wednesday in `schedule.js` was 21 Oct 2026; the deck names no date.
- **`phase1.html` — "Phase 1, step by step" (1 Nov 2026).** Jan Erik: the
  instructions "were not precise or easy to understand and the students were
  unhappy and confused"; the page must be "clear, precise and adapted to
  BBA level". An activity read on 1 Nov found no report text and no hand-in
  in either team, no forum posts after Week 2 (f3a–f6 empty), Week 4 canvas
  empty, and Lucía's Week 1 answer "I am not sure I understand this
  question". The page: what Phase 1 is (no recommendation yet), where/how
  long (≈ 250 words a section)/how to hand in, a Mon–Sun plan, a role →
  section table, one team-level note per team (Wind of Change: assign
  sections, one Ørsted figure, the "2026" sensitivity row; AeroFlow: keep
  the charter's split, one wind-share figure, 101.6 TWh not 101,616), five
  rules for numbers, then sections 1–7 each as: one plain question · must
  include · "you already have" · a sentence starter · a common mistake;
  section 6 is a five-step 2×2 recipe; an 11-item checklist saved in
  `localStorage capstone-ba_p1check`. Not a module, no data-step/data-work.
  The deadline on the page is read from `schedule.js`; **the three link
  banners (hub above the grade row, `week5.html` under the hero,
  `report.html` above the cover) hard-code "Sunday 8 November" — remove
  them after the deadline.** Plain language is the standard for this
  course's student pages from now on: short sentences, one question per
  section, no unexplained jargon.
- **`week5-slides.html` restyled and made explicit, 11 Nov 2026 (the day of the
  session).** Jan Erik: "make the slides for this week look nicer and a bit more
  specific (explain where uncertain what you mean)". Look: a dark-green title
  slide, a green edge strip, pill labels, card shadows, slide numbers top right
  and a gold progress bar in the HUD, type sizes tightened (measured: no slide
  overflows at 1280×720 or 1440×900 — four slides did before). Three inline
  SVGs: the three grid layers (slide 4), 1–5 vs 5–15 years on one axis (5), the
  balancing loop with its signs (29). Words (WRITING.md): "your four worlds"
  defined on slide 1; slogan titles replaced (1, 4, 7, 8, 28); "a queue is not a
  pipeline", "not a shortage of wind … a shortage of line", "a revenue forecast,
  not a weather forecast", "a wish list", "a wish, not a scenario" and "the loop
  bites" each replaced by the plain statement; Exercise 1 now defines "binds"
  and each of the five limits and has an example row (illustrative); Exercise 2
  defines "baseline" and has an example with four values (illustrative). PDF
  `w5slides/week5-grid-bottleneck.pdf` reprinted (36 pages). No figure changed.

- **The wind quiz (25 Nov 2026)** — Jan Erik: "we need a bit of fun … build the same kahoot game as for the HEG applied statistics … questions related to the capstone on wind energy from and off the site … 45 questions … explain them and give maybe hints if too difficult". `revision.js` (45 questions: 15 easy, 15 medium, 15 difficult, 30 s each; `s` = the week the idea comes from, `s:0` = general wind knowledge shown as "wind basics": cube law, Betz limit, Denmark, DONG → Ørsted; every explanation says why, the difficult ones add "How to get there"; every computed answer checked in Python; the right answers spread over A–D by a fixed swap) + `revision.html` (phones, needs `capstone-ba_auth`) + `revision-tv.html` (room screen, instructor account; shows the share of wrong answers on each reveal) — copies of `HEG/statistics/revision*`. Hub panel `#quiz` above "How this course works"; the screen link only with `jem_fb_session`. State at `capstone-ba/_release/revision/state`: until the new `_release` block in `firebase-database-rules.json` is published that path falls under the `$sid` rule, which already accepts the write (so the game works today; publishing makes it instructor-only). New questions go at the END only: scores are computed from the question index. Tested headless with a stubbed database (390 and 1280 px, screen reveal with three made-up players): no errors, no sideways scroll.

- **`week6-slides.html` REDESIGNED 2 Dec 2026 (the day of the session).** Jan Erik: "make the
  slides look better than this … much better" (the PDF was an A4 printout with small tables and
  empty space). Now a fixed **1280×720 stage** scaled to the window (`fit()`), printed one slide
  per 1280×720 page (`@page`), so the PDF is the screen. China = rust `--cn`, Europe = blue `--eu`.
  Charts drawn in HTML/SVG from the slide's own figures: the 73 % donut (3), the top-five bars (4),
  the capex split and three saving cards (6), Siemens Gamesa's margin columns (7), the squeeze as
  a five-box chain with the loop back (8), parts shares as bars (9), the mining → refining →
  magnets columns (10), the export-control timeline (11), vessel GW bars (12). Dark title, break
  and close slides with line-drawn turbines. Plain titles (WRITING.md) on 4, 5, 6, 7, 8, 9, 10, 11,
  12, 17, 18, 19, 21, 22, 25, 26 ("Cheap or secure?" → "Chinese turbines are cheaper; European
  turbines are more secure"; the close → "Europe will pay for its wind in euros or in dependence").
  Slide 11 said the suspension "ran out yesterday": now "on 10 November 2026". No figure changed.
  N (notes) was dropped: the deck had none. Measured: nothing overflows at 1280×720; PDF reprinted
  (26 pages, same file name). The transcript's last line quotes the old close title.

- **Week 7 deck (8 Dec 2026, for Wed 9 Dec, 18:15–20:00)** — Jan Erik: "make slides for this session. what is a good topic that I can talk to them about for 1.5 hours?". `week7-slides.html`, 27 slides on the Week 6 stage and engine: **"Can Europe build its 2040 wind fleet inside the planet's limits?"**, i.e. how to fill the last column of the Week 7 boundary table ("binds at roughly what GW"). A four-step method (amount per MW × MW a year ÷ yearly world supply → how it binds: physics, permit, price or control), the working build rate **17 GW of offshore a year** ((260 − 88) ÷ 10, member states' TEN-E goals), worked sums for climate (2.1 Mt CO₂e avoided per GW a year), materials (steel 0.1 %, copper 0.6 %, rare earths about 1 %, NdPr about 3 % of world output), sea area (60,000 km² = 8 % of the Greater North Sea), blades (227,000 t a year from the 2030s' build), water (3.4 million m³ per GW), and a floor under the learning curve ($41.8 → $48.9 if $15 does not learn; the $15 is an assumption). Rust = wind presses on it, blue = wind helps. Two exercises on the EXISTING Week 7 canvas boxes (`bound`, `bind`), so `canvas.html` did not change. PDF `w7slides/week7-planetary-limits.pdf` (27 pages, Chrome headless); script `_private/week7-transcript.md` with a source table and four things to check on the day. Linked in the three places (top of `week7.html`, its learning-focus card, `index.html` `SLIDES[7]`); the `.thu` "with Jan Erik" bullets describe the deck. Figures came from one research pass on 8 Dec 2026; the slide's source line says where a figure was read only in a summary (birds, porpoises, bats, the TEN-E goals, Lynas). ⚠ Not verified: "EU emits about 3,000 Mt a year" (slide 10, flagged on the slide); no source could be traced for "2,000 t of toxic waste per tonne of rare earths", and slide 13 tells students not to cite it. **Seven boundaries are crossed since the 2025 Planetary Health Check** (ocean acidification; confirmed 2026): the Week 7 page's widget and paragraph were updated; the quiz question still asks about the 2023 update (six) and is correct. The Rockström reading links to ResearchGate in all three capstone editions (Jan Erik, 8 Dec 2026). `wind` and `omba500` did NOT get this deck.
