---
name: new-session
description: Build one new weekly lesson (weekN.html, homework page, registry entries) for any course in this repo, following the hybrid session structure — taught live from the page, followed online. Use whenever Jan Erik asks for a new week, session, lesson or chapter page of a course.
---

# /new-session <course-folder> <week-number> [topic]

## 0. Before writing a line
1. Read the root `AGENTS.md` §3–6, then `<course>/AGENTS.md`. The course file
   wins on: language, textbook and whether its wording is VERBATIM or free,
   running case, theme, existing widgets, grading split, session length.
   If the course file has no "Session parameters" block, ask for the missing
   parameters in ONE message and add the block to the course file once answered.
2. Read the latest live `weekN.html` of this course. Reuse its skeleton, class
   names, nav, progress hooks. Never invent a new page skeleton or stylesheet.
3. Read the syllabus / teaching-plan entry for this week. Extract at most three
   objectives, the textbook sections, and the exam-relevant formulas.
4. Anything still unknown → ask, once, all questions together. Do not start.

## 1. The session is taught live from the page (hybrid)
- Session = hub screen + 3–5 concept screens + exercise set + 10-item
  checkpoint + workbook + paired homework page. Budget ≈ 25 min per concept
  screen; print the timing on the hub screen.
- Every screen is projectable: one idea above the fold at 1280×720, body
  text ≥ 20 px, nothing that needs scrolling to make its point.
- Remote students see only the page. Nothing lives only in speech: every
  instruction is written on the screen ("Pick A and B", "Write your prediction
  before you move the slider").
- Back / Next / Week menu on every screen; each screen logged in
  `courseprogress.js`.

## 2. Concept screen — mandatory order, one concept and one new symbol per screen
1. **Retrieve** — one question on the previous screen or week; answer on click.
2. **Situation** — a business question with real numbers the student cannot
   yet answer. ≤ 3 sentences. Uses the course's running case.
3. **By hand** — the computation with those numbers, BEFORE the formula.
   Numbers, not symbols: "count ÷ 400", not "P(A)".
4. **Name it** — formula / definition box. Textbook wording and section cited
   if the course says VERBATIM; otherwise plain, one sentence per symbol.
5. **Predict, then manipulate** — a widget with a written prediction prompt
   BEFORE the control. Reuse a widget from `/shared` or this course first;
   build new only if none fits, parametrised so another course can reuse it.
   Finance / accounting: an editable table (change an input, see which cells
   move), not a graph, unless the concept is a curve. Statistics: a graph or
   a simulation.
6. **Second example, different surface** — NOT the running case. Different
   industry, same structure, worked, answer behind a reveal. This is the
   transfer step; never skip it.
7. **Try it** — 3–5 auto-marked items; Next is gated on attempting them.
8. **Bottom line** — one sentence: "You can now …".

Pacing rule: if step 3 → 4 needs more than one new idea, split the screen.
Rather two short screens than one long one.

## 3. Exercises, checkpoint, homework
- Exercise set: follow the course rule (textbook exercises word for word with
  "§x.y · Exercise n", or our own). Prefer odd numbers when the book publishes
  answers. Recompute EVERY answer in Python; log any disagreement with the
  book in the course `AGENTS.md`.
- Checkpoint: 10 items, ≥ 2 per objective, ≥ 3 on a surface not seen in the
  lesson.
- Homework: on the shared homework engine, same objectives, three variants of
  lesson examples + three new situations.

## 4. Shipping checklist — all mandatory
- `courses.json`: `modules` entry; `schedule.dates` and the hub's `TERM` agree.
- `courseprogress.js`: `live:true`; delete the week's SPEC entry from
  `_build/scaffold.py` if the week was a scaffold.
- Glossary / notation page: this week's symbols added.
- Hub: card unlocked, `#nextCard` renders from `TERM`.
- Open it: `python3 -m http.server` from the repo root; screenshot screen 1
  and the widget at 1280×720 and at phone width; fix overflow.
- Nothing from `_private/` committed. Terse commit message.

## 5. Don't
- No paraphrase where the course says VERBATIM.
- No widget with nothing to predict.
- No wrapping every example in the running case.
- No "In this week we will…" intros, transitions, or motivational filler.
- No new CSS skeleton; stay in the `session.css` / `stats.css` lineage.
