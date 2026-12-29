# Teaching Web — how this repo works

Interactive course material for Jan Erik Meidell, served at **https://janerikmeidell.com**.

> **Every word a student reads follows [WRITING.md](WRITING.md)** — read it first; it is short.

@WRITING.md

> **This repo IS the live web root.** Every committed file is publicly downloadable.
> Nothing secret goes in a tracked file — not answer keys, not passwords, not raw
> student data. See [Secrets](#secrets) before adding anything.

---

## 1. Architecture in one paragraph

Static HTML, no build step, no framework, no dependencies. You edit a file and push;
GitHub serves it. Each course is a folder of hand-written, self-contained pages — the
pages *are* the product, and they are deliberately bespoke. What is *not* bespoke —
identity, progress, announcements, the admin dashboard, page chrome — lives once in
`/shared/` and is loaded by absolute path. State lives in a single Firebase Realtime
Database (`teaching-70f1c`), namespaced per course.

```
/                     root catalogue page, built from courses.json
/courses.json         ← single source of truth for every course
/assets/              site-wide images that belong to no course — today just the
                      root catalogue's og-image.png. A course's own images live in
                      the course folder; nothing loose at the web root
/shared/              the shared runtime (see §3)
/track.js             site-wide pageview logger (loaded by ~190 pages)
/<course>/            one folder per course; see §4
/<School>/<course>/   most courses sit under a school folder — HEG, SUMAS, UMEF, ESM, GBS,
                      Kalaidos.
                      `dir` in courses.json carries the full path either way
```

## 2. courses.json — the registry

Adding a course means adding an entry to [courses.json](courses.json). It drives the
root catalogue cards, the `/shared/admin2.html` course picker, and the shared runtime's
theming. Key fields:

| Field | Meaning |
|---|---|
| `id` | stable slug; also the `data-course` value on pages |
| `ns` | Firebase namespace (`null` = course stores no student data) |
| `dir` | folder on disk (may differ from `id`, e.g. `e1410` → `ideas-e1410`) |
| `keyPrefix` | localStorage prefix; defaults to `id`. Only set where history differs (`statistics` → `stats_`) — **changing one orphans every student's saved progress** |
| `status` | `live` (running cohort) · `evergreen` (open, no cohort) · `archived` |
| `listed` | show on the public root catalogue? Cohort courses are `false` |
| `theme` | key into the `themes` block |
| `features` | which shared modules the course opts into |

**Cohort courses are unlisted by design.** OMBA401, OMBAFR455, E1410 and UMEF407 are
reached by direct link or QR from the LMS, not from the public catalogue.

### Course lifecycle

`status` is `live` (a cohort is running), `evergreen` (open, no cohort) or `archived`.

When a course ends and a new edition replaces it, **don't delete the old folder** —
students have the links bookmarked and the LMS points at them. Set `status:"archived"`,
add `supersededBy:"<new-id>"`, set `listed:false`, and add to its pages:

```html
<script>window.COURSE_STATUS_ID="<the-archived-course-id>";</script>
<script src="/shared/status.js" defer></script>
```

[shared/status.js](shared/status.js) then puts a banner at the top pointing to the
replacement, in the course's own language. On the root catalogue it badges archived
cards, and on localhost it warns in the console if a `listed` course has no card —
the closest thing to a build-time check this repo has.

## 3. The shared runtime — `/shared/`

Always loaded by **absolute** path (`/shared/x.js`), never relative, so it resolves the
same from `/SUMAS/omba401/week3.html` and `/ideas-e1410/session1.html`.

| File | Does |
|---|---|
| `config.js` | reads `courses.json`, exposes `Course.get(id)`; every other module depends on it. `CourseConfig.bySchool(list)` groups registry courses by school folder — the course pickers in admin2, chat and insights are one `<optgroup>` per school (28 Oct 2026) |
| `progress.js` | student identity, active-time, per-section completion, scores → DB |
| `login.js` | name + personal code, so a student resumes on any device |
| `announce.js` | cohort announcement banner (instructor posts it from admin) |
| `chat.js` | the student's message panel — instructor, group and cohort threads |
| `admin-gate.js` | the shared instructor gate (hashed PIN, remembered per device) |
| `admin2.html` | **the** dashboard for every course: `/shared/admin2.html?course=omba401`. Today → The cohort → The roster, plus Presence and Handed in, as tabs. The original `admin.html` was deleted in Sept 2026 once this one was chosen; its presence register and submissions panel were ported across first |
| `insights.html` | the other instructor view: **where the cohort gets stuck** — section-level stall points, module drop-off, workbook fill rates. Same gate, same read path. Per-question quiz stats stay in the dashboards; don't duplicate them |
| `chat.html` | the instructor's end of `chat.js`: read what came in and answer it — one student, a group, or the whole cohort |
| `inbox.html` | **every course on one screen** (19 Oct 2026): one `_chat` read per namespace, the threads holding a student message you have not seen, newest first, each row a link into `chat.html` at that thread; the rest fold into one quiet line per course. ⚠ A thread stops waiting once you **open** it (27 Oct 2026, reversing the 20 Oct "until answered" rule — Jan Erik: "if I click to see them, make the waiting go away"): chat.html sets the per-device mark `jem_inbox_handled_<ns>_<tid>`, and for a 1:1 thread the read receipt `rcpt/i.r` clears it on every device; a reply or "Mark as handled" also clears it. `/admin/`'s count uses the same rule. chat.html opens with a "← Inbox" button. Never counts `p-`/`sg-` threads. Same gate, same account; a namespace with undeployed rules is listed under *Could not read*, not hidden. Linked from all four instructor pages and the school landing pages |
| `site.html` | **the one page about the SITE, not a course** (8 Oct 2026): the on/off switch for the **email alert** on student messages, and **visitor statistics** — pageviews and devices per course, per day, top pages, countries, referrers — read from `analytics/`. Same gate and sign-in as the others; linked from all three |
| `board.html` | **the room's answers on the TV, anonymous** (9 Oct 2026). `?course=<id>&p=Title|field_a+field_b;Title|field_c`: one panel per `;`, `+` merges fields into one tally. Starts behind a curtain (the count climbs, **Reveal** shows the answers); short answers tally, long ones become cards; re-reads every 10 s; keys 1–9, space, ←/→. Reads each student's own `work/` with the signed-in account (`shallow` sid list, then `<sid>/work.json`, never the whole namespace), opens only where the gate is unlocked, and **never renders a name, sid or time**; ⚠ a course with `lms:true` is read from the platform instead (3 Nov 2026): `GET /courses/<id>/board?f=a+b;c` returns each panel's answers with a keyed HMAC per student and no id, needs the `jem_lms` session (an email-code sign-in box is drawn when it is missing; a student account is refused), and the picker comes from the same route without `f`; cards are ordered by a hash of the sid. No `p` = a picker of every field the class has written in. An answer that is only a web address (a team's Netlify site) is drawn as a link opening in a new tab (28 Nov 2026, Jan Erik: "put the links up on a tv … so that I can click"; mpm503 J1 `w1_site`/`w1_site2`). `boardlink.js` puts a "📺 On the screen" button on any element with `data-board="<p>"`, on the instructor's device only (`jem_instructor`). Wired on both GBS Session 1 pages |

### The three instructor views, and what each is for

| | Question it answers |
|---|---|
| `admin2.html` | *What do I do before the next session?* Ranked actions, cohort shape, one roster table with a per-student drawer, the presence register, and what has been handed in — five tabs |
| `insights.html` | *Where is the course failing them?* Section-level stall points and workbook fill rates, across any course |
| `chat.html` | *What are they asking me?* Threads with one student, a group or the cohort. All three link to each other in the header |
| `inbox.html` | *Is anybody, anywhere, waiting for me?* All courses, new messages only, one click into the thread |

Five things worth knowing before editing any of them:

- **A tab is offered only when its panel has content.** `renderTabs()` reads each
  panel's own display state rather than duplicating the "does this course have
  presence / submissions" logic, so a course with no quizzes never grows a
  Checkpoint tab and one with no register never grows a Presence tab. The active
  tab is remembered per browser, and `#presence` in the URL opens that tab — which
  is what the classroom console's "Register →" link relies on.
- **The checkpoint quiz is a two-level accordion**, panel ▸ session ▸ questions. Flat, it
  printed eighty rows. Closed, each session shows its score and its weakest question,
  which is the line you actually act on. Open/closed state lives in `QOPEN` / `QPANEL`
  outside the render, so a refresh does not slam it shut.
- **The assignment reader is per-student, not per-question.** It used to show one field
  across the whole cohort; you mark a person, not a field, so it now takes a student and
  prints their whole assignment with the gaps spelled out. `assignmentHTML(s, showGaps)`
  is shared with the row drawer — one renderer, two entry points.
- ⚠ **`admin2.html` must never substitute one cohort for another.** Asking for
  `?course=X` where X is not in the registry now **stops and says so**; it used
  to fall through to `list[0]`, so the page showed *another course's students*
  under a URL naming this one, with no warning. That is not hypothetical: a
  browser holding a cached `/courses.json` from before a course was added hits
  it every time, and with two courses called something like "Quantitative
  Methods" the substitution is not even obviously wrong on screen. A
  *remembered* id (no URL param) may still fall back — nothing was asked for.
  `CourseConfig.load()` now fetches `courses.json` with `cache:"no-cache"` for
  the same reason: a stale registry makes a new course simply not exist.
- **Flags in `admin2.html` are relative, not absolute.** "Behind" means well under *this cohort's* median at *this point* in the course. The original used fixed thresholds (under 60%, under 50%), which mid-term flagged 13 of 18 students — a flag on two thirds of the cohort is not a flag. Don't reintroduce a constant here.
- **The planned presence register (11 Dec 2026).** Jan Erik: "create a presence
  table bassed on the sessions (and their dates) even if empty. do this for
  all umef current courses". A course with `presencePlan:true` in courses.json
  (`gen110`, `mia506`, `mpm503`) gets, on the Presence tab, one column per
  PLANNED session — `w1…w<presenceSessions>`, headed with the course's own
  code (J1, S1) and the date from `schedule.dates`, in order — whether or not
  it was held, plus any other session that was opened (`presColumns()`). A
  session with no mark is grey: it shows no absence and counts in nobody's
  rate ("3 sessions held of 6 planned"); a click in a grey cell marks that
  student present by hand and the session then counts as held. The CSV has the
  same columns, empty for a session not held. Every other course keeps one
  column per session held. ⚠ `schedule.dates` must stay in step with the hub
  and with `presenceSessions`. Tested headless on the invented cohort (with
  marks, with an empty register, a hand mark, 1280 and 390 px).
