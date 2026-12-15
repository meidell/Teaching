# UMEF · GEN 110 — notes for Claude

Split out of the root `CLAUDE.md` on 23 Oct 2026 (one file per course, loaded when working in this folder). The site-wide rules — shared runtime, data model, rules, secrets, conventions — stay in the root `CLAUDE.md`; read that first.

## SWISS UMEF · GEN 110 Intelligence artificielle — `UMEF/gen110/`

A Bachelor core course for every programme at Swiss UMEF, **in French and in
English**, no maths, no code. Ten half-days of 3 h 15 (Tuesdays 13h30–16h45) on
6 Oct, 20 Oct, **Wed 21 Oct 09h15–12h00** (séance 3; no session on 27 Oct), 3 Nov, 10 Nov, 24 Nov, 8 Dec, 15 Dec 2026, 5 Jan, 12 Jan
2027; **final written exam Wed 3 Feb 2027, 09h45**. Built 4 Oct 2026 on the
MBA406 engine, then **REBUILT on 6 Oct 2026 — the first teaching day — around
what the class said it wanted**, in their words: prompt engineering (text,
sound, video) · practical use in business · Excel/Word with AI (finance) · AI
tools for marketing, finance, HR · programming sites and apps without being a
programmer · data protection · employability, AI skills, training · the stakes
and the future. Jan Erik's instruction that day: *"a lot of doing in class
instead of slides — remove the slides and replace by 'let's do together'
things; the project is 1 or 2 and of their choice instead of through the site;
give nevertheless suggestions of things to hand in every two weeks — week 1:
define their project and who participates."* Everything below follows from it.

- ⚠ **NO SLIDES. There is no deck, no `▶ Diapos` button, no `#lect`, no
  `deck1.js`.** Every section of a séance page is something the room does
  **at the same time**, each on their own laptop, the instructor in front —
  the section badge says *Ensemble / Together*. The deck CSS in `ia.css` is
  kept for a course that wants it. Do not put a lecture deck back into this
  course — **except séance 4** (3 Nov 2026), where Jan Erik asked for one
  explicitly: "give me a good hour's slideshow (integrated at the top) so
  that I can walk them through the theory and the use of the exercises".
  Add a deck to another séance only when he asks for that séance.
- ⚠ **Every page is GENERATED, from one bilingual template.**
  `_build/<name>.tpl.html` carries every piece of copy as
  `⟦texte français⫽English text⟧` (unicode brackets that never occur in HTML
  or JS); `python3 _build/build.py` writes `<name>.html` (French) and
  `<name>-en.html` (English), swapping only `<html lang>` — the sibling links
  (`seance1.html ↔ seance1-en.html`, `index.html ↔ index-en.html`) are
  written as markers like any other copy. Markers may not nest; the generator
  refuses a stray bracket. **Edit the template, never the generated pages** —
  the next build overwrites them. One source, two editions, no drift: that is
  why the engine, the ids, the step keys and the `data-work` ids are identical
  in both languages and a student may switch mid-course.
- **The language switch** is `lang.js`, loaded first on every page: it reads
  `<html lang>` into `GEN110_LANG`, exposes `T(fr,en)` for the runtime files
  (`courseprogress.js`, `presence.js`, `exercises.js` wrap every visible string
  in it) and sets `window.COURSE_LANG`, which `/shared/config.js` honours over
  `courses.json`'s `lang` — so `login.js`, `progress.js` and `chat.js` speak
  English on the EN pages. A `[data-lang-switch]` link records the choice in
  `gen110_lang`; **only the hub redirects** to the remembered language, so a
  pasted deep link always opens as pasted.
- **Module ids are `w1`…`w10` although the pages are `seance1.html`…** The
  dashboard's presence picker builds `'w'+i` from `presenceSessions`, so an
  `s1` id would never appear in it. Labels say "Séance N"; ids say `wN`.
- ⚠ **26 Oct 2026 — the class's PRIORITIES replace the old programme from
  séance 4 on.** Jan Erik: "we have to change the course into a much more
  practical teaching approach — where the students learn through real
  exercises in class"; the class wrote its priorities on the board, in
  order: (1) business agents working together in business · (2) création
  de CV automatisée · (3) prompt engineering · (4) automation/agents ·
  (5) programmation · (6) gestion de contrat etc. · (7) analyse des données
  (the board also said "jeux interactifs" — folded into séance 8). "These
  replace the old course from here on." The ten séances (hub `SEANCES`,
  `courseprogress.js` `CHAPTERS`, `nav.js` `NAV`, `presence.js` `SESSIONS`,
  `projet.tpl.html` `WEEKS` — keep all five in step): 1–3 unchanged
  (*L'IA, on commence par s'en servir* · *Bien demander I — texte* · *Bien
  demander II — son, image, vidéo*) · 4 *Des agents qui travaillent
  ensemble* · 5 *Des agents qui cherchent pour vous* · 6 *Postuler — CV,
  message, envoi* (swapped 9 Nov 2026, see below; *Le prompt engineering
  pour le travail* lost its own séance then) · 7 *Automatiser — un agent qui travaille seul* · 8 *Programmer —
  un site, une appli, un jeu* · 9 *Contrats et données* · 10 *Présentations
  et examen*. Data protection lost its séance: it is a 🔐 step at the start
  of every exercise ("before pasting, look") and stays an exam topic.
  Hub cards for 4+ say *Exercices réels* and carry an `out` line (🎒 what
  you keep). The hub's `WISHES` is now the ranked list (7 items, rank
  badge); **séance 1's §1.7 keeps the 6 Oct wish-list on purpose** — it is
  the record of that day, and its 8-click completion rule depends on it.
  The per-project task lists in `projet.tpl.html` `PROJECTS[].plan[4..10]`
  were written for the old séances and were NOT rewritten (only `WEEKS`
  titles/gives were); revisit them when building séances 5–9. Hand-in
  rhythm unchanged (R2 S4 · R3 S5 · R4 S7 · R5 S9).
- **"Real exercise" format (séance 4 on)**: every section is one real
  exercise — a real file or case (the student's own, or Wax & Co's), a job
  task, a result the PAGE checks with numbers, something kept for the
  project. Same `.todo` / `.donewhen` / `REQ` engine as séance 3. Kicker
  says *Exercice réel / Real exercise*, badge *Exercice · N min*.
