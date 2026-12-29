# SUMAS · OMBA408 Managerial Accounting (`omba408`)

Built 25 Dec 2026 from the syllabus "OMBA408 Part 2" (Red Term 2027) and last year's Moodle outline.
Jan Erik: "Follow the philosophy of e.g. OMBA401", then "I will do all the grading on my site. use rather
videos from youtube. start the course on the new platform. build the first two weeks."

## Session parameters

| | |
|---|---|
| Programme | SUMAS Online MAM and MBA, 3 credits, asynchronous, no live class |
| Dates | Week 1 = 11–17 Jan 2027 … week 10 = 15–22 Mar 2027 (a week is Monday to Sunday) |
| Language | English, British spelling (labour, behaviour). Thousands are written 4,320 |
| Textbook | Rohde, Mustard, Seal, Garrison and Noreen (2025), *Management Accounting*, 7th ed., McGraw-Hill. Wording is FREE (our own explanations and exercises); cite chapter and pages; never put chapter PDFs on the site |
| Running case | **Kargo Léman SA** (invented), electric cargo bikes, Nyon: the **Lac** (series model), the **Atelier** (bikes built to order = job costing), a repair service (not used yet). Currency CHF |
| Second examples | Every "Try it" and every homework problem uses ANOTHER invented company |
| Videos | YouTube channel **Edspira** (plus the syllabus's 365 Financial Analyst video in week 1). Check id and real length on the watch page before use |
| Theme, ids | theme `sumas` · id/ns/keyPrefix `omba408` · joinCode `MACC` · modules `w1`, `w1-hw`, `w2`, `w2-hw` … |
| Platform | `lms:true` in `shared/config.js` from the start: no student was ever on Firebase |
| Grading | ALL on the site, nothing on Moodle (changed 25 Dec 2026, Jan Erik: "No online test. 1 big case … a part for every week … weekly homework 15% … forums x 2 = 10%"): 2 forum activities 10 %, homework weeks 1–8 15 % (share of problems solved by Sun 14 Mar 2027 23:59), course case 40 %, final exam 35 % (15 Mar 09:30 – 22 Mar 09:30, closed book, one attempt, on the site). No tests, no essay. The 40 / 35 split is Claude's choice, accepted with "good". |

## Files

- `index.html` — course home: how a week works, the ten weeks (array `W` in its script: add the lesson and
  homework links there when a week is built), what is graded, the essay criteria, the textbook.
- `weekN.html` — six screens. The page sets `window.WEEK` (sections, quiz, the opening estimate) and loads
  **`lesson.js`**, the engine of every week (screens, progress, reading ticks, quiz, `Lesson.classify`,
  `.numq[data-ans]` numeric questions, `Lesson.fmt` / `Lesson.num`). Page-specific widgets are in one inline
  script after it. **`omba408.css`** holds the rules shared by the week pages.
- `weekN-homework.html` — sets `MODULE`, `TITLE`, `PROBLEMS` and loads **`homework.js`** (the OMBA401 engine in
  one file). Solutions open after a first check.
- `formulas.html` — every formula with one worked line; **grows every week** (part of shipping a week).
- Pattern of a week page: 1 the question with a locked estimate · 2–4 concept screens (by hand, then the
  names and the formula, a video, a widget with a written prediction `data-work="wN_predict…"`, a second
  example from another company) · 5 ends with a **sustainability management accounting** example that
  prepares the essay · 6 checkpoint of 12 questions.

## The figures of Kargo Léman (keep them consistent across weeks)

2026, the Lac, CHF thousand: raw materials 180 + 2,640 − 240 = 2,580 used; direct labour 780; overhead 960
(132 variable, 828 fixed); work in process 120 → 120; COGM 4,320 = 1,200 bikes × 3,600 (DM 2,150, DL 650,
MOH 800); finished goods 180 (50 bikes) → 450 (125 bikes); COGS 4,050; sales 1,125 × 5,600 = 6,300; selling
and administration 1,640 (variable 360 per bike: commission 5 % = 280, delivery 80; fixed 1,235); operating
profit 610. Variable cost per bike 3,270; fixed costs 2,063 a year; relevant range up to 1,400 bikes, then
+210. The bakery order: 12 bikes at 4,900, contribution 1,665 per bike, profit +19,980. Paint line: Y = 4,340
+ 18X (high-low; least squares 4,244 + 17.96X). Aluminium 600, frame conversion 310, scrap 8 %, waste invoice 6.
The Atelier 2027: estimated overhead 336,000, 8,000 direct labour-hours, rate 42; job A-27 (6 tricycles):
DM 21,600, 180 h × 46, overhead 7,560, cost 37,440, markup 40 %; actual 348,600 and 8,150 h → underapplied
6,300; oven 33,600 over 400 oven-hours (84 per hour), 60 kWh per oven-hour.
Week 3 can reuse: absorption profit 610 against variable-costing profit 558.25 (75 bikes × 690 of fixed
overhead stay in inventory).

## Open

- (Out of date since 25 Dec 2026, see the grading row: no tests, no essay.) The forums and the final exam are NOT built. Test 1 is due in week 3
  (25–31 Jan 2027). The platform has assessments, hand-in and marking (/lms/ → Grades), not a timed test.
- The edition must exist on the platform before the link goes out:
  `node scripts/import-registry.js "../Teaching Web/courses.json" --only omba408` in Teaching API, on the live database.
- The syllabus has slips (essay "15th of March 2026", week 10 dated "15.01 – 22.01"); the site uses 2027 dates.
- Tested 25 Dec 2026 headless, database stubbed, 1280 and 390 px: no page error, no dead link, no sideways
  scroll, every numeric question, both quizzes and all 49 homework problems accepted with the keyed answers.
  The sign-in on the platform was not tested for this course.

## The course case (built 25 Dec 2026)

- `case.html`, module `case`, sections `p1…p9`: **Sentier Packs SA** (invented, hiking backpacks, Martigny), one part per
  week. Part n opens on the Monday of week n (the page empties a part that is not open; an instructor device sees all).
  98 answer fields `case_p<n>_q<i>` (numbers, short texts; `…q<i>d` = the favourable/unfavourable or under/overapplied
  choice). The page saves and never checks an answer. A part counts as done when every field has something in it.
- **Hand-in is automatic**: on 15 Mar 2027 23:59 Swiss time the fields become read-only and the saved answers are the
  hand-in. A student may open the case again (confirm box); that writes the field `case_late` and the case is late.
  The lock is in the page only, so the time of a field's last change on the platform is the proof.
- Jan Erik reads the answers per student in the dashboard (`project` in courses.json = "Course case", one section per
  part, plus `case_late` and the three lesson predictions).
- ⚠ **The page is GENERATED. The generator, its template and the ANSWER KEY are in `_private/`** (`case-build/gen.py`,
  `case-build/tpl.html`, `case-key.md`): `python3 gen.py <case.html> <case-key.md> tpl.html <fields.json>`. Every key
  figure is asserted in the script. Never put a case answer in a tracked file. Changing a figure after 11 Jan 2027
  changes a case students have started.
- Every student has the same figures. The syllabus Word file (`~/Documents/Jan Erik/SUMAS/`) describes the same nine
  parts and the marking split 40 / 25 / 25 / 10.
- Still NOT built: the forum with its two activities, the final exam, weeks 3–10, and a check that homework solved
  after 14 March does not count.
