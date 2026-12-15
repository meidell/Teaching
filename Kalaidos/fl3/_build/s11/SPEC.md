# Séance 11 · la vidéo de révision — format des données

Jan Erik, 15 Dec 2026: « I need another session. Session 11. it will be recorded as a
video and should last 3.5 hours — but including pauses and maybe exercises so that I
will speak for 2 hours — give a good resumé of the whole course and give me slides and
a transcript that I can read and that takes 2 hours. »

One source, four outputs: `build.js` reads `part0.js … part4.js` and writes the
PowerPoint (the transcript in each slide's speaker notes), the reading transcript
(HTML → PDF) and the students' slide PDF. `check.js` validates the parts.

## The parts and their word budgets (spoken French, ~135 words a minute)

| File | Content | Words of `say` | Slides |
|---|---|---|---|
| part0.js | title, how to use the video, the exam, the map of the course | ~900 | 4–5 |
| partA.js | cas particuliers, séances 1–6 + exercise A (+ its correction) | ~6 300 | 26–30 |
| partB.js | évaluation, séance 7 + exercise B | ~2 600 | 11–13 |
| partC.js | consolidation, séances 8 and 10 + exercise C | ~5 300 | 22–26 |
| part4.js | the exam method, traps, the last checklist, goodbye | ~900 | 4–5 |

Total ≈ 16 000 words ≈ 2 hours of speech. The video lasts 3 h 30 because the
students stop it for the three exercises and the two breaks (`pause` slides).

## A slide

`module.exports = [ {…}, {…} ]` — one object per slide, CommonJS.

Every slide:
- `type` — one of the types below.
- `sec` — the small line above the title: « Séance 3 · Fusion », « Exercice A », …
- `title` — the fact or the task as a full sentence, ≤ 90 characters, no final period
  (WRITING.md rule 4: no hook, no pun).
- `say` — what Jan Erik reads aloud, in spoken French, « vous » to the students,
  paragraphs separated by a blank line (`\n\n`). Explains every term where it is
  used (WRITING.md rule 1), says why before how, gives every number with its unit.
  It may refer to « la diapositive », « le tableau à l’écran ». It must not say a
  minute count for the students (« prenez le temps qu’il faut », not « 12 minutes »).
- `cue` — optional, for Jan Erik only (not read): « montrer la ligne 3 ».

Types (`[]` = array; each text field is plain text, `**bold**` allowed):

| type | fields | limits |
|---|---|---|
| `title` | `sub` | |
| `divider` | `sub` (one sentence: what the part covers) | |
| `points` | `points: [[head, text], …]` | 2–5 items; head ≤ 40 chars; text ≤ 170 chars |
| `steps` | `steps: [[head, text], …]` (a numbered process) | 3–6 steps; head ≤ 30; text ≤ 110 |
| `compare` | `left: {h, items:[…]}`, `right: {h, items:[…]}` | 2–5 items each, ≤ 110 chars |
| `formula` | `formula` (one line, ≤ 70 chars), `lines: [[symbol, meaning], …]`, `example` (≤ 200 chars) | ≤ 5 lines |
| `table` | `head: […]`, `rows: [[…], …]`, `note` (≤ 200 chars, optional) | ≤ 5 columns, ≤ 8 rows, cell ≤ 45 chars |
| `entries` | `rows: [[débit, crédit, montant, libellé], …]`, `note` | ≤ 8 rows; account ≤ 32 chars; libellé ≤ 60 |
| `stats` | `stats: [[value, label], …]` | 2–4; value ≤ 10 chars; label ≤ 60 |
| `exercise` | `intro` (≤ 220 chars), `data: {head, rows}` (a table, same limits) or `facts: […]` (≤ 6 lines ≤ 110), `tasks: […]` | 3–6 tasks ≤ 120 chars |
| `pause` | `sub` | |

The renderer adds the slide number, the course line and, on `exercise`, the line
« Mettez la vidéo en pause et faites l’exercice seul·e, avec vos documents. »

## Rules for the content

- **French** throughout; Swiss number format `1'200`, `0,25`, `8 %`, `KCHF`/`CHF`.
- **Summarise the course as it was taught**: the concepts, the articles of law
  (CO, LFus, LIFD, RPC), the accounting entries, the formulas, the traps. Read the
  séance pages (`../../seanceN.html`) and this course's CLAUDE.md for what was
  taught and how it was worded; reuse the course's own small examples where they
  explain well (Alpibois is the course case).
- **Exercises use NEW companies and NEW numbers**; every number is checked in a
  Python script `checkX.py` beside the part (asserts). No name of
  `forbidden.json` (the real exam, the EEA, the trial exam) may appear; grep the
  existing pages too so the company is new.
- **Never** put an EEA or real-exam case, company or figure on a slide.
- No minute timings on a slide (WRITING.md rule 7).
- An exercise is three slides: `exercise` (data + tasks, then the students pause),
  then one or two correction slides (`table` / `entries`) whose `say` explains each
  answer.