- ⚠ **The project IS on the site — `projet.html` / `projet-en.html`** (19 Oct
  2026, Jan Erik: "le projet doit se faire sur mon site"; until then it was
  "handed in on the Swiss UMEF platform"). One or two students, topic of
  their own choice ("something AI should do for you"); syllabus
  deliverables kept: dossier ≤ 8 pages due Fri 15 Jan 2027 23h59, prototype
  shown in class, 8-min presentation on 12 Jan. Generated from
  `_build/projet.tpl.html` like every page. **Remise 1 is FIVE `data-work`
  FIELDS** on that page (`p_qui`, `p_probleme`, `p_change`, `p_donnees`,
  `p_outils` — who, the problem without the word "AI", what it changes,
  what you have, which tools; ≥ 10 characters each), saved by
  `/shared/progress.js` like a carnet field and listed first in
  `courses.json → project.sections`, so the dashboard's assignment reader
  shows them. **Remises 2–5 and the dossier are ONE PDF EACH**, handed in
  on the same page with the `capstone-ba` uploader ported: chunks to
  `gen110/_files/<sid>/<fid>/<n>`, a record in `gen110/_submissions/<sid>`
  with `k` = `r2|r3|r4|r5|dossier` (`courses.json → handins` fixes the
  dashboard's column order), and one summary line in `<sid>/work/handin_<id>`
  so the student drawer shows it and a new device knows it is already in.
  Deadlines are in the page's `HANDINS` (séance day 13h30 for r2–r5, the
  dossier 15 Jan 23:59, Geneva offsets written out); `?p=r3` preselects a
  hand-in. Module `projet`, `opt:true` in `courseprogress.js` (listed, never
  counted), total 10 = 5 fields + 5 files, own done-store
  `gen110_projet_done`. ⚠ **The `gen110` rules block gained `_files` and
  `_submissions` (copies of capstone-ba's) and must be DEPLOYED** before
  the first PDF, or every chunk PUT returns 401 — the page says so, never
  swallows it. The hub's 🎯 line, its project panel (now with an "Ouvrir la
  page Projet" button), séance 1 §1.8 and séance 2's checklist and 2.8 all
  say "sur ce site"; the one remaining "plateforme Swiss UMEF" on the hub
  is about where schedule changes are announced, and is correct.
- ⚠ **The project page has FOUR STEPS (20 Oct 2026)** — Jan Erik: the
  students (first-year BBA, from Senegal) could not see what kind of
  project to do. Step 1 **six ready-made projects** (`PROJECTS[]` in the
  template, + "your own idea"): a boutique's WhatsApp answerer (GPT/Gem),
  the tontine notebook (Sheets + Gemini), my internship letters (Gem with
  the CV), a braiding salon's booking page (Lovable/Bolt), the tailor's
  fabric sorter (Teachable Machine), the shop's voice of the week
  (ElevenLabs + Canva). Each card: problem · build · measure · need ·
  risk; "Je prends ce projet" stores `gen110_pj.proj`, mirrors it as
  `work/p_projet`, and swaps the remise-1 placeholders for that project's
  examples. Step 2 **the team**: a partner picker fed by `_chat/_people`
  (the names-only directory chat.js keeps — this page joins it too);
  `PAIR_MAX = 1`. Picking writes `<partner>/team/<me> = {n,p,pn,ts}`
  (allowed by the `$sid` rule) so the partner's page shows "X chose you"
  with accept / decline; accepting copies the project. Mirrored as
  `work/p_equipe`; field 1 (`p_qui`) is prefilled once if empty. Step 3
  remise 1, unchanged. Step 4 **the plan**: one block per séance 2–10
  (`WEEKS[]`: the séance's date and what it gives, the chosen project's
  two or three tasks for that week with ticks → `work/pl_ticks`, one
  `data-work` textarea `pl_w2`…`pl_w10` saved by progress.js, and the
  hand-in due before the next séance with its `?p=` link). The week in
  progress is framed by date; future blocks open on click. ⚠ In
  `courses.json → project.sections` the nine plan fields are **one
  section each** (`plan2`…`plan10`), because the dashboard's "keeping
  up" counts every field of a section as soon as anyone fills one — one
  nine-field section would punish the whole class in week 2. `nav.js`
  lists the four steps under the project and ticks them from
  `gen110_pj` / `gen110_work_pl_w*`; the module total stays 10 (the
  steps are never counted). Hub project panel and "Un bon projet" note
  name the six.
- **The course menu — `nav.js` + `nav.css` (19 Oct 2026), the mba401 drawer
  ported bilingual.** Every label goes through `T()`, every link through
  `pg()` (which turns `seance1.html` into `seance1-en.html` on an English
  page); the tree is séances 1–10 (1–3 with their sections, 4–10 "en
  préparation") plus the project page with its three anchors. Loaded by
  the hub, both séances and the project page — the `<script>` tag is in
  the TEMPLATES, so the build carries it. `NAV` mirrors `SEANCES`/`CHAPTERS`
  and each séance's `SECTIONS`; a new séance is added there too.
- **Séance 1's sections**: 1.1 the same six tasks to two assistants with a
  verdict each · 1.2 the **prompt builder** (`#pb`, five inputs → assembled
  prompt → copy → verdict; fields in `gen110_w1_pb`) · 1.3 the error hunt
  (`w1_faux`) + the *trust / check / don't ask* classify · 1.4 the three
  circles + *rules or examples* · 1.5 the synchronised quiz (8 questions,
  positions `1 0 3 1 2 3 3 0`) · 1.6 Teachable Machine + three sabotages ·
  1.7 the wishes · 1.8 the project checklist. **Sections complete through
  `secCheck()`** (classify groups are built with `secId=null`): s2 = prompt
  verdict; s3 = classify + `w1_faux`; s4 = circles + classify; s6 = walk +
  3 tests + 2 fields; s7 = all 8 wishes; s8 = 3 ticks. The denominator is
  `EXTRA_STEPS (16) + EXERCISES (0) + .cl-row (12) + .q (8) + [data-work] (4)
  = 40` — same trap as everywhere: any element added to the live page with
  class `q` or `cl-row` or a `data-work` attribute lowers every student's bar.
- **The séance quiz is the syllabus's "quiz synchronisé" and it COUNTS** in
  the 10 % participation mark. Gated by `_release/w1/quiz`: `StatsEx.watch(MOD)`
  polls it, `paintQuizLock()` locks `#quizBox` until it appears, the instructor
  launches it from §1.5 on a gate-unlocked device. Same account rule as every
  release: the gate shows the button, the signed-in account lets the PUT
  through. `watch()` must run **before** the first `paintQuizLock()`.
- **Grading is the syllabus's: 10 % participation · 40 % project · 50 % final
  exam.** Attendance rule (§8): under 80 % presence the 10 % is lost, under
  50 % no exam, two latenesses = one absence; `presence.js`'s copy says exactly
  that in both languages.
- **No textbook is quoted** (Mitchell is "to go further", not required); the
  tools are the free tiers of ChatGPT / Claude / Gemini / Le Chat / Copilot,
  ElevenLabs, Canva, Ideogram, CapCut, Excel/Word or Sheets/Docs, Lovable /
  Bolt, Make / Zapier, Teachable Machine. Verify a tool still has a free tier
  before a séance names it.
- **Theme `/shared/themes/umef-full.css`**, `ia.css` = MBA406's `fin.css`
  minus the finance block plus this course's widgets (`.demo`, `.venn`,
  `.sab`, `.qlock`, `.dates`, `.voix`, and since the rebuild `.pb`, `.wish`,
  `.chk`). Runtime files are renamed ports of MBA406's with `T()` copy.
  Séances 1–4 exist; 5–10 are `live:false` and locked `div`s on the hub.
- **Séance 2 — *Bien demander I, le texte* (`seance2.tpl.html`, 18 Oct
  2026, for Tuesday 20 Oct)** follows séance 1's engine section for
  section. ⚠ **Restructured the morning of 20 Oct 2026** (Jan Erik: the
  students had not prepared the project — do it in the first hour): a
  new **section 2.0 *Votre projet — la première heure*** (`s0`, 60 min)
  opens the séance — the Project page in another tab, 13h30 choose among
  the six, 13h50 the team, 14h00 remise 1 — with three boxes that **tick
  themselves** from the project page's state (`gen110_pj.proj`,
  `gen110_pj.alone|team`, five `gen110_work_p_*` ≥ 10 chars; repainted on
  the `storage` event and every 2 s while shown; steps `prep0..2`,
  section `s0`) and the student's problem sentence echoed for 2.1.
  Block 1 is now 2.0 + 2.1; block 2 is 2.2–2.8, with 2.4 and 2.7
  "si le temps le permet, sinon à la maison" in the block head. Remise 1
  is therefore *filled in during séance 2*, no longer due before it —
  the hub's S1 `hand`, its dates list, the project panel, séance 1 §1.8
  and the project page's kicker/`r1Status` (R1_DUE = 16h45) all say so.
  Denominator with 2.0: `EXTRA_STEPS (19) + .cl-row (12) + .q (8) +
  [data-work] (9) = 48`; `total:9` (SECTIONS.length, courseprogress w2,
  nav.js). Then: 2.1 the five-part builder on the student's OWN project (remise
  1) with a **rule-based vagueness detector** (`lintPrompt()`: five parts
  filled · context ≥ 12 words · a digit in the format · an explicit
  example/prohibition · no vague word from `VAGUE`, one list per language)
  that syncs the assembled prompt into `w2_prompt` · 2.2 the **scoring
  grid** (`buildGrid`, five `CRIT` × three assistants, cells cycle 0→1→2,
  totals and 🏆; state in `gen110_w2_cmp`) · 2.3 the four iteration moves
  walked (`buildSteps`, each with a copyable sentence in `.calc`) + the
  "quelle relance ?" classify · 2.4 **ten minutes of mechanism**: a token
  splitter (an imitation, labelled), the next-token bars with a REAL
  temperature softmax over five fixed logits and a ten-draw sampler, the
  context-window gauge (16 turns fit, the brief falls out first), and a
  phenomenon→mechanism classify · 2.5 the synchronised quiz, gated by
  `_release/w2/quiz` exactly like séance 1 · 2.6 the **prompt library**
  (`w2_p1…w2_p5` + "tested" ticks `lib0…lib4`; five written and two
  tested complete it — the seed of remise 2) · 2.7 the duel (the grid
  again, one column, `gen110_w2_duel`) · 2.8 remise 2 + what to bring to
  séance 3. (Denominator before 2.0: `EXTRA_STEPS (16) + .cl-row (12) + .q (8) + [data-work] (9) = 45`, `total:8`.) CSS at the END of `ia.css`
  (`.lint`, `.cmpg`, `.tokens`, `.nxt`, `.ctxg`, `.lib`). Carnet fields
  for the dashboard are the nine `w2_*` in `courses.json → project`.
  Probed headlessly in both editions (quiz refuses clicks while locked;
  T = 0.2 gives the favourite 99.9 %). **Both grids reach the database**
  (20 Oct 2026): `buildGrid()` syncs `mod/w2/grid/cmp` and `grid/duel`
  through `StatsEx.grid()` on every cell click (debounced 900 ms) and once
  at load if cells exist, so the dashboard's **Comparisons** tab can say
  who won across the class and why — see §3. No denominator change.
