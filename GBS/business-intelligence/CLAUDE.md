# GBS · Business Intelligence — notes for Claude

Split out of the root `CLAUDE.md` on 23 Oct 2026 (one file per course, loaded when working in this folder). The site-wide rules — shared runtime, data model, rules, secrets, conventions — stay in the root `CLAUDE.md`; read that first.

## GBS · Business Intelligence — `GBS/business-intelligence/`

MIM core course, `id`/`ns`/`keyPrefix` `bi`, Thursdays 16:30–18:30 from
22 Oct 2026, eleven sessions, Geneva campus (the PDF says Barcelona; Jan
Erik overrode it). Hub built 18 Sep 2026 on the creator-economy archetype;
**Sessions 1 and 2 built 18 Oct 2026** on the run-sheet pattern (`bi.css` =
`creator.css` + additions at the END; `wall.js` = creator's with the
namespace changed, global `BiWall`; `courseprogress.js` a port).

- ⚠ **Module ids are the school's WEEK numbers, starting at `w2`** — the
  first Thursday falls in calendar week 02 — so Session 1 is `week2.html`
  (`w2`) and Session 2 is `week3.html` (`w3`). The card prints both numbers.
  Never rename `w2` to `w1`: it orphans saved progress.
- **The running case is ÒRBITA**, a fictional Barcelona e-bike/scooter
  subscription operator with five irreconcilable sources (billing,
  telematics, support desk, marketing spend, the finance spreadsheet).
  **The numbers are generated and consistent across pages**: a random
  1,000 accounts on 1 Oct = 840 paying · 95 paused · 40 trial · 25 unpaid;
  41 cancellations (22 paying, 12 paused, 3 trial, 4 unpaid), 5 reversed
  within 30 days. Finance's churn 22/840 = **2.62 %**; billing's 41/1000 =
  **4.10 %**; harshest definition 161/1000 = 16.10 %; most lenient 17/840 =
  2.02 % (recomputed in Python, 18 Oct 2026). Finance counts 40,100 paying
  subscribers in September; billing has 47,700 on its books. Change one of
  these and the dead dashboard (S1), the source excerpts (S1), the
  definition machine (S2) and the example contract (S2) must all move.
- **Session 1, seven steps**: the dead dashboard (an inline-SVG mock with
  twelve tiles and two churn figures) and a sealed reading → `_wall/w2p`;
  the five source excerpts with **one clickable cell per table that proves
  the trap**; teams (Analyst · Skeptic · Scribe) and the **sealed decision**
  with a rule-based **non-decision detector** (role, verb, cadence, no
  "improve/insight/visibility") → `_wall/w2d` as `T:<A–E>|sentence`, posted
  by the Scribe only; the lifecycle + OLTP/OLAP + semantic layer input and a
  six-story "where did it fail?" classify; red team on another team's
  sentence (four questions, 0–2, `buildGrid`); the decision brief (artifact
  1) with a sealed churn guess → `_wall/w2k` as `K:<pct>`; the close seals
  `w2_nx` (billing 4.1 / finance 2.6 / both / neither).
- **Session 2, seven steps**: opens `w2k` and `w2_nx`; the **definition
  machine** (five switches A–E over the counts above, computed live, with
  finance's and billing's presets) → `_wall/w3d` as `D:<5 bits>`; the metric
  tree with a five-check lint; the KPI contract (eight fields), a
  leading/lagging/vanity classify and a **Goodhart toy** (bonus weight →
  closed/reopened/CSAT; labelled illustrative); red team on the definitions;
  the contract table (3 KPIs × 8 fields → `w3_contract`, artifact 2); the
  close seals `w3_nx` (hardest source to load).
- Progress on a session page = the seven `.step` buttons (`total:7`); the
  `.q`/`.cl-row`/`[data-work]` trap does not apply. Classify groups mark
  their step through `secId` when every row is right.