- **The Comparisons tab (20 Oct 2026) tallies a scoring grid across the class.**
  A page that lets a student score several things on one grid — gen110
  séance 2's *Le même prompt sur trois assistants — qui gagne, et pourquoi*,
  and its duel — writes the grid whole to `<sid>/mod/<m>/grid/<id>` =
  `{t, cols, crit, cells, tot, n, win, tie, why, ts}` (`StatsEx.grid()` in
  gen110's `exercises.js`, debounced; `why` names the carnet field holding
  the student's reason, `w2_gagnant`). `renderGrids()` offers the tab when
  any such record exists and, per grid: who wins (outright winners among
  complete grids, ties apart), a criterion × assistant table of mean
  scores with the class's weakest criterion marked, a computed reading
  ("X wins most often and leads most on Y"), every student's totals, winner
  and reason in their words. Assistant names are typed by students and are
  **normalised** (`normAsst`: "chat gpt" = "GPT" = ChatGPT) before counting;
  a one-column grid gets a histogram instead of a tally. Nothing is a key —
  the scores are the students' judgements. Any course can use it by
  writing the same shape; a partial column is left out of the means.
- **"How they work" (10 Dec 2026): a category per student, on a course with
  `workstyle:true` in courses.json (first and only: `bi`).** Jan Erik: "is
  progress the same as quality? How could we measure the good students from
  the bad and give them an automated note/category". `wsCompute()` in
  admin2.html reads four measures per student, each against THIS cohort's
  median (never a constant): course % · active seconds per section done
  (needs 3 sections) · written answers (how many of the fields at least two
  students wrote in, and the length of each answer against the class's
  median for the SAME field; a web address has no length) · quiz answers
  right (the LAST pick, `quizAnswer` overwrites the first try; needs 4
  answers; `bi` has no quiz). Categories, tested in this order: Not started
  · Stopped (nothing for 14 days while the class median is under 14) · Fast
  clicker (under 40% of the class's time per section AND short, missing or
  wrong answers) · Struggling (normal time, quiz well under the class;
  needs a quiz) · Behind (the `behindList` rule) · Thorough (at or above
  the median on every measure it has) · On track. Shown as a sortable
  roster column with the reason on hover, filter chips with counts
  (`QUICK='ws:<cat>'`), a "How they work" block at the top of the student
  drawer (label, sentence, each measure beside the class median), two
  lines on Today (fast clickers, struggling) and a CSV column. It counts
  and compares; it never reads whether an answer is right, and a team
  working on one laptop looks idle (the drawer says both). Until 11 Dec 2026 nothing
  was written to the database and no student page showed it; see "Shown to
  the student" below for what changed. Tested 10 Dec
  2026 headless on an invented cohort of eleven (every category but
  Struggling, 1280 and 390 px, another course unchanged), not on real data.
  **Extended 11 Dec 2026** (Jan Erik: "build the 'how they work' functionality
  for all my current UMEF classes - can we improve the functionality even
  more?"): `workstyle:true` on `gen110`, `mia506`, `mpm503` (the three UMEF
  courses still running; `mfb545`, `e1410`, `umef407` have ended and are
  off). Three more measures, none of which changes a label: **steps done on
  the pages** (`mod/<m>/steps`, the Activity tab's records; under 60 % of
  the class median counts as weak evidence for Fast clicker), **sessions
  attended** out of those held for the student's group (from `_presence`;
  under 60 % adds a sentence to the reason), and **longer answers word for
  word the same as a classmate's** (`wsNorm`: letters and digits only, at
  least 40 characters and 7 words; flagged at 3 or more and at least half
  → a "Same answers" chip, `QUICK='ws:same'`, a line on Today, the
  classmate named in the drawer). ⚠ A team that shares its answers (BI's
  team fields) is flagged by design; the wording says so everywhere. CSV:
  `sessions_present`, `sessions_held`, `answers_identical_to_classmate`.
  Tested headless on an invented cohort of ten for mia506 (1280 and 390 px),
  gen110, mpm503, bi, and mfb545 unchanged; every category but Stopped
  appeared, Struggling included. Same day, a bug found by that test: the
  Activity tab called an undefined `ago()` and threw for any course with
  step records; it now calls `whenAgo()`.
  **Three more things, 11 Dec 2026** (Jan Erik: "go. do the further
  improvments. show the student the lable as well so that they are allowed
  to react"). (1) **The session the class is on now** = the last module, in
  course order, opened by at least a third of the students who have started
  (and at least two). A student who had started and has nothing there, while
  the class median there is 2 sections or more, gets a sentence in the
  reason, a "Not in the current session" chip (`ws:cur`), a line on Today
  and a drawer row; the label does not change. (2) **Teams**: `wsTeams()`
  reads the GBS team board (`_wall/teams`, newest row per name), a `_teams`
  node with members, or the student's newest workbook field whose id ends
  in `_team`, `_teamsel` or `_equipe` (a typed name is compared on letters
  and digits, accents removed; a team of one is no team). The roster has a
  folded "By team" table (members with their labels, course done, written
  answers filled by at least one member, when a member was last seen), and a
  student who looks behind, stopped or fast while the team has the answers
  gets "may be working on a teammate's device" in the reason. (3) **Shown
  to the student**: nothing reaches a student until the instructor presses
  "Show each student their own label" on the roster tab (a `confirm()`
  first). That writes `<ns>/<sid>/ws = {c, ts, v, m, d, f}` (category, the
  student's figures, the class medians, flags) with the instructor's token;
  a student with nothing recorded gets none; "Stop showing the labels"
  deletes them; a label that has changed since is shown as stale in the
  drawer until sent again. **`/shared/workstyle.js`**, loaded by `track.js`
  on course HOME pages only (`/` or `index(-en).html`), reads the signed-in
  student's own `ws` and draws a bar at the top; the note it opens is
  written in that file, FR or EN, from the figures (never the dashboard's
  sentence, never a classmate's name): the label in student wording, the
  figures beside "half of the class has at least", what the figures do not
  show, and three sentences to tick (right, partly right, not right) with a
  text of up to 800 characters, saved to `<ns>/<sid>/wsr = {a, t, c, ts}`
  (the status is checked; a refusal is said). The dashboard shows the answer
  in the drawer, an "Answered the label" chip (`ws:react`), a Today line for
  a comment or a disagreement, and CSV columns. No rules change (`$sid`
  takes any write that leaves data; only the token deletes). ⚠ `<ns>/<sid>`
  is world-readable to someone who guesses the sid, so a shown label is as
  exposed as the workbook answers are. Not offered on an `lms:true` course.
  Tested headless on the invented cohort (dashboard: mia506 at 1280 and
  390 px, gen110, mpm503, bi; student note: mia506 FR, gen110 EN at 390 px,
  mpm503 with a refused save, bi; no note and a session page show nothing),
  every database call stubbed, never on real data. Same day, later: the label is
  also a button in the top banner of every course page (see `topbar.js`).
  **11 Dec 2026, evening** (Jan Erik: "show the over time label to the students as well … add the labels
  … to all classes on GBS"): `workstyle:true` also on `creator`, `finmod`, `escwa` (all four GBS
  courses with a namespace). The published `ws` node carries `o` = the "Over time" label as figures
  `{c, p, l, s, w, n, e, x, xd}` (shares as fractions); `workstyle.js` writes its own FR/EN sentence
  from them ("How your work is spread over time"), appends the short label to the banner button
  ("Thorough work · Steady"), and draws nothing for a `ws` sent before (no `o`) or a student "Too
  little to say". The drawer says which over-time label the student sees. Labels reach a student
  only after "Show each student their own label" is pressed on THAT course's roster tab. Tested
  headless with stubbed writes (escwa, finmod, creator dashboards; notes on escwa EN and mia506 FR,
  1280 and 390 px). Same evening (Jan Erik: "do the same for all umef courses"): also on
  `mfb545`, `e1410`, `umef407`, so every UMEF course with a namespace has it (the note above that
  they are off is out of date); tested the same way, notes on mfb545 FR 390 px, e1410, umef407.
  Then "do the same for all SUMAS courses": on `omba401`, `ombafr455`, `mba401`, `mba406`, `wind`,
  `omba500`, `capstone-ba`, `green-ai` (18 courses in all). For it `otCompute` learned two cases:
  no `schedule.dates` but `schedule.first` → one session a week from it (`sessions` of them);
  no dates at all (omba401, ombafr455, mba401, e1410, umef407) → `noS`: weeks counted from the
  first day anyone in the class saved something (`otCohortStart`), no "late" share, no "In the
  sessions", and a burst = half the activity in seven days of a course running ≥ 3 weeks; the
  payload carries `z:1` and the student's note leaves sessions out of its sentences. An
  asynchronous course (`schedule.time` says so: wind, omba500) never gets "In the sessions".
  ⚠ OMBA401/OMBAFR455 home pages have no banner slot, so the label shows only in the bar at
  the top of the home page there, not as a banner button.
  Then "do the same … for all GBS, HEG and Kalaidos courses": also `foresight` (ns `foresightpath`),
  `statistics`, `qm1`, `flc`, `fl3` — 23 courses in all, every course with a namespace except
  `seminaire-ia`/`negotiation`-type hubs that have none. statistics and qm1 have no session dates
  (`noS`); flc and fl3 have dates. Tested the same way (dashboards, notes on statistics 390 px, qm1,
  fl3 FR 390 px, flc FR). ⚠ fl3's home page already scrolls sideways at 390 px (its top bar is
  510 px wide), with or without the label.
- **"Over time" (11 Dec 2026), every course.** Jan Erik: "save the percentages of progress over time … to
  show the progress over time when I display a student … a label to how the student worked over time (stable,
  periodically, panically at the end)". Until then a section was stored as done WITH NO DATE. (1) **`progress.js`
  now writes `<ns>/<sid>/days/<YYYY-MM-DD, Geneva>/<mod> = {s, d, t}`**: active seconds on that module that day
  on this device (from the first page load of the day, `<key>_dbase_<mod>`) and sections done; one PUT from
  `flush()` and `complete()`, only when a number changed. No rules change. (2) admin2 `otCompute()` reads every
  dated trace the node already holds (work ts = last change only, quiz, steps, grid, kahoot, tutor) plus `days`;
  a day's activity = max(dated answers, one point per 5 active minutes). Session dates: the course menu when it
  names the module's page, else the n-th `w<n>` module takes the n-th `schedule.dates`; exams from
  `menu.sessions[].exam`. Labels, in this order: Too little to say (< 5 points or one day) · At the last minute
  (busiest 7 days ≥ 50 % AND ≥ 40 % of the dated answers belong to a session over a week old, AND the window ends
  within 10 days before an exam or within the last 10 days) · In one burst (same without the end) · In the
  sessions (≥ 60 % on session days) · Steady (active in ≥ 70 % of the weeks since the first session AND busiest
  7 days ≤ 35 %) · In waves (the rest). Absolute rules about the student's own shape, not the class median.
  Roster column "Over time" (sortable), CSV `over_time`, `over_time_reason`, `active_days`, `active_weeks`,
  `busiest_7_days_pct`; the drawer has the label with its reason, a bar per day with session and exam lines, and
  from two recorded days a line of course % (a module never recorded is taken at today's count). Same day: the
  drawer's top line is one grey style, the code a discreet "· code 504370" (click still copies). Tested
  headless on six invented escwa students (1280, 390 px) and a real escwa page writing its day record
  (stubbed); never on real data.
- **The Mock exam tab (16 Dec 2026)** appears when any student has `mod/<m>/attempts/<id>` = {s, m, sec, auto, ts,
  b:{box:1|0}, l:{box:label}} (first writer: HEG/statistics `mock-exam.html`). Per module: students and attempts,
  median and mean of the best and of the last score, median time, the best scores in bands of 10 points, each answer
  box's share right in each student's LAST attempt (weakest first), and a table per student (name opens the drawer).
  Same day, the roster: a module with `total` ≤ 1 and a `score` shows the score in its cell instead of `1/1`.
- **The Activity tab (21 Oct 2026) counts what students actually did on a
  page.** Jan Erik: "I need to see if students actually do this session,
  e.g. if they fill in the grid." A page writes each widget step once to
  `<sid>/mod/<m>/steps/<key> = {t:label, ts}` (gen110's séance 3 was the
  first: `STEP_T` labels, `pushStep()` on a new step, `syncSteps()` at
  boot for steps done before sign-in); `renderActivity()` offers the tab
  when any record exists and draws, per module, a tally per step (how
  many of the cohort) and a student × step matrix with the last time and
  the students who have nothing. No map in the dashboard — the label
  travels with the record, in English. Any course can write the shape.
- **The console (`/admin/`) was re-laid out on 1 Nov 2026** (Jan Erik: "remove messages from the tables and add it rather on the top (showing if any presence is open)", "remove rules, rather add statistics that shows student progress"). A **Now** strip at the top: messages waiting per course (chips into chat.html), presence windows open per course (chips into the register), and a third card only when a course's rules block is not published (the anonymous `_rules_probe` read stayed; the column went). The course table has **Students · Progress · Active · Handed in**: progress and active come from a second, slower pass that reads each namespace whole (two at a time, cached 15 min in `sessionStorage` `jem_prog_<ns>`, re-read with ↻) and computes course_pct the way admin2 does — done sections ÷ the cohort's maximum total per module — drawn as five bands (admin2's `--step1…5` colours), the median, and who was active in the last 7 days. The minute refresh re-runs only the quick reads. ⚠ **6 Nov 2026** (Jan Erik: "remove the card messages on top and highlight rather the messages not answered in the messages button for each class. same thing for the presence window. remove the Handed in and the board buttons"): the two Now cards are gone — a course's **Messages** button turns amber with the count of threads waiting, its **Presence** button turns red ("Presence · open now") while a window is open; the Now area shows only the rules-not-published card, and only when there is one. The Handed in column (and its `_submissions` read) and the per-course Board link were removed; the header Inbox badge still totals the waiting threads. **Attendance on/off per course (6 Nov 2026)** — Jan Erik: "an option for each class to switch on and off attendance - if off, then tools related to attendance on the course pages do not show". Each course with `presence` in `features` has an *Attendance on/off* switch on its console row; it writes `_site/attendance/<course id>` = `false` (off) or removes it (on). `config.js` (`attBoot`) reads that one value on every course page and, when off, hides `#presSlot` and `.pres` — what all twelve `presence.js` copies draw into — and sets `window.ATTENDANCE_OFF`; the answer is cached per device (`jem_att_off_<id>`) so the button does not flash. Marks and the register are untouched; the dashboard's Presence tab stays. ⚠ Needs the new `_site/attendance` rules block published before the switch can save. ⚠ **Retired 16 Dec 2026** (Jan Erik: "always visible", for every course, after QM1's week 13–14 register got no marks because the switch was off): `attBoot()` hides nothing any more (it only clears the old `jem_att_off_<id>` cache) and the console row lost its switch; the presence button is grey or red but always there. `_site/attendance` still holds the old values, read by nobody. **School picker (25 Nov 2026)** — Jan Erik: "separate the schools as a select option on the top": a `select#schPick` first in the header (All schools, then each school with its course count; per device `jem_admin_school`) filters This week, the rules card and the school cards; the Inbox badge and the tab title still count every school.
- **`courses.json` themes expose `accent` / `accentBright` / `glow` / `surface`** — not `deep` / `bar` / `main` / `pale`. The old `admin.html` looked for the second set, so only two of eight keys ever matched and *every course rendered navy*. `applyTheme()` maps the keys the file actually has. If you add a theme variable, add it to `courses.json` **and** to the mapping.
| `/admin/student.html` | **one student across every course (1 Nov 2026).** Jan Erik: "in the admin, give me the possibility to follow a student and how that student does in the different courses". Directory = `_roster` + a shallow read of every namespace (3 at a time), searchable by name or course code; `?sid=<sid>` reads each of that student's namespaces whole and shows per course: course % computed as admin2/the console do (sections ÷ cohort max per module), the cohort median and rank, time, last seen, quiz answers right, workbook fields, presence (held sessions of their group, missed ones named), hand-ins, DMs, and a per-module table; six tiles total it. A student is their `sid`, so courses are joined **by name** — namesakes merge, and the page says so. Links: admin2 `?course=<id>&student=<sid>` (admin2 now opens that drawer after its first render, `WANT_SID`) and chat.html at `dm-<sid>`. Linked from the console header and `adminnav.js`. Reads only |
| `/admin/sitemap.html` + `/sitemap.xml` | **Search engines and the whole site on one page (20 Dec 2026).** Jan Erik: "make a much nicer og for google search. update files robots.txt, web map", then "an internal page for sitemap, so that I can get an overview of the whole site when in admin". (1) `/sitemap.xml` is written by `python3 shared/build-sitemap.py` (run it from the repo root after adding a public page): the root, `privacy.html` and every page of a course with `listed:true`, except a page with `noindex`, a redirect stub, `admin.html` or a path `robots.txt` disallows; `lastmod` from git. `robots.txt` names it (it named `index.html` before), and now also disallows BI, Finance Modelling and the six school landing pages. ⚠ `/GBS/creator-economy/` stays allowed (its Session 3 experiment). (2) The root page has a canonical link, a favicon (`/favicon.ico` 48 px + `/assets/icon-192.png`; the two `/assets/icon-*.png` were redrawn white "JEM" on navy, they are also the push-notification icons), `og:image` dimensions and alt, and JSON-LD (WebSite + Person). `/assets/og-image.png` (1200 × 630) is the strict look, no photo; its HTML source is NOT in the repo (redraw it from a page in the scratchpad, headless Chrome screenshot). The small picture Google shows beside a result is Google's own choice among the page's images. (3) `/admin/sitemap.html` (gate only, no database read; linked from the console header and `adminnav.js`) lists every HTML page by school and course with its kind (from the file name), whether it is in `sitemap.xml`, and whether `robots.txt` blocks it; search, three filters, five count tiles. The file list is read live from GitHub's tree API of the public repository (kept ten minutes per tab, 60 calls an hour per network), so no index of unlinked pages is committed. Tested headless with a stubbed file list at 1280 and 390 px |
| `adminnav.js` | **the instructor's left-hand menu** (27 Oct 2026, Jan Erik: "a menu (left) for all admin pages"). One deferred `<script>` on `/admin/`, admin2, insights, chat, inbox, site and board. Draws only on a device holding `jem_fb_session`. Admin console · Inbox · the current course's Dashboard / Presence / Messages / Insights / Board (course = `?course=`, else `jem_admin_last`, re-read when the pointer enters the menu so it follows each page's picker) · Site · every course by school (a click opens the same tool for that course). ≥1000 px it pushes `<body>` right and « folds it to a rail (`jem_anav`); narrower, and always on board.html, a ☰ button bottom-left opens it over the page. A new instructor page joins by adding the one script tag |
| `admin.css` + `adminui.js` | **one look for every instructor page (1 Nov 2026).** Jan Erik: "make the style of admin uniform (same style for all) — use icons — but of the same colour", "update the admin style to something more modern". Loaded in the `<head>` of `/admin/`, admin2, chat, inbox, insights, site (and adminui.js alone on board): a white sticky top bar `header.ahd` with a 3 px line in the course colour (`AdminUI.theme(theme)` sets `--a-accent` from courses.json — admin2 and chat call it from their own `applyTheme`), one button `.ab` (`primary` · `ghost` · `icon` · `sm` · `.n` count bubble), one picker `.apick`, `.apill`, `.acard`, `.asec`, `.awarn`. Every token is prefixed `--a-` so it cannot collide with a page's own `:root`; a page keeps its body CSS and drops only its old `header` and `.hbtn`. **No emoji in instructor chrome**: `<i data-ic="inbox">` / `AdminUI.icon('inbox')` give one line-icon set drawn in `currentColor` (Lucide-style, 24-grid); `AdminUI.icons(root)` fills `[data-ic]` after a render. `adminnav.js` and the gate (`admin-gate.js`) use the same icons and palette. Add an icon to adminui.js, never paste SVG into a page. ⚠ **Strict look (8 Dec 2026)** — Jan Erik: "keep it simpler (less colours) but more professional. stricter". admin.css is now neutral greys, near-black text, ONE accent (navy `#1F3A5F`) that is the same in every course, 4 px corners, hairlines, no shadow, no gradient, no serif (`--a-serif` = the text face); the top bar is white, the left menu light grey with an ink marker, the gate a plain white box. **`AdminUI.theme()` and admin2's `applyTheme()` are deliberately empty**: no instructor page takes a course colour any more. Every page's own `:root` (admin2, chat, inbox, insights, site) maps onto the `--a-` tokens, so a colour is changed in admin.css only. The three status colours stay, muted; the progress bands are one hue light to dark with only the lowest band red. The `/lms/` pages load admin.css and follow. **Dark mode (8 Dec 2026)** — Jan Erik: "add a dark mode to the style of the admin pages". A moon / sun button at the top of the left menu (`adminnav.js`, `#anavThm`) switches it; the choice is per device (`jem_admin_theme` = `dark`, default light, the operating system's setting is not followed). `adminui.js`, which is in the `<head>`, writes `data-atheme="dark"` on `<html>` before the first paint (`AdminUI.mode()` / `setMode()` / `canDark`). **Every dark value is in ONE block of admin.css**, `html[data-atheme="dark"]`; the pages hold no dark colour because their `:root` maps onto the `--a-` tokens. New tokens for it: `--a-line2` (hover border), `--a-scrim`, `--a-anav` (menu background) and the progress bands `--a-s1…5` (admin2's `--step1…5` and the `.b1…b5` of `/admin/` point at them). The dark accent is a mid blue (`#4F86D1`) because the same token is text on the dark card and a fill under white text. The menu and the gate read the tokens as `var(--a-x, <light literal>)`, so a page without admin.css stays light. ⚠ Not applied on `/lms/` (those pages, the students' `me.html` among them, were not checked in dark) and not on board.html's own TV look. A new rule in an admin page uses a token, never `#fff` as a background. **School filter (8 Dec 2026)** — Jan Erik: "when going from a course to admin - show the admin console only for courses from that school": the ⚙ Admin link drawn by `track.js` and the one on the five school landing pages go to `/admin/?school=<folder>`; the console sets its school picker to that school (and remembers it), then removes the parameter from the address. ⚠ **10 Dec 2026** (Jan Erik: "do not show dashboard for all courses for that school but the dashboard of that course"): on a page with `<body data-course>` the ⚙ Admin link of `track.js` goes to `/shared/admin2.html?course=<id>` **in a new tab** (the course page stays open); a page without a course (a school landing page) goes to `/admin/?school=<folder>`, also in a new tab — both the `track.js` button and the page's own ⚙ Admin link (six landing pages, ESM included) |
| `vault.js` + `vault-tool.mjs` | **password-protected downloads (1 Nov 2026)**. Jan Erik: "make the file password protected and let me be able to change a password that gives access to that and other downloadable assets in the admin page". A file that may not be public (a paywalled article) is committed only as `<name>.enc` (AES-256-GCM under one FILE KEY) and linked `<a data-vault="/path/x.pdf.enc" data-file="x.pdf">`; a click asks the **downloads password** once per device (`jem_vault_pw`), decrypts in the browser and saves. The file key is in `_private/vault.key` (never committed) and `_site/vaultkey` (instructor-only); the password only wraps it, in `_site/vault` (public read, PBKDF2 310k). `/admin/` → *Downloads password* re-wraps that node (old password dead at once, no file touched) and encrypts new files. A changed password does not un-know the file key for someone who extracted it; full revocation = new key + re-encrypt with `node shared/vault-tool.mjs encrypt`. ⚠ Needs the `_site/vault` + `_site/vaultkey` rules published, then the key pasted once on `/admin/`. First file: `GBS/enterprise-security/readings/bueger-liebetrau-2021.pdf.enc` |
| `webpush.js` + `/sw.js` + `app.webmanifest` | **Web Push for browsers (1 Nov 2026)** — see §8 |
| `lms.js` | **the new platform's adapter (3 Nov 2026).** A course with `lms:true` in `config.js` records to the Teaching API (Render, Frankfurt, `https://teaching-api-1t2r.onrender.com`, code in `~/Documents/Sites/Teaching API`) instead of Firebase — **no page changes**: `progress.js` and `login.js` call `CourseConfig.lmsBoot()` and return; it installs queueing stand-ins for `StatsTrack` / `CourseLogin` and loads `lms.js`, which provides the same calls and replays the queue. Sign-in = email + 6-digit code, one session for every course (`jem_lms` = {t, user}). localStorage keeps progress.js's keys, so a course that switches keeps each device's work, and work done before sign-in is backfilled. First sign-in in a course: `/courses/<id>/current` → else `/claim` with the device's old `<key>_auth` (sid + password, checked by the API, once) → else asks for the join code. Writes `<key>_auth = {sid, name, lms:1}` (old sid kept, no password) for walls, teams, presence and chat, which STAY on Firebase. `_quizmeta` ported 3 Nov 2026 as `PUT /editions/:id/quizmeta` (`pushQuizMeta()`, once per module and edition, key `<key>_lmsqmeta_<mod>_<ed>`); the signed-in box links to `/lms/me.html`. Testing on localhost: `localStorage.jem_lms_api = "http://localhost:3000"`, `jem_lms_test = "<course id>"` switches one course; the browser test (new student + join code, old-student claim, refused second claim, second device, sign-out, untouched non-lms course, 390 px) passed 3/3 on 3 Nov 2026. ⚠ **`flc` is switched since 13 Dec 2026** (Jan Erik: "move now", ahead of the winter-break plan; the course starts 16 Jan 2027). Its instructor pages need a platform sign-in at `/lms/` on the device. ⚠ **The instructor pages and a switched course (8 Dec 2026)** — a dry run of `flc` on a local API showed the student side works and the instructor side was blind: admin2, `/admin/`, insights, chat.html's student list, `/admin/student.html` and pagewatch read `<ns>.json` from Firebase, where a switched course has no student. Now `CourseConfig.lmsMerge(id, root)` (config.js) lays the platform's cohort over what the page read from Firebase: `GET /courses/<id>/namespace` (API, staff only) returns the cohort **in the Firebase namespace shape** (`_roster`, `_quizmeta`, one node per student with `mod/…/done`, `quiz`, `secs`, `score`, `work`), so each of the six pages got one line and nothing else; presence, messages and announcements still come from Firebase and join by sid. A course that is not `lms:true` is returned untouched. With no platform session (`jem_lms`) or a refused call the page works on the Firebase data alone and a bar at the top says to sign in at `/lms/`. **The sid is now given by the server** (API migration `010_sid.sql`, `enrolments.sid`, `src/sid.js`): the claimed Firebase sid, else the slug of the name, with `-2`, `-3` for a namesake; `/courses/:id/current` returns it and lms.js writes it into `<key>_auth` (before, the device made it up, so two students with one name shared presence marks and messages). **Online rooms, recordings and the tutor for platform students (8 Dec 2026):** a student whose `<key>_auth` carries `lms:1` has no roster password, so `meet.js` and `tutor.js` send the platform session token as `lms` instead of `sid` + `pass`; the sender worker (`platformStudent()` in `Teaching App/sender/worker.js`) asks the API with that token for `/courses/<id>/current` (the server-given sid; a teacher or a non-enrolled account is refused) and `/me` (the name), and never stores the token. Old-style students are unchanged. Sender tests 57/57; the page side was checked in a browser with a stubbed sender (both kinds of student send the right body). ⚠ The worker change is committed in `Teaching App` but NOT deployed (`npx wrangler deploy` from `sender/`, needs Jan Erik's Cloudflare login); until then a platform student gets "sign in to the course first" in the rooms and the tutor. **The Insights app and a platform course (8 Dec 2026), with NO new app build:** the app still registers the old way (name + password into the Firebase roster) and opens the page with `?jemauth=`. `lms.js` now reads that hand-off (`readHandoff()`): it removes it from the address bar and keeps it on the device as the OLD sign-in (never `_jem`, never over an identity that is already `lms:1`); after the email code, `enter()` claims it (`/claim` checks the password against the live roster), so the student is enrolled **without typing the course code** and keeps the app's sid (push tokens, presence, messages). A wrong password falls back to the course-code box. Also: the address that asked for a code is kept ten minutes (`jem_lms_pending`), so a page reloaded after a visit to the mail app reopens on the code box, and the name field is prefilled from the old identity. Checked in a browser at 390 px against a local API with a stand-in roster (right password, wrong password, reload between address and code). Not changed: the app itself still shows its own name-and-password form first. inbox.html needs nothing (messages stay on Firebase). API tests 53/53; browser-checked locally (two namesakes in flc: roster, chat list, student directory, console count and progress; the no-session bar). The API change was pushed and is live since 8 Dec 2026 (`/courses/flc/namespace` answers 401 without a session). Jan Erik agreed the same day: `flc` is the first course on the platform, switched (`lms:true` in config.js) during the winter break, not before. The plan (API SPEC §8): new editions start on the platform, first `flc` (16 Jan 2027), during the winter break |
| `config.js` → `lmsShim` | **Every Firebase path of a student, for a course on the platform (13 Dec 2026).** Jan Erik: "let's do all the moves now from firebase onto the new db", then chose to close the gaps first. Until then a switched course lost what pages write straight to Firebase under the student: steps (`mod/<m>/steps`), grids, revision-game answers (`kahoot`), teams, labs, exam runs, the day trace (`days`), the label (`ws`/`wsr`), exam results (`res`), and answers written as `work/<f>` (hand-in links). No page was edited: `config.js` wraps `fetch`, and a request to `DB/<ns>/<sid>/<path>.json` where `<ns>` belongs to a course with `lms:true` goes to the API's `/courses/<id>/node/<sid>/<path>` (API SPEC §12, migration 012 `student_records`), which answers as Firebase does; `work/…`, `mod/<m>/done/…`, `mod/<m>/quiz/…` land in their tables, the rest in the student's record. Stays on Firebase: every `_` node (roster, chat, presence, release, walls, `_jem`) and, under a student, `chats`, `push`, `webpush`, `tutor`. A whole-namespace read is merged with the platform (`lmsMerge`, marked `_lmsMerged` so a page that merges again does nothing twice); a shallow read lists both. The caller is the device's platform session (`jem_lms`). Also that day: `lms.js` writes the day trace; `workstyle.js`, `results.js`, admin2's "Show each student their own label" and `results.html` work on a platform course (their `lms` guards removed). Not moved: the file uploads of the capstone hand-in pages (Firebase Storage). Browser-tested 13 Dec 2026 against a local API with Firebase stubbed (gen110 switched by `jem_lms_test`: steps, PATCH, POST, game answer, direct hand-in, refused `ws`, chat and roster left on Firebase, day trace, instructor whole/shallow read, label and result published, result box and label shown to the student, Close writes `seen`; 1280 and 390 px, no page errors) |
| `config.js` → `LMS_SHARED` | **Presence and announcements of a platform course are on the platform (25 Dec 2026).** Jan Erik: "Publish the Firebase rules for trading, so that presence and messages work. but I'd like to move this as well." No page was edited: `lmsShim` sends `<ns>/_presence…`, `<ns>/_presence_now` and `<ns>/_announce` of a course with `lms:true` to the API's `/courses/<id>/shared/…` (API SPEC §13, migration 015: `presence_windows`, `presence_marks`, `announcements`, each with a `_readable` view), which answers as Firebase did. A student reads a window with their own mark only; a mark made while a timetable session runs also lands in the platform's attendance register. The instructor needs the platform session (`jem_lms`) on the device to open a window, mark by hand or post an announcement. A whole-namespace read that Firebase refuses (rules never published) now counts as empty, so the dashboard of a platform course loads without a Firebase rules block. Also fixed: the shim sent a JSON content type on a DELETE with no body and the platform answered 400. ⚠ **The API must be deployed BEFORE the site is pushed**, or presence and the banner of `flc` and `trading` answer 404. Still on Firebase: messages (`_chat`), walls, teams, `_release`; the announcement's push notification (the sender worker reads Firebase). Browser-tested against a local API with Firebase answering 401 (16 checks: window opened from admin2, student button live, mark, reload, register, hand mark and removal, announcement posted, shown and cleared, 390 px); API tests 66/66 |
| `config.js` → `LMS_SHARED._chat` | **Messages of a platform course are on the platform (25 Dec 2026).** Jan Erik: "yes, start on messages". No page was edited: `lmsShim` sends `<ns>/_chat…` and a student's own list `<ns>/<sid>/chats…` of a course with `lms:true` to the API's `/courses/<id>/shared/_chat…` and `/shared/chats/<sid>…` (API SPEC §14, migration 016: `message_threads`, `message_thread_members`, `messages`, `message_read_marks`, `message_online`, views `message_threads_readable` and `messages_readable`). Unlike Firebase, the server decides who is in a thread: a student reads and writes only their own thread with the instructor, the class thread, a group they are a member of, and a two-student thread that names them; a message is stored under the sender's own name; nobody but the teaching staff posts as the instructor or deletes a message. The class list is the list of enrolled students. chat.html, inbox.html and `/admin/` need the platform session (`jem_lms`) on the device. ⚠ **The API must be deployed BEFORE the site is pushed.** The email alert never read Firebase (the page posts a copy to the Apps Script), so it works unchanged. **The app/browser notification** (same day, second step): the sender worker reads a platform course's message with the session of the student who sent it (`chat.js` adds `lms` to `/notify` only when the course is `lms:true`; the platform gives a thread only to somebody in it), reads the announcement on the platform when Firebase has none, and for a group reply takes the members and the title from chat.html, whose instructor token it has checked. Device tokens stay on Firebase (`<ns>/_push`, `_webpush`; the rules of `trading` and `flc` are published). Worker tests 67/67. ⚠ The worker must be DEPLOYED (`npx wrangler deploy` from `Teaching App/sender`) before a notification goes out for `flc` or `trading`. Same day, a fault in chat.html for EVERY course: a link with `&t=<thread>` (from the inbox, the console or a student's drawer) opened no thread, because the address was rewritten before the thread was read; fixed. API tests 70/70; browser test 15/15 against a local API with Firebase answering 401 (student writes at 390 px, instructor answers from the link, class thread, a conversation between two students, inbox, no message request to Firebase) |
| `lms.js` → old password, `/lms/` → no email | **The old site's students keep their name and password on the platform (13 Dec 2026).** Jan Erik: "what if we moved them and allow for the email field not to have a value - but demand that for new inscriptions?" (and, before: keep the rule that no two people are matched by name). Every old Firebase student can have a platform account with NO email (API SPEC §3b, migration 013): /lms/ → a course → Settings → *Give every student of the old site an account* makes them, enrols them with their old sid and copies their work; the same sid with the same password in another course of the same school gives the same account. On a switched course `lms.js` signs a device that still holds the old `<key>_auth` in silently (`POST /auth/password`), and its box has *I already have a password for this course* (name + password). Such an account is asked to add an email at most once a week per device (`jem_lms_askmail`), always closable; *Add my email address* in the account box; an address that already has an account takes the old one in. Once an account has an email, the old password no longer opens it. /lms/ shows "no email" on the student list and a *Set the password* box in the drawer (a teacher resets it; there is no reset by email). `lmslink.js`: *Later* is always offered (the box hides 72 h), EXCEPT for a student whose `_roster/<sid>.ts` is after 13 Dec 2026 14:00 Geneva — a new inscription must add an email. ⚠ An account without an email is as safe as the old site, no safer (a password without rules, and `_roster/<sid>` is world-readable on Firebase). No email reaches it (grades, absence decisions). API tests 60/60; browser test 30/30 at 1280 and 390 px against a local API (silent sign-in, old work there, email asked and closable, email added, password tab with a wrong then a right password, old password refused after the email, fl3 box closable for an old student and not for a new one, /lms/ mark, reset, bulk button) |
| `lmslink.js` | **link the old sign-in to an email BEFORE a course switches (3 Nov 2026).** Jan Erik: "a big pop up after logging in with the old (or automatically logged in), telling them to add their email — and if not they will not be able to continue (but let them nevertheless have more tries)". `config.js` loads it on every page of a course listed in **`LMS_LINK`** (empty until a course is chosen; `jem_lmslink_test=<id>` on localhost). On a device holding the old `<key>_auth` (sid + password) it shows a full-screen box: email → code → `POST /claim`, which the API now checks against the **live** Firebase `_roster/<sid>` (so students registered after the 2 Nov import can link) and copies the live `<ns>/<sid>` node. "Later" 3 times, 12 h each; then it cannot be closed — except when the fault is not the student's (server unreachable, old password not verifiable, no edition on the platform), which always lets the page be used. The device keeps `jem_lms`, so another `LMS_LINK` course links silently and the switch asks nothing; any other device signs in by email and finds the enrolment. Never on an instructor device or for `_jem`. Per device `<key>_lmslink`. Courses without `login.js` (no password) cannot link this way. On switch day, `/lms/` → Settings → *Re-read the old site for linked students* (`POST /editions/:id/legacy-refresh`) merges what they did between linking and switching; the card shows linked / total. Browser-tested 3 Nov 2026 (3 laters then blocked, bad email, wrong code, link, switch on a new device with no join code, instructor, server down, 390 px). ⚠ **13 Dec 2026: `LMS_LINK` is ON for every running course with a namespace** (omba401, ombafr455, statistics, mba401, mba406, gen110, qm1, mia506, mpm503, flc, fl3, creator, bi, finmod, escwa, omba500, capstone-ba), and the box first asks `GET /link/<ns>`: a course with no edition on the platform behind it (`editions.legacy_ns`) shows nothing. The codes go out through one Gmail account (about 500 a day) |
| `/lms/index.html` | **the new platform's admin (3 Nov 2026)** — Teaching API, same email-code sign-in and session (`jem_lms`) as `lms.js`. Department view: courses and editions, the next 14 days, students booked in two places at once, rooms, people with a role. Edition view, six tabs: **Overview** (3 Nov 2026 — admin2's "what do I do before the next session" for a switched course, from `GET /editions/:id/overview`: four KPI tiles, ranked actions with the same RELATIVE flags as admin2 — behind = under max(8, median − 25), quiet > 7 days, never started, the sharpest drop in the module funnel, the quiz question under 70 % right, the workbook field under 60 % filled — the reached/completed funnel, the workbook fields with fill rates and a click-through reader (`GET /editions/:id/work/:field`, names shown), and the quiz question by question with pick bars and the correct option marked) · **Students** (cohort with progress %, time, last active; paste a roster `email, name, group`; waiting list; groups; teaching staff; a per-student drawer with modules, attendance, workbook, withdraw) · **Timetable** (add a session or a weekly series in Geneva time; the database refuses a double-booked room or teacher and the page says which date) · **Attendance** (pick a session, present/late/absent/excused, "All present") · **Grades** (assessments with weights, edited in place; a points grid; weighted total over what is graded; every change audited) · **Settings** (label, dates, join code, status; modules). The API decides who may do what; the page hides only what it would refuse (assistants read grades, cannot grade). Linked from `adminnav.js` ("Platform · new"); in `robots.txt`. API routes added for it: `GET /editions/:id`, `PATCH`/`DELETE /assessments/:id` (delete refused once graded), `DELETE /editions/:id/pending/:email`. Browser-tested 3 Nov 2026 (superadmin, room, roster, series + refused clash, attendance, grades = 68, assistant read-only, 390 px) **Programme managers (16 Nov 2026)** — Jan Erik: "add a programme manager role to the platform". A **programme** groups courses of one department (API tables `programmes`, `programme_courses` many to many, `programme_managers`; migration `007_programmes.sql`; API SPEC §5a). The department view shows **Programmes and their managers** to a department admin: create, rename, tick its courses (drawer), add or remove managers by email, delete. A manager signing in sees a short card naming their programmes, only those programmes' courses and editions in the pickers, the student clashes that involve them, rooms read-only, and "Your teachers and the timetable" on each term: the availability of the teachers of their editions only, no Term settings, and the **Automatic timetable** limited to their programmes (a "Which courses" picker for admins and for managers of several programmes). Other programmes' sessions stay fixed: the solver now also keeps each class's **students** free at the hours they already have another course (`avoidSlots`), and publish refuses (409 `clash:"students"`) if such a session appeared since the proposal. In an edition a manager reads Overview, Students, Attendance and Grades, plans sessions, and adds or removes teachers; the roster, groups, withdraw, attendance marks, grades and Settings are hidden (`can` = `{admin, teacher, staff, manager, timetable, staffing}` from `GET /editions/:id`; the API refuses them anyway). The sandbox has Bachelor (manager Petra Novak, `petra.novak@sandbox.test`) and Master (no manager); to view as Petra run the API locally with `MAIL_MODE=log`. API tests 40/40; browser-tested 16 Nov 2026 against a local API as department admin and as Petra, 1280 and 390 px, no page errors, no horizontal scroll. **Not deployed**: the migration must run and both repos be pushed |
| `/lms/` Grades → *Set up* and *Mark*, `/lms/me.html` → *Work to hand in* | **Marking on the platform (8 Dec 2026, API SPEC §11, migration `011_marking.sql`)** — step 2 of the three priorities Jan Erik set that day (1 courses onto the platform, 2 marking and feedback on the site, 3 one record shape + reminders). An assessment now says **what is handed in** (the workbook fields of the course pages, ticked from the fields the class has written in, and/or an https link), the instructions, and a **rubric** (one line per criterion: `name \| points \| description`). A student hands in on `me.html` (FR/EN): they see their answers as they are now, press the button, and the platform keeps a **copy**; they may hand in again until a grade is released; late is shown, never refused. *Mark* opens one student at a time (to mark first): the copy, points per criterion that add up, the feedback, **Save as a draft** (the student sees nothing, the total does not move, nothing goes to Moodle) or **Save and release**; *Release the N drafts* at the top. **Draft the feedback** asks the API for proposed points per criterion and 80 to 160 words for the student (`src/feedback.js`, Claude Opus 5.5; the student's name is never sent); the teacher corrects it and nothing is saved until they save. ⚠ It needs `ANTHROPIC_API_KEY` in the Render dashboard; without it the page says the button is not switched on and marking works by hand. Grades never go to Firebase, so this exists only for a course on the platform. API tests 54/54; the whole loop was run in a browser against a local API (student FR 390 px hands in, teacher sets up, gets a draft from a STAND-IN for the model, saves a draft the student cannot see, releases, student reads points per criterion and feedback; no errors, no sideways scroll). The real model call was not run (no key on this machine). Not built: file upload, team hand-ins, hand-in from the course page itself, an email when a grade is released |
| `/lms/planner.html` | **the teacher planner (7 Nov 2026)** — HES-SO Genève's "schedule availability entry", rebuilt for the platform (Jan Erik: "build a teacher planner tool like this for the next level"). A department admin opens a **term** in `/lms/` (department view → *Terms and teacher availability*: label, first and last day, the grid's hours and days, an "enter by" date, a note to the teachers); every teacher of the department (a `teacher`/`admin` membership, or staff of one of its editions) then sees it on this page and marks **one typical week**, hour by hour, as *available ✓ · if needed – · unavailable ✕* (a brush, click or drag, a day header marks the day, an hour header marks that hour on every day), states the **hours per week** they want and **at most per day**, and may leave a note; the page saves by itself 0.9 s after the last change (`PUT /me/availability/:term`, `{slots:{"<day 1–7>-<hour>":"y|m|n"}, hours_week, max_day, note}`) and can copy the previous term's marks. The rule shown: offer at least **twice** your weekly hours as ✓ or – so the planner has a choice. FR/EN like `me.html`; `?term=` deep-links. The admin's *All teachers* view (`GET /terms/:id/availability`, admins only) draws the week with **how many teachers are available in each hour** (+ how many if needed, names on hover), a table per teacher (hours, max/day, counts, last saved, note; *nothing entered* in amber; a button copies the missing teachers' addresses), a read-only drawer per teacher, and the term's settings. ⚠ **The Timetable tab asks before booking**: adding a session with a teacher calls `GET /departments/:id/availability/check` and, when the hour is *if needed*, blank, unavailable or the teacher has entered nothing, a `confirm()` says so in words — a warning, never a refusal (the database's clash constraints are the refusals). Hours are Geneva time on both sides (the API maps an instant to the Geneva weekday and hour, summer and winter time tested). Migration `003_planner.sql` (`terms`, `availability`); routes in `src/routes/planner.js`; API test group "planner"; browser-tested 7 Nov 2026 (open a term, drag-paint, headers, stepper, hint, autosave, reload, FR, 390 px, side-by-side view, drawer, the timetable's question). Linked from the `/lms/` header ("My availability") and `adminnav.js`. **Competition in the teacher's own grid (7 Nov 2026)** — Jan Erik: "show somehow using colours/and numbers what schedules/hours that are taken by teachers in competing classes… to motivate teachers to choose other schedules and to avoid student clashes": `GET /me/availability/:term` also returns `others` (per hour, how many OTHER teachers of the department marked it available / if needed — counts, never names) and `booked` (the course codes with a scheduled session at that hour during the term); each cell carries a grey number bottom-left (colleagues available) and a teal badge top-right (courses already there), a tooltip spells both out, a legend and one paragraph say why to offer the hours with low numbers. The two counts are **pills under the mark**, left purple (teachers) and right orange (courses), each on a 0…4+ scale; the **legend sits above the grid** (My marks · Teachers · Courses). Two switchable heat views existed for an hour on 7 Nov 2026 and were removed (Jan Erik: "we do not need the buttons"). **Second round (14 Nov 2026)** — Jan Erik: "remove all unnecessary text so that it appears as simple as possible", plus a review list. One instruction line instead of the explainer, legend and crowd paragraph; the grid shows only the teacher's marks, and congestion is ONE dot per cell behind "Show where others teach" (other teachers available + 2 × courses), counting only courses that **share students with the teacher's own editions** (`booked_scope:'cohort'`; a teacher with no students yet sees the department, and the key says so); **session length** 1–4 h (`block_len`) with **usable blocks** = Σ floor(run of offered hours / L) per day, need = 2 × ceil(hours ÷ L), runs too short hatched; load as **at least / at most** per week (`hours_max`) + at most per day; **days away** as dates (`away` [{from,to,why}]); **course needs** per own edition or "all" (`tags`: online · hybrid · lab · exec); **"Send to the planner"** (`submitted_at`) refused by the API while any hour of the grid is blank — "Mark the rest unavailable / if needed" fills them — and a later save with a blank hour takes it back to draft. Admin teacher table: Status (sent / N h blank / draft), Hours (range), Session; drawer: away and needs by course code (`editions` map). API migration `004_planner_blocks.sql`, tests in the planner group; browser-tested against a local API (sandbox + the user as FIN teacher: cohort scope, hatching, send gate, reload). Not built: pre-filling the load from a contract (the platform stores none). ⚠ **PLANNED, not built — "Show the draft, ask once"** (Jan Erik, 7 Nov 2026: "I like this, add that somehow so we do not forget it later"): after the sessions are placed, each teacher gets their own draft timetable once, with one decision — accept, or object with a reason — then the planner settles the term; spelled out in the API's `SPEC.md` §7c. Also discussed, not built: minimum and maximum hours per week, block length, dates away, room needs on the teacher's form. **The sandbox** (`POST /sandbox/reset`, `DELETE /sandbox`, superadmin; the *Test data* card at the bottom of the department view): a department `sandbox` of made-up people (`@sandbox.test`, cannot sign in) built to show the problems — five teachers piled on Tue/Thu evenings, Eva Lund with no entry, two cohorts of ten with Finance and Data Analysis both Thu 17:00 (ten student clashes), two rooms, Strategy unscheduled. Same database, isolated by being a department; reset rebuilds, delete removes whole. **Automatic timetable on the platform (16 Nov 2026)** — the demo's flow (lms/dash, below) ported to the Teaching API, which turns the "PLANNED — Show the draft, ask once" item above into a built feature (API `SPEC.md` §7c, migration `006_autotimetable.sql`: `rooms.lab`, `rooms_blocked`, `tt_runs`, `tt_pins`, `tt_answers`; routes in `src/routes/autotimetable.js`; tests `test/autotimetable.test.js`). ⚠ **The solver exists twice, `lms/dash/timetable-solver.js` and the API's `src/timetable-solver.js`, identical below the API copy's first line: change the site's file, run `node lms/dash/timetable-solver.test.js`, copy it across, run the API's `npm test`.** A class = an edition whose dates overlap the term (or one group of it, when two or more groups have students); students = its enrolments + waiting roster lines; teacher = its one `teacher` (several → the solver chooses); session length = what is pinned, else its sessions so far, else the teacher's `block_len`, else 2 h; lab / online from the teacher's course tags. **Slot grid**: every whole start hour of the term's grid per session length (`"<L>h:<day>-<HH>"`), slots that share an hour `overlap`; a teacher's mark for a slot = the worst of its hours (any ✕ → no, all ✓ → yes, else if needed; no entry → if needed everywhere, warned); other editions' sessions and room closures block their weekday-hours for the whole term. `/lms/` → department → a term → **Automatic timetable** panel (below the teachers' table): why-paragraph and five numbered steps, a default session length, *Propose a timetable* / *Solve again* / earlier proposals, four tiles, warnings, unplaced classes with reasons, the week as one column per day (click a class → why it is there, *Pin it here*), *Send each teacher their draft* (with an answer-by date), the answers table, *Solve again around the objections*, *Publish the sessions* (*Replace the sessions these courses already have* checkbox; refused over attendance; a clash rolls back everything and names the class and date). Rooms on the department view got a *computer lab* checkbox. `/lms/planner.html` shows **Your draft timetable** above the grid once a draft was sent to that teacher (FR/EN): the classes, Accept, or Object → which classes, why (required), hours they cannot teach; after the round, the times as they are with "moved" marks. Browser-tested 15 Nov 2026 against a local API and the sandbox (propose 5/5, pin, solve again, send, Alice objects, resolve moves 1, publish refused then replaced: 99 sessions; 1320 and 390 px, no errors, no sideways scroll). Not done: block weeks and weekends in the API, repeaters, holidays, two sessions a week, reminders, a screen for room closures. The sandbox reset now detaches sandbox people's audit rows (a sandbox teacher who signed in on a laptop blocked it) |
| `/lms/dash/` | **Role dashboards for a business school, on static data (14 Nov 2026).** Jan Erik: "the world's best LMS, CRM and management system for business schools (BBA, Master, MBA, DBA), 100–400 students, Geneva … start with the perfect dashboards (static data)", then "add the 3 extra roles". Eight pages + `index.html`: director, programme (`?p=`), marketing (`?p=`), admissions (student office), finance, quality (accreditation), professor (`?id=`), student (`?id=`). ONE fictitious school ("Lakeside School of Management", ~302 active students) generated from a fixed seed in `data.js` (`window.SCHOOL`), so all views agree — the channel split is forced to sum to the funnel, faculty all teach, Jan Erik teaches the statistics. `charts.js` = own SVG charts (line, bars, columns, funnel, spark, segbar, heat, bullet) built to the dataviz skill's rules (one y-axis, legends ≥ 2 series, programme colours = categorical slots 1–4 validated for CVD both modes, status = dot + word, hover tooltip on every chart; redraws dedupe per element). `shell.js` = top bar with the eight roles, light/dark (`dash_theme`), tiles, `Dash.PC`. `dash.css` = tokens light + dark. Today = 14 Nov 2026, week 11 of 14. Not wired to the API yet; noindex; not linked from anywhere public. Seven of the pages were built by parallel sub-agents against `director.html` as the model; each was re-tested headless (light, dark, 390 px) after the final data. **Second round (14 Nov 2026)** — Jan Erik's review ("highlight where the problems are, show the direction, time the decisions") and "use the style of fanzclub.app for all dashboards": `shell.js` now holds `Dash.decisions()` (the director's list, each with a decide-by date), `Dash.signals()` (per role: status crit/serious/warn/good, one counted exception line, items waiting — the overview's role cards read it) and `Dash.windows()` (countdowns over `SCHOOL.calendar`, the fictitious decision calendar in data.js: exam registration, grade deadline, marketing plan lock, adjunct approval, timetable, board budget, accreditation owners, February deadline). Overview: decisions-pending badge (pulses when critical, off under reduced motion), next three windows, tiles with deltas + sparklines (students vs last year, grading backlog, applications vs same week last year, cash vs plan). Director: pending badge + *Decision windows* timeline. Look: fanzclub tokens (navy `#0a0f1a`, cards `#121a2a`, slate pill `#5b6675`, 800-weight headings, pills, blurred top bar, top glow); DARK IS THE DEFAULT, ◐ gives the light variant (`dash_theme`). Chart colours = the palette's dark steps, validated on `#121a2a`. `Charts.inkOn()` picks the label ink inside segmented bars from the fill's real colour (ramps invert between themes). **Student v2, first part (14 Nov 2026)** — Jan Erik's scope memo (degree map, grade simulator, competence profile, workload, per-level views, then history/feedback/exams/calendar/career/community/voice/documents/money/messages/support; tabs Now · My degree · My learning · Calendar · Career · Admin). Built so far: `data.js` has `curriculum` (every semester of every programme, sums to the programme's ECTS; odd semesters in autumn, even in spring, `any` = thesis/project semester; Feb intakes take semester 2 first), `rules` (pass 4.0, missing = 1.0, honours 5.0/5.5, retake one year later), `s.plan` per active student (terms from intake to graduation, past grades, retakes done / running now / pending, expected graduation), five assignments per section with per-student status in `records.asg` (due · missing · submitted · graded + grade + feedback) — `subsTotal/subsDone/ungraded` and the grade so far are DERIVED from it; section `components` (assignments 40 / participation 10 / final 50), faculty `email/office/officeHours`. New detail uses a SECOND random stream `rnd2` and the first version's `rnd()` draws are spent in the same order, so the other seven dashboards keep their numbers — keep it that way. `student.html` has tabs Now · My degree (graduation date, credits, degree average, degree map, term trend) · My learning (grade simulator per course + degree-average forecast and the distinction need); professor names open a contact card with bookable office-hour slots instead of professor.html. Still to do: competence profile, workload view, DBA research view and the per-level panels, the P2 list, dead anchors ("upload", "pay", "register"), hard-coded dates on the Now tab, opt-in class-mean tick, the 720 px course table. **Professor v2, first part (14 Nov 2026)** — Jan Erik's second scope memo (privacy first; course timeline, assessment analytics, watch list with actions, grading forecast, core/adjunct views; tabs Now · My courses · Grading · Students · Feedback · My file). ⚠ **PRIVACY RULE for every instructor view of these dashboards: a professor sees academic signs only (attendance, grades, submissions, activity) and only in their own courses.** Never fees, tuition or permits — at most "the student office is following this student"; other courses only as "also flagged in other courses", no figures; a student name opens the teacher's view of the student (dialog, my courses only), never student.html. `data.js`: `x.sessionList` per section (date, week, topic from a per-area list, kind, materials posted, attendance taken, covered as planned/partly, assignments due); weekly = 14, EMBA = 7 teaching weekends (odd weeks), DBA = 4 residencies (weeks 1/5/9/13, `x.residencies`); `x.held` and `x.sessions` come from it, so `f.hoursTerm` is right for EMBA/DBA teachers (finance margins moved: DBA still loses, about −90K; EMBA up). `f.contractBasis` says the contract is per term. `x.oldestUngradedDays` is DERIVED from the waiting submissions' due dates (only courses with quality < −1 let work wait over 14 days). `professor.html`: tabs Now · My courses (timeline per section) · Grading (queue per assignment; a row opens to who handed in, who did not, who is graded; a submission dialog takes a grade and feedback and updates the counts in memory); dates and session counts computed; the picker is labelled "Demo control". The student page reads sessions from the same list. Still to do: assessment analytics (per question, learning goals, previous runs), watch-list actions with a log, the grading forecast against teaching days, core/adjunct views, EMBA/DBA views, the P2 list, the 860 px watch table on phones. **Programme v2, first part (14 Nov 2026)** — Jan Erik's third scope memo. ⚠ **ONE set of alert thresholds: `S.thresholds` in data.js** (`course`: attendance 85, failShare 15, gradingDays 14, feedback 3.8, handedIn 85; `student`: attendance 80, grade 4.0, missing 4, quietDays 14, missingInCourse 2, overdueDays 30), read through `Dash.courseIssues(x)` / `Dash.courseRule()` in shell.js by programme, professor and signals() — never write a threshold literal in a page again. ⚠ **`s.risk` / `s.riskReasons` are ACADEMIC only** (attendance, grade, missing work, no login); fees and permits are in `s.adminReasons` and are never added to the level (risk counts fell from 5/24/65 to 3/20/34). `data.js` also: `s.started`, `s.statusLog` (enrolled, withdrew + reason, leave + reason + expected return, must retake), `s.withdrawn {date, reason}`, `s.leave {from, reason, back}`, `S.cases` (one per student at academic risk except about one in five left without a case on purpose: owner, opened, action, date, next step, outcome improved / no change / too early, attendance when opened and now), `S.pastCohorts` (finished September intakes as counts: started, withdrew with reasons, on time, one term late, two or more, still writing for one DBA intake) — all from `rnd2` after everything else. `programme.html`: tabs Now · Cohorts. Now = the decision calendar for programme managers (countdowns from `Dash.windows()`, plus exam and February dates), tiles with the SHARE of students under the 80 % rule and under 4.0, the risk list with filters (year, intake, sign, advisor, case), show all, academic and administrative columns apart, a Case column; a name opens the manager's CASE VIEW (status, credits, expected graduation, both kinds of sign, history, this term's courses, the case; "Open a case" for an at-risk student with none), never student.html. Cohorts = graduation rate, on-time share, a stacked column per intake (graduated on time / later / still studying / on leave / withdrew), the flow table, withdrawal reasons, and the withdrawn and on-leave students. Still to do: curriculum map and workload calendar, case management list, next-term staffing and budget, graduate outcomes per programme, the P2 list, per-programme views, the 12-column course table on phones. **Quality v2, first part (14 Nov 2026)** — Jan Erik's fourth scope memo. ⚠ **The checklist is keyed to the 23 quality standards for institutional accreditation of the REVISED HEdA Accreditation Ordinance, in force since 15 July 2026** (3 areas, 9 headings: 1; 2.1–2.5; 3.1–3.3; 4.1–4.4; 5.1–5.2; 6.1–6.2; 7.1–7.4; 8; 9; four-level scale entirely / largely / partially / not fulfilled). The wording is quoted from the AAQ's English report template of 6 Oct 2026 (`Q.source`); fedlex could not be read without JavaScript, so check the ordinance itself before quoting outside the demo. The old "5 standard areas" list was the 2015 structure. `data.js`: `Q.standards` (ref, heading, verbatim text, our one-paragraph argument, drafting state, author, linked evidence ids, a self-rating derived from the evidence, review history), `Q.evidence` (28 objects: id, ref, title, description, owner or null, due, status in place / incomplete / missing, documents with version and date, last review, reviewer, comment), `Q.learningGoals` with `cycles` (term, % met, sample) plus instrument and course, `Q.actions` (12 findings from learning goals, evaluations, complaints and the 2021 panel: action, owner, due, state, first and second measurement, derived `overdue` and `result`), `Q.previous` (2021 accreditation, one condition, three recommendations). shell.js reads `Q.evidence`. `quality.html`: tabs Now (tiles; "before the visit" now lists ONLY items late or without an owner; an overview by heading whose rows open the standard) · Evidence (the evidence room: list of the 23 standards with self-rating, and per standard the wording, our argument, the evidence, linked actions and review history) · Actions (tracker with filters, before → after, result). Faculty categories labelled as AACSB's; feedback flag from the shared threshold; satisfaction from the last value and two terms back, not fixed indices; graduate survey = June 2025 graduates, surveyed December 2025; the ratio says contracts count per term. Still to do: framework crosswalk and switcher, report builder, stakeholder surveys, the P2 list, per-programme outcomes, DBA research measures. **Admissions v2, first part (14 Nov 2026)** — Jan Erik's fifth scope memo. ⚠ **ONE applicant dataset: `registrar.files`** — one file per application of February 2027 and of the September 2027 cycle so far, generated (rnd2, at the end of data.js) so that its counts EQUAL the CRM (`crm.feb.programs` and `crm.funnel`: applications, admitted = reached the offer stage, deposits, per programme and intake). Each file: real `stage` (applied · review · interview · decision · offer · deposit, or closed rejected / withdrew / declined with a reason), `reached` (index), `stageDates`, `missing` documents as a FLAG (never a stage), `events` (dated: stage, doc, contact, visa), `lastContact` → `lastTouchDays`, owner (officers, agents for some non-Europeans, the DBA director), source channel, scholarship, `visaSteps` counted back from the intake start (`registrar.visaPolicy`: 8–12 weeks, letter 14 and embassy 11 weeks before, with its stated source), programme extras (EMBA sponsor, DBA proposal and supervisor, BBA guarantor and diploma recognition). `crm.openApps` is now DERIVED from the open files (the marketing page's list). `registrar.intakes`, `registrar.permits` (one dated row per enrolled non-European student; `permitsExpiring` = those not valid), `registrar.cases` (every open request as a case with owner, opened, service target, status), `S.thresholds.contact` {act 7, late 14} (signals() uses it). `admissions.html` is two tabs: **Admissions** (tiles; today's work ranked by REAL due dates — contact deadline, offer + 21 days, visa letter date — each line opening the file; forecast against the targets; the funnel with conversion, open, median days per stage and yield; reasons applications closed; missing documents; visa steps; the file list with search, stage / owner / document filters, four sorts and show all) and **Student office** (requests from the cases against service targets, permits to renew with dates, grades not entered, rooms, leaves with dates and reasons). The FILE VIEW: stage, owner, contacts, interview, decision, scholarship, extras, documents received and missing, the visa steps, the timeline, and four actions (reminder, call, book interview, visa letter) that add a dated event in memory. Still to do: visa and permit calendar per person, onboarding tracker, the case desk itself, officer workload, the P2 list. **Marketing v2, first part (14 Nov 2026)** — Jan Erik's sixth scope memo. `data.js` (rnd2, at the end): every student has `source` (channel id) and `agent` (EduLink Lagos / Study Gulf Dubai / Campus Asia Partners, the names of `finance.commissionsDue`); `crm.spendBy[prog][channel]` = 12 monthly figures (Dec 2025 – Nov 2026) summing to `crm.spend`, `crm.cycleMonths` = this cycle (Sep–Nov 2026), so cost per lead / application / deposit is MEASURED, not estimated; `crm.lastCycleByChannel[prog][channel]` = applications → admitted → deposits → visa refused / no-show → ARRIVED, where arrived is counted from the real 2026-09 students and deposits sum to `crm.lastCycleFinal`, plus `started25` / `left25` (first-year leavers of the Sep 2025 intake, sized to `history.retention`); `crm.leads` = one record per lead not yet applied (owner, channel, region, created, firstResponseH, stage new / contacted / qualified / nurturing / lost, score 1–100, last contact, next action with a date, lost reason); `crm.intakeDate`, `crm.responseTarget`, `crm.forecastRule` (the 80–115 % range is labelled a rule of thumb), `e.progs` on each event. `marketing.html`: tabs **Now** (agents out of the channel ranking into their own table with commission due; open applications and "admitted, no deposit" from `registrar.files`, names shown; every hard-coded date and target from data.js; actions link to the list they mean) · **Sales desk** (today's calls: admitted without a deposit + leads whose next action is due, the 20 most overdue shown; the pipeline of leads and open files with search, stage and owner filters and show all; performance per officer and agent; first-answer time per programme and channel) · **Results after enrolment** (the channel-to-graduate loop per channel: admit rate, arrival rate with permit refusals and no-shows, first-year retention, enrolled now, mean grade, fees on time, revenue per student, cost per arrival; the funnel past the deposit; agents; regions). Applicant names link to `admissions.html?file=<id>`, which opens that file. Still to do: revenue forecast and channel simulator, campaigns and website, countries and agent scorecards with targets, the P2 list, per-programme views. **Director v2 (14 Nov 2026)** — Jan Erik's seventh scope memo, built whole ("do this, or the rest of it, as well"). ⚠ **Contribution decides, the allocation does not**: `Dash.decisions()` says a programme LOSES money only when its contribution (tuition − teaching − marketing) is negative; a negative net after the allocated overheads is worded "does not cover its share of the overheads" (serious, not critical) and the DBA's row opens the worked decision. ⚠ **Every deadline comes from `S.calendar`** (entries now carry an `id`: exam-reg, grades, mkt-plan, adjuncts, timetable, budget, accr-owners, feb-deadline); decisions carry `win` + `by` read from it — never type a decide-by date again. `data.js`: `finance.costs.other` (insurance, depreciation, administration and other, sized so the result is 2.6 % of the revenue forecast; it is an overhead, so every programme's net fell — the DBA is −206K after the allocation with a +254K contribution), `costsBudget`, `result`, `costTotal`, `cashProjection` / `cashLow` / `monthsOfCover`; `S.trends` (collection rate, at-risk share, retention, employment with response rates, September intakes, cash in mid-November); `S.decisionSupport` (the DBA: four options A keep · B fee +10 % and 6 a year · C stop intakes · D two residencies with EMBA modules, each with students, tuition, teaching, marketing, contribution and the allocated net over three years from a stated model); `S.decisionLog`; `S.strategy` (six goals with series); `S.people`; `S.risks` (likelihood × impact); `S.lastWeek` (the briefing's snapshot of 7 Nov). The "loss-making DBA" wording in the calendar and on the quality page was corrected. `finance.html` lists the new cost line. `director.html`: tabs **This week** (what changed since last week, eight tiles each with a trend line, cash with months of cover and the lowest month, the decision windows each holding the decisions that fall in it plus "no fixed date", the intake forecast) · **Decisions** (the DBA panel: facts, options with their effect on the school's result against A, the three-year table, contribution chart, the model in words, a record form that writes to the log — kept in `localStorage dash_dec_log` on this device — and the log with results) · **Finances** (result, revenue, costs against budget, cash projection with a 3-months line, cash collected, receivables by age, contribution-first margin table with break-even on direct costs, the scenario simulator: fee, scholarships, adjunct hours, marketing, intake per programme → students, revenue, contribution, result, cash over three years against the budget path, tuition scaled to the forecast so year one starts at this year's result) · **Programmes** (places used, contribution, forecast, a headline quality measure — DBA: completion and time to degree; rows open the programme page) · **People** (faculty and staff, vacancies, turnover, evaluation spread, load against contract) · **Strategy and risks** (scorecard with status reached / behind improving / behind not improving, a 5 × 5 risk map, the register). **Board pack** button: one printable page (print CSS prints only the dialog). Still to do: the external view, relationships, period comparison, outcomes per programme, more worked decisions. **Programme builder (15 Nov 2026)** — Jan Erik: "what tools can we build to help a programme manager" → "let's start with building a program". `builder.html?p=bba|msc|emba|dba|new`, linked from the programme page's header ("Programme builder →"). A manager edits a curriculum (or starts a new programme: name, level, credits, semesters): drag a course between semesters or use ◀ ▶, ✎ edits title, ECTS, type, area, contact hours, assessment, the goal links (taught / assessed) and prerequisites; goals can be added, reworded, removed. Checks run on every change: total ECTS against the level, 30 ECTS per semester, every goal taught in ≥ 2 courses and assessed in ≥ 1, prerequisites in an earlier semester (supervised work — thesis, project, milestone, internship — may take its prerequisite in the same semester), the thesis last, courses that serve no goal, duplicates; offending cards get an orange edge. Also a goal × course matrix (T/A), student workload (ECTS × 25–30 h, per week over 14 weeks) and the teaching cost of one run (contact hours × the adjunct rate), and every change against the current curriculum (added, removed, moved, credits, goals, prerequisites, type). Draft per programme in `localStorage dash_builder_<p>`; download as JSON; print. `data.js`: every curriculum item now has `area`, `goals` (per programme goal: 'T' taught, 'A' assessed, null — mapped from the subject area, 'A' where the learning goal's instrument course is, and for thesis/project), `prereq`, `assessment`, `hours`; `S.programmeRules` (30 ECTS per semester, 25–30 h per ECTS with its source, levels with their ECTS and semesters, goal minimums, the teaching rate). Real findings it shows today: three MSc courses serve no goal; the MSc goal "lead a culturally diverse team" is taught in few courses. **Design tabs (15 Nov 2026)** — Jan Erik: "are there any other tool we can build to actually assist building an interesting program?" → "build 1,2,4". The builder has four views (`#skills`, `#comp`, `#exp` in the address): **Skills employers ask for** (`S.programmeDesign.skills`: 14 skills, the share of INVENTED job ads naming each now and two years ago, per programme; a course teaches a skill through its `area` or a title match `kw`, computed from the draft; in demand ≥ 35 %, rarely asked < 15 %; gaps get "Add a course for it"; courses on rarely-asked skills only are listed — MSc today: no AI, project management or French, Corporate Governance at 13 %), **Competitors** (`competitors[prog]`: 5–7 INVENTED schools with total fee, months, format, a published outcome and features; ours = features derived from the draft (internship, live project, trip, AI, ESG) + the manager's ticks (`D.features`); expected ≥ 60 % of competitors, open space ≤ 1; fee input to test a price — the MSc is the dearest of eight), **Learning experience** (every curriculum item has `formats` and `assess` weights from `designDefaults()`; editable in ✎; flags: semesters over 55 % exam and two in a row, no real-company project before the final semester, a semester without group work, lectures and cases only, a year without a signature experience (`D.signature`)). Drafts saved earlier are upgraded with the defaults. A new programme is compared with its level's data. **Class planner (15 Nov 2026)** — `planner.html?p=<prog>` (linked from the programme page). Jan Erik sent screenshots of a real school's timetable tool and asked "which are the steps" for preparing a class. `S.planning` (data.js, deterministic hash `hsh`, no random stream): the Spring 2027 classes read from the students' study plans (continuing + `plan.retakes` + February deposits from `registrar.files`), split into groups of at most 45 by a stable hash, electives turned into named options; teacher candidates by subject area and neighbours; each teacher's week `avail` (y / m / n); rooms with capacity and lab; slots weekly (Mon–Fri morning/afternoon), weekend (EMBA), block weeks (residencies); `seed` = where preparation stands on 15 Nov (slots dealt so a cohort never clashes with itself; four RETAKER clashes and one teacher booked twice are left in on purpose). NINE STEPS with due dates (adjuncts and timetable from `S.calendar`): confirm who takes it · a teacher who accepts (invite → accepted/declined, reminder) · a time with no clash · a room · syllabus requested → received → approved · books + course page · assessment dates · enrol and tell · validate (only when all done). Tabs: Classes and next steps (tiles, what to do next by due date, every class with nine dots, the class drawer) · Find a time (the "can we move that class?" grid: per slot the students who would clash, by name and class, the teacher free / if needed / not free / teaching another class, rooms free) · Timetable (problems: student clashes, teacher or room twice, teacher not free; week grid, weekends, block weeks) · Deadlines (class × step). State in `localStorage dash_planner`. Supervised work (theses, internships) is listed with supervisors named, not timetabled. **Automatic timetable (16 Nov 2026)** — Jan Erik asked how to organise teacher availability, class times and rooms "without too many backward steps or administration turnarounds"; the agreed process: collect once (availability, study plans, rooms) → the computer proposes the WHOLE timetable → the manager pins and re-solves → ONE round with the teachers ("show the draft, ask once": accept, or object with a reason) → re-solve with everything accepted pinned → publish. `lms/dash/timetable-solver.js` = a PURE solver, no dependency, UMD (`window.TimetableSolver` / `module.exports`), written to be ported to the Teaching API as is. `solve(input)`: input `{slots:[{id,mode,day?,label?}], rooms:[{id,cap,lab?,blocked?:[slot]}], teachers:[{id,name?,avail:{slot:'y'|'m'|'n'},maxPerDay?,maxClasses?,maxHours?}], classes:[{id,name?,mode,size,lab?,hours?,students,retakers,teacher|null,candidates,pinned:{slot?,room?,teacher?},avoidSlots?,prefer?:{slot,room,teacher}}], weights:{ifNeeded,retakerClash,teacherSameDay (= cost per extra teaching day; alias teacherDays),spread,roomFit,teacherChoice,keep}, seed, iterations?, nodeBudget?}` (a slot missing from avail = 'm'); output `{assignments:{id:{slot,room,teacher}}, unplaced:[{classId,reasons:[words]}], clashes:[{student,classes,slot}], score:{total,parts,counts}, explain:{id:[words]}, stats:{ms,iterations,nodes,backtrack}}`; `check(input, assignments)` lists every hard violation in words (empty = valid). HARD: one slot of the class's mode; two classes sharing a student who is a REGULAR (non-retaker) member of both never meet at once; the teacher is 'y'/'m', one class at a time, ≤ maxPerDay, maxClasses, maxHours; room cap ≥ size, lab if needed, not booked twice or blocked; a block-mode class may go 'Off campus'; pins and avoidSlots obeyed. A FIXED teacher's (assigned or pinned) hours are reserved up front, so the solver never gives them to a class it staffs itself. SOFT: 'if needed' hours, retaker double bookings, one cohort twice on a day, teacher days, empty seats (lab used by a non-lab class, off campus = 4 units), teacher further down `candidates`, leaving `prefer` (the previous proposal, so solving again changes only what improves the score). METHOD: backtracking (pinned classes first, then fewest feasible slots, most shared students; cheapest option first; forward checking; node budget; best partial kept) → simulated annealing with seeded mulberry32 (move one class, swap two times, eject-and-repair to place an unplaced class; pinned classes are never ejected), hard rules checked on every move. Unplaced reasons are manager's words ("None of the 5 teachers listed for this subject has 45 contract hours left this term…", "Wednesday 08:30–11:45: 7 students already have Operations Management · group B then; no free room holds 22 students"). Tests: `node lms/dash/timetable-solver.test.js` (19 plain asserts: clash forced apart, 'n', capacity/lab, smallest room, pins, candidate choice, maxPerDay, unplaceable reasons, avoidSlots, off campus, determinism, retaker clash avoided / minimised and reported, check(), prefer; plus the demo data). Demo result: 31 of 33 placed in ~55 ms (46 500 iterations), 0 students with a clash (the seed state has 3), 3 classes in an 'if needed' hour, 4 of 6 rooms; Business Ethics B and the EMBA International residency stay unplaced because no listed teacher has the contract hours left (the checkbox "Let the computer give a class to a teacher who has no contract hours left" lifts that). ⚠ **GBS programmes (16 Nov 2026, Jan Erik: "use the real GBS programmes", "BIM (bachelor), MIM. keep the name")**: across the whole demo `bba` is now **BIM · Bachelor in International Management** and `msc` **MIM · Master in International Management** (names only; ids stay `bba`/`msc`; EMBA and DBA remain Lakeside's other two programmes; every other `SCHOOL` key is identical after the renaming). The **class planner plans BIM and MIM only**, from GBS's course catalogue as printed on the cards of its planning wall (titles + codes, semester as on the card: BIM Core S2 and S4 — 6 courses each — and 7 SP electives taken by S4 students, 2 each; MIM Core S2 and 4 SP electives; Startup Contracts not offered this term), every course 28 h (14 × 2 h), groups dealt evenly (≤ 24), retakes read as a GBS course of the same semester. ⚠ **Teachers stay INVENTED** (Jan Erik was told why: the dashboards attach made-up evaluations, loads and objections to each teacher, and data.js is public) — the planner adds ten invented spring adjuncts (`planning.extraFaculty`, ids a1–a10) that no other dashboard counts; the seed never gives a teacher more than their contract hours. Demo solve: 53 of 53 placed, 0 clashes, 178 ms. The planner hides programmes, weekend and block bands it has no class for. ⚠ **GBS rooms and slots (16 Nov 2026, Jan Erik: "use the real GBS rooms and time slots")**: `S.planning` now has Geneva Business School's nine rooms as on its wall — Auditorium 80, Paris 18, London 22, Bangkok 16, New York 24, Barcelona 20, New Room 1 (10), Media Lab 24 (the lab), New Room 2 (15) — and five 2-hour weekday slots 09:15–11:15, 11:30–13:30, 14:15–16:15, 16:30–18:30, 18:45–20:45 (ids `<Day>-0915` … `-1845`; core faculty rarely free in the evening slot, adjuncts often); `maxGroup` 24 (no room above 24 but the Auditorium), so 43 classes; Fri-eve (EMBA) `overlaps` Fri-1630/1845. The demo solve: 39 of 43 placed, 0 student clashes, 9 of 9 rooms; the 4 unplaced = teachers out of contract hours or a residency overlapping a weekly class (test limit raised to 4). The planner's grids draw rows from `P.slots.weekly` (`TIMES()`/`TROW()`), never "morning/afternoon". The section rooms (`room: pick([...])`, one draw whatever the list), `roomUse` and quality action A08 use the GBS names; every other `SCHOOL` key hashes identically. `planner.html` tab **Room board** (`#wall`, 16 Nov 2026 — Jan Erik sent photos of Geneva Business School's planning wall: days as bands, rooms as columns, time slots as rows, a card per class with the teacher on a strip, yellow notes = free, red = not usable, unplaced cards parked at the edge): Mon–Fri bands + Weekends (EMBA) + Block weeks (with an Off campus column); per cell a card in the programme colour (class · group, students/seats, teacher surname on a dark strip; "no teacher" amber), free = pale yellow dashed, a problem = red with the reason (two classes in one room, seats, lab, teacher twice, teacher marked not free, students with two classes); classes of other programmes dimmed; a sticky **parking** column of unplaced classes. Source switch: *What the planner holds* (drag a card, or click it then a free slot; drop on the parking to unplace; a wrong band is refused — weekly/weekend/block) or *The computer's proposal* (read only, click = why; reached from #auto's week card "See it on the room board →"). Same state (`dash_planner`). `planner.html` tab **Automatic timetable** (`#auto`) — ⚠ redrawn VISUAL on 16 Nov 2026 (Jan Erik: "very visual and with much less text"): a five-icon stepper (Propose · Check & pin · Apply · Ask teachers once · Publish) with the ONE current action under it (every phase button lives in `#aBtns`), the inputs as icons before the first proposal, picture tiles (a ring for classes placed, a big ✓ for clashes, initials for "if needed" teachers, one square per room), unplaced classes as cards with the first sentence of the reason and the rest folded, the teachers as avatars ringed ✓/✕/↻, the long tables folded in `<details>`; originally: the why-paragraph and the five steps with done/next marks; Propose a timetable → tiles (placed, students with two classes at once, teachers in an 'if needed' hour, rooms used), what changed since the previous proposal, classes not placed with reasons, the week grid / weekends / block weeks with room and teacher on each class, a Pin toggle, and the reasons on click; Solve again (new seed, pins kept, the previous proposal as `prefer`); Apply to the planner (slot/room/teacher into `dash_planner`; a teacher the solver chose becomes 'invited'; an unplaced class loses its time); Send each teacher their draft (SIMULATED: everybody accepts except two teachers, chosen by hash among those whose class can move, who object to one weekly time with a reason — that hour becomes 'n' for them); Re-solve around the objections (every other class pinned); Publish (teachers 'accepted', time and room done, `ttPublished`; shows what a student and a teacher receive). The solver always runs on every programme (they share teachers and rooms); the programme filter only filters the grid. The planner's input: `maxPerDay: 2`, `maxHours = max(contract, hours already committed)`. State in `localStorage dash_planner_auto` ("Start the automatic timetable again"; the page's "Start again from today's state" clears both). Fixed 16 Nov 2026 in the port: slots carry `overlaps` (a block week overlaps its week's weekly slots), so a room, a teacher and a regular student are never in two overlapping slots; two classes of one fixed teacher that can never both be placed are settled up front with that reason. The demo now passes the overlaps, so Dr. Tanaka's weekly Digital Analytics stays unplaced beside her DBA residency (30 of 33 placed, 23 tests). Browser-tested 16 Nov 2026 (whole flow, reload, light, dark, 390 px, no errors; programme and director unchanged). **Transcripts (15 Nov 2026)** — `transcript.html?id=<student>&doc=transcript|plan`, under the student office (linked from admissions.html's office tab and the programme case view). Who manages: the STUDENT OFFICE prepares and issues, the ACADEMIC DIRECTION signs (invented dean Prof. Nathalie Berger), programme manager and advisor read the study plan. Transcript of records = courses passed with the grade that counts, term average of the courses passed, credits, cumulative average, honours band, Swiss 1–6 scale explained; "Interim" until complete; DRAFT watermark until signed; issuing = checks (grades final, credits, identity ticked, failed courses left off) → sign → number `LSM-2026-#####` + verification code, log in `localStorage dash_transcripts`. Study plan = every attempt incl. failures (red), retake terms, this term, planned terms, academic warnings per term (average under 4.0, attendance under 80 %, must retake), expected graduation. ⚠ Jan Erik (15 Nov 2026): "do not show failed attempts, else follow the way it is in the transcript pdf" — the transcript copies the school PDF's layout: title, programme, name/birthdate/student ID/intake left, finishing and graduation dates right, columns Code · Course · Grade · Grade points (grade × ECTS) · ECTS, a Term average row per term, then the minimum-required vs cumulative-earned rows, Academic achievement, release / place and date / approval lines and the seal line. The paper is always black on white; print CSS prints only the paper (A4). No school logo, as asked. **WhatsApp demo (15 Nov 2026)** — Jan Erik: "add whatsapp for admissions and student communications" (a demo now, a real connection later). `admissions.html` has a third tab, **WhatsApp · messages**: four tiles (conversations waiting, with how many are past the 24-hour window; median first answer against `crm.responseTarget`; share of applicants opted in; share of school messages read), a paragraph on what the real connection needs (Meta Business account, a number on the WhatsApp Business Platform / Cloud API, approved templates, an opt-in per contact, Meta's fees per template message), an inbox (unread first, then waiting; Everyone / Applicants / Students, owner, search, waiting only), a chat view (bubbles, ✓ sent · ✓✓ delivered · blue ✓✓ read, day separators, the window in words: "You can reply freely until 15:38 tomorrow" or "Outside the 24-hour window: send an approved template"), a composer that offers free text only inside the window and otherwise a template whose placeholders are filled from the file or student record in the contact's language (EN/FR), and the template table. Sending adds the message in memory marked "demo, nothing sent"; for an applicant it also pushes a dated `contact` event on the file and sets `lastContact` to today, like the file view's other actions. The file view has a WhatsApp row and a "Message on WhatsApp" button (disabled without an opt-in); `?wa=<thread id>` opens a conversation. `data.js`: `whatsapp` = {now (14 Nov 16:00 Geneva), threads, eligibleApplicants, activeStudents, windowHours 24, priceNote, officers}; a thread = {kind applicant|student, ref, name, prog, phone (masked, fictitious), lang, owner, optIn {at, how}, situation, msgs [{from school|contact, text, at, status, template, by, ack}], lastInbound, windowEnds, windowOpen, waiting, waitingSince, unread, responses (minutes)}; `whatsappTemplates` = 9 templates (8 utility, 1 marketing), EN + FR, `{{n}}` placeholders, INVENTED prices. ⚠ Built from `hsh` only, never rnd()/rnd2(), and it does NOT edit `registrar.files`: school messages sit on the dates of the file's existing contact events, so every other number stays the same (a node fingerprint of every other `SCHOOL` key and the text of nine other pages were identical before and after). Every free-text school message falls within 24 h of a contact message; an acknowledgement ("Thanks, noted") opens no question and leaves nothing waiting. **Absence requests (16 Nov 2026)** — Jan Erik: "When a student demands absence, they should send this from their page, it should be sent to admin who accepts/rejects and the absence should be automatically set based on that decision. then the teacher should just see a notice - but should not have to do anything." `data.js` (at the END, `hsh` only, no random stream): `absenceRules` (the student office decides EVERY request, in all programmes; it answers within 2 working days; an excused session does NOT count against the 80 % rule — it is left out of the sessions counted; a request for a held session must come within 7 days; a doctor's certificate for an illness over 3 days; the professor sees the reason category only) and `absences` = 39 invented requests of the autumn term (14 waiting, 20 accepted, 5 refused): student, sessions `{sec, date, n}` from their own sections' `sessionList`, reason (illness · family · work (EMBA) · visa or administration · religious holiday · other), note, document NAME, sent, answer-by, decision (officer, date, comment). An illness is reported after the session or just before it; every other reason ahead. A held session is excused only where attendance was taken and the student's attendance there is under 100 %. `shell.js` → `Dash.abs`: merges the seed with ONE localStorage key `dash_absences` = {added, decided}, so a request sent on student.html shows in the office queue, and a decision shows on the student, professor and programme pages (each also listens to `storage`). ⚠ **Attendance in data.js is NOT recomputed** — no KPI moved: `Dash.abs.att(sid, sec)` gives the overlay (missed = absent + excused, and the rate counted without the excused sessions), shown NEXT TO the recorded figure. student.html → Now → *Absences*: tick sessions (coming, or held in the last 7 days) or type a first and last day that ticks them, reason, note, a file (name only), send; *My absence requests* with status and the office's comment; the course table says "missed N: x absent, y excused" and the rate without them; *This week* tags "excused" / "absence requested"; a Blocked exam line adds the excused-adjusted rate. admissions.html → Student office → *Absence requests*: waiting first, oldest first, past-target flag, filters (status, programme, reason), *Reset the demo*; the decision view shows the student, each session (course, professor, date, topic), the note, the document, the attendance in each course so far and the requests this term; Accept / Refuse (a refusal needs a comment), then "The student receives: …" and what each professor sees; Undo for a decision taken in this browser; one line in Today's work. professor.html: *Students excused in my courses* on Now (a notice, no buttons), "Excused: name (reason)" on next week's slots and in the timeline's attendance cell, the count in the student dialog — never the note, the document or a waiting request. programme.html: the case view lists the student's requests this term (counts + list, reason category only). Tested headless 16 Nov 2026: light, dark, 390 px, no page errors, no sideways scroll; the flow (send → queue → accept → professor notice + student Accepted/excused; refuse path; comment required; case view; undo) passes 22/22; the 33 other `SCHOOL` keys hash identically before and after, and the director, programme (BBA, EMBA), marketing, finance, quality, overview and admissions pages render the same text. |
| `/lms/dash/login.html` | **The Lakeside sign-in (16 Nov 2026)** — Jan Erik: "build a proper Lakeside Login page. me is the main admin and should have access to all. after login (and for now) let the user choose any of the profiles". No password: **Sign in with a passkey** (Face ID, fingerprint, device PIN; the email field's autofill also offers the device's passkeys), else an **email code** (the platform's `/auth/start` + `/auth/verify`); after an email sign-in the page offers to **add a passkey** for next time (`dash_pk_skip_<user id>` = "Not now"); then the **profile picker**: overview + the eight dashboards, last one marked (`dash_role`), `?next=` honoured. The superadmin (`ADMIN_EMAILS` on the API = Jan Erik) is shown as **Main admin**; for now EVERY signed-in person may open every profile. It lists and removes the person's passkeys. Session = the platform's `jem_lms` = {t, user}, so the same sign-in opens /lms/, me.html and planner.html, and Sign out ends it there too. ⚠ `shell.js` now sends every dashboard page with no session to `login.html?next=…`, and draws initials (green ring = main admin, click = picker) + Sign out in the bar. The data is still public in `data.js`: the sign-in decides who uses the tool, it does not hide the data. API side: SPEC §3a, migration `009_passkeys.sql`, `src/routes/passkeys.js`. Tested 16 Nov 2026 headless with Chrome's virtual authenticator against a local API (guard, email code, add a passkey, picker, next, bar, sign out, passkey sign-in with no email, a session ended on the server, a non-admin, 390 px, no sideways scroll); API tests 52/52 |
| `/lms/me.html` | **the student's own page on the platform (3 Nov 2026)**: every course they are enrolled in, with progress %, time, the next five sessions (Geneva time), attendance so far with missed dates, grades as entered with the weighted total, a personal calendar link (`POST /me/ical`), and "Open the course". `GET /me/home`; same `jem_lms` session and email-code sign-in as the course pages; FR/EN (`?lang=`, else `siteLang`, else the browser). Linked from the course pages' signed-in box. Loads `admin.css` for the look only — no `adminnav.js`, no instructor chrome. **Absence requests (16 Nov 2026, API SPEC §7d, migration `008_absences.sql`)** — Jan Erik: "When a student demands absence, they should send this from their page, it should be sent to admin who accepts/rejects and the absence should be automatically set based on that decision. then the teacher should just see a notice - but should not have to do anything." The *Absences* card at the top of this page: tick sessions (from 7 days ago onward; or tick every session between two days), a reason category (illness · family · work · visa or administration · religious holiday · other), a note (≤ 1000 characters, read only by the decider), an optional document LINK (no file upload yet, the page says so); one request per course; withdraw while waiting; status, decider, date and comment shown. Deciders = the programme managers of the course, else the department admins, a superadmin always; a dept admin reads all but decides only courses without a manager; teachers never decide. `/lms/` department view → *Absence requests* (waiting first, oldest first, "overdue" after 2 working days, a tick column + "Accept the ticked requests", a row opens the decision drawer: sessions with teacher and current mark, reason, note, link, attendance so far, other requests; `?absence=<id>` opens it — the link in the decider's email). Accept writes attendance `excused` with `excuse_request` (a teacher's earlier present/late is kept); refuse changes nothing; both audited and emailed to the student. Teachers: nothing to do — *Excused in your coming sessions* (`GET /me/excused`, next 30 days) on the department view, "Excused: name (illness)" above the Attendance tab's list and in the Timetable tab, CATEGORY only, never the note/link or a waiting request; a later present/late overrides the excuse, absent keeps it (the page says so and redraws). Sandbox: six made-up requests in every state. API tests 50/50; browser-checked against a local API 16 Nov 2026 (student EN/FR, Petra's queue and decision, the admin's unmanaged course, the teacher's three notices, 1280 and 390 px, no page errors, no horizontal scroll). Not deployed |
| `applink.js` + `qr.js` + `/app/` | **"📱 Open on my phone": the browser signs the Insights app in (15 Dec 2026).** Jan Erik: "if someone is logged in on the site, then they can get a qr code or a link to download the app and login automatically on the app from their browser account". `track.js` loads `applink.js` with topbar.js on every course page; it puts a button in the banner (`JemBar.slot`) only when this browser holds something to hand over — the platform session `jem_lms` and/or an old-site `<key>_auth` with a password, any course, `_jem` never — and never in the app or on an instructor device in instructor view. The platform's account box (`lms.js`) has the same button (`#lms-ph`). A click asks the Teaching API for a one-time code (`POST /auth/handoff`, API SPEC §3c: 10 minutes, once; the old passwords travel encrypted with a key made from the code) and draws `https://janerikmeidell.com/app/?k=<code>&app=1` as a QR code with `/shared/qr.js` (an encoder written for this, no library; module for module equal to the Python `qrcode` library on 80 cases), the three steps, a countdown, a warning to show it to nobody, and the same address as a link for a student already on the phone. **`/app/index.html`** is where the camera lands when the app is missing (iOS opens the app directly through the `?app=1` universal link): *Open in the app* (`jemcourses://handoff?k=`, an `intent://` with the Play fallback on Android) and the two stores (addresses at the top of its script: App Store id6823980615, Play `ch.lexigo.courses` — they work only once the app is published there); no track.js on purpose; noindex. The app side (`Teaching App`: `src/handoff.ts`, `app/handoff.tsx`) asks "Sign in as <name>?", then redeems the code, checks the old sign-ins against the rosters as its own form does, adds the platform courses, and writes `jem_lms` into the course pages before they run. ⚠ **OFF for students** (`ON = false` at the top of applink.js) until the app build that reads the code is published; `localStorage.jem_applink_test = "1"` shows it on one device to try. The app part needs that new build (store review). Browser test 31/31 at 1280 and 390 px against a local API (platform student on flc, old-site student on gen110 EN, no button without a sign-in, on an instructor device or for `_jem`, the /app/ page on iPhone and Android, a second use refused) |
| `pagewatch.js` | **"Who did this page", instructor only (12 Nov 2026).** Jan Erik: "better tools for the instructor … to see what is happening on that actual page (clicking to get a view of who participated — and the buttons only being available for the instructor/admin)". `track.js` loads it on any page with `<body data-course data-module>` of a device holding `jem_fb_session` in instructor view (never in 🎓 student view, never in the app); a student device never loads it. Reads `<ns>` whole with the ID token (as admin2), every 2 min, every 30 s while open. Draws a button bottom-left ("Who did this page · 11 / 27" = opened / students), a count on each counted step ("4 of 27 did this", click → that step's names), and a right-hand panel: per step how many and who (and who opened the page but skipped it), per student the steps as dots, team (`<mod>_team`), answers count, last change; click a student → every `work/` field of this module with its label and time, links to admin2's drawer and the DM. Writes nothing. No page was edited |
| `progressfx.js` | **the bar answers the click (10 Nov 2026).** Jan Erik: "make the connection between progress (cette séance, progress cours) and what you click more visual and interactive… make also a discreet mark to all fields that contribute to the progress". Loaded by `track.js` on any page with `#progPct`, `#coursePct` or a homework `#scoreChip`; no page was edited. (1) The "Avant la séance — cochez" ticks (`.mi[data-read]`) now **count**: where the page has the global `totalSteps`/`doneSteps`/`updateBar`, they are wrapped to add one step per tick, and a tick redraws the bar. Where a page drew ticks with no click handler (all of HEG Quantitative Methods), a click toggles them and saves under `pfx_reads_<path>`. Section-based engines (OMBA401, OMBAFR455, UMEF407, demo) have no step count, so there the ticks still do not count. (2) Any change of either bar or the solved counter makes it glow and floats "+2 % · cette séance" (named from the bar's own label) from the place just clicked or typed in, "−2 %" on an untick. (3) A small dot in the accent colour marks reading ticks, `.cl-row`, `.q` and homework `.prob` cards, and a left stripe marks `[data-work]` fields, **only where that page's `totalSteps` source counts that selector** (QM1 does not count notebooks, so they are not marked). A legend sits after the checklist heading; any other widget gets the dot the first time it moves the bar. Honours `prefers-reduced-motion` |
| `topbar.js` (+ a block in `track.js`, + `workstyle.js`) | **The top banner of every course page (11 Dec 2026).** Jan Erik, showing MIA 506's bar: "for all umef courses (and elsewhere), remove slide or outil or any other buttons that has to do with the parcours or course from the top banner. add the progress bar in the top banner and show the labelled status of the student as well." No page was edited. (1) `track.js`, as soon as it runs, MOVES every `a` of the banner (`.topbar`, else `nav.nav`; never a `.lect-btn`, never a link to a slide deck, see below) into a row just under it, `#jemTools` (outlined pills in the page's text colour); the same elements, so `#lectOpen`, `#slidesLink`, `#tbScript` and their handlers keep working, and a button a page hides stays hidden. KEPT in the banner: a link around the logo, back links (text starting ← ✕ ↑, `.up`, `.exit`, `#backLink`, `#tbWeek`, a link to `index(-en).html` or to a school folder), language switches (EN/FR/VI/DE, `.lang-btn`), `.eye-btn`, `.pop`, every other `<button>` (theme switch, "Hide solved"), and what shared scripts add later (`meet.js`'s online-class buttons, the course menu's ☰). So "Journée 3", "Le projet", "Glossary", "Dashboard →" also move. ⚠ **Slide decks are offered in ONE place: the session's card on the course home page** (Jan Erik, same day: "put slides buttons inside the respective session cards on the landing pages - not elsewhere", then "just keep them in the cards of the actual landing page of courses"). `track.js` HIDES a banner link whose address is `…slides….html` or `.pdf` (it does not move it); `topbar.js → decks()`, on a home page, gives every card that links to `<session>.html` a "▶ Diapositives / ▶ Slides" button when `<session>-slides.html` exists in the folder, and a PDF button when `files/<session>-slides.pdf` does (one HEAD each, kept per tab; a card with its own `[data-slides]` button, as MPM 503's, is left alone). **A new deck must be named `<session page>-slides.html` to appear**; two small maps in topbar.js hold the exceptions: `SKIP` (BI's `week7-slides.html`, the deck of the replaced session) and `EXTRA` (finmod Session 7's PDF, FL III's "quatre normes" deck on séance 10). A `.lect-btn` (HEG, MBA401/406, E1410, GEN 110: the deck that opens inside the page) stays in the banner, because no card can hold it. MIA 506's two slide links were deleted from its home banner. (2) `topbar.js` adds "Cours 29 %" (a thin bar) to the banner where the page has none of `#coursePct`, `#courseBar`, `#cbar`: it reads the course folder's own `courseprogress.js` (`CHAPTERS`, `pct`; loaded from the page's folder when the page did not load it) and this device's `<key>_done_<mod>`, repaints every 2 s, and draws nothing until one step is done. A course without `courseprogress.js` gets no bar. (3) `workstyle.js` now loads on every course page and puts the student's label as a button in the banner ("Au rythme de la classe"; a click opens the note and the answer box) — only when the instructor has pressed "Show each student their own label"; the announcing bar stays on the home page only; the read of `<sid>/ws` is cached ten minutes per tab (`<key>_ws_cache`) on session pages. `JemBar.slot()` is the one place both use (before `.who`, else first in `.navright`, else at the end); `JemBar.fit()` moves it to a line just under the banner when the banner would grow a second line or push the page sideways (every phone, and the GBS bars that already hold the online-class buttons). Tested headless before/after on a home page and session pages of every course with a namespace (1280 and 390 px, stubbed database) |
| `prevsection.js` | **"← Previous section" on long scrolling session pages (14 Nov 2026).** Jan Erik: "a 'back' button on sections for all courses to go to previous section". The screen-based engines (HEG, mba401/406, omba401, ombafr455, e1410, umef407, gen110, mfb545, flc, fl3) already have ← Back/Retour on every section after the first; this covers the scroll pages: `.step[id]` (GBS run sheets, green-ai), `section.sec[data-step]` (omba500, wind, capstone-ba), `<h2><span class="step">` (séminaire IA). `track.js` loads it only when ≥2 such sections exist and the page has no `.screen`; each section after the first ends with a button that scrolls to the previous one (FR/EN from `<html lang>`). ESM macro's footer Back was changed in its 8 pages to go to the previous section (the first section → the list; the label links to the list). |
| `meet.js` | **The online class inside the course page (15 Nov 2026).** Jan Erik: "build jitsi with team rooms and integrated in the page (and I understand it will cut after 5 mins)". A course opts in with `meeting` in courses.json: `{"provider":"jitsi","room":"<prefix>","teams":[…],"teamsGlobal":"EscTeams","teamsHome":"index.html#teamsBox"}` (or `{"url","tool","note"}` for a plain link). `track.js` loads it on every page with `<body data-course>` (not /admin, /shared, /lms). The CODE makes every address: class room `https://meet.jit.si/<prefix>-class`, team rooms `<prefix>-team-<letter>`; the name comes from `<key>_auth`, the team from `<key>_team` (the course's teams board), so nobody types a link. A strip at the top: during a session (15 min before to the end, Geneva time, from `schedule.dates` + `time`) in the theme's `accentBright`, "The class is on now"; otherwise the next date; nothing after the last date. Buttons: *Join the class room* · *Join your team room (Team B · name)* or *Pick a team*; an instructor device (jem_fb_session, not student view) gets a menu of every team room and joins as "Jan Erik Meidell (instructor)". A click opens the call in a PANEL (docked right ≥ 820 px and the page shifts left; full screen on phones; *Full screen*, *Leave the call*) with ⚠ *Open in a new tab* always there: meet.jit.si cuts EMBEDDED calls after about 5 minutes (accepted by Jan Erik); the new tab has no limit. The first person in a room must sign in to meet.jit.si (Google/GitHub); students need no account. Starts muted, no pre-join screen. FR/EN from `lang`. ⚠ **16 Nov 2026 — no strip any more** (Jan Erik: "I do not like the top bar. remove the text and add the buttons rather onto the blue bar"): the buttons sit INSIDE the course's own bar — `.topbar` (session pages, before `.who`/`.home`) or `nav.nav` (course homes, before `.navright`), a plain row only where a page has neither; no sentence (the next date is the Join button's tooltip; a red dot on it during class); the Join button in the theme's `accentBright`, the others outlined; ≤ 760 px the bar wraps and the buttons take a second line with short labels (Join class · Team room · Calendar · Recordings); the calendar menu closes after a choice, on a click outside and on Escape. Same day, second round (Jan Erik): the Join button is **"Join online"** (phones: "Online"; FR "Rejoindre en ligne" / "En ligne"), the call window is titled "<code> · Online class" and its header buttons use the course style (pills; *Open in a new tab* in `accentBright`, the others outlined; `!important` because course pages style every `a`); in a course WITH the course menu, *Add to my calendar* leaves the bar and sits in the menu just above the sessions ("📅 Add the sessions to my calendar"). First course: `escwa`, prefix `GBS-escwa-a3fc89a2`; the same day also `bi` (`GBS-bi-eae39dbf`, teams A–G, BiTeams), `finmod` (`GBS-finmod-f304136e`, A–F, FmTeams) and `creator` (`GBS-creator-ea4f59c3`, no teams → class room only), all on JaaS. ⚠ The free JaaS plan counts 25 people a month across ALL courses on the one app; above that $0.99 a person. **JaaS mode (15 Nov 2026, "let's build JaaS")**: `"provider":"jaas"` makes the panel ask the sender worker (`Teaching App/sender`, `POST /jaas`, URL from `_site/push.url` or `meeting.tokenUrl`) for a signed pass — a student sends the sid + password of `<key>_auth` (checked against `<ns>/_roster/<sid>`), the instructor his Firebase ID token (→ moderator: mute all, breakouts, recording) — and embeds `https://8x8.vc/<appId>/<room>?jwt=…`: no 5-minute cut, no meet.jit.si sign-in. The room must start with the course's `meeting.room`. If the pass is refused or the worker is not set up, the panel says why and offers the free meet.jit.si room. ⚠ Needs: a JaaS account (jaas.8x8.vc, free up to 25 monthly active users), an API key, the two worker secrets `JAAS_KID` + `JAAS_PRIVATE_KEY`, a worker deploy, then `"provider":"jaas"` in courses.json. Tests in `sender/test.mjs` ("JaaS meeting passes"). ⚠ **The call lives in an iframe of the page (26 Nov 2026, Jan Erik: "the camera cuts every time you click on a link")**: while a call is open, a click on a link that leaves the page opens it in a NEW TAB (same-page #anchors still scroll; the panel says so), and a reload or Back asks first (`beforeunload`); programmatic navigation is not caught. BigBlueButton later via the Teaching API + a rented VM (Render cannot host the video). **Screen share on the instructor device (27 Nov 2026, Jan Erik: "if I click share screen, do not show that shared screen in the video on my view, but give me a small light indicating that I am sharing")**: on a device holding `jem_fb_session` (not in student view) the call is opened through Jitsi's IFrame API (`external_api.js` loaded from the call's own host: `8x8.vc/<appId>/external_api.js` for JaaS, `meet.jit.si/external_api.js` otherwise; a failed load falls back to the plain iframe). `screenSharingStatusChanged` turns on a green pulsing light in the panel header ("You are sharing your screen: the students see it, you see the class" + a Stop button = `toggleShareScreen`) and keeps the LARGE VIDEO on a student (`setTileView false` + `setLargeVideoParticipant` of the last remote dominant speaker, else the first other participant; re-applied at 0.4/1.5/4 s, on each dominant-speaker change and on each join); when the share ends, `setLargeVideoParticipant()` with no id gives the stage back to Jitsi. Students keep the plain iframe. The mechanics (iframe in the holder, join event, commands) were checked headless on meet.jit.si; the share itself needs a real screen, so it was not. **Recordings (15 Nov 2026, built, NOT yet switched on)**: the moderator pass now allows recording and transcription; JaaS keeps files 24 h only and calls the sender's `POST /jaas/webhook` (X-Jaas-Signature HMAC, deduped by idempotencyKey); the worker copies the video into the R2 bucket `course-recordings` (binding RECORDINGS) under `<course>/<YYYY-MM-DD Geneva>/<room>-<recording id>.mp4` (a KV job retried by a 10-minute cron until the link expires), keeps the transcript beside it and asks Claude for a summary JSON (summary, main points, questions asked, what to prepare); `POST /rec/list` (roster password or instructor token) returns the course's recordings with 6-hour signed play URLs (`/rec/play`, Range for seeking); `DELETE /rec/<key>` (instructor) removes one. In the strip, "Recordings of past classes (N)" opens a panel with each video and its summary (always shown on the instructor device, for students only when one exists). ⚠ To switch on: in the JaaS console enable recording + transcription and add the webhook https://teaching-push.janerikmeidell.workers.dev/jaas/webhook for RECORDING_UPLOADED and TRANSCRIPTION_UPLOADED; `npx wrangler secret put JAAS_WEBHOOK_SECRET` (the endpoint's whsec_ secret) and `REC_SIGNING_SECRET` (any long random string); `npx wrangler r2 bucket create course-recordings`, uncomment the `[[r2_buckets]]` block in sender/wrangler.toml, deploy. Costs: JaaS recording and transcription per minute + R2 storage (10 GB free). Tests: "session recordings" group in sender/test.mjs. No page was edited |
| `meet.js` → `"provider":"meet"` | **Google Meet rooms made by the platform (29 Dec 2026, built, NOT switched on).** Jan Erik: "replace the current online setup with meet … that button to active before a class (15 mins before) and to have a link ready so that I do not need to generate it manually". A course with `meeting: {"provider":"meet", "teams":[…], "teamsGlobal":…, "teamsHome":…}` gets its rooms from the Teaching API: `GET /meet/<course id>?k=class|team-a` (public, API SPEC §15, migration `017_google_meet.sql`) answers the permanent Meet link and makes the room at Google the first time it is asked (Meet REST API, `accessType: OPEN`: anybody with the link joins without asking the host). ONE Google account is connected once on `/lms/` → department view → *Google Meet rooms* (superadmin; OAuth, the refresh token is stored encrypted; the card lists the rooms and can forget one). The Join button is grey ("Online class opens Thu 14 Jan at 16:15") and turns active from 15 minutes before a session to its end (Geneva time; re-read every 20 s, no reload); on the instructor's device it is always active, with the team menu. The link is asked for as soon as the button is active, so the click opens the tab at once; Meet opens in a new tab (Google forbids it in a frame). No recordings panel. ⚠ To switch on: a Google Cloud project (Meet REST API on, OAuth client with redirect `<API>/google/callback`), `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` in the Render dashboard, API deployed, *Connect a Google account* pressed, THEN the course's `meeting` block changed in courses.json. Not checked against the real Google: whether a personal Gmail account may create rooms through this interface. With a free account a call of three or more people ends after 60 minutes. On localhost `localStorage.jem_meet_test = "<course id>"` tries it on one course. API tests 5/5 with a stand-in for Google; browser test 22/22 at 1280 and 390 px (grey before, active in the window, grey again after, class and team rooms, second student same room, instructor, not connected, /lms/ card, a JaaS course unchanged) **Switched on for testing, 29 Dec 2026**: the Google account is connected (a free Gmail may create rooms: confirmed), the consent screen is still in "Testing" (the permission lapses after 7 days until the Branding page is filled in and the app published). No course is switched yet; on the instructor's device `?meet=test` on a course page tries it for that course (`?meet=off` ends it). The room stays open until ONE HOUR after the session's end. **Live state**: every page of a Meet course asks `GET /meet/<id>/live` (30 s on a session day, 2 min otherwise, not while the tab is hidden): when a call is running the Join button reads "Live now · 7 people are in the room" with a red dot and is active whatever the timetable says. **Rooms list** (instructor device): a *Rooms* button with the number of rooms in a call opens a list of the class room and every team room: a green dot, how many people, their names (as carried in Meet; only with the platform session `jem_lms` on the device, else counts and a line saying where to sign in), and *Join*; it updates every 15 s. Browser test 12 checks with a stand-in platform (student grey, live outside the timetable, grey again, no names asked by a student, instructor list with and without the platform session, 390 px, a JaaS course asks nothing); API tests 76/76. Not checked against the real Google: the live state and the participant list. |
| `tutor.js` + `tutor.html` | **The course tutor (15 Nov 2026)** — Jan Erik: "do your top three (let the professor see the questions asked and other feedback)". A course opts in with `tutor: {on, note, rubric[], reflectionRubric[]}` in courses.json (first: `escwa`); `track.js` loads `tutor.js` on every page with `<body data-course>`. Students get **"Ask the course tutor"** (bottom-left; on an instructor device 62 px higher, above pagewatch's button) — a panel whose question goes to the sender worker `POST /tutor/ask` (Claude **Opus 5.5**, adaptive thinking, effort medium, server-side refusal fallback `fallbacks:"default"`; the worker fetches the course home + this page as text, strips scripts, caches the text 1 h in KV and in a 1-hour prompt cache) and **"Get feedback on this answer"** under every `textarea[data-work]` whose CSS min-height is ≥ 80 px or unset (not quotation/source fields; works on hidden screens), from 25 words → `POST /tutor/feedback` → structured JSON (summary, what works, what to change, each rubric criterion met / partly / not yet, length) — **never a mark, never a rewrite**; graded tasks get hints and a question, not the answer. Identity = the course sign-in (`<key>_auth` sid + password, checked against `_roster` by the worker) or the instructor's Firebase token. Limits: 40 questions and 15 feedbacks per student per day, 600 per course per day. ⚠ Every question and feedback is **logged by the worker under `<ns>/<sid>/tutor`** (k:'q' {page,q,a,ts} / k:'f' {page,field,label,words,text,fb,ts}); the panel tells students the instructor can read them. **`/shared/tutor.html?course=<id>`** (left menu "Tutor", shown only for courses with the tutor on) = tiles, questions per page, the newest questions with answers, each feedback with its criteria, how the class does per criterion, and "Summarise the questions" → `POST /tutor/insights` (Bearer; questions + page names only, never student names) → themes with a suggestion for the next class. Worker secret **`ANTHROPIC_API_KEY`**; cost ≈ 2–3 US cents per question with the cache. **Calendar sync (same day)**: the worker serves `GET /ical/<course id>.ics` from `schedule` (dates + time, Europe/Zurich VTIMEZONE, duplicate dates merged, refresh 6 h); `meet.js`'s strip has "Add the class dates to my calendar" (webcal:// for Apple/Outlook, Google's add-by-URL, a download) |
| `results.html` + `results.js` | **Exam results shown once to each student (11 Dec 2026).** Jan Erik (ESCWA midterm): "the next time they login show them the points and the percentage and when they click to close that popup disappears and never comes back." `/shared/results.html?course=<id>` (left menu "Exam results"): paste `family; first; points` lines (the results are NEVER in a tracked file — keep them in the course's `_private/`), each line is matched to a registered name (accents removed, one-letter slips tolerated; "check" = one word matched; a dropdown to fix it), then *Publish* writes `<ns>/<sid>/res/<exam id> = {t, s, of, p, ts}` with the instructor token; a student already published with the same points is skipped; *Withdraw* deletes the exam's nodes. `results.js`, loaded by `track.js` with topbar/workstyle on every course page, reads the signed-in student's own `res` (looking again every 5 s for 10 min if they sign in on the page) and shows each result without `seen` in a box; *Close* writes `res/<id>/seen` and `<key>_res_seen_<id>`, so it never comes back on any device. Silent for `_jem`, an instructor device in instructor view, and `lms:true`. ⚠ `<ns>/<sid>` is world-readable to someone who guesses a sid, so a published score is as exposed as workbook answers. A student who never registered on the site cannot receive it. Tested headless with a stubbed database (matching, publish, box at 1280 and 390 px, gone after Close and reload) |
| `codelab.js` | **In-browser SQL and Python exercises (15 Nov 2026).** ⚠ **The site's ONE CDN exception**, approved by Jan Erik for exactly these two engines: they load from jsDelivr, pinned, and only on a block's first Run — **DuckDB-WASM `@duckdb/duckdb-wasm@1.32.0`** (`+esm` import, eh/mvp bundles from `/dist/`, worker from a Blob URL, opened with `castBigIntToDouble`/`castDecimalToDouble`; about 5.4 MB compressed) and **Pyodide `314.0.7`** (Python 3.14.2; numpy 2.4.6 / pandas 3.0.2 / matplotlib 3.10.8 loaded only when the code imports them, `loadPackagesFromImports`; about 6 MB, +8 MB pandas, +9 MB matplotlib). Change a version only in `codelab.js`, then re-run both labs' model answers headlessly. Markup: `<div class="codelab" id="q1" data-lang="sql\|python" data-setup data-check data-hint data-ok>starting code</div>` → textarea editor with line numbers (Tab indents, Shift+Tab dedents, Enter keeps the indent and adds one after `:` in Python, Ctrl/⌘+Enter runs, Esc leaves), Run, output (SQL: a table scrolling inside its box, row count, time; Python: stdout, stderr, the last expression — a DataFrame as its HTML table — and every matplotlib figure as a PNG; `Agg` is forced, figures are closed after each run). `data-setup`: SQL text or the id of a `<script type="text/sql">`; any quoted `*.csv/parquet/json` in it is fetched and registered as a buffer (no HTTP range requests needed), run once per page. For Python, setup code (or a `<script type="text/python">` id) runs in the block's own fresh namespace. `data-check` JSON: `{"rows":[…],"ordered":bool,"tol":n}` (names ignored, numbers within tol, text case-blind; messages for row count, column count, wrong order, first wrong cell) · `{"vars":{"x":[v,tol],"xs":[[…],tol]}}` · `{"py":"<code or script id>"}` whose last expression is True or the message · `{"fn":"globalName"}`. Code saved per page and block (`codelab:<path>:<id>`), "Reset the code"; solved blocks remembered (`codelab_ok:…`) and announced as `codelab:solved`; `CodeLab.solved()`, `CodeLab.run(id, code)` (tests), `CodeLab.sql(q)`. Python runs on the main thread (an endless loop freezes the tab). FR strings when `<html lang="fr">`. CSS injected, light by default, dark under `html[data-theme=dark]`. **Notebook mode (19 Nov 2026)**: blocks with the same `data-ns` share ONE Python namespace (a variable made in one block exists in the next), the setup runs once, and running a block first re-runs, silently, the earlier blocks of that name not yet run in this visit (so a reload loses nothing; `data-step` names a block in the error shown when an earlier one fails); `CodeLab.get(ns, name)` and `CodeLab.code(id)` read a variable and an editor; scikit-learn (1.8.0 in this Pyodide), scipy and joblib load when imported; a block mounted inside a hidden screen is re-sized when it comes into view. A Python error caused by a `...` left in the code (the gap a student must fill; message contains "ellipsis") is preceded by a sentence saying to replace the three dots with their code (FR/EN, 16 Dec 2026). Used by `GBS/business-intelligence/sql-lab.html`, `GBS/financial-modelling/python-lab.html` `UMEF/ia-production/journee1.html` (the whole morning: students write a fraud model in the page) and GEN 110 séance 8 (`UMEF/gen110/_build/seance8.tpl.html`, nine blocks beside the widgets, 8 Dec 2026); nothing is written to the database |
| `coursemenu.js` | **The course menu on the left (16 Nov 2026)** — Jan Erik: "add a course menu on the left side of all pages for this course". A course opts in with `menu: {on, sessions:[{n, date, title, href?, exam?}], tools:[{href, label}]}` in courses.json (first: `escwa`; ⚠ its sessions MIRROR the hub's `TERM` array — change a date or title in both). `track.js` loads it on every page with `<body data-course>`. ≥ 900 px (1100 until 17 Nov 2026): a fixed 250 px column in the theme's `accent` (the page gets `padding-left`; « folds it to a 46 px rail, `jem_cmenu` per device; the tutor and pagewatch buttons move right of it); narrower: "☰ Course" in the blue bar opens it over the page. Course home; every session with its date (published = link, current page highlighted, the next one tagged "next", exams tagged, the rest "not online yet"); the tool pages; shortcuts to Join the class room / Ask the course tutor / Message the instructor when those exist on the page. `demos.html`, `lab.html` and `code-anatomy.html` got `data-course="escwa"` for it (so they also get the online-class buttons and the tutor); `reflections.html` (instructor) did not. ⚠ `meet.js`'s bar host now always wraps (`flex-wrap:wrap`) so a full bar never scrolls sideways **Second course: `fl3` (17 Nov 2026)** — its sessions MIRROR the hub's `SEANCES` array; the tools are the EEA and exam anchors of the hub and `jeopardy.html`. For it the menu learned two things: a bright accent too close to the menu colour (Kalaidos `#0096C7` on `#007A87`) is mixed toward white until it reads at 4.5 : 1, and on a LIGHT bar (Kalaidos' white `.topbar`) the ☰ button takes the course colour and sits inside `.topbar-inner`. **Parts of the session (17 Nov 2026)** — Jan Erik: "the menu must be visible in all séances … also in all parts": on a screen-engine page (global `SECTIONS` [{id,num,name}] + `show(id)` + `#home`, i.e. bloc.js) the current session's entry is followed by « Plan de la séance » and each part; a click calls `show(id)`, and `window.show` is wrapped so the open part stays highlighted. The folded rail's » button is centred. **Third course: `mpm503` (5 Dec 2026)**, with `menu.fold:"icon"` — Jan Erik: "if closed, do not colour the left bar, just show the menu icon on top": folded on a wide screen the menu leaves no rail at all (`body.jcm-icon.jcm-rail`), the ☰ button (icon only, no word) stays in the course's top bar and reopens it; every other course keeps its 46 px rail. A session `n` that is not a number is printed as it is (mpm503's exam is `"Ex"`). Its sessions MIRROR the hub's `DAYS` array |
| `period.js` | **is a course running now?** (27 Oct 2026) — `CoursePeriod.decorate(c)` from `courses.json` (`period {start,end}`, else `schedule.dates`, else weekly from `schedule.first` × `sessions`): **now** = 7 days before the first session to 14 after the last → ring + "● Running now · next session …"; **soon** = starts within 30 days → "Starts …"; later (30+ days ahead) → "Starts …", not greyed; ended / evergreen → greyed (`.is-idle`, restored on hover); a live course with no dates is left as it is. Injects its own CSS. Used by the five school landing pages and `/admin/`. A course without `schedule` needs a `period` or it never highlights — `umef407` has none |
| `theme.js` | light / dark, one switch per device. **Loaded in `<head>`, not deferred** — it sets `data-theme` before first paint, or the page flashes white. Opt-in, one `<script>` per page; only `HEG/statistics` uses it today |
| `lesson.css` | the 128 layout rules every `weekN.html` shares |
| `homework.css` | the 70 rules every `weekN-homework.html` shares |
| `themes/*.css` | colour variables only — `sumas`, `ideas`, `umef`, `navy` |
| `strict.css` | **one look for every course page (18 Dec 2026).** Jan Erik, pointing at chat.html: "change the style of the whole site to be like this — however keep the dark mode and keep the logos of the schools", then "roll out to other courses school by school". One line, `<link rel="stylesheet" href="/shared/strict.css">`, LAST before `</head>` (after the course CSS and the page's own `<style>`), on every course page of HEG, SUMAS, UMEF, GBS, Kalaidos, ESM and the root (~450 pages) and in the generators (gen110 `_build/*.tpl.html`, both HEG `scaffold.py`, the `exam_cards`/`mock_exam` templates). It re-points the school themes' shared tokens to the admin palette (navy `#1F3A5F`, greys, white cards, hairlines; dark values only under `html[data-theme=dark]`, inside `@media screen`, so a course with `theme.js` keeps its switch and print stays light), Helvetica everywhere (the serif names Georgia, Times, Palatino… are re-declared as `@font-face` pointing at Helvetica, so ~260 pages' Georgia headings follow without listing classes), 4 px corners and no shadow on every element except round things (dots, rings, radios, `50%`), a WHITE top bar, `--accent-bright` a light blue because the themes use it for text on dark panels, white text on an accent fill (GBS's old gold buttons, listed by selector), meet.js's buttons in the site style, and white logotypes (GBS, IIG, ESM white) on a small navy plate. ⚠ **Not loaded on**: slide decks, `-tv` screens, Jeopardy/millionaire/quiz-screen/gauntlet-host game boards, `/live/` SEO pages, admin stubs, redirects. **20 Dec 2026** (Jan Erik: "this main landing page must also be converted to the new style … ALL courses (also the archived)"): the ROOT `index.html` had loaded the file with no effect, because it has its own token names; its `:root` now holds the strict palette (light page, white cards, navy accent, 4 px) and its gradients, blur and shadow are gone. `demo/course/*`, `demo/index.html`, `demo/exam.html` and `privacy.html` load the file (`demo/index.html` keeps its dark green presentation frame, written in literals). **`Kalaidos/digital banking`** (23 files, the three Jeopardy boards excluded) was converted by rewriting every literal colour (dark navy → light greys and white, light text → ink, gold and blue → navy, pastel text → a dark tone of the same hue; script kept outside the repo); there strict.css is loaded BEFORE the page's own `<style>`, because those pages use token names (`--navy-deep`, `--white`, `--card`, `--green`) that strict.css would overwrite, and a `<style id="db-flat">` makes the page background flat. A new page in that folder is written in the light colours directly. **A new course page loads it** like any other shared file. Course colours that pages write as literals (badges, E1410's red button, ESM's orange) are not converted. `login.js` (the sign-in box and pill) and `coursemenu.js` (the left menu) carry the same palette themselves, in every course |

**`lesson.css` and `homework.css` must never be merged.** The two archetypes give the
same selectors different values (`body` line-height 1.65 vs 1.6, `h1` 44px vs 38px,
`.wrap` padding 20px vs 18px). Combining them makes one silently overwrite the other —
this was caught by a computed-style diff, not by eye.

Themes expose two naming layers: neutral names (`--accent`, `--surface`, `--ink`) are
the API for new work; legacy names (`--green`, `--sand`) alias onto them because the
existing pages and the shared stylesheets still reference those. Don't write new rules
against the legacy names.

### Dark mode — `/shared/theme.js` and the rules that make it safe

`HEG/statistics` runs light or dark from one switch in the top bar (`jem_theme`,
site-wide, default = the operating system's setting). `theme.js` resolves *auto*
itself and writes `data-theme="light|dark"` on `<html>`; the CSS therefore needs
**one** palette block rather than a `[data-theme]` block plus a matching media
query that would drift from it. With JavaScript off every page is light, which is
what it was before.

Four rules, each of which was learned by breaking something:

- **A dark value is a NEW token; a light value is never edited.** Every use
  passes its own light colour as the `var()` fallback — `var(--wash,#E5E9EF)` —
  and the token exists only in the dark block. Daylight then cannot change, by
  construction. The first pass did the opposite (tokenise the literal, define
  the token in both themes) and quietly moved the tools' page background from
  `#F6F7F7` to white — 55% of the pixels on `practice.html`.
- ⚠ **A colour that carries white text is a SURFACE, not a text colour.**
  `--navy` is what an `h2` is set in, so on a dark page it becomes pale blue —
  and every navy *panel* (`.lect-btn`, the plan's table headers, `.ex-inst`,
  the speaker-note strip, which used `--ink` the same way) turned into white
  text on pale blue. `--navy-surface` / `--navy-surface-deep` / `--ink-surface`
  stay dark in both themes and are what those rules use. Their light values are
  exactly what they replaced.
- **Pale washes invert, they do not darken.** `--accent-pale` is `#FFF0EF` by
  day and `#3A1B18` by night. Darkened instead, every accent block turns muddy
  grey and the page stops having an accent.
- **HEG red is not readable as text on dark.** `#CC0000` measures about 3.4:1
  on `#161B21`. `--accent` lightens to `#FF5A4E` (~6.4:1) for text and rules;
  `--accent-fill` keeps the brand red for large fills.

Three things deliberately do **not** follow the reader's theme:

- **The projected deck.** `#lect.dkbg .lect-stage` is written in literal brand
  navy: what the room sees must not depend on whose laptop is plugged in.
- **Print.** `@media print` restores the whole light palette, and `theme.js`
  also flips the attribute around `beforeprint`/`afterprint` so that **charts**
  repaint — CSS cannot reach a colour already drawn into an SVG.
- **Every other course.** They never load `theme.js`, so `data-theme` is never
  set and every `var(--x, <literal>)` falls back to the literal.

**Charts are the part CSS cannot do.** An SVG or canvas attribute does not
follow a variable, so `week1`/`week2` build their `C` palette from `--viz-*`
tokens and, on the `course-theme` event, **remap the colours already in the
DOM** rather than calling `draw()` again — most of those widgets resample or
refit inside `draw()`, and switching theme must not deal the reader a new hand
of data. `sampling-sim` redraws instead, because its two draws are idempotent.

**Testing it means looking at it.** `--force-dark-mode` makes headless Chrome
report `prefers-color-scheme: dark`, so the whole course can be screenshotted
in both themes; and a light-mode screenshot diffed against `git archive HEAD`
is what proves daylight did not move. That diff is the test that matters — the
toggle button, and a 3px taller bar on the tool pages, are the only differences
that should survive it.

### Wiring a page into it

The page declares what it is; the shared scripts read that. No per-course JS copies.

```html
<body data-course="omba401" data-module="w3">
  ...
  <script src="/shared/config.js"></script>
  <script src="/shared/progress.js" defer></script>
  <script src="/shared/announce.js" defer></script>
  <script src="/track.js" defer></script>
```

Then once the DOM is ready:

```js
StatsTrack.init({ module: 'w3', title: 'Week 3 · Probability', total: 6 });
StatsTrack.complete('s3');     // mark a section done
StatsTrack.setScore(6, 8);     // quiz / homework pages
```

## 4. Anatomy of a course folder

```
<course>/
  index.html          course home — the map of the course
  week1.html …        one lesson page per week/session
  week1-homework.html paired homework, where the course has one
  admin.html          thin redirect → /shared/admin2.html?course=<id>
  _private/           NEVER COMMITTED — answer keys, question banks, run sheets
```

The dashboard's columns come from the course's `modules` array in courses.json — that
array *is* the dashboard. Adding a week means adding a module entry there, not editing
an admin page.

Cohort courses also carry: `glossary.html` or `notation.html` (a reference page that
**grows every week** — updating it is part of shipping a week), and a logo image.

### Per-course notes — one `CLAUDE.md` per course folder

Each course's history, decisions and traps now live next to its pages (split 23 Oct 2026, the root file had grown past 2,700 lines). Claude Code loads a folder's `CLAUDE.md` when working there; read it before editing that course.

- `HEG/statistics/CLAUDE.md` — HEG · Applied Statistics
- `SUMAS/mba401/CLAUDE.md` — SUMAS · MBA401
- `SUMAS/mba406/CLAUDE.md` — SUMAS · MBA406
- `SUMAS/wind/CLAUDE.md` — SUMAS · MA/MBA500 Capstone (wind)
- `SUMAS/omba500/CLAUDE.md` — SUMAS · OMBA500 Capstone
- `SUMAS/capstone-ba/CLAUDE.md` — SUMAS · Capstone Bachelors
- `SUMAS/green-ai/CLAUDE.md` — SUMAS · CrS Green AI (Year 2 project)
- `SUMAS/omba408/CLAUDE.md` — SUMAS · OMBA408 Managerial Accounting (Online MAM/MBA, 11 Jan – 22 Mar 2027, on the platform)
- `GBS/CLAUDE.md` — GBS · school-wide
- `GBS/business-intelligence/CLAUDE.md` — GBS · Business Intelligence
- `GBS/financial-modelling/CLAUDE.md` — GBS · Finance Modelling
- `GBS/creator-economy/CLAUDE.md` — GBS · Creator Economy
- `GBS/enterprise-security/CLAUDE.md` — GBS · Enterprise Security
- `UMEF/gen110/CLAUDE.md` — UMEF · GEN 110
- `HEG/quantitative-methods/CLAUDE.md` — HEG · Quantitative Methods I
- `Kalaidos/flc/CLAUDE.md` — Kalaidos · Financial Leadership & Controlling
- `Kalaidos/fl3/CLAUDE.md` — Kalaidos · Financial Leadership III
- `UMEF/ideas-e1410/CLAUDE.md` — UMEF · E1410
- `UMEF/seminaire-ia/CLAUDE.md` — UMEF · Séminaire « Programmer avec une IA » (27 Oct 2026, one-off)
- `UMEF/ia-production/CLAUDE.md` — UMEF · MIA 506 Déploiement et pilotage des systèmes d’IA en production (from 20 Nov 2026)
- `UMEF/gestion-agile/CLAUDE.md` — UMEF · MPM 503 Gestion de projet agile et méthodes hybrides (from 28 Nov 2026)
- Courses without a file (OMBA401, OMBAFR455, UMEF407, MFB 545, the open hubs) are documented in the memory notes and in comments at the top of their pages.

## 5. Data model

One Firebase Realtime DB, one top-level key per course namespace:

```
<ns>/
  _announce/            { on, text, ts }          instructor → students
  _roster/<sid>/        { name, pass, ts }        pass = the 6-digit course code
  _quizmeta/<moduleId>/ { title, ts, qs[] }       question text, for cohort stats
  _chat/<tid>/
    meta/               { kind, title, ro, members, ts }   instructor-written
    msgs/<pushId>/      { by:'i'|'s', sid, name, txt, ts }
  <sid>/
    name, sid, createdAt, updatedAt
    mod/<moduleId>/
      title, total, secs, score, firstSeen, updatedAt
      done/<sectionId>: true
      quiz/q<i>:        { p: pickedIndex, c: 1|0, ts }
    work/<fieldId>/     { v, label, mod, ts }     workbook answers
    chats/<tid>/        { t, k, ro, ts }          the student's index of group threads
analytics/<YYYY-MM-DD>/<id>   pageviews from track.js (coarse geo only, never raw IP)
```

### Cross-device login

[shared/login.js](shared/login.js) gives each student a name plus a six-digit code, so
progress follows them from laptop to phone instead of being trapped in one browser's
localStorage. Signing in **pulls remote progress and merges it into localStorage**
(union of completed sections, max of time spent, remote fills empty scores and workbook
fields), then hands identity to `StatsTrack`, which pushes the merged result back. Neither
device's work is lost and it does not matter which one is ahead.

The storage shape is deliberately identical to the one E1410's `join.html` already
used — `<key>_auth = {sid, name, pass}` and `_roster/<sid> = {name, pass, ts}` — so that
course's existing roster kept working with no migration.

⚠ **A refused write must not look like a registration.** `fetch` does not
reject on 401, so until Sept 2026 a namespace whose rules were never
published (mba401) let students "register": they were shown a code, their
device saved it, and nothing reached the database — so they never appeared
on the dashboard. `submit()` now checks every response and says so, and
`healRoster()` on boot writes a missing `_roster/<sid>` from the device's
saved identity (create-once, so it can only fill a gap). **A new course's
rules block must be published before its link goes to students.**

Turn it on for a course by setting `login:true` in [shared/config.js](shared/config.js)
and loading `login.js` **before** `progress.js`. When it is on, `login.js` owns the
identity pill and `progress.js` deliberately does not draw its own.

**Subgroups are an opt-in on this file.** A course whose `config.js` entry
carries `groups: [{id,label,…}]` is one cohort taught in two rooms: `login.js`
then makes a first-time student choose, and writes `grp` to their node and their
roster record. Every branch short-circuits on an empty list, so no other course
changes. The list is ordered and **the first entry is the default** — that is
what makes a cohort that registered before a split land in group 1 with no
migration. Read it with `CourseLogin.group()`. Only `HEG/statistics` uses it
today; see its section for what the split means for presence.

`sid` is the slugified name (`jan-erik-meidell`). Progress is **always** written to
`localStorage` first, named or not — so when a student finally identifies themselves,
everything already done on that device is backfilled to the DB. Do not break that.

**One school, one sign-in (8 Oct 2026).** A student who is signed in to one
course is signed in to every other course of the **same school folder**
(HEG, SUMAS, UMEF, GBS) with the same name and the same six-digit code, without
being asked again — Jan Erik: "if a student logged in to one course (same
folder, same name) then the login is automatic for other courses in that
folder". `config.js` now carries `school` on every course (the first segment
of `dir` in courses.json — keep the two in step) and exposes
`CourseConfig.siblings(id)`. On a page with no identity of its own,
`login.js`'s `adoptFromSibling()` looks at the siblings' saved
`<key>_auth` (newest `ts` first — `saveAuth` stamps one now) and carries the
sid, name and code across: if this course's roster has no such sid it
**registers them silently** with the same code (the same five writes as a
registration, every response checked); if it has the sid with the same code it
**signs them in silently** and merges; a toast says which course the identity
came from. Nothing is a cookie — `localStorage` is one origin for the whole
site, so reading another course's key is all it takes. Three deliberate
fall-backs to the ordinary prompt: a course with **subgroups** (the room is
the student's to choose, so the prompt opens with the name filled in); a
roster that already holds the sid with a **different code** (a namesake, or a
student who registered twice — the "I have a code" tab opens, name filled,
and says why); and a **refused** read or write (rules not deployed). Different
schools never share: an HEG identity does nothing on a SUMAS page. Probed
headlessly in eight scenarios with a stubbed database (new · same code ·
different code · subgroups · no sibling · rules refused · writes refused ·
other school).

### Messages — [shared/chat.js](shared/chat.js) + [shared/chat.html](shared/chat.html)

A course page gets a message panel by adding one script tag after `config.js`:

```html
<script src="/shared/config.js" defer></script>
<script src="/shared/chat.js"   defer></script>
```

That is the whole opt-in — namespace, colours and language come from `config.js`, so
the same file serves every course. E1410's `index.html` is the first page wired up.
The instructor's end is `/shared/chat.html?course=<id>`, linked from all three
dashboards, and `admin2.html`'s student drawer deep-links straight to that student's
thread (`chat.html?course=e1410&t=dm-<sid>`).

Five kinds of thread, and the id prefix says which:

| `tid` | Who is in it | Who can create it |
|---|---|---|
| `dm-<sid>` | the instructor and that one student | either, implicitly |
| `all` | the whole cohort | instructor |
| `g-<slug>` | a group the instructor assembled | instructor |
| `p-<a>--<b>` | two students — the two sids **sorted**, so either side derives the same id | either student |
| `sg-<id>` | a group the students made themselves | any student |

**Starting a conversation is one screen, and it is always reachable.** The
`＋ New` button in the panel header opens the class as a checkbox list, with the
instructor as a row above it: tick one classmate and the button reads *Message
Bo Tran*, tick several and it asks for a group name. An earlier version put this
two taps down **and hid the entrance entirely when the directory was empty** —
which is precisely when a student is first hunting for it. The list, the search
box and the section heading now render whether or not anyone is in them; an
empty class explains itself rather than disappearing.

**The class directory fills itself.** Students cannot list `_roster` — it holds
the six-digit sign-in codes — so messaging a classmate needs a separate list.
`_chat/_people` is `{<sid>:{n:name}}`, names and nothing else, and **each student
writes their own entry** the first time they open the panel. The rules let a
client write one entry with one string field, so the worst it can carry is a
name. The `Class list · N` button in `chat.html` is a convenience that seeds the
whole roster at once, so a classmate who has not opened their messages yet is
still reachable — it is not an on/off switch, and there is no way to switch peer
messaging off short of editing `chat.js`.

Peer and student-group threads write into the *other* student's node
(`<ns>/<their sid>/chats/<tid>`), because neither side can list `_chat` to find
a thread they were added to. The `$sid` rule already allows that write; it is the
same door progress writes go through.

**The instructor does not see student-to-student threads.** `p-` and `sg-`
threads are filtered out of `chat.html`'s inbox, and the student panel's standing
line names *who is in the thread* ("your instructor is not in this thread")
rather than making a promise about privacy.

Be exact about what that is: **a decision not to look, not a technical
guarantee.** The instructor's token reads the whole namespace and no UI choice
changes that. The `🙈 Student threads` toggle in the header exists precisely
because pretending otherwise would be worse — if a student reports something,
there has to be a way in, and it should be a deliberate click rather than a
detour through the Firebase console. Do not "tidy up" by removing the toggle,
and do not add copy claiming student threads are private.

**A student never lists `_chat`** — the rules do not allow it, so nobody can download
the cohort's conversations in one request. `dm-<their own sid>` and `all` are implicit,
and the *groups* they were added to are discovered from `<ns>/<sid>/chats/<tid>`, an
index the instructor writes into the student's own node. That is why creating a group
writes in two places, and why removing one sets `off:true` rather than deleting (the
`$sid` rule refuses a write that removes data).

`meta.ro` makes a thread announcements-only: students read it, the composer is hidden
and `send()` refuses. It is a *client-side* flag — see below for what is actually
enforced.

Both ends poll REST (no Firebase SDK on student pages, per §6): the open thread every
6s, the rest every 30s for the unread badge, paused while the tab is hidden.

### Presence and receipts

Two extra nodes, both deliberately cheap and both **1:1 only** — a single tick on
a group thread would be a lie about who has read what.

| Node | Written by | Means |
|---|---|---|
| `_chat/_presence/<sid>` | whoever has the panel open, every 20s | `{t, at}` — last heartbeat and which thread they are looking at |
| `_chat/<tid>/rcpt/<sid>` | the reader | `{d, r}` — newest ts fetched, newest ts actually displayed |

The heartbeat runs **only while the panel is open** and goes stale after 45s,
because the dot means "they are here now". A green ring means they are in *this*
thread; a plain dot means online elsewhere; otherwise "last seen 5m ago".
Ticks are ✓ sent · ✓✓ delivered · ✓✓ blue read, drawn from the *other* party's
receipt. The instructor's sid in both nodes is `i`, and `chat.html` writes them
too — without that, a DM with the instructor would never move past one tick.

**`chat.html` has no password box.** It opens only on a device where a dashboard
has already been unlocked (`AdminGate.isUnlocked()`); otherwise it renders a dead
end pointing at the dashboard. A student handed the link therefore has nothing to
type into. That is a UI lock on a localStorage flag, not authentication — what
actually keeps them out is the database: reading `_chat` whole needs the Google
token, and `by:'i'` is refused without it. Do not "helpfully" re-add
`AdminGate.mount()` here.

The chat is on **every** E1410 student page, not just the home page — 32 of them.
A page joins by carrying `data-course` on `<body>` plus `config.js` and `chat.js`
before `/track.js`; nothing else.

**Since 8 Oct 2026 it is on every student page of every live course that has a
namespace** — Jan Erik: "messages are sent to me in any of all the courses".
That added 62 pages: all of OMBA401, OMBAFR455 and UMEF407 (which had never
carried it), and the tool and reference pages of HEG/statistics and
SUMAS/mba401 (`practice`, `exam-cards`, the simulators, `teaching-plan`,
`notation`/`glossary`), which got `data-course` on `<body>` and `config.js`
where they lacked them. Deliberately left out: `admin.html` and other redirect
stubs, the gated `followup.html` pages, `week1-slides.html`, and the public
showcase pages. Evergreen courses with `ns:null` store nothing and cannot
carry a chat. Messages arrive in `/shared/chat.html?course=<id>` (linked
from every dashboard).

**The email alert (8 Oct 2026).** There is no server, so the alert is a
**Google Apps Script web app** deployed under Jan Erik's own account — the
script and the five deployment steps are on `/shared/site.html`, and the
script is the only thing that knows the destination address. `chat.js`
reads **`_site/notify = {on, url, ts}`** (ROOT of the database, not under
a course; world-readable, instructor-write, its own rules block) once per
page, and after a student message has been **stored** it POSTs a copy —
course, thread, name, text, a link to the thread in `chat.html` — to that
URL with `mode:'no-cors'` and a text/plain body, which is what gets a
cross-origin POST into Apps Script without a preflight. Best-effort by
design: the message is already in the database; the email is an extra.
Only threads the instructor is in (`dm-`, `all`, `g-`) — never `p-` or
`sg-`. The script rate-limits itself to 40 mails an hour. The switch,
the URL field and a "send a test email" button are on `site.html`;
switching off is a database write, so it needs the signed-in account,
not just the gate. ⚠ **Two deployments are needed before any of this
works**: the `_site` rules block (`firebase-database-rules.json`) and the
Apps Script itself; until the rules are deployed `site.html` says so and
`chat.js` simply reads `null` and sends nothing. The launcher stays bottom-right and steps up to
`bottom:62px` when `login.js` has drawn its pill there.

### Rules — [firebase-database-rules.json](firebase-database-rules.json)

⚠️ **This file is a copy. Editing it changes nothing until you deploy it** — paste it
into Firebase Console → Realtime Database → Rules → Publish (or `firebase deploy
--only database`). Everything below describes what this file *would* enforce, not
what the database does today.

✅ **Deployed 8 Sep 2026.** The live rules now match this file. Verified by
anonymous REST probe on all five course namespaces:

| Path | Anonymous | Why |
|---|---|---|
| `<ns>` (the whole cohort) | **401** | enumeration is the thing to stop |
| `<ns>/<sid>` | 200 | a device must fetch its own progress with no login |
| `<ns>/_announce`, `_quizmeta/$mod`, `_roster/$sid`, `_chat/$tid` | 200 | the student runtime reads these |
| `statistics/_release/$mod`, `statistics/_presence/$session` | 200 | solution release · the presence window |
| `statistics/_presence_now` | 200 | which window is open — carries no sids, and it is the only way a student can discover the session to mark |
| `statistics/_presence` (the node itself) | **401** | deliberate — it would hand out the cohort's sid list in one request, and a sid is what makes `<ns>/<sid>` guessable. `StatsPresence.mine()` therefore reads **one session at a time**; do not "optimise" it into a single read. |
| writing `_presence/$session` (open/close), `_release/…` | **401** | instructor token only |
| writing `_presence/$session/marks/$sid` | 401 unless that session is **open** | a student marks themselves once, only inside the window, and can never remove a mark |
| writing `<ns>/<sid>`, `analytics/$day/$hit` | 200 | progress and pageviews still record with no login |
| **deleting** anything under `<ns>/<sid>` | **401** | a write must leave data behind, so nobody can wipe a student |

**Consequence worth knowing:** every dashboard now requires the 🔑 Google
sign-in, because the root read it starts with is refused. That was always the
design (the dashboard falls through to a sign-in), but before the deploy the
anonymous read happened to succeed, so the button was never needed.

What the current version enforces, and why it changed:What the current version enforces, and why it changed:

| | Before | Now |
|---|---|---|
| Listing the cohort | anyone could `GET /omba401.json` and download every student | instructor sign-in only |
| Writing | anyone could `PUT` anything, including `null` over the whole course | a write must leave the node existing, so no one can wipe a student or a course |
| Announcements | anyone could post a banner to every student page | public read, instructor-only write |
| Roster codes | n/a | create-once — a code cannot be overwritten, so nobody can hijack another student's login |
| Analytics | anyone could overwrite past hits | create-only, instructor read |
| Messages | n/a | `_chat` is not listable; a thread's `meta` is instructor-only; a message is create-once, capped at 2000 chars, and `by:'i'` is refused without the instructor's token |

**Residual risk, stated plainly:** `<ns>/<sid>` is still world-readable, because an
unauthenticated student device has to be able to fetch its own progress for cross-device
sync, and the database cannot tell one anonymous caller from another. `sid` is a
slugified name, so someone who guesses a classmate's name can read that classmate's node
(including workbook answers). They cannot enumerate the cohort, and they cannot write to
it. Closing this properly needs real student authentication — that is a separate project,
not a rules tweak.

The chat sits inside that same boundary and adds one guarantee and two gaps. The
guarantee is real: **nobody can post as the instructor**, because `by:'i'` only
validates against a signed-in `janerik.meidell@gmail.com` token, and nobody can edit or
delete someone else's message — only the instructor can, which is what makes moderation
possible. The gaps are that a student who guesses a classmate's `sid` can read
`_chat/dm-<sid>` the same way they could already read that classmate's workbook, and
that a student could post to a group thread they were never added to, or under another
name. Announcements-only (`ro`) is a UI flag for the same reason. So: chat is a
convenience for coursework, not a confidential channel. The student-facing copy is
worded to match — a DM is "between you and your instructor, not the rest of the class",
never "private" — and grades, codes and anything else that must stay secret do not go
through it.

Because reads are now instructor-only, **the dashboard needs Google sign-in** (the 🔑
button). The password gate is the UI lock; the sign-in is what the database actually
trusts. The two are not the same thing and one cannot replace the other.

## 6. Conventions that matter

- **Absolute paths for shared assets** (`/shared/…`, `/track.js`), relative for
  course-local ones. The `digital banking` folder has a space in it — always URL-encode
  it as `Kalaidos/digital%20banking` in hrefs.
- **A course folder may be nested one level under a school** (`HEG/statistics`,
  `SUMAS/omba401`, `Kalaidos/digital banking`, `UMEF/umef407`). `dir` is the
  path from the web root, so `encodeURI(COURSE.dir)` still builds the right link —
  it leaves `/` alone. A page inside a nested course reaches the root catalogue with
  `../../index.html`, not `../index.html`.
- ⚠ **Eight courses moved under their school folder in Sept 2026** — `omba401`,
  `ombafr455` and `wind` into `SUMAS/`, `umef407` into `UMEF/`, `macro` into the
  new `ESM/`, and `blockchain`, `fintech` and `foresight` into the new `GBS/` —
  and the old root folders were deleted outright, with no redirect stub. So
  **every LMS link, QR code and student bookmark pointing at the old root paths
  now 404s** until the links are updated in the LMS by hand. `ns` and `keyPrefix`
  were **not** touched, so no student's saved progress moved.
- ⚠ **`ideas-e1410` moved to `UMEF/ideas-e1410` in Sept 2026.** `ns` and
  `keyPrefix` were **not** touched, so no student's progress moved. What the
  move did touch, and what any future course move must touch too:
  every page in the folder carries an **absolute** `<base href="/UMEF/ideas-e1410/">`
  (36 of them) — miss those and every relative link, script and image on every
  page breaks silently; `courses.json`'s `dir`, `home`, all 18 module `href`s
  and `project.compile`; and the printed URLs in `teaching-plan.html`, which are
  the ones students actually type. The `school` field stayed `IDEAS` after the
  move until 15 Oct 2026, when it became `SWISS UMEF` (Jan Erik: E1410 belongs
  to UMEF) — it now shows on `/UMEF/index.html` as a UMEF course; sign-in was
  already shared with the UMEF courses through `config.js`. As with the eight courses above there
  is no redirect stub, so `janerikmeidell.com/ideas-e1410` and the `qr-e1410.png`
  QR code now 404; the LMS links and that QR must be regenerated by hand.
- ⚠ **`sustainable-finance` was deleted in Sept 2026**, folder and registry entry
  both — so the archived-course machinery below now has **no live example** in
  this repo, and the 2025 edition's old links 404 rather than landing on the
  banner pointing at OMBAFR455.
- **Theme via CSS variables.** A page's `<style>` should contain layout that is genuinely
  unique to it. Shared layout belongs in `/shared/lesson.css` or `/shared/homework.css`;
  colours belong in `/shared/themes/<theme>.css`. A new week page links a theme plus its
  archetype stylesheet and adds only what is its own — never paste a `:root` palette or
  the standard chrome into it again.
- **Every page gets `/track.js`.** It is best-effort and fails silently.
  ⚠ Since 22 Oct 2026 it also **makes the top-left school logo a link to
  the school's landing page** (`/GBS/`, `/SUMAS/`, `/UMEF/`, `/Kalaidos/`, `/HEG/` — the first
  path segment; HEG's since 26 Oct 2026). It looks for
  `.topbar picture/img.brand/img.logo`, then `nav.nav` (the open hubs),
  `header`, and finally any `img[src*=logo]` in the top 220 px (the SUMAS
  hubs with the logo in the hero); a logo already inside a link is
  skipped. Lives in track.js because it is the one script every course
  page loads — no page was edited.
- **Kalaidos pages wear Kalaidos' own look (25 Oct 2026).** Jan Erik: "use
  that style for the classes for kalaidos", pointing at kalaidos-fh.ch.
  `/Kalaidos/kalaidos.css` holds it (Barlow + Lora, teal bands #3393A1 /
  #C1D8DB, square cards with a dark left strip, dark footer under a teal
  wedge), scoped by body class: `kal-land` (`/Kalaidos/index.html`, the school
  landing page, registry-driven like the other three), `kal-hub` (a course
  hub), `kal-bloc` (flc.css session pages). The fonts are SELF-HOSTED in
  `/Kalaidos/fonts/` (SIL OFL, licences beside them) — the no-external-fonts
  rule below still holds. `Kalaidos/digital banking` (evergreen, its own
  bespoke design) has NOT been restyled. ⚠ **The school's look was DROPPED
  on 7 Nov 2026** (Jan Erik: "I really do not like this style. keep the
  colours, but use the rest from the HEG style"). No page loads
  `/Kalaidos/kalaidos.css` any more (kept with its fonts, unused): the
  Kalaidos pages are **the HEG pages in teal** — `/Kalaidos/index.html` is
  `/HEG/index.html`'s CSS and card markup with `kalaidos-full.css`, the hubs
  are the HEG hub (sans 800 headings, `.nav`, `.phase`, rounded `.card`
  grid), the séance/bloc pages run on `fl3.css`/`flc.css`, which are
  `HEG/statistics/stats.css` recoloured (the one Georgia override they had
  was removed). Also from that day: no link to the school's sites, no
  address, no school name in titles; the small logo in the bar is the one
  identity mark.
- **Self-contained pages.** No CDN scripts, no external fonts, no build step. If a page
  needs a library, inline it. ⚠ **Approved exception (15 Nov 2026): the two engines of
  `/shared/codelab.js`** (DuckDB-WASM and Pyodide, jsDelivr, exact versions, loaded on the
  first Run only) — too large to inline. Do not take it as licence for any other CDN. The other exception is the Firebase SDK, which
  `/shared/fb-auth.js` `import()`s *only* once per device, to migrate a session a
  pre-20 Oct 2026 sign-in left in IndexedDB; sign-in and token refresh are REST.
- **French courses are French throughout** — UI strings, error messages, the identity
  modal. Check `lang` in courses.json.
- **Videos:** real runtimes only. Never invent a duration.
- ⚠ **Don't mirror readings; link them.** E1410 used to serve four PDFs from
  `ideas-e1410/readings/`. Three were open-access *Journal of Innovation &
  Knowledge* articles — legal to mirror, but a mirror goes stale, so they are now
  `https://doi.org/…` links to the version of record. The fourth was **Kai-Fu
  Lee's *AI Superpowers*, a commercial book**, publicly downloadable from the web
  root with no licence to redistribute: an `accessGate` is client-side JavaScript
  and cannot protect a static PDF URL. It is gone, replaced by a WorldCat link.
  Verify a DOI against Crossref before putting it on a student page.
- **`robots.txt` names what should not be indexed** — the three instructor views
  and the cohort courses. It is a politeness request, not access control; the
  rules and the gates are what actually restrict anything.

## 7. Secrets

`.gitignore` already excludes these; keep it that way.

- `**/_private/` — answer keys and question banks. This is the one that would actually
  hurt: the repo is the web root, so a committed bank is a downloadable bank.
- `*.source.html` — plaintext sources behind encrypted gates.
- `norvege-2026/` — **moved out of this repo in Sept 2026** to a sibling folder
  (`Documents/Sites/norvege-2026`). It was 225 MB of personal video, 86% of the
  repository, and nothing to do with teaching. The folder is now ignored
  wholesale so a stray copy cannot be committed back. ⚠ Its live pages at
  `janerikmeidell.com/norvege-2026/` go dark on the next push, and the 225 MB is
  still in git history — a clone stays large until the history is rewritten.
- `.env` anywhere.

**Client-side gates are soft gates.** The instructor password is stored as a SHA-256
hash in [shared/admin-gate.js](shared/admin-gate.js), and the course access token in
`ideas-e1410/gate.js` is visible in source. They keep material off the open web; they are
not authentication. Anything that must genuinely stay private (grades, banks) must not be
in the repo at all.

### The instructor gate

⚠ **ONE DOOR: `/admin/`, ONE PASSWORD (23 Oct 2026).** Jan Erik: "only one
central login (for me)", "let me login with a password only as admin".
- **Password only.** Every sign-in box (AdminGate, `FBAuth.form`) is a
  single password field; the account address is fixed in `fb-auth.js`
  (`EMAIL`) and never shown. The password IS the Firebase account's
  password, checked by Firebase. **The old gate password and its
  `PASS_HASH` are gone** — never put a hash of the account password in
  this repo: it is public, and the hash could be cracked offline into
  every cohort's data. `jem_admin_pw` is cleared on load. The password is
  changed on `/admin/` (Account → Change password, `FBAuth.changePassword`
  → `accounts:update`); that signs every OTHER device out. It is never
  written in any file.
- **`/admin/index.html` is the console**: this week's sessions (from
  `courses.json → schedule.dates`, else weekly from `first`/`day`), and per
  school, per course: students (`_roster` shallow), messages waiting (the
  inbox rule), presence window open (`_presence_now`), handed in
  (`_submissions` shallow), and **rules published** — an anonymous GET of
  `<ns>/_rules_probe` answers 200 when the namespace has a deployed block,
  401 when not. Every row links into admin2 / presence / chat / insights /
  board for that course. It reads, it does not replace those pages.
- **No instructor link on any student page.** The "instructor / enseignant"
  footer links and the root catalogue's "Admin" were removed; the course
  `admin.html` stubs stay (bookmarks). `track.js` instead draws **⚙ Admin**
  on any page of a device holding `jem_fb_session` — inside the 👁/🎓 bar
  where `login.js` draws one, alone at the bottom centre elsewhere. The
  school pages' instructor strip is one "⚙ Admin" link.
- The four classroom games that had a read-out PIN (the two macro
  Jeopardy pages, foresight- and negotiation-millionaire) open without it.

⚠ **One instructor login, two hats (23 Oct 2026).** Jan Erik: "a single
and thus a separate login as instructor for all courses … let me be admin
only … let that user have access to all courses as 'student'". The gate
now also accepts the **instructor ACCOUNT's password**
(`presence@janerikmeidell.com`, the account the database trusts and the
Insights app's instructor door uses): typed at any gate it signs the
account in through `fb-auth.js`, and a device holding that session
(`jem_fb_session`) counts as unlocked everywhere — one login for the
dashboards, chat, presence, releases, on every course, site and app. The
old gate password still works as before. On COURSE pages a small bar at
the bottom (drawn by `login.js`, instructor devices only, not in the app)
switches **👁 Instructor / 🎓 Student (hidden)** (`localStorage.jem_view`).
In student view `AdminGate.isUnlocked()` answers false outside `/shared/`,
so every page is exactly the students' page, and `login.js` signs the
device in, in every course, as the hidden student **`_jem`**
(name "Jan Erik Meidell", password `jem-instructor` — public like this
file; it guards a test record, nothing else). `_jem` is invisible by its
leading underscore: admin2, insights, chat.html and board.html skip "_"
keys (chat.html's roster loop too); `anyMarks()` in admin2 and the nine
`presence.js` copies ignores "_" marks, so the hidden student never makes
a session "held"; `chat.js` gives it no panel and lists no "_" classmate;
the three GBS `wall.js` (and so the BI team board) never post it. In
instructor view `login.js` and `progress.js` ignore a saved `_jem`
identity. In the app (code in `Teaching App`, needs a new build), a
signed-in instructor opens every course page as `_jem` via `?jemauth=`,
and the bridge does not register it for push or lock a school to it.
Not hidden yet: gen110's partner picker and capstone-ba's `_teams` — don't
join a team in student view there.
The same bar carries **↺ Reset** (23 Oct 2026, Jan Erik: "a reset button as
admin for whatever I clicked on a course"): it removes every
`localStorage` key under the course prefix except `<key>_auth`, `<key>_lang`
and the reflection draws (`*_refl_draw*`), DELETEs the hidden student's
`mod/`, `work/` and `team/` with the instructor token (else a reload would
merge them back), and reloads. Walls are untouched. Students are never
affected: the bar exists only on an instructor device.

One password, one implementation, remembered per device. `AdminGate.mount({…})` hides a
page until the account is signed in; the session (`jem_fb_session`) is what the next visit,
and every other instructor page, opens on. `AdminGate.lock()` (and Sign out on `/admin/`)
forgets it.

Pages behind it: `/shared/admin2.html` (all course dashboards), `beyond-defi-dashboard`,
`samedi-dashboard`, `samedi-tutorat`, `gauntlet-host`.

**The instructor's own identity on course pages (9 Oct 2026).** Jan Erik: "let me just
have my own login and cookie so that I will not have to login to admin and every course
every time". An unlocked gate now also writes `jem_instructor` (localStorage + a 1-year
`jem_instructor=1` cookie, path `/`); `admin-gate.js` keeps it in step on every page that
loads it, and `lock()` or a changed `PASS_HASH` clears it. On a course page `login.js` and
`progress.js` read it: **no student prompt, no sibling auto-registration**, and the pill is
a faint "Jan Erik Meidell". It unlocks nothing; it only stops a page asking who you are. A
student identity saved on the same device still wins, so testing as a student still works.
The school landing pages (`/GBS/`, `/SUMAS/`) show the dashboard links as faint text under
the footer, and link **neither** to the root catalogue — Jan Erik does not want the
multi-school picture advertised.

**Instructor gates and student PINs are deliberately different passwords.** Several
student-facing pages — the Jeopardy games, the millionaire games, the wind course — have
their own PIN that gets read out in class. Those must *never* be set to the instructor
password: a PIN you tell thirty students is not a password that can also protect the
dashboards. If you rotate the instructor password, only `PASS_HASH` changes.

**Never let a gate double as a real credential.** Two dashboards used to replay their
gate password into `signInWithEmailAndPassword()` and keep it in `localStorage` in
plaintext. They now use a Google popup instead: the gate hides the UI, Google proves who
you are, and no account password is ever typed into a page or stored.

## 8. Working on this repo

- ⚠ **The writing standard is [WRITING.md](WRITING.md)** (Jan Erik, 3–4 Nov 2026:
  "MAKE THE WORDING EXPLICIT"; "a language clear and specific enough, and that
  everywhere"). Eight rules for every student-facing word, loaded at the top
  of this file. The short version is also in memory (`feedback-explicit-wording`).
- **Never retrofit wholesale.** 232 pages of working HTML is an asset. Adopt the shared
  layer in new pages; backport an old page only when you are already editing it.
- **Test by opening the file**, or `python3 -m http.server` from the repo root when a
  page needs absolute `/shared/…` paths to resolve.
- Commit messages in this repo are terse by convention.
- **New weekly lesson for any course → `/new-session <course-folder> <week>`** (skill in
  `.claude/skills/new-session/SKILL.md`). It holds the hybrid session structure; the
  course-specific parameters it needs live in a "Session parameters" block of each
  course's `CLAUDE.md`.

## 8. The Courses app and push notifications (17 Oct 2026)

The site has a native companion: **"Courses"** (iOS + Android, Expo), built in
`~/Documents/Sites/Teaching App` — its own repo, never inside this one; read its
`BRIEF.md` and `README.md`. It is a thin shell: a course list from
`courses.json`, the course itself in a WebView of the **live site**, an inbox,
and real push notifications. The site stays the product; nothing here is
rewritten for the app, and a weekly course edit never touches it.

**What the app adds to the database — push tokens, nothing else:**

```
_site/push/                       {on, url, ts}   the switch and the sender URL (site.html)
_site/push/instructor/<key>       {t, p, ts, v}   Jan Erik's phones — written with the presence@ ID token
<ns>/<sid>/push/<key>             {t, p, ts, v}   a student's phone, under their own node ($sid rule, no change)
<ns>/_push/<sid>/<key>            the same, mirrored so the sender can list a cohort
```

`key` is the inner id of the `ExponentPushToken[…]`. The dashboards never read
`push/`. ⚠ `_site/push` and every course's `_push` are **new rules blocks** in
`firebase-database-rules.json` (added by `Teaching App/scripts/patch-rules.mjs`,
idempotent) — until Jan Erik **publishes** the file, the mirror write returns
401, the app's Settings says "rules not published", and `site.html` says so too.

**The sender** is a Cloudflare Worker, `teaching-push`
(`Teaching App/sender/worker.js`, deployed with `npx wrangler deploy` from that
folder, one secret: `EXPO_ACCESS_TOKEN`). No Firebase credential: it reads the
database anonymously and verifies the instructor's Firebase ID token itself.
Three hooks on this site talk to it, all best-effort and all gated on
`_site/push.on`, which is the one switch (`/shared/site.html` → "Push · the app"):

| Where | After | Calls |
|---|---|---|
| `chat.js` (every student page) | a student message is **stored** | `POST /notify {ns, tid, id}` — open; the worker reads the message back by id, requires `by:'s'` and a fresh `ts`, dedupes, rate-limits, then pushes Jan Erik's phones |
| `chat.html` | a reply is stored | `POST /send {kind:'reply', ns, tid, text}` — Bearer ID token; `dm-` → that student **without the text**, `all` → everyone, `g-` → the members |
| `admin2.html` | an announcement is posted | `POST /send {kind:'announce', ns}` — reads `_announce`, pushes every device under `<ns>/_push` |

`/shared/pushapp.js` is the helper the three instructor pages share
(`cfg`, `post`, `describe`, and `cleanup`, which deletes the dead-token paths
the worker reports — the worker itself cannot delete anything). Student pages
do not load it; `chat.js` has its own inline hook. Never for `p-`/`sg-`
threads, in either direction. `privacy.html` at the web root is what both
stores link to.

### Web Push · the same notifications in a browser (1 Nov 2026)

Jan Erik: "create code asking students to accept notifications on their
devices — so that messages pop up on their screens. Then re-code messages
to send those notifications in addition to the current flow." The app
stays as it is; a **browser** now registers the same way a phone does, and
the sender fans out to both.

- **Student side, `shared/chat.js`.** When the panel opens, a one-line strip
  under its tabs offers *Turn on · Not now* ("not now" = ask again in seven
  days, `<key>_notif_ask`). It appears only when `_site/push` is **on and
  holds a `key`** (the VAPID public key), so a half-configured site never
  nags. *Turn on* loads `/shared/webpush.js`, asks the browser's
  permission, registers `/sw.js` (scope `/`, no fetch handler, caches
  nothing), subscribes, and writes `{e,p,a,ua,ts,v:'web'}` to
  `<ns>/<sid>/webpush/<key>` (always writable) and the mirror
  `<ns>/_webpush/<sid>/<key>` (the new rules block; a refusal is shown,
  never swallowed). On an **iPhone in a Safari tab** the strip instead says
  *Add to Home Screen first* — iOS has Web Push only there — and chat.js
  injects `/shared/app.webmanifest` + `apple-mobile-web-app-capable` so
  the Home-Screen copy opens standalone. A refused permission is never
  asked again. **Independently of any sender**, while a course page is
  open the poll already sees a new message: with permission granted it is
  shown as a system notification (`JEMWebPush.local`, tag per thread)
  unless the student is looking at that thread right now.
- **Instructor side, `shared/site.html` → Push.** *Fetch the key* asks the
  sender for `GET /vapid` and stores it in `_site/push.key`; *Turn on in
  this browser* subscribes the instructor's own browser under
  `_site/webpush/<key>` with the ID token; *Count devices* now reports
  phones and browsers separately.
- **The sender** (`Teaching App/sender/worker.js`) grew a second transport:
  a node with `e/p/a` is a browser and goes straight to its push service,
  signed with the site's VAPID key (RFC 8292) and encrypted per RFC 8291
  (WebCrypto, no dependency; the RFC's Appendix A vector is in
  `test.mjs`). `/notify`, `/send` and `/test` need no change on the pages:
  `cohortDevices` and `instructorDevices` read `_webpush` beside `_push`,
  and a dead subscription (404/410) is reported in `dead` like a dead Expo
  token, so `pushapp.js → cleanup()` deletes it (its `DELETABLE` regex
  knows the new paths). A DM push still carries no text.
- ⚠ **Three deployments before any browser receives anything**: (1) publish
  `firebase-database-rules.json` — `_site/webpush` and a `_webpush` block
  per course were added by hand and by `Teaching App/scripts/patch-rules.mjs`
  (idempotent); (2) in `Teaching App/sender`: `node vapid-keys.mjs --private |
  npx wrangler secret put VAPID_PRIVATE_JWK`, then `npx wrangler deploy`;
  (3) on site.html press *Fetch the key*. Until (3) no student is asked.
  The private key is never written anywhere; a new pair invalidates every
  browser subscription (they re-subscribe when next offered).
- `/assets/icon-192.png` and `icon-512.png` (a JEM monogram) are the
  notification and Home-Screen icons — the first files in `/assets/` that
  belong to no course besides the root og-image.

### The app and the home page, 20 Dec 2026

Jan Erik, six points: the app's logo in the site's look, a signed-out student sent to the web to register, the full
catalogue on the home page, staying signed in, three levels, and a notification he can answer.
- **Root `index.html` → `#schools`**: every course of every school from `/courses.json` (not `demo`), by school, running
  courses first; each row links to the course home. ⚠ This reverses the earlier rule that the root shows only the nine
  open series; `robots.txt` still asks search engines to leave the cohort courses alone. The app's sign-in screen sends a
  student without an account to this page.
- **App (`Teaching App`, build 9, NOT built or published yet)**: icon, splash and notification icon are a white "JEM" on
  navy `#1F3A5F`; the start screen waits for the saved sign-in before deciding anybody is signed out (before, every cold
  start showed the sign-in screen); `src/level.ts` = admin (the site account) · instructor (a platform account that
  teaches a course, `GET /me → teaching`) · student, and only the admin may look at a lower level (Settings → Level);
  `src/notify.ts` = a student's message arrives with **Reply** (a text field in the notification) and **Seen**; closing
  it counts as seen on iOS only (Android does not report a swipe).
- **Sender (`sender/worker.js`, NOT deployed yet)**: the push of a student's message carries `categoryId:
  'student-message'` and `data.ns`, `data.id`, `data.ts`. Until it is deployed the new app shows no buttons.

### Registration open or on request, and the email (20 Dec 2026)

Jan Erik: "remove the open series to everyone. either I in admin 'open' the course for registrations, or if closed then
it sends a notification to the app to admin with accept yes/no w. student name and course. we need their email when
registering from now on", then "they should be able to create their own password for all courses".
- **Root page**: the "9 interactive series, open to everyone" section is gone; `#schools` is the one catalogue. A course
  whose registration is on request carries that tag (anonymous read of `_site/reg`).
- **`_site/reg/<ns>` = `false`** means registration is ON REQUEST; absent = open (the default, so nothing changed for a
  running course). The switch is a button on each course row of `/admin/` ("Registration · open / on request").
- **`login.js`**: the "First time" form asks name, **email** (required) and a password. The address goes to
  `<ns>/_email/<sid>` = `{e, ts}`, which only the instructor reads; it is never in `_roster` (world-readable by sid). A
  refused email write does not block the registration: the address waits on the device (`<key>_email_todo`) and is sent
  again at the next page load. On a course on request the form writes `<ns>/_regreq/<sid>` = `{name, pass, ts, grp?}`
  and NO roster record, keeps `<key>_pending` on the device, and calls the sender's `POST /regreq`. At each page load the
  device looks whether the roster now holds its record (accepted: signed in, a toast says so) or `_regreq/<sid>/st` is
  `'no'` (refused: the prompt says so). Sibling sign-in, the app hand-off and `healRoster` never write a roster record on
  such a course. A student already in the roster signs in as before.
- **Accept or refuse**: `/admin/` → *Needs attention* → "Students asking to join a course" (name, course, email, Accept,
  Refuse), or the two buttons under the app's notification (`Teaching App/src/notify.ts`, category `reg-request`).
  Accept copies the request into `_roster` and sets `st:'ok'`; refuse sets `st:'no'`.
- **GBS's four-digit code is gone**: every course takes any password the student chooses. Old codes still work.
- ⚠ **Rules**: `firebase-database-rules.json` has `_site/reg`, and per namespace `_regreq`, `_email`, and a `_roster`
  write rule that refuses a new record while `_site/reg/<ns>` is false. Until the file is PUBLISHED: the switch cannot be
  saved, emails wait on the students' devices, and nothing enforces a closed course.
- Not covered: a course on the platform (`lms:true`, today `flc`) registers by email code and join code; the app's own
  name-and-password form does not ask for an email.
- Tested headless with a stand-in database (form 17 checks at 1280 and 390 px EN, FR text read; console 10 checks).
  Sender tests 62/62. The app part (build 10) is not built.

### The home page's approach section and the trial course (20 Dec 2026)

- **`#approach`** on the root page: "How I build a course", five parts (widgets, theory cards with exercises, a business
  game in every course "like the Cesim business simulations", quiz games "in the style of Kahoot", the full progress of
  every student). Jan Erik accepted the text as written; EN and FR. The lead says he teaches the courses himself and that
  the pages are his "new slides", built so that more students take part in class. Under the five parts, **four student
  comments** ("What students wrote to me"): real chat messages he extracted himself from `/admin/` (a console script;
  Claude has no access to `_chat`), quoted word for word, names removed, level, course and full date kept. He was told
  that classmates may recognise the three from one MBA class and chose to publish.
- **The trial course** (Jan Erik: "allow one trial course that anyone can browse without registering and without it
  saving from session to session. e.g. the applied statistics course for HEG"): `trial:true` on `statistics` in
  `config.js`, and the root page's `#trial` section links to `/HEG/statistics/index.html?trial=1`. `config.js →
  trialBoot()` marks the device (`stats_trial` = a time, plus the session cookie `jem_trial_stats`); `CourseConfig.trial()`
  is then true, `login.js` asks nothing and its pill says the work is not saved (a click opens the registration form, and
  registering keeps the work). When the cookie is gone (the browser was closed) or after 24 hours, the next page load
  deletes every `stats_` entry and reloads. ⚠ It never starts on a device that already holds any `stats_` entry, so a
  student's unsaved work is never deleted; test it in a private window. Nothing reaches the course's namespace (no page
  writes without a signed-in student); the anonymous pageview of `track.js` is still sent. Another course joins by
  `trial:true` in config.js. Tested headless, 11 checks (start, week page, same visit, end of visit, a device with real
  work, another course, registering during a trial).

### Passwords, join codes and the hand-off (18 Oct 2026)

- **A student chooses their own password** at registration — any length,
  any characters, spaces included (23 Oct 2026: "no restriction about length
  or complexity"; it was 2–10 without spaces) — instead of being issued a
  random six-digit code. The roster still stores it as `pass`; a code issued
  before 18 Oct 2026 is just a short password and keeps working. `login.js`'s
  "I have a code" tab is now "I have a password". The Insights app has its
  own form in `Teaching App`; it carries no limit (checked 23 Oct 2026).
- **`joinCode` in courses.json** — four upper-case letters, unique across the
  file — is what a student types into the Insights app to find the course.
  Change it there and nowhere else; the app reads the registry live.
- **The hand-off.** `?jemauth=<URL-encoded JSON {sid,name,pass}>` on any
  course page signs that page in silently (verified against `_roster` the
  way a sibling identity is: same password → signed in and merged; unknown
  → registered; different → the prompt opens on the password tab) and is
  stripped from the address bar first. The app appends it when it opens a
  course it already knows the student of, and when it opens the browser
  (the ⧉ button). Until 23 Oct 2026 there was deliberately no link from
  the web into the app; Jan Erik then asked for the classroom QR to open
  the app. **The QR now carries `?app=1`** (MFB 545 first:
  `UMEF/mfb545/qr-mfb545.svg`, made with segno, scale 10, border 2,
  colour #0f4c60). `/.well-known/apple-app-site-association` claims for
  the app (team CJ53WJ54R4, `ch.lexigo.courses`) ONLY URLs with `app=1`
  and never `/shared/*`, so an iPhone with Insights installed opens the
  QR in the app and every other link stays in the browser. There is
  deliberately **no `assetlinks.json`**: build 7's Android filter claims
  every path on the domain, so publishing it would send the whole site
  into the app on Android; instead `track.js` shows Android browsers a
  bar with an `intent://…;scheme=jemcourses;package=ch.lexigo.courses`
  link (falls back to the page) and strips `app=1` from the address bar
  everywhere. The account is the same on both sides: the app shows the
  same page and the student signs in with the same name and password. `CourseLogin.handoffUrl(url)`
  and `CourseLogin.inApp()` stay public for pages that need them.