- **Séance 3 — *Bien demander II, son, image, vidéo* (`seance3.tpl.html`,
  20 Oct 2026, for **Wednesday 21 Oct, 09h15–12h00** — 2 h 45, the
  timetable is 09h15 → 12h00 with the break at 10h40; no session on 27 Oct,
  **remise 2 moved to séance 4, Tue 3 Nov 13h30** — hub card 4 carries it, the
  project page's `HANDINS.r2` and `WEEKS[3].hand` too, and séances 1–3 all
  print 3 Nov).** ⚠ **Built on two instructions from Jan
  Erik after séance 2 — "the students did not clearly understand what to do
  or how", and "more interactivity, not just fields to fill in" — and the
  pattern for séances 4–10.** (1) **Every section opens on a `.card.todo`**
  ("À faire maintenant · 13h40–14h15 · 35 min": numbered steps naming the
  exact tool, menu, button, what to paste and what one then sees) **and
  closes on a `.donewhen[data-sec]` checklist painted from `REQ`** — one
  table of `step:` / `cls:` / `wb:` requirements per section that
  `secCheck()` also reads, so the checklist and the completion rule cannot
  drift. The home carries a `.howto` strip (the prof does the step on the
  big screen, the red box says what to click, the done-when box ticks
  itself; lost → raise a hand or 💬), a legend of the three block kinds
  (`.label.do` · `.label.try` · `.label.case`) and a `.plan` timetable
  computed from `SECTIONS[].at/min` — the times on the todo labels are typed
  by hand and must match it. (2) **The widgets act**: 3.0 a browser
  recorder (`MediaRecorder`, play back + download, never uploaded) and the
  Wax & Co sample text (written for the eye on purpose, so the linter has
  something to flag); 3.1 the browser's own voice (`speechSynthesis`,
  rate/pitch) as the point of comparison, an **ear linter** (`lintEar`:
  60–160 words · no digits · sentences ≤ 20 words · no 4-letter caps or
  URL · addresses someone) and the grid with `CRIT_VOX` (Navigateur vs
  ElevenLabs); 3.2 a **live spectrogram** (Web Audio `AnalyserNode`, step
  after 3 s) and a **word-error-rate counter** (four kinds of wrong word,
  writes `w3_transcript`); 3.3 an **image-prompt builder** (`lintImg`, six
  parts) with an aspect-ratio preview, an **image checker** (the
  student's own 1–3 images, read with `FileReader` and never uploaded,
  inside the chosen format with the app's chrome as a grey veil, four
  dominant colours per image by canvas quantisation, and a verdict on
  whether the palettes make one campaign) plus a publish / fix in Canva /
  regenerate / never classify on the 2026 flaws — invented details, a
  place from nowhere, a face that changes between images, borrowed
  logos, the wrong format. ⚠ It **replaced a "find the five flaws"
  poster** (six fingers, garbled sign…) on 21 Oct 2026: Jan Erik,
  "gemini and canva no longer do these errors". Don't teach 2023's
  defects. A **denoising canvas** (pixel mix from
  noise to the picture over 50 eased steps) and the grid with `CRIT_IMG`
  (Gemini · Ideogram · Canva); 3.4 a **20-second storyboard** (shots ×
  source / text ≤ 6 words / voice line / duration, the timeline must sum
  to 20, writes `w3_story`); 3.5 the four provenance questions walked, a
  Lens button, an 8-clue classify. `buildGrid()` here takes the criteria
  as a parameter (séance 2's reads a global); both grids reach the
  Comparisons tab. Tools named, free tiers checked 20 Oct 2026: ElevenLabs
  (~10k credits/month, non-commercial), Gemini (audio upload ≤ 10 min;
  image generation), Ideogram (≈ 10 slow credits/week, **images public**),
  Canva Magic Media, CapCut (1080p + auto-captions free). Denominator
  `EXTRA_STEPS (19) + .cl-row (32) + .q (8) + [data-work] (8) = 67`;
  `total:8`. Quiz on `_release/w3/quiz`, positions `1 3 0 2 3 1 0 2`. Eight
  `w3_*` carnet fields in `courses.json → project`. `presence.js`'s
  `SESSIONS` names were refreshed to the rebuilt titles the same day (they
  still said "Classer, se tromper, être biaisé" from the 4 Oct build).
  Every `EXTRA_STEP` is also written to `<sid>/mod/w3/steps/<key>` for
  the dashboard's **Activity** tab (§3). Probed headlessly in both
  editions: every widget to its step, 8/8 sections, the quiz refusing
  clicks while locked.
- **Séance 4 — *Des agents qui travaillent ensemble* (`seance4.tpl.html`,
  26 Oct 2026, for Tue 3 Nov 13h30–16h45, break 15h00).** 4.0 the
  student's data file: paste from Excel/Sheets (tab-separated) or a .csv,
  `parseTable` + `profile` (types, empties, mixed number/text, two date
  formats, exact duplicate rows) and **🔐 personal columns** (`PRIV_HEAD`
  header regex, or ≥ 3 phone/e-mail values) ticked "remove"; ⬇ exports the
  CSV without them (`;`, BOM). Kept in `gen110_w4_data` (≤ 300 kB), never
  sent. "Use the shop's file" loads **Wax & Co** (`WAX_CSV`, 80 orders
  Jul–Oct 2026 + 1 duplicate, generated in Python, seed 1103) with SEVEN
  planted problems (a duplicate order · dates ISO and dd/mm/yyyy ·
  four spellings of "Robe wax" · prices typed "18 000 F" · two empty
  prices · an impossible quantity · "OM" for Orange Money — order numbers
  left out on purpose, the 3 Nov file reuses some of them for the hunt); invented first names and phone
  numbers so the 🔐 flag has something to catch. **`TRUTH` (Python, on the
  file corrected with "Aminata"): CA 1 918 000 FCFA · top Boubou bazin
  490 000 = 25.55 % · Oct 622 000 vs Jul 442 000 = +40.72 % · basket
  23 975 (80 orders) · Wave 37/80 = 46.25 %.** A naive total on the raw
  file is 2 899 000. 4.1 the **agent-card builder** (`buildAgents`: six
  boxes role/mission/input/format/rules/next, `lintAgent` five checks,
  assembled `cardText`, copy) — the three Wax cards are seeded with two
  flaws on purpose (analyst format "un résumé des ventes" 4/5, writer no
  rule 4/5); step `card` needs all three at 5/5. 4.2 the **relay board**
  (`w4_analyste` → `w4_redacteur` → `w4_controleur`, the student carries
  each answer between three chats) and the **truth check**: `numbersIn`
  pulls numbers from the writer's message (1 918 000 · 1,9 million ·
  1.918.000 · 25,5 %) and `TRUTH_ROWS` compares with tolerances; Aminata's
  reply (the corrections only she knows) unfolds below; classify "who
  should have stopped it" (A H K A R H). 4.3 single agent vs team grid
  (`CRIT_TEAM`, → Comparisons tab, why = `w4_equipe`), the **chain
  simulator** (prediction first, sliders locked until then; p^n and
  p^n + (1−p^n)·c, 100 dots), classify chain/manager/debate (H C D C D H).
  4.4 the builder again, empty (`gen110_w4_mine`, need 4/5) on the
  student's own file → `w4_projet` = remise 3's first result. Quiz on
  `_release/w4/quiz`, positions `2 0 3 1 1 3 0 2`. Denominator
  `EXTRA_STEPS (12) + .cl-row (12) + .q (8) + [data-work] (5) = 37`;
  `total:7`. Five `w4_*` carnet fields in `courses.json → project`
  (section "4"). Probed headlessly (CDP over Node 23's WebSocket, Firebase
  and track.js blocked so no test pageviews land in analytics) in both
  editions: every widget to its step, 6/6 non-quiz sections, 29/37 with the
  quiz still locked; the EN truth check reads "1,918,000" and "25.5%".
  Free tiers named (ChatGPT and Gemini file attachment) were NOT
  re-verified on 26 Oct 2026 — check before the séance. Séance 5 needs:
  the student's CV and a real job/internship offer as text.