- ⚠ **The `bi` rules block gained a `_wall` node (copy of creator's) on
  18 Oct 2026 and must be DEPLOYED** before the first session, or every
  wall post returns 401 (the pages say so). No `presence`, no `project`
  block, no `workbook` feature — same as creator/escwa.
- The hub's `TERM` carries `href` for `w2` and `w3`; `courseprogress.js`
  has them `live:true`; `courses.json → modules` lists both.
- ⚠ **Teams and TEAM ANSWERS — `teams.js` (22 Oct 2026).** Five teams A–E
  (the ids every page uses). Students join, move or leave on a team board
  (hub `#teams`, Session 1 Step 3, Session 2 Step 3); any member renames
  the team. A **team field** is shared: one member writes, every member's
  page fills in that field (so progress.js saves it to each member's own
  node) and ticks the step. Shared: S1 the decision + maker + cadence +
  "what they would decide differently" + sealed state (s3), the one number,
  the red-team target, grid and verdict (s5); S2 the tree (s3), the red
  team (s5), the contract cell by cell (s6). Individual on purpose: the
  predictions, the churn guess, the dashboard reading, the definition
  machine. **No rules change**: it all lives on the wall —
  `_wall/teams` (J:<team>), `_wall/tn_<T>` (names),
  `_wall/tt_<T>_<key>` (answers, ≤ 500 chars, newest row wins); one GET of
  `_wall` every 8 s. Tamperable by design, like every wall. A new session
  page with a team artifact calls `BiTeams.field(id,key)` /
  `BiTeams.state(key,apply)` and `BiTeams.share()` on its hand-in button.
- ⚠ **Session 2 (`week3.html`) turned into a SELF-RUN MANDATE, 29 Oct 2026**
  (the day of the session; Jan Erik: "a mandate the students can work on on
  their own (groups) and then give me a deliverable — like creator-economy
  week3"). The banner is the CFO's mandate and names the deliverable: a
  five-part **KPI memo** (team definition · tree · contract · red-team
  finding · recommendation). Every step has numbered instructions; no "on
  the screen" / "when told" / "the room decides"; clocks are durations.
  New team fields: `f_tdef` → `w3_tdef` (data-work `w3_team_def`), `f_rec`
  → `w3_rec`; state `w3_handin`. Step 5 gained **Load their tree** (reads
  `_wall/tt_<T>_w3_tp…ti`, newest row). Step 7 is now the hand-in: the memo
  is built live, the verdicts ON this team are found by reading every other
  team's `w3_def_txt` for "[Team <me> ·", and **Hand in** writes the plain
  memo to `w3_memo` (every member's node) and marks s7 for the whole team;
  download = a printable HTML. Sealing the Session 3 prediction no longer
  marks s7. Probed end to end (7/7, no errors, no overflow at 390 px).
  Same day, second pass: **the memo goes online on the team's own Netlify
  site** (Step 7 = 7a finish · 7b download as index.html in a folder
  `orbita-memo` · 7c Netlify Drop + rename `orbita-kpi-team-<x>-…` · 7d hand
  in). Team field `f_site` → `w3_site`; Hand in refuses without a
  `*.netlify.app` address and posts `_wall/w3s` (n = team label, src = URL),
  listed as "The class's memos". The downloaded page carries
  `robots: noindex` and a "fictional company" footer. No Google/Bing
  registration (that is creator's experiment, not BI's). Individual work
  stays on the page. Times: Step 4 15 min, Step 7 25 min.
  Third pass, same day: **no peer rating** (Jan Erik: "I do not want the
  teams to rate each other"). The red-team step is hidden as `#rtOld`
  (display:none — its script still binds to its elements; its markDone
  now targets `rtOld`, so it can never tick a counted step). The memo has
  FOUR parts (definition · tree · contract · recommendation). Visible
  steps: 1–4, 5 = contract (`s6`), 6 = publish + hand in (`s7`), 7 = the
  **team quiz** (`s5`, placed last; button "We played the quiz"). The quiz
  is **`jeopardy.html?set=s2`** — the room screen, MFB 545's engine, 6
  categories × 5 (the last, "Your memo", asks the team on turn about its
  own memo: the instructor's check that the work was done), 5 teams A–E,
  scores in this browser only (`bi_jeo_s2`). Not linked from any student
  page; its answers are in its source, like every Jeopardy in the repo.
- **Anyone can add or remove anyone on the team board (29 Oct 2026, during
  Session 2;** Jan Erik: "let all students the possibility to add or remove
  team members. easier"). `teams.js`: a × beside every member (→ `J:` for
  that name) and an "+ Add a member…" list on every team (moves the person
  out of their old team). A change for someone else is a NEW POST row in
  `_wall/teams` with their name — never the device's own row — and the
  newest row per name wins, so the moved student's device adopts it on its
  next read. Names come from the board and from `_chat/_people` (`_`-keys
  skipped). Needs a signed-in student (or the instructor session). No rules
  change. On the hub, Session 1 and Session 2 alike (one file).
- **Six teams, A–F, from 29 Oct 2026** (Jan Erik: "create an extra group").
  `teams.js` IDS + the `J:` regex, `TEAMS` and the `[Team X ·` regexes in
  week2/week3, Session 1's decision wall `T:<A–F>`, and the quiz board
  (adds Team F to a saved score sheet). The A–E *switches* of the
  definition machine are not teams and stay five.
- **Session 3 (`week4.html`, `w4`, Thu 5 Nov 2026) built 2 Nov 2026 — a
  self-run mandate like Session 2.** The CFO asks for the warehouse design
  on one page. Seven counted steps (`total:7`): s1 OLTP/OLAP sort (6) +
  warehouse/lake/lakehouse sort (6) + one line `w4_oltp`, opens `w3_nx`;
  s2 the **grain machine** — a sealed prediction (`w4_grain_pred`, wall
  `w4g` as `G:<n>`), then six candidate tables × six questions; done at
  6/6 with 4 tables (ride · account-month · ticket · city-channel-week =
  611,580 rows a month; account-day is the 1.43 m-row alternative; the
  city-day summary answers nothing). Sizes are stated on the page: 47,700
  accounts, ~560,000 rides (≈14 per paying subscriber), ~3,800 tickets,
  6 cities × 3 channels. s3 reading (star, date dim, conformed dims,
  surrogate keys, SCD type 2 = Anna Kowalski, three fact-table types) +
  fact/dimension/key sort (8 S1 columns); s4 the team's **star** (team
  keys `w4_p/g/d/m` 1 and 2, star 2 optional; five-check lint; inline SVG
  with literal colours so it survives the download), last week's contract
  read from `w3_k_<c>_<r>`; s5 the **source-to-target map** (8 rows × 7
  cells, team keys `w4_mp_<r>_<c>`, ≥6 complete rows; personal-data check
  on the column name only — "ip" once matched "subscription"); s6 part 3
  "the definition the design changed" (answers S2's claim), download
  `schema.html` into the S2 `orbita-memo` folder, redeploy via Netlify
  Deploys, hand-in requires `…netlify.app/schema(.html)`, wall `w4s`;
  prediction `w4_nx` (share of rows failing checks — opens in S4);
  s7 quiz = `jeopardy.html?set=s3`. Kimball & Ross (2013) and Armbrust et
  al. (CIDR 2021) are the two citations. Probed 2 Nov 2026: 7/7, no
  errors, no overflow at 500 px. Session 4 loads the extracts into these
  stars and should open `w4_nx`.
- **`week4-slides.html` — the instructor's deck for Session 3 (5 Nov 2026,
  the day of the session).** Jan Erik: "give me slides for session 4 for
  this as well" (meaning week4.html). The GBS deck engine, 18 slides,
  ~22 min of slides opening each step and ~90 min of team work, written to
  WRITING.md (verbs, every term defined: OLTP/OLAP, warehouse/lake/
  lakehouse, grain, business process, fact, dimension, star schema, date
  dimension, conformed dimension, surrogate key, type 2, the three fact
  tables, source-to-target map, GDPR sensitivity). Numbers from `GT`, `GQ`,
  `EX2`, `MEX`. A gold "▶ Slides" button in week4.html's top bar.
  ⚠ **REDONE the same afternoon, 25 slides** (Jan Erik, quoting the hand-in
  slide: "for every column, which system and which column it comes from, -
  huh? the slides are not specific enough"). Every slide now shows ÒRBITA's
  own names and rows: the five systems with their Session 1 columns (slide
  5, the one to point at when "which system, which column" comes up), the
  three parts of the note each with a churn example, the same data as three
  tables of sample rows (Session 1's rides 88120–88122 and accounts
  10482/10483/10491), ride 88120 as one fact_ride row (22:40 UTC = 00:40 on
  5 Oct in Barcelona, so date_key 20261005) pointing at dim_city row 1,
  Anna Kowalski's two type 2 rows, the seven map cells each with what to
  write and an example, a map line read as one sentence, the six Session 1
  problems with their system, column and rule, four columns classed by GDPR
  sensitivity. About 34 min of slides and 63 of work. Sample values not on
  the page (city-per-day totals, subscriber_key 5521, Anna's valid dates)
  are marked illustrative in the notes. week4.html's intro (part 2) and
  Step 5's "Why this step exists" now name the systems and columns too.
  Per-team findings about last week's contracts: `_private/` only.
- **week4.html REWRITTEN in plain sentences, 5 Nov 2026 (the day of the
  session).** Jan Erik: "The grain machine — if this is a row then call it
  that. redo the whole session … use verbs, call things for what they are,
  be specific"; "what do you actually want here?"; "make that table below
  the grain machine show — you should not have to click seal to open it".
  Every heading, instruction, label, button, sort explanation, check message
  and alert is now a sentence with a verb. Names: "the grain machine" →
  Step 2 "Decide what one row of each table stands for" (grain defined there
  once); "Seal it" → **Lock my guess**; "the mandate" → "What the client asks
  for"; "outcome KPI" → main KPI; "driver KPI" → secondary KPI (defined);
  "governance line" → the owner, sensitivity and check columns. Step 2 opens
  with "Your task" (switch tables on until all six questions have a ✓, with
  as few tables as possible) and **the six tables show from the start**:
  `gLab` is no longer `display:none`, `paintGrain()` runs at boot, and
  `openMachine()` only locks the guess. No id, `data-work` key or storage
  key changed. Title now "Design the data warehouse: what one row of each
  table stands for, and where every column comes from" (hub, with a What you
  learn / What you do blurb), "Designing the data warehouse" in
  courseprogress.js, presence.js and the quiz; the slides follow.
- **Session 3 switched to ONE GIVEN KPI for every team (5 Nov 2026, 16:15,
  just before class).** Jan Erik: "for today we do not ask for their kpi -
  rather create [a kpi] and ask them to create the tables and all from that
  kpi … make things explicitly clear". The KPI card (`#kpiTop` under the
  CFO's message, copied into Step 4's `#lastK` by `paintLastK()`, and slide
  3b of the deck): monthly churn by city and by plan; paying on the 1st =
  active + paused, trial and unpaid excluded; cancellations undone within 30
  days removed; owner head of growth; 2nd working day; target < 3.0 % by
  May 2027 (Oct 2026 2.62 %, finance); counter-metric = share paused;
  driver = rides in the first 14 days (Star 2, from telematics). Last week's
  contracts (`w3_k_*`) are no longer read. **Part 3 of the note changed**:
  not "the definition that changed" but "how our design gives each account
  a city" — billing has no city column, so each team writes the rule, the
  system and column it reads, and one unclear account (same field
  `w4_team_chg`, new label). Title now "… for ÒRBITA's monthly churn KPI: …"
  on the page, the deck and the hub `TERM`. Step 1's sentence asks why
  billing cannot calculate churn by city.
- **Session 4 (`week5.html`, `w5`, Thu 12 Nov 2026) built 11 Nov 2026 — a
  self-run mandate like Sessions 2–3: load the data (ETL).** Title (hub, page,
  courseprogress, presence): "Load ÒRBITA's data into the warehouse: find what
  breaks, choose a rule for each problem, and log every change". Seven counted
  steps (`total:7`). s1 reading (ETL, staging, idempotent, ELT; dbt's four
  generic tests not_null/unique/accepted_values/relationships + range; "what no
  check catches" = the UTC date) + E/T/L sort (6) + team field `w5_etl`; the
  team board (`teamsBox`) is in Step 1. s2 the five extracts as raw rows
  (`BILL` 34 rows / 24 accounts, `CUST` 25 emails with history, `RIDE` 22,
  `TICK` 9, `SPEND` 10 — Session 1's rows included verbatim) and **the raw
  load**: 18 of 65 rows fail (27.7 %), opens `w4_nx` (right answer "more than
  20 %"); `w5_raw`. s3 **the rule machine**: eleven problems (tz · failed
  unlock · city spelling · orphan ride 10999 → quarantine · email history ·
  empty resolved_h · duplicate spend rows · currencies at FIXED rates 1 CHF =
  1.07, 1 GBP = 1.15 EUR · paused = paying · reversed within 30 d removed ·
  city per account most/first), team state `w5_r_<k>`, a sticky panel (rows
  failing, churn, rides, rides on 4/5 Oct, spend, Anna's tickets, cities),
  each rule's line shows rows touched and the KPI under the other rule; churn
  by city table. Good rules → 0 of 62 fail, churn 4/21 = 19.0 %, 19 rides,
  0/3 on 4/5 Oct, 19,353 EUR, Anna 3, median 8 h; the tz rule changes no
  check (the silent error). Engine tested in node (scratch `etl_engine.js`).
  Six cities named for the first time: Barcelona, Madrid, Lisbon, Milan,
  Zürich, London. s4 **the bridge** 47,700 − 1,908 trial − 1,193 unpaid =
  44,600 (KPI's paying) − 4,532 paused = 40,068 vs finance 40,100 (gap 32,
  the 1,000-sample) + `w5_bridge`. s5 the transformation log (auto columns +
  team "why" per rule `w5_why_<k>`) → `w5_log`. s6 the load report built
  live, download `etl.html` into `orbita-memo`, hand-in requires
  `…netlify.app/etl(.html)`, wall `w5s`, prediction `w5_nx` (spread of city
  churn in Session 5, points). s7 quiz = `jeopardy.html?set=s4`. No minute
  timings on the page (WRITING.md rule 7); the 18:10 hand-in stays. Probed
  11 Nov 2026: 7/7, no errors, 500 px fits.

- **Hand-in tracker + bullet hand-in box + `systems.html` (12 Nov 2026, before Session 4).** Jan Erik:
  "make it more bullet points … make also a progress bar for that session and what they have filled
  in and what is left to do"; then "an interactive tool of the 5 existing databases … with their
  columns and some sample lines … available in the weeks where we require that information".
  (1) The "What your team hands in" box on week4.html and week5.html is now a numbered list
  (`.doit .doli` in bi.css), each item with its step. (2) **`tracker.js`** (`BiTracker.mount`) draws a
  sticky strip above `.sprog`: one segment per hand-in item (full = done, part-filled = started),
  "n of 8 done", ONE "Next: …" line with a link to the place, and a list that opens. The checks read
  the page's own functions and the team's shared fields (week4: team, steps 1–3, `starLint(1)` ≥ 4 +
  s4, `docData().mapOk` ≥ 6 + s5, `f_chg` ≥ 40 characters, `SITE_RE` on `f_site`, s6, s7; week5:
  team, steps 1–2, rules chosen of 11 with no failing row + s3, the bridge lines (`BR`,
  `bridgeVals()`; NOT `paintBridge()`, which re-renders inputs) + s4, reasons written of 11 + s5,
  `SITE_RE`, s6, s7). The config is a script before `/track.js` on each page; a new session page adds
  its own list. (3) **`systems.html`**: the five systems (billing with its status table and customer
  table, telematics, support desk, marketing, finance spreadsheet), each column with its meaning,
  kind of value, "about a person" and the column that links systems, the sample rows = week5's
  BILL/CUST/RIDE/TICK/SPEND verbatim and week2's finance rows (change one, change both), a search
  that highlights matching columns, a click copies "System · column". Linked from week4 Steps 4, 5
  and 6a, week5 Steps 2 and 3, and the hub under the team board. At 12 Nov 13:00 only teams C and D
  had handed in Session 3's schema.html; A, B, E, F had team answers but no hand-in.
- **`week5-slides.html` — the instructor's deck for Session 4 (12 Nov 2026, the day of the session).** Jan Erik:
  "start with [what] must be done in session 3 to finalize — and what they have not yet done — and give some
  slides to show what we do in session 4". 16 slides, the GBS deck engine (generated by a scratch script from
  week4-slides.html). Slides 3–6 finish Session 3: the eight tracker items, the class state as COUNTS (no team
  named on the public deck; read from the public `_wall` at 15:44: 3 of 7 handed in — B, C, D; A has parts 1–3,
  no Netlify, no hand-in; E has part 3, steps 4–5 not marked, a non-web text in the address box; F has parts 1–2,
  no part 3 — and already did Session 4's rules and log; G, three members, no name and no team answer), Steps
  6b–6c, Part 3 (the city rule). Slides 7–16 brief Session 4: the CFO's ask, ETL/staging/idempotent/ELT, the five
  checks, the UTC row that passes every check (reveal), the raw load (18 of 65 = 27.7 %, reveal), the eleven
  problems, the bridge as a flow with "?" (answers in the notes), the log with an example "why", hand-in, start.
  "▶ Slides" in week5.html's top bar. No overflow at 1280×720 or 1440×900.
- **Review Jeopardy, Sessions 1–4 (12 Nov 2026, replaces `?set=s4` as tonight's quiz).** Jan Erik: "replace those with a
  jeopardy for the first 4 sessions — and added to the landing page"; "just add the teams as participants".
  `jeopardy.html?set=rev`: six categories (S1 five systems · S2 two churn numbers · S2 KPIs · S3 the warehouse ·
  S4 loading the data · S4 rules and the bridge), no team-specific category, back link to the hub (`back`/`backT`
  on a set). **Every set's participants are now the real teams**: each team with a member on `_wall/teams`, named
  from `_wall/tn_X` (scores kept per team letter, `[name, score, id]`); offline the A–F placeholders stay. Linked
  on the hub under the systems button; week5 Step 7 and the deck point to it. The s2/s3/s4 sets stay in the file.
- **SQL lab — `sql-lab.html` (15 Nov 2026).** Jan Erik asked for in-browser Python and SQL labs; this is
  the SQL one, on `/shared/codelab.js` (DuckDB-WASM 1.32.0 from jsDelivr, the approved CDN exception).
  A practice page, not a session: `<body data-course="bi">` with no `data-module`, nothing counted,
  nothing graded; a "n / 8 solved" bar from `CodeLab.solved()`. Linked from the hub (a ghost button
  under the systems button, and the "SQL, in the browser" tool card). **The data is INVENTED and says
  so**: `data/*.csv`, generated by `_private/gen-sql-lab-data.py` (seed 20261015) — a 500-account
  sample on 1 Oct 2026 in Session 1's proportions (420 active · 48 paused · 20 trial · 12 unpaid) +
  34 October signups, 6,908 October rides, loaded "with Session 4's good rules" (local time, one
  spelling, failed unlocks flagged, no email or name). Star: `fact_ride` (ride grain), `fact_subscription`
  (account-month: status_on_1st, mrr, cancelled, cancel_date, reversed_within_30d), `dim_date` (31),
  `dim_city` (the six cities, 1 = Barcelona as in the Session 3 deck), `dim_subscriber` (534, surrogate
  keys from 5001, home_city_key = the "most rides" rule, signup_channel), `dim_vehicle` (4).
  Sample KPI: 12 churned ÷ 468 paying = 2.56 % (finance's 2.62 % for the company). Eight checked
  exercises: rides > 18 km (5) · failed unlocks 207 of 6,908 · five busiest days (all weekdays, top
  Tue 6 Oct 271) · rides/km by city (JOIN) · e-bike/scooter × weekend (two joins, failed unlocks out)
  · **the Session 3 churn KPI by city** (FILTER; Milan 7.58 % … Zürich 0 %) · top 3 riders per city
  (RANK() OVER PARTITION BY) · rides in the first 14 days by signup channel for the 19 signups to
  18 Oct (**LEFT JOIN** — a plain JOIN drops 3 zero-riders: Google 9 → 7). Expected rows are literal
  JSON in each `data-check`, computed in DuckDB from model answers kept only in the scratch test;
  **regenerate the CSVs and every expected row must be recomputed.** Probed headlessly 15 Nov 2026
  against the real engine: 8/8 model answers Correct, starter code and wrong answers (wrong order,
  inner join) give the intended message, 390 px fits (scrollWidth 390), no page errors.

- **Session 5 (`week6.html`, `w6`, Thu 26 Nov 2026) built 25 Nov 2026 — a self-run mandate like Sessions 2–4:
  describe the data (descriptive statistics, Module 3).** Title (hub `TERM`, page, courseprogress): "Describe
  ÒRBITA's churn honestly: split it by city, by start month and by plan, and show the spread, not only the
  average" (the old teaser "Describe it honestly" is gone; presence.js still carries the old name). The CFO
  wants to tell the board churn is unchanged at 2.62 %. Seven counted steps (`total:7`). s1 reading (mean,
  median, percentile, distribution, skew, segment, cohort, tenure, mix, Simpson's paradox) + sort of six
  questions into distribution / segment / cohort (`bi_descRows`) + team `w6_why`; team board in Step 1. s2 the
  **rides distribution** of the 44,600 paying accounts (embedded `RIDES[k]` = accounts with k rides; index 0
  includes the 4,532 paused): 555,552 rides, mean 12.46, median 7, P25 2, P75 17, P90 33, 65.7 % below the
  mean, 7,884 with no ride (3,352 active), top 10 % = 39.4 % of rides; toggles (paused off → mean 13.9 /
  median 8; top 1 % off → 11.7 / 7); three checked questions; team `w6_dist`. s3 **churn by city May–Oct**
  (`D.city`, table + SVG lines): company 2.59 % → 2.62 % (1,168 / 44,600 = finance's figure); Barcelona
  2.49 → 3.65 %, Madrid 3.17 → 1.71 %, Zürich lowest 1.68 %, spread 1.98 points (opens `w5_nx`; right band
  "1 to 3 points"); team `w6_city`. s4 **cohorts and mix**: new case fact — Barcelona sold city-flex with the
  first month at 1 EUR, July–September 2026 (830 sign-ups a month instead of 350); cohort curves (`D.coh`,
  Barcelona/Madrid), tenure bands May vs Oct (`D.band`, `D.bandMay`: 1–3, 4–12, 13+). Barcelona's rise is MIX
  (old bands flat, 1,841 promo accounts churn 12.8 %, without them 283 / 12,359 = 2.29 %); Madrid's fall is in
  EVERY band (6.14/3.73/2.71 → 3.30/2.04/1.45 %, mix unchanged) — its cause is deliberately left open for
  Session 6; team `w6_cohort`. s5 plan × city (`D.plan`; city-flex higher in every city, company 3.20 % vs
  1.84 %) and new accounts by how they joined × rides in the first 14 days (`D.r14`): the actionable group =
  promo subscribers with 0–2 rides, 957 accounts, 172 cancellations (18.0 %, 14.7 % of October's churn);
  "association, not cause" callout; team `w6_who`, `w6_do`. s6 part 5 `w6_refuse` (the average the team
  refuses to report), profile built live, download `profile.html` into `orbita-memo`, hand-in requires a
  `*.netlify.app` address, wall `w6s`, prediction `w6_nx` (what the Session 6 price-change test will say: real
  and caused by the price · real, other cause · chance · cannot tell). s7 quiz = `jeopardy.html?set=s5` (new
  set; last category "Your profile"). Questions are per member (`bi_w6_q2…q5`, wrong options crossed out),
  sentences are team fields. The numbers come from a cohort model (scratch `gen_final.py`, Python, 25 Nov 2026):
  every sub-table sums to its city's October cell; change one number and the page's `D`, the deck and the
  quiz all move. Tracker: 10 items. `week6-slides.html`: 14 slides on the week5 deck engine, static SVGs of
  the histogram and the city lines. Probed 25 Nov 2026: 7/7, no page errors, no sideways scroll at 1280 and
  420 px, state survives reload, no slide overflow at 1280×720 or 1440×900.
  ⚠ The hub's `TERM` still dates w6 to the week of 16 Nov (Thu 19 Nov) and courses.json `schedule.dates`
  lists 19 Nov as session 5; the page itself says Thu 26 Nov. Session 6 should open `w6_nx` and may use
  Madrid's unexplained fall as the "price change in one city".
- **`warehouse.html` — Session 5's warehouse, live (26 Nov 2026, before the session).** Jan Erik: "can we
  actually build this db and the system so that the students can understand by interacting with the
  system?" The CodeLab SQL engine (DuckDB-WASM, the approved CDN exception) over four CSVs made by
  `_private/gen-w6-warehouse.py` (fixed seed) FROM week6.html's own `D` and `RIDES`:
  `data/w6_accounts_oct.csv` (44,600 rows, 2.4 MB: account_id, city, plan, status_on_1_oct, joined_month,
  tenure_months, tenure_band, promo_1eur, rides_oct, rides_first_14_days, cancelled_oct) reproduces every
  October split of the page exactly (city, tenure band, plan, Barcelona promotion 1,841/236 and without it
  12,359/283 = 2.29 %, the first-14-days groups 957/172 …, mean 12.46 / median 7 / 555,552 rides);
  plan × tenure inside a city is NOT on the page and was drawn at random within the marginals; cancelled
  accounts get fewer October rides. Three marts: `w6_churn_month` (D.city), `w6_tenure_may` (D.bandMay),
  `w6_cohort_survival` (D.coh). Part 1 = an explorer: chips (split by city · plan · tenure band · promotion ·
  status · rides in first 14 days; one city; first 3 months · without the promotion · active only; four
  ready views) write the SQL into codelab block `x0` and run it (`CodeLab.run`), with one sentence saying
  what WHERE and GROUP BY did. Part 2 = six checked exercises m1–m6 (mean/median, churn by city ordered,
  May vs Oct with CASE, Barcelona by band, Barcelona without the promotion, promotion × early rides).
  Not a counted module. Linked from week6.html's top bar ("🗄️ The warehouse, live"). Tested headless
  against the real engine 26 Nov 2026: the explorer runs, 6/6 model answers Correct, a wrong answer gives
  the column message, 390 px fits, no page errors. ⚠ Change week6.html's `D` → regenerate and recompute
  every data-check.
- **Catch-up evening, 26 Nov 2026: `revision.html` + `revision-tv.html` + `revision.js` and `catchup-slides.html`.**
  Jan Erik: "catch up day … a revision as for the other class of session 1,2,3,4 by giving hints and texts and
  asking questions (à la kahoot) … then slides to show what the deliverables are so far and how they deliver
  them (online)". The quiz = creator-economy's engine (reading card per session, `bi/_release/revision/state`,
  answers `bi/<sid>/kahoot/<g>/<q>`), 28 questions, 7 per session (S1 five systems · S2 two churn numbers/KPIs ·
  S3 the warehouse · S4 ETL and the bridge), append-only. The deck (week6-slides engine, 8 slides): plan ·
  the four pages (index/schema/etl/profile.html in one `orbita-memo` folder on one Netlify site; S1 has none) ·
  the class state as COUNTS from the wall at 15:00 (S2 6/7, S3 4/7, S4 5/7, S5 1/7; no team named) · order of
  work · hand-in in six actions · three blockers · the deadline slide (before Session 6, Thu 3 Dec 16:30) · close. Hub: the quiz
  link, the screen and the deck links on a `jem_fb_session` device. Tested headless: card → question → reveal,
  phone card, 8 slides fit 1280×720 and 1440×900.
- **Session 6 (`week7.html`, `w7`, Thu 10 Dec 2026) built the same day: "Let's build it".** Jan Erik: "can we
  actually code this instead of using Looker Studio … github/vs studio on github + render. it must be free and
  easy", then "make it two pages. the first where they upload the 'original' five files and that converts them
  to the ÒRBITA data as a CSV file (so that they can see the warehousing logic into improved db tables) and then
  the dashboard. give as much support as possible in the steps". **No Looker Studio any more.** Each team
  creates a GitHub repository from a starter and publishes it as a free Render Static Site (fallback in the
  page: GitHub Pages; the hand-in accepts onrender.com, github.io and netlify.app).
  - **`data/src/` = the five source extracts for October 2026**, made by `_private/gen-w7-sources.py` (fixed
    seed) FROM `data/w6_accounts_oct.csv`: a 1-in-5 sample (every 5th account after sorting by city, cancelled,
    promotion, plan, band, status), so a load with the good rules gives 234 / 8,920 = 2.62 % and Barcelona
    3.66 % (Session 5: 3.65 %). `billing_status_changes.csv` (11,797 rows; 9,540 accounts = 8,920 paying + 238
    unpaid + 382 trial; 32 cancellations undone within 30 days; promo = a first row with mrr_eur 1),
    `telematics_rides.csv` (116,783 rows, 7 MB, UTC times, 4 % misspelled cities, 2,360 failed unlocks, 64 rides
    of unknown accounts), `support_tickets.csv` (760, invented example.com emails), `marketing_spend.csv` (99
    rows, 9 duplicates, CHF/GBP), `finance_monthly.csv` (6 months, whole company).
  - **`starter/` = what the teams publish** (also `starter/orbita-dashboard-starter.zip`; ⚠ rebuild the zip
    after any change to a starter file: the zipfile snippet is at the end of the 10 Dec session's work, seven
    files + `warehouse/` under a top folder `orbita-dashboard/`). `load.html` + `load.js` = page 1: choose the
    five files (recognised by their columns), six dbt-style checks, eight rules as radio buttons (spelling,
    unknown accounts, failed unlocks, UTC dates, paused = paying, cancellations undone, duplicate spend,
    currencies; "raw" by default), a control line against finance, eight output tables with "what one row
    stands for and where it comes from", download all. `ORBITA_LOAD.run(src, held, rules)` is pure and runs in
    node. The warehouse "already holds" `warehouse/dim_subscriber.csv` (9,158 accounts with home city and
    rides_first_14_days) and `warehouse/fact_churn_month.csv` (May–Sep, Session 5's figures ÷ 5); the load
    adds the 382 new accounts (home city = most October rides) and replaces October. `load.html?demo` reads
    the five files from `../data/src/` (course site only, for the screen). `index.html` + `dashboard.js` =
    page 2: `ORBITA.dashboard(function (W) {…})` with `tile`, `barChart`, `lineChart`, `rateBy`, `sumBy`,
    `countBy`, `linesBy`, `band`, `where`, `median`, `percent` (all in `orbita.js`, no outside library; charts
    follow the dataviz skill: one hue for bars, fixed colour per city, zero baseline, hover, table view). A
    city menu filters `W.accounts`/`W.paying`/`W.rides`/`W.spend`. Errors in dashboard.js are shown in a red box
    with the line and a plain-words hint. The dashboard says at its top whether October is loaded and whether
    the load had failing checks (it reads `load_log.csv`).
  - **The page**: seven counted steps: s1 reading + GitHub accounts + owner (`w7_owner`); s2 repository,
    collaborators, Render (`w7_site`, `w7_repo`); s3 five downloads, the load, four checked questions (raw
    churn 2.99, UTC, the three problems no check finds, 2.62) + `w7_load`; s4 upload the eight tables, one
    question (8,920); s5 code the dashboard, eleven recipes with Copy buttons, an error table, `w7_charts`;
    s6 `w7_cut`, `w7_read`, hand-in (wall `w7s`, state `w7_handin`); s7 read another team's dashboard and write
    one unanswered question (`w7_peer`; not a rating). Tracker: 9 items. Each step with outside services has
    an "If it does not work" table.
  - ⚠ **Render's form was NOT tried by hand**: its docs (read 10 Dec 2026) do not say what a site without a
    build step needs. The page says Build Command empty, else `echo ok`, Publish Directory `.`.
  - **Schedule changed with it**: hub `TERM`, `courses.json` menu and `courseprogress.js`: w7 = this session
    (10 Dec), w8 = "Is the difference real, and does the chart show it honestly?" (17 Dec, the two old sessions
    merged at Jan Erik's request), the old w9 "Build the thing" is gone, MODULES 3 = w6 + w8, 4 = w7.
    ⚠ OPEN: "Frame the prediction" (w10) and "Train it" (w11) both show 14 Jan 2027, the one date left before
    the pitch on 28 Jan; Jan Erik has not said which stays. Tested headless 10 Dec 2026: node load (raw and
    good rules), load page, dashboard with all eleven recipes, the red error box, the session page 7/7, the
    hub; 1280 and 390 px, no page errors, no sideways scroll.
  - **The competition (same day, Jan Erik: "prepare for me the 5 files with a different content - they then
    have to build the dashboard and that unlocks an enigma they have to answer - just to give a bit of
    competition").** The generator plants one incident with its own random stream, so every other figure is
    unchanged: failed unlocks in one city on one night, the "app" tickets of the two days after, and one ad
    channel tripled the week after. The box `#enigma` on week7.html (between Steps 5 and 6, not a counted step)
    asks four things: city, day, failed unlocks that day, channel. ⚠ **The answer is only in
    `_private/week7-enigma.md`**; the page holds its SHA-256 (`EH`) and nothing else. The number is right only
    on a correct load (city names rewritten, local dates, failed unlocks in their own column). A wrong answer
    blocks the device for 60 seconds; a right one posts `_wall/w7e` (`src:'found'`), and the list shows the
    teams in the order they found it. Team state `w7_enigma`. Three recipes were added for it (14 in all), and
    `linesBy(rows, series, x, 'rows')` now counts rows. The space of answers is small, so a student who reads
    the source could try them all: it is a class game, not an exam.
  - **Agreed for 17 Dec 2026 (not built):** a feed of monthly source files that the load page fetches on a
    button "Update the warehouse", months not quarters, November first. The course site sends no
    `Access-Control-Allow-Origin` header (checked 10 Dec 2026), so a page on onrender.com cannot read its
    files: the feed needs a Cloudflare header rule for the feed folder, or another host. The data needs a
    month-by-month simulation, and load.js must take any month (it is written for October).
  - **`week7-slides.html` — the instructor's deck for Session 6 (10 Dec 2026).** 15 slides on the week6 deck
    engine, about 20 minutes: the CFO's ask, the four-stage picture (five files, page 1, the warehouse folder,
    page 2), the eight words, Step 2 with Render's two fields, the raw load against the good rules (2.99 % and
    2.62 %), the three problems no check finds (reveal), the eight tables, one block of dashboard.js read part
    by part, the three rules and the red box, one reader and one decision, the competition (story and four
    questions only; ⚠ the answer must never be on the deck or in its notes), hand-in and Step 7. "▶ Slides"
    in week7.html's top bar. No overflow at 1280×720 or 1440×900.
- ⚠ **Session 6 REPLACED on the afternoon of 10 Dec 2026, before class** (Jan Erik: "not good enough … build a
  professional dashboard for them, where churn is only 1 of many … see the warnings early on, have a threshold
  where a named person reacts with a specific action … the answers must be written into the page. just leave
  out the development part"). `week7.html` is now "Read ÒRBITA's operating dashboard": NO GitHub, Render,
  load page or coding. The dashboard is the FIRST thing on the page, above the banner (Jan Erik could not find it inside Step 2), ready-made (`CARDS` in the page script, months May–Oct,
  buttons Jul–Oct): 13 cards, each with kind (leading / lagging / counter-metric), Watch and Act thresholds,
  one named owner, one action with a deadline, a definition, a source system and a history table; a card is
  red when the company OR one city/channel crosses its threshold. Churn = Session 5's `D.city`. October: Act =
  churn (Barcelona 3.65 %), failed unlocks (Milan 6.1 %), tickets reopened (18 %), cost per new subscriber
  (TikTok 96 EUR); Watch = paused, no-ride, vehicles at 08:00. July: only "new subscribers with fewer than 3
  rides in their first 14 days" is at Act (three months before churn). Card 13 (rides since the start) has no
  threshold, owner or action: Step 5 has the team delete it. Seven steps: s1 five ideas + quiz; s2 read
  October (`w7b_now`); s3 churn back in time (`w7b_early`); s4 four other cards (`w7b_good`, `w7b_ops`);
  s5 delete one card, write the missing one (`w7b_cut`, `w7b_new`); s6 briefing handed in ON the page
  (`w7b_doc`, state `w7b_handin`; no Netlify address); s7 what a dashboard cannot tell (`w7b_peer`). Quizzes
  q1–q5 (18 questions), every answer explained on the page. All other figures are invented for this page.
  The competition box is gone from the page; Milan and TikTok show at monthly level (the day and the count
  stay only in `_private/week7-enigma.md`). `starter/`, `data/src/` and `week7-slides.html` remain in the
  repo but no page links them; the deck describes the OLD session. Tested headless 10 Dec 2026 (states per
  month, 18 questions, 7/7, hand-in, reload, 1280 and 390 px, no errors, no sideways scroll).
- **No week numbers shown anywhere (10 Dec 2026, Jan Erik: "remove the weeks and number the cards session 1
  to ...").** The hub cards, the top bar, kicker and footer of every session page, the decks, the names in
  `courseprogress.js` (short codes S1…S10) and `presence.js`, and the `bi` module labels in courses.json say
  "Session N" only. Module ids (`w2`…`w11`, `wp`) and file names (`week2.html`…) are UNCHANGED: renaming
  them would orphan saved progress. `wk` stays in `TERM` but is printed only for the two gap rows.
- **Session 6 is INDIVIDUAL work (10 Dec 2026, during class; Jan Erik: "I guess they can do this
  individually").** week7.html no longer loads `teams.js`: no team board, no shared fields, no team hand-in.
  Each student writes the seven boxes (`w7b_*`, saved to their own node) and presses "Hand in my briefing"
  (`w7b_doc`, marks s6 for that student only). The tracker has seven items.
- **Session 7 (`week8.html`, `w8`, Thu 17 Dec 2026, built the same day): THE RETENTION DESK, a Cesim-style
  business game on the GBS game engine `/GBS/bizgame/`** (the second game on it, after finmod's acquirers).
  Jan Erik: "now build the game for business intelligence class", the "retention desk" proposed that morning.
  Title (hub `TERM`, page, courseprogress, courses.json menu): "The retention desk: test an offer on a sample
  before you pay for it, and decide whether the difference is real" (replaces "Is the difference real, and does
  the chart show it honestly?"; the chart part lives in the game: the vendor's chart and idea 8). `total:3`
  (s1 register + eight ideas + rules, s2 the rounds, s3 the lesson `w8_lesson` + `w8_chart`). The model is
  `retention.js` (`RD`, also loaded by Node); the screen `retention-tv.html` runs it. Database:
  `bi/_release/retention/state|res` (instructor), `bi/<sid>/game/<g>/team|r<n>` (team laptop); no rules change.
  **The game:** each team is a rival e-bike subscription operator (not ÒRBITA); a round = one month, Jan–Oct
  2027. Start 10,000 subscribers at EUR 29: new riding little (L) 1,500 at 15 %/month, new riding (H) 1,500 at
  4 %, settled (S) 7,000 at 2 %. Each month: price, marketing, ticks "offer × group" (cost × group size), up to
  two tests (offer, group, 250–3,000 per arm, ≤ half the group; EUR 2 k + offer cost × n). Five offers with
  TRUE effects hidden until the end: onboarding coach (EUR 1.50; L −35 %, H −5 %) pays clearly; battery swap at
  home (EUR 4; −15/−15/−10 %) pays a little on L; 12-month price lock (EUR 2; −5/−15/−25 %) and half-price month
  (EUR 14.50; −20/−12/−10 %) are real and cost more than they save; loyalty points (EUR 2) do nothing (the
  vendor's misleading chart in rounds 1 and 5: axis from 11 %, January vs April, no interval). The season's churn
  factor (`SCEN[r].c`: Jan 1.15 … Apr 0.82 … Aug 1.25) is NOT shown to teams; the screen reveals it after each
  round. June = telematics outage (tests on L/H blurred). Aug–Oct the low-cost rival doubles price sensitivity.
  Tests: binomial draws seeded by game + round + team; result = difference, 95 % interval, p-value, verdict
  ("real" = interval below zero); a pooled table per offer × group. The team page's forecast runs the model
  `blind` (no season, offers do nothing). Score = value created = cumulative profit + EUR 200 × (subscribers −
  10,000), EUR k. Calibrated in Node 17 Dec 2026 (coach on L +73 k over ten months against nothing; points on
  every group −220 k; half-price everywhere −1,500 k). Headless test 17 Dec 2026: 4 teams incl. `_jem` and a
  late registration in round 1, 10 rounds, no page errors, 390 px no sideways scroll. Every operator, offer and
  figure is invented.
- **Dates confirmed 17 Dec 2026 (Jan Erik, from the school's register):** 22 Oct, 29 Oct, 5 Nov, 12 Nov, 26 Nov,
  3 Dec, 10 Dec, 17 Dec, then 14, 21 and 28 Jan 2027 (`schedule.dates`, 11 dates). Hub: S8 Frame the prediction
  14 Jan, S9 Train it 21 Jan, S10 Adoption + pitch 28 Jan; the "Recovery week" row is gone. ⚠ The hub has no
  session row for 3 Dec (the register has a class that day); the BI sessions stay numbered 1–10.