- ⚠ **Séance 4 REWORKED the morning of the séance, 3 Nov 2026** — Jan Erik:
  (1) "increase ×3 the size of the dataset and let them only use the one you
  suggest", (2) "make it into a competition — find (give hints)
  particularities that might be discovered when using the agents rightly,
  wrongly", (3) "integrate the 'à faire maintenant' card into each actual
  card", (4) "a good hour's slideshow (integrated at the top)". What changed,
  and supersedes the 26 Oct description above where they differ:
  **One file for the whole class** — `WAX_CSV` is now **240 orders + 2
  duplicate rows** (`_private/wax240.py`, seed 20261103; NOT in `_build`
  because it holds the hunt's answers). 4.0 has no paste/upload any more:
  "Charger le fichier de la boutique" → portrait → 🔐 → download. 4.4's
  "your file" card is gone; 4.5 (the project) is cards only, the round on
  the student's own data is homework for remise 3. ⚠ **The true figures
  and the hunt's answers are in `_private/wax240.py` and
  `_private/HUNT-answers.md` only** — this file is public (it is served at
  /UMEF/gen110/CLAUDE.md), so never write them here. `TRUTH` is base-36 encoded in the page and the 4.2
  truth table shows ✓/✗ only until hunt find 12 is solved (it would give
  the answer away). **Sections are now eight**: 4.0 file · 4.1 cards · 4.2
  relay · **4.3 la chasse** · 4.4 team vs single + simulator + set-ups ·
  4.5 your team · 4.6 quiz · 4.7 keep (`total:8` in courseprogress, nav.js,
  `markSection('s6')` for the quiz). **The hunt (4.3)**: twelve finds
  (`HUNT[]`) — 9 🧹 in the file (an error, an odd row, the true CA) and 3 🤖
  on agent use (raw vs corrected, dates read in the wrong format, a question
  the file cannot answer → MANQUE). 10 pts each, find 12 20 → 130; hints −2/−3/−4,
  wrong −1, floor 2 (4). ⚠ **The error type is hidden (3 Nov 2026, Jan Erik:
  the list was "too easy" — the title named what to look for)**: H1–H7 and
  H9 carry a `q0` (the EFFECT of the error only: "one order adds more than a
  million") and the card draws 🔍 "À trouver" + `q0` until hint 1 is taken or
  the find is solved; then the real `ico`/`t`/`q`. Hint 1 = the type + the
  prompt to ask. H8/H10/H11 (agent) and H12 (the CA) were never typed.
  **`jeopardy.html?set=s4` (3 Nov 2026)** — the room screen for the end of
  séance 4, BI's engine in French with the deck's colours: 6 categories × 5
  (how the assistant answers · asking well · sound/image/video · agents ·
  what never to paste · **Votre projet**, which asks the team on turn
  about its own project, the prof judges), teams A–F, scores in this
  browser only (`gen110_jeo_s4`). Every answer is a séance page's own
  wording (mostly the quizzes'). Not linked from a student page; answers
  are in its source, like every Jeopardy in the repo.
  Answers checked as djb2 hashes of a normalised
  answer (`hh()`; numbers sorted, MC `id:index`, CA rounded to thousands);
  the why-texts and notes carry no answer numbers. A copyable **detective
  agent card**. Score → hidden `data-work="w4_chasse"` (a number; in
  `courses.json → project` section 4), `data-board` on the score card so
  board.html shows the class's scores without names; state in
  `gen110_w4_hunt`. The 4.2 "who should have stopped it?" items moved to
  OTHER businesses (pharmacy, stationery, restaurant…) so they do not give
  the hunt away; Aminata's 4.2 reply now names only dates and OM.
  **▶ À faire strips** (`.doit`) sit inside every card (20 of them); no
  `.card.todo` is left; the time line under each title (`.sec-time`) is
  computed from `SECTIONS[].at/end/min`. **The slideshow**: 31 slides in
  `SLIDES[]` with a chapter key (`open` = 15 slides of opening + theory,
  13h30–13h55, then 1–4 per section), MBA406's `#lect` engine, speaker
  notes (N), PDF, "→ L'exercice" closes on the chapter's section, a
  ▶ Diapos button per section and a chapter card on the home screen; the
  top-bar button is hidden under 600 px. Timetable: deck 13h30 · 4.0 13h55
  · 4.1 14h05 · 4.2 14h25 · break 15h00 · 4.3 15h15 · 4.4 15h55 · 4.5 16h15
  · quiz 16h30 · 4.7 16h40. Denominator `EXTRA_STEPS (14) + .cl-row (12) +
  .q (8) + [data-work] (6) = 40`. Probed headlessly in both editions (all
  widgets, all 12 finds, the score after one wrong / one hint / one wrong MC,
  values revealed after find 12, every slide fits 1280×720, 390 px).
- ⚠⚠ **10 Nov 2026 — THE COURSE'S APPROACH CHANGED: technical, not
  prompt-centred** (Jan Erik, the morning of séance 5: "we need to change
  the philosophy of the gen110 course. now, it depends on how to do prompts
  … I wanted this session to be much more technical. how to setup an agent
  that crawls a given list of urls with specific key search words every day,
  sends you that list … prepares an email and cv … and sends it when you go
  click — much more technical and less 'how do I apply for a job' and
  prompt-ical"). From séance 5 on, a séance BUILDS A WORKING SYSTEM with free
  tools (Google Sheets + Apps Script + Gmail + the Gemini API; Make/Zapier
  where they fit): a trigger, sources, a filter, an action, a human click.
  The code is PROVIDED and commented; students read it, configure it, run
  it, read its log and fix it. A prompt is one component (a template with
  variables, JSON out), never the subject. The page checks what it can see
  (configuration, logs, URLs, drafts) and the students declare what happens
  in their Google account (ticks). Séance 6 (still the 9 Nov CV séance) and
  séances 7–9 must be rethought on this line before they are taught.
- **Séance 5 — *Un agent qui cherche chaque jour — et prépare la
  candidature en un clic* (REBUILT 10 Nov 2026 morning, for 13h30 the same
  day)**, replacing the 9 Nov prompt-based search séance described below.
  Progress key `gen110_w5_progress_v3`. The students' program is a
  ~240-line Google Apps Script kept in the page in
  `<script type="text/plain" id="gasCode">` (both languages through the
  markers; source in the template): `onOpen` menu · `setup()` four tabs
  (Sources, Mots-clés/Keywords, Offres/Offers, Profil/Profile) ·
  `crawl()` = `UrlFetchApp.fetch` per source (UA string, non-200 logged),
  `extract_()` (RSS/Atom items, else every `<a href>`, relative links made
  absolute, mailto/#/javascript skipped), `match_()` (accent-free, every
  word of a keyword line, "-word" excludes), dedupe on links already in
  Offers, max 25 new per source, log line `JOBAGENT · pages · errors ·
  links · new` · `daily()` = crawl + HTML digest e-mail with a
  `WEBAPP_URL?a=prepare&r=<row>` link per offer · `installDailyTrigger()`
  (7h) · `doGet` web app (deployed Execute as me / Only myself):
  `prepare_` fetches the offer page, fills the PROMPT template
  (split/join, never `.replace` — a "$" in the profile would break it),
  calls Gemini (`v1beta …:generateContent`, `x-goog-api-key`,
  `responseMimeType: application/json`, model in `CONFIG.GEMINI_MODEL`,
  default `gemini-2.5-flash`), replaces `{{NAME}}`/`{{CONTACT}}` locally
  from Script properties (Gemini never sees them), makes a Google Doc CV →
  PDF, `GmailApp.createDraft` (to yourself while `TEST_MODE: true`, else
  the first non-noreply address in the offer), shows a preview with the
  "missing" list and an "I have read it — send" link; `send_` sends the
  draft once (status guard). Secrets in Script properties only
  (`GEMINI_API_KEY`, `WEBAPP_URL`, `MY_NAME`, `MY_CONTACT`). The page
  evaluates that script once (`GAS`) to reuse its own `extract_`/`match_`/
  `norm_` in the **robot test** (paste a page's view-source → links read,
  links kept; < 5 links = JavaScript page) and to show `PROMPT`, so page
  and program cannot drift. Sections: 5.0 the blueprint (pipeline diagram,
  classify who does what R V G R N R V R) · 5.1 sources + keywords
  (flags LinkedIn/Indeed/Glassdoor, home pages, too-broad single words;
  `w5_sources`) + robot test · 5.2 sheet, script, first run, the Google
  "unverified app" screen explained, log line → `w5_log` parsed with
  diagnoses, trigger tick · 5.3 deploy the web app, `w5_webapp` must end
  in /exec (a /dev URL is refused), digest tick · 5.4 key in Script
  properties, a 7-box profile (incl. experience) → `w5_profil` for
  Profil!A2, the PROMPT shown, first draft `w5_brouillon` (no `{{…}}`
  left, 80+ words), sent-to-myself tick, classify failures S K R V R S K R
  · quiz positions `1 3 0 2 3 0 2 1` · 5.6 the project as trigger ·
  sources · filter · action · human click (`w5_projet`). A capture-phase
  listener wipes a Gemini key (`AIza…`) pasted into any notebook.
  Denominator `EXTRA_STEPS (14) + .cl-row (16) + .q (8) + [data-work] (6)
  = 44`. Probed headlessly both editions: 36/44 with the quiz locked, no
  errors, 390 px clean. NOT verified: the script has never run inside a
  real Google account (Node-tested functions only), and the Gemini model
  name / free tier were not re-checked on 10 Nov 2026.
- ⚠ **9 Nov 2026 — séances 5 and 6 SWAPPED, both rebuilt** (Jan Erik, the
  day before séance 5: "swap week 6 and 5. agent first, then apply (CV and
  all that). build both weeks"; the idea was an agent that finds
  internships, training and the names to send direct applications to).
  The CV séance described in the next entry is now **séance 6** (Tue 24
  Nov): `seance6.tpl.html`, module `w6`, ids and keys renamed `w5`→`w6`,
  sections 6.0–6.7. ⚠ The old *Le prompt engineering pour le travail*
  séance 6 is GONE from the plan (hub `SEANCES`, `CHAPTERS`, `NAV`,
  `SESSIONS`, `WEEKS` all say *Postuler*); the hub's wish list now points
  prompt engineering at séances 2–3 and the agent cards of 4–6. Remise 4
  still falls due at séance 7. Séance 4's "what to bring" box, its closing
  slide and the hub's AI-Act line were corrected to the new order.
- **Séance 5 — *Des agents qui cherchent pour vous — stages, formations,
  contacts* (`seance5.tpl.html`, 9 Nov 2026, for Tue 10 Nov 13h30–16h45,
  break 15h00)**, module `w5`, progress key bumped to
  `gen110_w5_progress_v2` (v1 held the CV séance's steps). Séance 4's
  engine; `buildAgents`, `lintAgent`, `cardText`, the text helpers,
  `coverage()` and the 🔐 `PRIV`/`cleanCV` reused from the CV séance;
  `buildGrid` as séance 3's. 5.0 **a seven-box profile** (studies, what I
  look for, fields, skills with evidence, languages, where, when; no name,
  phone, e-mail or address asked; `PRIV` strips any typed in) assembled
  into a read-only `w5_profil`; Awa's profile as the sample. 5.1
  the **searcher card** seeded with an empty Rules box (4/5); "copy the
  card and my profile"; the answer pasted into `w5_offres`; the **link
  checker** `buildVerify()` (`parseFound`: one item per line with a URL,
  markdown table header and separator skipped, a bulleted line without a
  link counted as not checkable) with four verdicts per offer (real and
  open · closed · dead link · invented or different); ≥ 5 judged = step
  `links`, ≥ 3 real = `found`; the class's % real goes to a hidden
  `w5_reel` with `data-board` (board.html, no names). A "how an assistant
  searches the web" card explains why links are invented. 5.2 the grid,
  three offers × five criteria (`CRIT_PICK`) → Comparisons tab, then the
  chosen offer's link + full text in `w5_choix` (≥ 60 words + a URL =
  `chosen`). 5.3 **the gaps**: the offer's lines looked up in the profile
  with `coverage()`; each missing line "I have it, not written" / "real
  gap" (`gen110_w5_gaps`); the **course adviser card** seeded with format
  "des formations" (4/5); copy = card + gaps + profile; `w5_formations`
  + the link checker (real · real but paid · dead · invented). 5.4 the
  **contact finder card is well-formed (5/5) but asks for a personal
  e-mail and a mobile and says to guess the address**; `contactPriv()` is
  a 🔐 check of 3 (asks nothing private · a rule forbids guessing · only
  the company's pages, with the source link); step `cardC` needs 5/5 AND
  3/3 (`buildAgents(...,null,5)` so the builder does not mark it).
  ⚠ The "private" pattern is whole-word: "la personne" contains "perso",
  which failed the first probe. `w5_contact` + a source checker; classify
  yes / with care / never (`Y N P N Y N Y N`: published team page,
  forty addresses in copy, summarising the public LinkedIn profile,
  personal Instagram, the switchboard, a guessed address, a LinkedIn
  message, an agent that sends on its own). Quiz on `_release/w5/quiz`,
  positions `2 0 3 1 0 3 2 1`. 5.6 `w5_projet` + three ticks; bring the CV
  to séance 6. Denominator `EXTRA_STEPS (16) + .cl-row (8) + .q (8) +
  [data-work] (7) = 39`; `total:7`. Seven `w5_*` fields in
  `courses.json → project` section "5" (the CV séance's six `w5_*` were
  replaced). Free tiers with web search named (ChatGPT, Gemini,
  Perplexity, Copilot) were NOT re-verified on 9 Nov 2026.
- **Séance 6 — *Postuler — le CV adapté, le message, l'envoi*** (built 1 Nov
  2026 as séance 5, moved to séance 6 on 9 Nov 2026 for Tue 24 Nov). On
  top of the description below (read every `5.x` as `6.x`, `w5_*` as
  `w6_*`): 6.0 has a button that takes the offer chosen in séance 5 (read
  from `gen110_work_w5_choix`, progress.js's raw-string store); 6.3 shows
  the séance-5 contact (`gen110_work_w5_contact`) above the message; a new
  **6.5 *Envoyer, puis suivre*** (`id:'sa'`, 20 min; the interview shrank
  to 20 and the close to 10): four checks before the real e-mail (subject
  ≥ 4 words with "candidature/stage/application/internship" · file
  `CV-Prenom-Nom-Entreprise.pdf` containing the company · a recipient that
  is an address or "formulaire/form" · the 6.3 message at 4/5), then "Add
  to the follow-up" writes a line (date · company · role · recipient ·
  reminder +7 days) into `w6_suivi` (step `send`). The close asks for ten
  real examples for séance 7 (8 Dec). Denominator `EXTRA_STEPS (14) +
  .cl-row (6) + .q (8) + [data-work] (7) = 35`; `total:8`; quiz on
  `_release/w6/quiz`. Seven `w6_*` fields in section "6".
  ⚠ **9 Nov 2026 — Senegal, Wolof and Dakar toned down in séances 5 and 6**
  (Jan Erik). Awa's CV has no city, a neutral address (14 rue des Lilas),
  a +41 phone, no nationality line, a "Baccalauréat général", French and
  English; the Wax & Co offer has no place and asks for French and English
  plus "a third language"; the search example, the profile placeholder and
  the ATS example are neutral. The 🔐 detector now catches five kinds on
  Awa's CV (no nationality); her coverage before tailoring is 50 % FR /
  42 % EN (the 44 / 56 % below is the old CV). Keep new copy in these two
  séances free of country-specific detail.
  Both séances probed headlessly in both editions (fetch stubbed): no
  errors, every non-quiz section complete (31/39 and 27/35 with the quiz
  locked), the seeded contact card at 5/5 form and 0/3 🔐, no horizontal
  scroll at 390 px.
- ⚠⚠ **23 Nov 2026 — séance 6 REPLACED by a BUILD-A-THON; the CV séance moved
  to séance 8 (15 Dec), not yet rebuilt.** Jan Erik, the day before: "feel
  free to change the topic for tomorrow as long as I can keep them occupied
  for 3 hours" (the class is unruly; the CV séance was the "how do I apply"
  material he had turned away from on 10 Nov, and its 6.0/6.3 read `w5_choix`
  / `w5_contact`, which the rebuilt séance 5 no longer writes). The class's
  priority n° 5 (programming + interactive games) was pulled forward from
  séance 8. The CV template is kept as **`_build/seance8-postuler.tpl.html`**
  (not in `PAGES`, not built; its ids are still `w6`/`6.x` — rename to
  `w8`/`8.x` and repair 6.0/6.3 to stand alone before 15 Dec). Hub `SEANCES`
  6 ↔ 8 swapped (8 `live:false`, href `seance8.html`), `WISHES` (CV → séance
  8, programming → séance 6), `projet.tpl.html` `WEEKS` 6 and 8, `nav.js`,
  `courseprogress.js` (S6 total 8; S8 label), `presence.js`, `courses.json`
  (module label + project section "6" = eight new `w6_*` fields; the seven CV
  fields are gone from the registry).
  **`seance6.tpl.html` — *Construire — un jeu, une appli, une page, en une
  après-midi*** (module `w6`, progress key `gen110_w6_progress_v2`, v1 = the
  CV séance). Teams of two build ONE program in a single `index.html` by
  describing it to an AI; the page is the judge. **THE SANDBOX** (`#sb`, one
  DOM node moved by `show()` → `sbMove()` into the open section's `.sb-slot`,
  used by 6.1–6.3): a textarea (`gen110_w6_code`, Tab inserts two spaces) +
  a sandboxed iframe (`allow-scripts allow-same-origin allow-modals
  allow-forms` — same-origin so the students' `localStorage` upgrade works;
  their code can therefore read the site's localStorage, accepted). `sbRun()`
  injects `PRELUDE` on the SAME LINE as `<head>` (line numbers stay true):
  `error`/`unhandledrejection` → `{t:'err',m,l}`, `load` → `ready`, every
  click → `click`, all via postMessage (checked `e.source===frame.contentWindow`).
  ⚠ The planted error of the starting program (`SEED`, "Clique vite",
  `getElementByld` at line 20) is reported as a page error by headless
  probes — expected, it comes from the iframe. "Copier l'erreur pour l'IA"
  copies message + line + the whole code with a fixed instruction. Seven
  `CHECKS` (interactive · `<title>` · viewport · a `<script>` with content ·
  offline = no `<script src=http`, `<link href=http`, `@import url(http`,
  `fetch(`/`XMLHttpRequest` · made-up data = no e-mail, no +41/+33/+221…
  phone, no `0X XX XX XX XX` · no error = `SB.ran===code && ready && !err`);
  `v1ok` = all seven green and code ≠ SEED; `fix` = a run of the current
  code with no error, code ≠ SEED, a `<button>`; `loops` = ≥ 3 runs
  (`gen110_w6_runs`). Nine `UPS` detected by regex (score · set(Interval|
  Timeout) · localStorage · Math.random · niveau|level · audio/AudioContext/
  .play() · canvas|svg · required|checkValidity|.value.trim(|isNaN(|
  Number.isFinite · @media); `v2ok` = ≥ 3 + the seven still green. Download
  = a Blob `index.html` (step `dl`). ⚠ `sbErr` is CSS-hidden: show it with
  `display='block'`, an empty string falls back to `display:none` (bug met
  23 Nov). ⚠ `paintUps` is a hoisted function called by the brief picker
  before the sandbox variables exist — it returns when `window.sbCode` is
  undefined. Sections: 6.0 what a program is (HTML/CSS/JS grid), six
  `BRIEFS` (+ "votre projet"; `gen110_w6_brief`; each with who · the screen
  shows · what happens · it works when · three ★ upgrades), the rules (one
  file · made-up data 🔐 · the AI writes, you judge · the jury's five 0–2
  criteria), `w6_brief` · 6.1 the sandbox on SEED + classify "qui fait
  quoi" `whoRows` (6 levels h/c/j/n/i/v, answers `h c j n i v n c`) · 6.2
  the five-box description `PQ` (`gen110_w6_pq`, `lintPQ` 5 checks — "quand"
  and a named element are regexes per language — + `CONSTRAINTS` appended;
  copy at 5/5 = `prompt`), the sandbox, seven "Si ça bloque" `details.fx`
  (no code · cut code · blank preview · a library · not defined / null ·
  the AI rewrote everything · tiny on the phone), `w6_v1`, `w6_test1` · 6.3
  the sandbox + `UPS` badges, `w6_v2` · 6.4 download, Netlify Drop (needs
  an account — the materials box asks for one; an anonymous drop is
  deleted after an hour), `w6_url` checked `^https://host.tld(/…)?$` not
  localhost (step `pub`, un-marked when invalid), 🔐 "anyone can read the
  whole file", three fx cards, `w6_phone` · 6.5 the jury: `data-board`
  "Les programmes de la classe|w6_url;Le vote|w6_vote" on the card
  (boardlink.js loaded), self-score `buildGrid` one column × 5 criteria
  (`gen110_w6_jury`, step `jury`, Comparisons tab histogram, why =
  `w6_vote`), `w6_vote` · 6.6 quiz on `_release/w6/quiz`, positions
  `2 0 3 1 0 3 1 2` · 6.7 `w6_projet` (the project's screen = v1 for remise
  4 on 8 Dec) + three ticks. Denominator `EXTRA_STEPS (13) + .cl-row (8) +
  .q (8) + [data-work] (8) = 37`; `total:8`. Timetable 6.0 13h30 · 6.1
  13h45 · 6.2 14h10 (50) · break 15h00 · 6.3 15h15 (40) · 6.4 15h55 · 6.5
  16h10 · quiz 16h25 · 6.7 16h35. CSS at the end of `ia.css` (`.sb*`,
  `.brief*`, `.pq*`, `.ups/.up*`, `.grid-scores`). Probed headlessly in
  both editions and at 390 px (Firebase, track.js and boardlink aborted):
  the seed error reported at line 20, fix detected, 5/5 description (FR
  and EN texts), 7/7 checks and 6/9 upgrades on a test program, a bad
  address refused, the jury grid, the quiz refusing clicks while locked,
  21/37 with the quiz locked, every non-quiz section complete, no sideways
  scroll. NOT verified: Netlify Drop's current account rule and folder
  upload (checked from memory, 23 Nov 2026) — test a drop before 13h30.
- **The CV séance as first built (1 Nov 2026, then numbered 5)**, the class's priority n° 2, on
  séance 4's engine (blocks copied, `w4`→`w5`; séance 4's agent-card
  builder `AF`/`lintAgent`/`cardText`/`buildAgents` copied verbatim).
  5.0 the student's CV + a real offer in two boxes (kept in
  `gen110_w5_cv` / `gen110_w5_off`, **never sent**) and a **🔐 detector**
  (`PRIV`: e-mail and phone replaced inline; lines with an address, a
  birth date or age, a nationality, a marital status, an ID number or a
  photo dropped) that writes the **version for the AI**; *Use Awa's CV and
  offer* loads **Awa Ndiaye** (invented, 1st-year BBA, family fabric shop)
  and a **Wax & Co internship offer** (Canva, Google Sheets, WhatsApp,
  Instagram AND TikTok, the Monday report, a campaign) — the CV has no
  TikTok, no campaign, no report, so a writer without a rule adds them.
  5.1 an extraction instruction (copied with the offer appended), the
  AI's list pasted into `w5_exigences`, and the **coverage**: each
  requirement line's words (accent-free, `STOP` list, 6-letter stems)
  looked up in the CV, ≥ half = covered; per missing line *true, not
  written* / *I do not have it* (`gen110_w5_proof`); an ATS explainer
  (extract · file · search; the "75 % rejected by robots" figure named
  as unsourced). Awa: **44 % FR / 56 % EN** before — the languages differ
  because "commerce, marketing ou gestion" shares fewer words with her CV
  than "business, marketing or management". 5.2 two cards (writer seeded
  **without a rule**, 4/5; truth checker 5/5), relay `w5_cv_ia` →
  `w5_controle`, and **Find what was added** (`added()`: numbers, `TOOLS`
  in the CV's own casing, proper names mid-sentence, responsibility words
  checked word by word — ⚠ not "is any claim word in the original",
  which Bacca*lauréat* broke) + coverage after (probe: TikTok · 2 000 ·
  30 % · "Responsable de la communication…", 44 → 67 %). 5.3 the message
  (`w5_lettre`) with `lintLetter` — 80–180 words · company name (`#coName`,
  `gen110_w5_co`) · ≥ 2 requirements quoted · ≤ 1 stock phrase (`CLICHE`,
  one list per language) · a request at the end; step at 4/5. 5.4 the
  recruiter instruction built from the company + the requirement lines
  (copy = step `recruiter`), `w5_entretien` with a 3-check answer linter
  (≥ 40 words · "j'ai/I" · a digit — advisory, not required), classify
  automate / re-read / never (`A J V J J V`; the Amazon 2018 CV tool,
  Reuters). Quiz on `_release/w5/quiz`, positions `1 3 0 2 2 0 3 1`. 5.6
  final CV as PDF, `w5_projet`, bring **ten real examples** of a repeated
  task to séance 6. Denominator `EXTRA_STEPS (13) + .cl-row (6) + .q (8) +
  [data-work] (6) = 33`; `total:7`. Six `w5_*` fields in `courses.json →
  project` (section "5"), module `w5`; hub card 5 rewritten to what was
  built and `live:true`; `nav.js` lists the sections. Probed headlessly in
  both editions (fetch stubbed): no errors, all 13 steps, sections
  s0–s4 + s6 complete, 25/33 with the quiz locked, no personal datum left
  in the AI copy. The project page's `PROJECTS[].plan[5]` was not
  rewritten.
- **Adding a séance** = write `_build/seanceN.tpl.html` (copy séance 1's,
  keep the engine, change the sections), add it to `PAGES` in `build.py`,
  run the build, flip the chapter `live:true` in `courseprogress.js`, add the
  module and its carnet fields to `courses.json`, and set `live:true` on the
  hub's `SEANCES` entry (in the template). Run the headless probe on both
  editions before pushing. Séances 1–6 exist (6 = the build-a-thon); 7–10 are `live:false`; 8 will be the CV séance.
- **Own namespace `gen110`, prefix `gen110_`**; the rules block in
  `firebase-database-rules.json` must be deployed before the link goes to
  students. Unlisted; in `robots.txt`; the mirror entry in `/shared/config.js`
  has `lang:"fr"`, which the EN pages override through `COURSE_LANG`.

### Session parameters (for `/new-session`)

- **Language**: French and English from one template (`⟦fr⫽en⟧`), never two files.
- **Textbook**: none; copy is our own, free wording. No slides, ever.
- **Format**: 3 h 15 (Tue 13h30–16h45, break ~15h00), two blocks; 6–8
  sections = real exercises, each `.todo` → widgets → carnet → `.donewhen`;
  one synchronised quiz of 8 (`_release/wN/quiz`), one "what you keep" close.
  The skill's concept-screen order and homework page do NOT apply here.
- **Running case**: Wax & Co (boutique, Sacré-Cœur, Dakar; owner Aminata)
  when the student has no material of their own; their own project first.
- **Theme**: `/shared/themes/umef-full.css` + `ia.css` (new CSS at its end).
- **Grading**: 10 % participation · 40 % project · 50 % final exam.
- **Order of séances 5–9**: the class's ranked list above.

## The red « À faire maintenant » cards are gone; their steps live in the cards (10 Nov 2026)

Jan Erik: "remove these 'a faire' cards for the whole course", then "remove
them, but add the explanations to each of the actual cards where they do that
action". The `card todo` boxes (red frame, "À faire maintenant · 13h30–13h50 ·
20 min", red numbered circles) at the top of each section of séances 3, 5 and
6 were removed. Every one of their steps (29 / 21 / 27) now sits in a
`<div class="cardsteps"><ol>` inside the card where the student does that
action, right under the card's label (and its h3, if any): e.g. S5 5.2
"sheets.new → Extensions → Apps Script → setup" is in the "le programme, à
copier" card, and the search/log/trigger steps in the notebook card below it.
`.cardsteps` (ia.css) is neutral: accent left rule, pale accent wash, no clock
times. The card's old h3 summary was dropped (the section title says it). The
how-to step and legend entry about the red box, and the "red box" sentences on
the hub and the séance heads, are gone. S3's `r2st` status line moved with its
steps into the "votre texte" card; its script also checks `if(st)`. The
mapping script is in the 10 Nov session, not the repo. Séance 4's in-card
"▶ À faire" strips (`.doit`, red) were NOT touched. For S7–S9: steps go in the
card where the action happens, never a red card on top.

## S5 · 5.1 — finding the sources with an AI, and search addresses (10 Nov 2026)

Jan Erik: "they need guidance to find the urls of useful pages in the district
(suisse romande). how do they find that using ai? … if i add
https://www.jobup.ch/en/ — this is just a landing page and will not return jobs".
- New first card "Essayez ici · 0 · trouver vos sources avec une IA": why, four
  steps, two inputs (what · region, saved `gen110_w5_ai`), a prompt that asks
  a web-search AI for job-site SEARCH-RESULT addresses, Careers pages and RSS
  feeds, each marked "vérifiée" or "à vérifier"; students open every address.
- Box 1 and 2 gained two steps: paste the address of a search, not the home
  page (jobup example), and write keywords in both languages ("stage
  marketing" + "marketing intern"), because the robot matches link titles.
- The checker knows `BOARDS` (jobup.ch, jobs.ch): a line on those hosts with no
  `term=`/`q=` is flagged as a home page, with the search address built from
  the first keyword and a "Remplacer cette ligne" button. Any address whose
  path is empty or only a language code (`/fr/`, `/en/`) is flagged too.
- Tested 10 Nov 2026 with a plain fetch (what UrlFetchApp gets):
  `jobup.ch/fr/emplois/?term=stage%20marketing` and `jobs.ch/fr/offres-emplois/?term=…`
  return about 20 offer links whose anchor text holds the job title (so
  `match_` works); `&location=Genève` works; `jobup.ch/en/` returns 0.
  If either site changes its address format, update `BOARDS`.
- Exclusion keywords ("-directeur") now show as a valid row (they were ✓ in a
  red row).
- ⚠ **A search address keeps every offer (10 Nov 2026, same evening).** Jan
  Erik: the robot test on `jobup.ch/en/jobs/?term=internship%20marketing` "only
  found 1 out of 59". Cause: the page sends 22 offers (the rest on `&page=2`,
  `&page=3`), and `match_` then required BOTH words in each TITLE ("Marketing &
  Communication Intern" has no "internship"). The script now has `pick_()`,
  used by `crawl()` AND the in-page robot test: if the address is a site search
  (`isSearch_`: `term= q= query= keyword(s)= search= what= k=`), keep every
  offer of the page, i.e. the largest group of same-host links sharing a path
  (`offerLinks_`, ≥5, here `/en/jobs/detail/…`), minus exclusions
  (`excluded_`); keywords are column "recherche du site". Otherwise the old
  title match. Same jobup page: 22 kept (was 1), 20 with -senior -zurich.
  The séance had not been taught yet (Jan Erik was preparing it), so no
  student holds the old script.
- **setup() is the FIRST function of the Apps Script (10 Nov 2026).** Jan
  Erik, testing: pasted inside `function myFunction(){…}` first, then pasted
  correctly but still "nothing" — the Run button runs the function selected in
  the list, which defaults to the FIRST function in the file; it was `onOpen`,
  and `SpreadsheetApp.getUi()` throws when run from the editor. Now `setup`
  comes first, stops with a clear error when `getActive()` is null (a
  standalone project on script.google.com), shows a toast "Quatre onglets
  prêts", and tries `menu_()`; `onOpen` wraps `menu_()` and logs what to do
  when run from the editor. Steps 2–4 of 5.2 name each trap.
- **Self-links and offer ids (10 Nov 2026).** Jan Erik's first real run (old
  script) wrote one row: title "stage marketing", link = the search address
  itself. `pick_` now drops links to the source page (`same_`), and
  `offerLinks_` only groups links whose LAST path segment contains a digit (an
  offer id) — without that, the French jobup page grouped 33 menu links
  ("Jobs", "Page 2"). Kept now: jobup fr 22/69, jobup en 22/52, jobs.ch 13/43,
  0 non-offers. `crawl()` logs one line per source: links read · offers kept
  · mode · the page <title> — if Google's servers are served a different page
  than a browser (bot protection), that line shows it.
- **It works (10 Nov 2026, Jan Erik's own sheet):** 14 jobup offers in
  Offres, "recherche du site". Then: `clean_` decodes numeric entities
  (`&#x27;` → '), and `title_()` trims the site's "Il y a 3 jours" / "Hier" /
  "4 days ago" prefix and everything from "Lieu de travail :" / "Place of
  work :" on, for offers kept by site search.
- **Gemini models move under our feet (10 Nov 2026, Jan Erik's test).**
  `gemini-2.5-flash` → 404 "no longer available to new users, use
  gemini-3.8-flash"; then gemini-3.8-flash → 503 "high demand" on every click.
  `gemini_()` now: model = script property `GEMINI_MODEL` or CONFIG
  (gemini-3.8-flash); on 404 try the model Google names; on 503/429 retry after
  4 s and 10 s; still failing → `models_(key)` (ListModels, Flash models with
  generateContent, no image/tts/live/embed, newest first, preview and lite
  last) and try up to six others; the first that answers is saved as
  `GEMINI_MODEL`. Menu item "6 · Lister les modèles Gemini" (`listModels`)
  logs the list. Every key is the student's own project, so quotas are per
  student; a 503 is Google's capacity for that model, hence the fallback.
- **"Si ça bloque" cards (10 Nov 2026).** Jan Erik: "update the site with my
  problems - to make it easier for the students." One card before each
  "Terminé quand…" of 5.1–5.4 (3 + 7 + 4 + 6 `<details class="fx">`): what you
  see → why → what to do, every one met while preparing the séance (myFunction,
  onOpen vs setup, standalone project, "Untitled project", empty tabs, second
  sheet, empty Offres + the per-source log line, wrap text, no e-mail because
  no new offer, WEBAPP_URL, new version vs new deployment, No Cloud Projects,
  AQ. keys, 404/503, 400/401, profile < 30 words). A raw "Gemini 503 : {" with
  no sentence = the web app still runs an old program. Add new failures here.
- **Course prep after the test run (10 Nov 2026).** Jan Erik: "improve the
  communication and steps given our discussion", "how to find sites in CH and
  romandie … and in steps how to find the correct urls", "options to improve
  the cv's … so that the fastest ones can try out even better stuff", "a
  jeopardy for this class based on the 5 first weeks for the last hour".
  - 5.0 first card: **the whole route**, 13 rows "où · ce que vous faites ·
    ce que vous devez voir", plus the one rule (save → new web-app version).
  - 5.1 second card: **sources tested 10 Nov 2026 with the program's own
    code** — jobup (20/page), jobs.ch (20/page, same group, duplicates),
    impactpool (40, check the place), État de Genève liste-offres (80 before
    keywords), Ville de Genève offres-emploi (18 before keywords); "do not
    work": LinkedIn, Indeed, universities, UN, big-company portals (JS),
    VD/FR/NE/VS (moved / 404). Five steps to find the right address (search
    on the site, look at the bar for term=/q=, copy all, robot test, page=2).
    `BOARDS` gained impactpool.org. Re-test these before a new edition.
  - Text that still said "keeps the links that contain your keywords" now
    names both modes (intro, diagram, robot test, script header, quiz Q3
    now "Sur une page Carrières (pas une recherche du site)…").
  - 5.6: **"Pour les plus rapides"**, six optional `<details>` (not counted):
    1 `scoreOffers()` (score 0–10, why, company, place → columns I–L, menu 7),
    2 `followUps()` + `installFollowUps()` (8am e-mail of applications sent
    > 7 days), both with copy buttons (`data-copypre`), bilingual, tested
    against a stubbed Apps Script and syntax-checked as copied; 3 PROMPT
    variations (tone, language, length, missing → how to learn it; keys
    unchanged); 4 a Google Docs CV template (`CV_TEMPLATE_ID`, the
    replaceText step left as the challenge); 5 more sources + title dedupe
    (challenge); 6 the same agent for the project (File → Make a copy).
  - `jeopardy.html?set=s5`: séances 1–5, 30 NEW questions (not s4's): Ce que
    fait une IA · Bien demander · Son, image, vidéo · Agents · Le job agent ·
    Votre agent (the team's own trigger/sources/filter/action/click); the
    back link follows the set. Not linked from a student page.
  - The séance timetable was NOT changed: 5.5 quiz 16h15, 5.6 16h25–16h45.

- **24 Nov 2026 — séance 6 has no quiz.** Jan Erik, the morning of the
  séance: "remove the small quizz everywhere - useless for today." Section
  6.6 (the eight-question synchronised quiz, its `_release/w6/quiz` lock,
  `quizOpen`/`launchQuiz`/`paintQuizLock` and the `quizWidget`) is gone from
  `seance6.tpl.html`; *Ce que vous gardez* is now **6.6** (id `s6` kept; the
  jury's next button, the reset line and the `out0–2` labels say 6.6); the
  liveinfo line and the Bloc 2 part-head no longer name a quiz; `nav.js` and
  `courseprogress.js` (S6 total 7) follow. The "quiz" that remains on the
  page is the BRIEF `quiz` (a program the students may build) and the vote
  placeholder — not a quiz they take. Both editions rebuilt and probed.

- **24 Nov 2026 — the jury on the room's screen, and the class judging
  what is on it.** Jan Erik: "display the page urls on that tv, but in
  addition, when I click on a link it opens in the page and underneath it
  we see the live summary of the judgments (of all users). the users [have]
  the possibility to judge on the page that is shown on that tv."
  **`jury-tv.html`** (instructor's device; the reads need the signed-in
  account, as board.html): left, every distinct address pasted in 6.4
  (`w6_url`, deduped and keyed by a hash of the normalised address, labelled
  with the team's own words from `w6_brief` up to the first " · ", never a
  name); click (or ← →, 1–9) → the program in a sandboxed iframe (sandbox
  `allow-scripts allow-same-origin allow-forms allow-popups`; a "open in a
  new tab" link if the site refuses to be framed) and, under it, the live
  summary: mean total / 10, number of jurors, and per criterion the mean / 2
  and the 0 · 1 · 2 split; *Classement* = every program sorted by mean;
  *En direct* re-reads every 5 s; *TV* = full screen. Choosing a program
  **writes `gen110/_release/w6/jury` = {cur, list:[{k,t,u}], ts}** with the
  ID token (the one instructor-writable, world-readable node). **Section 6.5
  gained a second card** (`#tvCard`, `tvJudge()` in the template): it polls
  that node every 6 s, shows the program on the screen with an "open on my
  phone" link and the five criteria as 0/1/2 buttons; five cells filled →
  **PUT `<sid>/jury/<k>` = {u, s[5], ts}** (the student's own node, `$sid`
  rule; refusals and no-network are shown, and re-sent on the next click);
  a student never scores their own address (the card says so, and follows
  the 6.4 box live); a signed-out student is told to sign in. Step **`juge`**
  (at least one program scored) joins `EXTRA_STEPS` and the `sj` done-when;
  `gen110_w6_juge` is reset with the day. Denominator now `EXTRA_STEPS (14)
  + .cl-row (8) + .q (0) + [data-work] (8) = 30`. The card carries a
  "📺 Le jury sur l'écran de la salle (enseignant)" button, shown only where
  `AdminGate.isUnlocked()`. Jurors are counted, never named, anywhere.
  Probed headlessly with a stubbed database (both editions, 1280 and 390 px):
  two teams deduped from four addresses, the write to `_release`, the PUT
  with the five scores, replay after reload, the own-program rule, the
  summary on the screen, the ranking, no errors, no sideways scroll. ⚠ Not
  verified: whether every Netlify site allows framing (Netlify sets no
  X-Frame-Options by default; a student's own `<meta>` could refuse it —
  hence the new-tab link), and the real `_release` write from the room.

## 8 Dec 2026 — séance 7: the data mystery, then the game (module `w7`)

Jan Erik, the morning of the class: the group of 25 is hard to hold, séance 6
(they build, he walks around) worked, so séance 7 is self-run too. He asked
for a data-analysis mystery that needs an AI assistant but that the AI cannot
finish in a few minutes, with the game as a second part running into séance 8.

- **Part 1 (sections `m0`–`m4`, 7.0–7.4): the investigation.** An invented
  label (Rive Records, 24 tracks on the invented platform Ondeo, paid per
  stream of 30 s or more) has fabricated streams. Four CSV files, five locks.
  Each answer is the code of the next lock: the track and the first day; the
  number of accounts and their creation day; the Geneva start time and the
  seconds per stream; the monument under the mean position of the program's
  accounts (a map is needed); a five-letter word made of the letters the
  locks gave.
- **What slows an assistant down:** the next file does not exist in the page
  until the previous code is right (files 2–4 and the ending are AES-GCM
  blobs, key = PBKDF2 of the previous answer, in `mystere/dossier-X.js`);
  every file has a trap where the obvious answer is wrong (duplicate rows,
  decimal commas, a real hit, look-alike accounts, UTC against Geneva time, a
  mean over all rows); a wrong code blocks the lock 30 s, 60 s … 120 s; lock 4
  needs a map; four dossiers A–D with different data and codes (chosen from a
  hash of the sid; a select lets a partner take the same one). Hints open
  after two wrong codes or eight minutes.
- **Generator and answers:** `_private/mystere/gen.js` (`node gen.js` rewrites
  the four dossiers and `_private/mystere/ANSWERS.md`). ⚠ No code, answer or
  trap result of any dossier goes in a tracked file, this one included.
- **Part 2 (`s0`, `s2`, `s3`, `s4`, `s6` = 7.5–7.9): the game**, on séance 6's
  sandbox (its section ids kept so the sandbox code is unchanged; 6.1 and the
  jury are removed). Four requirements detected in the code (`R4`, step
  `req4`): a score, levels, viewport + `@media`, a "Fait par / Made by" line.
  The sandbox starts from the séance 6 code when that device has one. 7.8 =
  publish + another team tests (`w7_swap`); the address card has `data-board`
  (`w7_url`) for the room's screen. The vote is planned for séance 8
  (15 Dec): `jury-tv.html` still reads `w6` and must be pointed at `w7`.
- No hour-by-hour plan on this page (WRITING.md rule 7). Steps `m1…m4`,
  `mfin`, `req4` go to the dashboard's Activity tab: that is where to see
  which student has opened which lock.
- `nav.js` fix: `show()` wrote `#id` against the page's `<base>`, so a reload
  landed on the hub. It now keeps the page's own path (all séances).
- The hub's séance 8 entry still says CV; the game's vote now also falls there.

## 8 Dec 2026 (morning of the séance) — séance 7 part 2 replaced, and a race screen

Jan Erik asked for a TV showing the time and each student's progress on the page, as a competition, and for a
second part that is very difficult to understand, where students must use an assistant to understand, then come
and explain it to him: the aim is to teach them to use AI to understand faster and better.

- **Part 2 is no longer the game.** Sections `s0, s2, s3, s4` (game, sandbox, Netlify), their JS and the sandbox
  markup left `_build/seance7.tpl.html`. The page now has `c0` 7.5 (your text, read alone, a 1–5 score), `c1` 7.6
  (six questions to copy into the assistant, in order; the first carries the text), `c2` 7.7 (a case with numbers,
  three answers checked by the page, an explanation of at least 60 words, an own example, the score again), `c3` 7.8
  (explain to the teacher in one minute without a screen), `s6` 7.9. Students work ALONE in part 2. Ten sections.
- **Six master's-level texts A–F** (positive predictive value, gradient descent, cosine similarity, temperature and
  softmax, Simpson's paradox, RSA), FR + EN, in `var TX`. A student's text = `myHash(sid + '|t') % 6`.
- ⚠ **No result of the three calculations in a tracked file** — not in the page, not in the TV page, not here. The
  page compares a hash of the typed value. The clear answers and the figures to have in mind for the oral are only in
  `_private/texte/ANSWERS.md`; `_private/texte/texts.py` generates the texts, the hashes and the TV notes
  (`tx.js`, `answers.md`, `tv.json` where it is run; paste `tx.js` over `var TX` in the template and `tv.json` over
  `var TXT` in seance7-tv.html). A commit was refused on 8 Dec 2026 because the TV notes held the results.
- Steps (Activity tab): `c_before`, `c_prompts` (six copied), `c_check`, `c_after`, `oral`, `out0–2`. Fields:
  `w7_avant`, `w7_methode`, `w7_explique`, `w7_exemple` (courses.json; the five game fields left it). REQ type
  `w60:<field>` = at least 60 words. A wrong answer blocks that question for 20 s.
- **`seance7-tv.html`, the race** (instructor account, like jury-tv.html): a clock that ticks each second, a
  stopwatch from "Départ" (kept on the device, `gen110_w7_tv_t0`), three counts, and one row per student ranked by
  steps done, then by who was first: five boxes for the locks, four for the text, each with its time, a pop when a
  new one arrives. Names are shown on purpose. It reads `<sid>/mod/w7/steps` every 5 s. A click on a student shows
  their text, what a good explanation contains and one question to ask (English, no figures), and **Valider
  l'explication**, which writes `<sid>/mod/w7/steps/oral`; the student's page reads that value every 15 s and turns
  green. "Retirer la validation" deletes it (the student's device keeps its local mark).
- Still pointing at the old plan: the hub's séance 8 entry (CV) and `jury-tv.html` (w6). The game is no longer
  continued or voted in séance 8.
- Tested headless 8 Dec 2026, FR 1280 and EN 390: the whole of part 2 for one student, a wrong answer, the TV's
  validation reaching the student page, every hash against the private key, no page error, no sideways scroll. Not
  tested with a real assistant or with the real database.

### Same morning, an hour later — the game is back as part 3

Jan Erik: "that game — add it back in. All these 3 exercises should be on the tv to see who manages all … I need to
accept of course for the 2nd. But the 3rd?" Answer given: nobody accepts the game; the page checks it (seven checks
green, four requirements detected, a valid https address), and the TV shows the address as a link.
- Sections now: `m0–m4` 7.0–7.4 (part 1), `c0–c3` 7.5–7.8 (part 2), `s0, s2, s3, s4` **7.9–7.12** (part 3, the game,
  restored unchanged from the first build with every "7.5…7.8" renumbered), `s6` **7.13**. Fourteen sections
  (`courseprogress.js` total 14); the nine game fields and steps are back in courses.json and `EXTRA_STEPS`.
  The game is in teams of two, parts 2 is alone.
- `seance7-tv.html` has thirteen boxes per student: five locks, four for the text, four for the game (`brief`,
  `v1ok`, `req4`, `pub`), a star when a student closed the case, explained the text and published a complete game,
  and the published address (`work/w7_url`) as a link in the student's dialog.
- ⚠ A team builds the game on ONE laptop, so only the student signed in on that laptop gets the part-3 boxes.

### 8 Dec 2026, during the class — part 4: a decision tree in a Jupyter notebook

Jan Erik, with one student finished after 25 minutes: a fourth module where the student trains a decision tree in a
Jupyter notebook on a given dataset, draws a few charts, then explains the code line by line and the model to him.
- Sections `d0` **7.14** (five words defined, Google Colab set-up with VS Code folded, the data, cell 1 given, a
  request to copy for cells 2–8, the page's check, two notebook fields) and `d1` **7.15** (the oral, WITH the laptop),
  `part:4`, placed AFTER `s6` so nothing was renumbered. Sixteen sections (`courseprogress.js` total 16, `nav.js`).
- Data: `data/comptes.csv` (FR headers, vrai/faux) and `data/accounts.csv` (EN), 800 invented Ondeo accounts, six
  variables, 7 % of labels flipped; written by `_build/arbre_data.py` (fixed seed). Read in Colab by its site address.
- Fixed settings `test_size=0.25, random_state=7, max_depth=3`. The page checks ONE thing: the variable of the tree's
  first question, as a hash (`TR_H`, step `t_root`, a wrong answer blocks 20 s, state `gen110_w7_tree`). ⚠ The answer
  and the expected accuracies are only in `_private/arbre/ANSWERS.md`; `_private/arbre/solution.py` is the eight cells.
- Steps `t_root`, `oral2`; fields `w7_arbre_nb`, `w7_arbre_explique` (60 words) in courses.json.
- `seance7-tv.html`: two more boxes (Partie 4 · l'arbre), a sixth tile, and in the student's dialog a second button
  "Valider l'explication du code et de l'arbre" writing `steps/oral2` (`setOral(sid,on,key)`). The star still means
  the first three parts.
- Tested headless (FR 1280, EN 390, stubbed database): wrong then right variable, the 60-word count, no page error, no
  sideways scroll. The solution was run with scikit-learn 1.9.1. Not tested: Colab itself, and the TV's new button
  against the real database.

- **Séance 8 (built 8 Dec 2026 for Tue 15 Dec) = how a machine learns: decision tree, neural network, Claude** — Jan Erik, after séance 7: "a good introduction into the logic of machine learning … two models, decision trees and neural network … scripts from Python embedded on the side that explains it bit by bit … interactive widgets, a lot of them … how actually a Claude is working … very, very easy to understand examples … a few videos from Josh Starmer … some quizzes and an exercise or two". It REPLACES the CV séance in slot 8 (`_build/seance8-postuler.tpl.html` is kept, unbuilt, with no slot; séances 9 and 10 unchanged). Source `_build/seance8.tpl.html` (assembled once from parts, edit it directly), module `w8`, ten sections `s0`–`s9`, page 1080 px wide with `.duo` = tool on the left, numbered explanation of the Python + a `/shared/codelab.js` block on the right. One invented example throughout: mangoes with two measurements (colour 0–10, softness 0–10) and the answer ripe / not ripe — `A_TR` 40 and `A_TE` 30 for the tree and the neuron, `B_TR` 60 / `B_TE` 40 ("good to sell today", a middle zone) for the network; the same lists are in the Python setup `s8setup` (FR names `mangues`, `nouvelles`, `lot_b`, `nouvelles_b`, `phrases`; EN `mangoes`, `new_mangoes`, `batch_b`, `new_b`, `sentences`). Change a data point and the facts printed in the text change: best colour threshold 28/40; root question softness ≤ 4.15 (mixing 0.341); depth 1–6 train/new = 31/16 · 35/26 · 38/22 · 39/21 · 40/20 · 40/20; neuron (0.3, 0.4, −3.5) = 37/40; gradient descent step 0.05, 1000 rounds = 34/40; network 1 hidden neuron 42/60, 4 neurons 58/60 and 37/40 new; scikit-learn depth 2 = 88 % / 80 %. "Mélange / mixing" is the page's word for Gini impurity (named once). 8.6 = tokens, a next-word model counted from 18 sentences (draw, temperature, context of 1 or 2 words), then what differs in Claude. 8.7 = two exercises on 240 invented Wax & Co conversations (`s8clients`, `random.seed(8)`): a tree (three blanks), then a scaled `MLPClassifier`. Nine Python blocks (`p0`–`p6`, `e1`, `e2`), each self-contained (no `data-ns`), each with a check script `chk*`; steps `py_<id>` are marked on `codelab:solved`. Eight StatQuest videos, ids and runtimes read from YouTube on 8 Dec 2026 (five numbered in class, three "at home"); embedded with youtube-nocookie. Fields `w8_arbre`, `w8_claude`, `w8_choix`, `w8_projet`. Quiz: 8 questions through `_release/w8/quiz`. Tested headless FR 1280 / EN 390 with a stubbed database (every widget, a section turning done, the menu, hub, project page, no page error, no sideways scroll) and all nine Python blocks in real Pyodide in both languages (starting code → "not yet", model answer → correct). Not tested: the quiz launch against the real database, the YouTube frames, the Python download on the classroom Wi-Fi (about 6 MB, then about 20 MB more for scikit-learn at 8.2).


## 14 Dec 2026 (eve of the séance) — séance 8 reworked: games and widgets, Python folded

Jan Erik: the students are "unruly 1st year bachelor students … not smart so your visualisations and widgets will be
essential"; the session must have him explaining, widgets to play with, and exercises. Agreed plan, built that night:
- **Every Python block is folded** under its widget in `<details class="pyfold">` ("Pour les curieux … facultatif, ne
  compte pas dans la progression"); `.duo` is one column now. The `py_*` steps left `EXTRA_STEPS`, `REQ` and `STEP_T`
  keys are kept for old records; `doneSteps()` ignores any `py_` key; `syncLab()` no longer marks anything.
- **The seven "L’idée" cards are folded** (`details.card.explain`, summary "Votre enseignant l’explique en classe…"):
  Jan Erik explains, the text is there to re-read. They open by themselves on an instructor device
  (`StatsEx.isInstructor()` or `AdminGate.isUnlocked()`). Videos stay visible.
- **8.0 game "Vous contre la machine"** (top of s0, step `vs`): 12 mangoes of `A_TE` drawn as SVG (colour = fill,
  softness = a brown bar), the student sorts them, then sees Mame Diarra's answer, their score and the machine's
  (`growTree(A_TR,2)`; root softness ≤ 4.15, then colour > 3.5 if soft, > 7.15 if hard). Both sets
  (`[0,3,4,5,6,9,10,12,13,14,21,26]`, then a replay on `[1,2,7,8,11,15,16,22,23,24,27,29]`) give the machine 10/12.
  Result "Vous avez battu la machine / Égalité / La machine a gagné" → hidden `w8_vs`, `data-board` on the card.
- **8.6 game "Devinez le mot suivant"** (after the language-model card, step `guess`): five rounds per language
  (`ROUNDS`, two words of context when that pair was seen, as the tool), the model's words + distractors up to six,
  points = the probability of the word picked, bars after each pick. `w8_mot` = "N manches sur 5" where N = rounds
  where a most probable word was picked (`data-board`). The `w8_claude` notebook now needs 30 words (was 60; REQ type
  `w<N>:` takes any number).
- **8.7 without code**: 240 conversations made in the page (`WAX`, `rng(8)`: minutes `1+round(239·r²)`, messages
  `1+floor(12·√r)`, bought if ≤ 60 min AND ≥ 4 messages, 8 % flipped; 180 training / 60 test). Ex 1 (`x1`): a tree of
  two questions with two sliders (minutes 10–240, messages 1–12), start (120, 2) = 46/60, best (60, 3) = 58/60, goal
  51/60 on test. Ex 2 (`x2`): one neuron, three sliders (minutes weight −0.3…0.3, messages −2…2, bias −20…20), goal
  51/60 (the tip −0.05 / 0.5 reaches 53 with bias −1.5). `plot()` now takes `xmax, ymax, xstep, ystep, xl, yl,
  thrs`. The old Python e1/e2 (three measurements, `s8clients`) are folded inside each exercise. `w8_choix` asks for
  the tree or the NEURON, the two test results, the two questions, and which one works without a computer.
- Denominator `EXTRA_STEPS (22) + .cl-row (16) + .q (8) + [data-work] (6) = 52`. courses.json: `w8_vs`, `w8_mot` added,
  `w8_choix` relabelled; `nav.js` 8.7 = "Deux exercices pour Wax & Co". `boardlink.js` is loaded.
- Tested headless 14 Dec 2026 (FR 1280, EN 390, database stubbed): both games to their step and field, both
  exercises from start to goal, the done-when ticks, folded cards for a student, a folded Python editor sized once on
  screen, no page error, no sideways scroll. Not tested: board.html with the real class, Pyodide in the folds.

## 15 Dec 2026 (day of séance 8) — 8.2: the tree drawn, a mango followed, the logic with numbers

Jan Erik: "we need to visualise this tree and explain the logic of the tree and its nodes with numbers and easy to
understand examples". In 8.2 the monospace text tree (`#s2tree`, `.treetxt` CSS kept unused) is replaced by an SVG
drawn by `drawTree()` inside `w2()`: one box per node (mangoes, ripe / not ripe, a mixing bar and value, the
question on a dark strip), oui/non on the branches, leaves in orange (mûre) or green (pas mûre) with "N erreurs
ici" (the minority count); wider than the screen it scrolls inside `#s2draw`, centred on the root at each depth
change. **Suivez une mangue**: two sliders (or a click on the chart, `cv._m` inverted) set one mango (`UI.s2ex`,
default 6 / 7); its path is drawn in orange, `plot()` got `o.pt` (a diamond), and `#s2path` says box by box the
question, the mango's value and the side it goes; the answer names the leaf's majority (a one-mango leaf is called
the sign of learning by heart; a 1–1 tie answers « mûre », as `growTree` does). `growTree` nodes now carry `rows`
(for the mixing value). New card `.tread` « Lire l'arbre » before the notebook: the depth-2 tree in six numbered
points with its real numbers (40 = 21 + 19; 14 hard of which 2 ripe / 26 soft of which 19; colour ≤ 7.15 and ≤ 3.5;
leaves 12/1, 2/1, 6/1, 20/18; errors 1 + 1 + 1 + 2 = 5 → 35/40), the example mango 6 / 7, and depth 3's
« souplesse ≤ 9,1 » that isolates one mango (38/40 but 22/30). These numbers are typed in the text: change `A_TR`
and they must be recomputed. Counts nothing new (denominator unchanged). Tested headless FR 1280 / EN 390: depths
2, 3, 6, sliders, chart click, no page error, no sideways scroll.

## 15 Dec 2026 — 8.3: the neuron drawn, a mango followed step by step

Jan Erik: "I need a visualisation of a neural network with the mango that they can follow. The video will be too
complicated for them to understand by itself". New first card of 8.3 (before Video 4): « Regardez d'abord · une mangue
traverse le neurone, étape par étape » — `neuronSVG(c,s,w1,w2,b,step,narrow)` draws the mango (its colour from green
to orange), the two measurements, the two weighted arrows (thickness = |weight|, teal positive, red negative, dashed
at 0), the bias, the neuron (Σ, then z) and the answer box; four steps (enter · multiply · add the bias · decide), the
current part in orange, the calculation with the mango's numbers under it. Four mangoes to pick: 8/3 (the section's
own example), 2/2, 7/6, 5/5 (z = 0 → « pas mûre », the edge case) — none of them is a quiz mango (4/5, 6/6, 9/0.5,
3/8). Settings fixed at the example (1, 1, −10). Under 520 px the drawing turns vertical (`narrow`). The tuning card's
chart now has the same drawing for the circled mango with the slider settings (all steps shown), so moving a weight
thickens or thins its arrow. Counts nothing new. Tested headless FR 1280 / EN 390: four steps, the 5/5 case, a slider,
no page error, no sideways scroll.
