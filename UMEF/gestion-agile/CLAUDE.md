# UMEF · MPM 503 — Gestion de projet agile et méthodes hybrides

`UMEF/gestion-agile/`, id = ns = storage prefix **`mpm503`** (renamed 24 Nov 2026
from the calendar placeholder `agile`; nothing had been stored under it). MSc en
Sciences de gestion, spécialisation Gestion de projet, 2e année, programme
MSc-2-spec.GP-FR-26-27. From Day 2, two teams of four each build their own
workshop request tracker using the same [project brief](projet.html). Each
team manages its work in Jira and Miro and deploys separately with Render and
Firebase. French only. The
site-wide rules (shared runtime, data model, rules, secrets, WRITING.md) stay in
the root `CLAUDE.md`; read that first.

## Session parameters (for /new-session)

- **Engine**: UMEF/ia-production's (itself mfb545's), copied and renamed
  (`journee.js`, `agile.css` = mlops.css, `courseprogress.js`, `presence.js`,
  `exercises.js`, `answers.js`, `lang.js`, `admin.html`; teams organise
  their project work in Jira and Miro). Pages `journeeN.html`, module ids `w1…w6`, progress keys
  `mpm503_wN_progress_v1`. The syllabus (§1 and §7) calls for simulations or demonstrations followed by application to the project. Day 2 uses theory followed by an exercise in each half of the day. Section modes: `do` (🎲 simulation / 🛠 atelier),
  `co` (🔁 mise en commun — written out in full, "if it does not take place,
  read it"), `quiz`. ⚠ **No `min` on sections, no `#dayTl`, no section
  timings** (WRITING.md rule 7); the only `.timer`s are the rules of the two
  games of journée 1 (an eight-minute round, a three-minute round, a ten-minute
  sprint). Day 1 needs no paper any more: laptops, an AI assistant, Netlify. The block hours (09h00–10h30 …) are the syllabus's timetable and
  stay on the section list.
- **Dates**: Sat 28 Nov, 5 Dec, 12 Dec, 19 Dec 2026, 9 Jan, 16 Jan 2027,
  09h00–12h15 + 13h30–16h45; final exam **Sat 6 Feb 2027 13h30**, 2 h,
  written. Keep `courses.json → schedule.dates` and the hub's `DAYS` in step.
- **The three real sprints** (fixed by the course, printed on the hub, J1 §1.8
  and J2 §2.9): 5 → 12 Dec (planned J2 bloc 4, reviewed J3 bloc 1) · 12 → 19
  Dec (planned J3 with an imposed contractual milestone, reviewed J4) · 19 Dec
  → 9 Jan (planned J4 after the crisis, reviewed J5).
- **Grading** (syllabus §9): 10 % participation (presence, the ceremonies held
  between the days, the synchronised quizzes — **the quiz COUNTS**, released
  with `_release/<mod>/quiz`) · 40 % the team project, replacing the mid-term
  (dossier ≤ 15 pages, the Jira space and Miro board, the 16 Jan presentation
  20 + 20 min with one part per student, a 3-page individual journal; due Fri
  22 Jan 2027 23h59 on the UMEF platform — not on this site) · 50 % exam.
  Attendance rule: under 80 % the 10 % is lost, under 50 % no exam, two
  latenesses = one absence.
- **Tools**: Jira free (stated as "up to ten users") and Miro free (stated as
  "three editable boards"), GitHub Projects, a public AI assistant. ⚠ Those
  free-tier limits were written from memory on 24 Nov 2026 and NOT
  re-verified; check before J1. The Jira walk in J1 §1.6 names menus
  generically (Projets → Créer un projet → Scrum, géré par l'équipe) — if
  Atlassian has renamed them, fix the eight `buildSteps` strings.
- **Writing**: WRITING.md. Every case figure carries its source and year and a
  labelled indicative rate (1 £ = 1,15 €, 1 $ = 0,90 €).

## ⚠ Change of plan, 5 Dec 2026: the students code, TWO teams of four (see the update below), five sprints

> ⚠⚠ **THE TOOLS, 5 Dec 2026 evening — SECOND VERSION (Jan Erik: "no. Jiro. no miro. I want them to install and use VS. forget the videocall and a phone. VS, Jiro, Github, Render (site +db). if we can not use the db on render, then perhas we can use supabase?").** Stack = **Jira · GitHub · Visual Studio Code (installed, + Git + Live Server) · an AI assistant · Render (static site) · Supabase (DB)**. NO Miro (the Day 3 story map is now in Jira: epics = activities in Timeline, `Parent` links, a "Version 1" release in `Fix versions`; Days 3–6, hub, projet and courses.json labels changed; Day 1 still says Miro/Netlify because it happened), NO Codespaces, no video-call or phone section. Why not Render's DB: the free Postgres is deleted 30 days after creation (project = 6 weeks) and a page cannot reach Postgres without an API server that sleeps on the free plan — Supabase is called straight from the page (supabase-js from jsDelivr in THE STUDENTS' code, not ours). `outils.html` anchors: #circuit #depart #jira #github #vscode #ia #livrer #render #supabase #relier #pannes; Supabase setup = one SQL block (`resultats` table, RLS on, anon select + insert policies), the publishable key in the students' `config.js`, never the secret key; invented people only; real accounts / "a company sees only its apprentices" = backlog items. Sprint 1 may keep localStorage until the integrator has the DB. Workflow: Jira `CAMJ-n` → branch → AI writes the whole file → Live Server → commit with the key → Publish Branch → pull request → the integrator alone merges into protected `main` → Render redeploys → PO checks online → Done.

> ⚠⚠ **THE MISSION, 5 Dec 2026 afternoon (Jan Erik: "mission not understood. I want them to
> create an LMS for this school. change.")**: the teams build the CAMJ's **learning platform
> (LMS)**, NOT its public website. Users: apprentices (course + quiz on phone), trainers
> (class results), partner companies (own apprentices only), direction. Suggested stack on the
> page: static pages on Netlify, invented example data in `donnees.js`, progress in
> `localStorage`; a shared database / real accounts = backlog items. J3 milestone = the
> workshop-safety module + quiz usable 19 Dec (first-years return to the workshop 4 Jan); J4
> crisis scope change = the board president wants each partner company to see its own
> apprentices' results. Client's answers: `_private/entretien-camj.html` (+ PDF) and
> `_private/camj-client-enseignant.md`. Read every "site" below as "platform".
>
> ⚠ **Update, same day (5 Dec 2026, Jan Erik: "finalement, il y a deux equipes x 4"):
> TWO Scrum teams of four, not one of eight.** Each team = PO, SM, two Developers (one
> of them the integrator); PO and SM also write and test. Each team builds ITS OWN
> version of the CAMJ site (own Jira backlog, own Netlify address, own reviews). Both
> teams meet the client together at J2 (the two POs lead the interview in turn); every
> review (J3–J6) runs one team after the other; the client answers each team in
> writing Thu 10 Dec at noon; on 16 Jan each team presents its site (20 min each).
> No pairs: a task carries a person's name. Role plays are two against two INSIDE each
> team (J4 contract, J5 CFO/compliance); the J5 PI-planning simulation = two members per
> simulated team, inside each real team. Everything else in this section (coding by
> the students, five sprints, dates) stands; read "team of eight" below as "each team".

Jan Erik (Day 2 morning): "they will organise the sprint themselves and do the coding.
I will thus not take that role … add homework including two sprints until next
saturday. make this a team of 8 instead of 2 x 4", then "this site must be ready for
january 16 (end of project)". **This section overrides the programmer/brief model
described below.** ONE Scrum team of eight: PO, SM, six Developers in three pairs, one
of them the **integrator**, the only person who publishes (Netlify drag-and-drop of the
`site` folder, as on Day 1; the stage sign-up is a Netlify form, `data-netlify="true"`).
Students write the pages with their AI assistants; Jan Erik plays only the client and
the stakeholders. No briefs (« consigne »), no capacity of six items, no programmers'
questions anywhere on the student pages. **Five sprints**: S1 Sat 5 → Wed 9 Dec (written
review: the PO sends the address + what is done Wed 20h00, ⚠ **the client answers in
writing Thu 10 Dec at noon** — promised on the page), S2 Thu 10 → Fri 11 Dec (planned
online Thu evening, reviewed at J3), S3 12 → 19 Dec (J3, the imposed milestone), S4 19
Dec → 9 Jan (J4, after the crisis), S5 9 → 16 Jan (J5; the finished site shown at J6).
J2 gained p4 « planifier le sprint 1 et mettre le site en ligne » (`w2_camj_sprint`,
`w2_camj_elements`, `w2_camj_contenu` = the task plan, `w2_camj_site`) and p5 « 2.13
Devoirs : deux sprints d’ici au 12 décembre » (`w2_hw_equipe`, `w2_hw_s1`, `w2_hw_retro1`,
`w2_hw_s2`, `w2_hw_s2bilan`); w2 total 13. J3–J6 renumbered (+1): J3 reviews S1–S2 and
plans S3; J4 reviews S3, crisis = the centre closed 24 Dec–3 Jan (three items instead of
six) + one member away + the board's values, plans S4; J5 reviews S4, the sprint table
has FOUR rows and counts only the sprints with points (≥ 2), plans S5; J6 reviews S5.
Role plays split the eight 4 + 4. Field ids unchanged; their labels (and courses.json's)
renamed. `projet.html` rewritten (#besoin #equipe #construire #rythme #sprints
#livrables; `#consigne` gone). The private brief and the interview PDF were updated the
same day. `~/Documents/Sites/CAMJ Site` (camj-site, Render) is no longer used.

## ⚠ The CAMJ project replaces the request tracker (4 Dec 2026, evening) — SUPERSEDED in part, see above

Jan Erik: "for week 2, in the morning, a proper go-through of what Scrum is, with
overviews, tables, and the whole setup … for the afternoon … a real project
motivated from caaj-demo.onrender.com … I will play the role of the programmers …
the other roles outside the Scrum team … 4 weeks with 4 sprints". `journee2.html`
was rewritten (12 sections, key `mpm503_w2_camj_progress_v1`): **morning** 2.1 the
whole cycle + 3-5-3 overview + history + Cynefin (`ovRows`), 2.2 pillars and values
tables (`pillarRows`, `valueRows`), 2.3 accountabilities table + stakeholders
(`roleRows`), 2.4 events table + planning's three questions (`eventRows`), 2.5
artifacts/commitments table (`artifactRows`), 2.6 a one-week sprint day by day, Jira
mapping, myths (`mythRows`), 2.7 the bakery repair exercise (`w2_scrum_*`), 2.8 the
same ten-question quiz (positions unchanged); the running example is J1's
Boulangerie du Lac. **Afternoon** 2.9–2.12: the client is the invented **CAMJ**
(the demo's centre; never the real centre's name), director Marc Ducret (played by
Jan Erik); students interview him, write the product goal, backlog, DoD and the
Sprint 1 brief (`w2_camj_*`; « Composer et copier la consigne » assembles it for the
course messages). Jan Erik + Claude Code are the coding Developers; capacity six
items and one round of corrections per sprint. **Four sprints**: 5→12 Dec, 12→19 Dec,
19 Dec→9 Jan, 9→16 Jan (16 Jan = the site shown to the client). The client's hidden
answers, the stakeholders and the surprise messages per sprint:
`_private/camj-client-enseignant.md`. The site itself lives OUTSIDE this repo: `~/Documents/Sites/CAMJ Site`, private repo github.com/meidell/camj-site, a Render static site publishing `site/` (its own `CLAUDE.md` holds the build rules). Weekly rhythm (on the page): brief Saturday evening, delivery Tuesday, corrections until Thursday evening, final delivery Friday. **Aligned the same evening** (Jan Erik: "align projet.html, the hub and days 3–6"): `projet.html` is now the CAMJ brief (client, roles, a sprint week, four sprints, the five-part brief `#consigne`, `#livrables`; anchors `#besoin #journee2 #sprints #livrables` kept, `#technique` and `#ia` gone); the hub's project panel, four-sprint list, grading and day cards; `courses.json` desc. J3: 3.1 review = the client tries the site on a phone + the programmers' questions; 3.3 stories about CAMJ visitors; 3.10 the imposed milestone = the discovery-internship sign-up live on 19 Dec (the letter to schools), brief sent Saturday evening. J4: 4.1 review with the client; the predictive-framing placeholders are CAMJ (the classify exercises keep their own fixed treasurer case); 4.7 crisis = the board's values on the home page + programmers' capacity three items over the holidays + one team member away. J5: 5.1 adds **Sprint 4 planning** (`w5_sprint4`, `data-board`, required for s1); dossier part 5 = the four sprints and briefs. J6: 6.1 = the Sprint 4 review where the director browses the site alone, then the presentation to the client; rm2 = four sprints + briefs.

## Course sequence as of 4 December 2026

Day 2 now teaches Scrum before the project uses user stories. In the morning,
students work through the pillars, values, accountabilities, artifacts and
commitments, then reconstruct a sprint plan and interpret a failed test. In the
afternoon, they study the events, rehearse a full sprint, launch their real Sprint 1
with simple backlog items, and take the ten-question Scrum checkpoint. The project
sprint dates are unchanged.

Day 3 opens with the Sprint 1 review and retrospective, then continues with the
former Day 2 material on stories, mapping, estimation, forecasting and Kanban. It
ends with Sprint 2 planning around the contractual milestone. Day 4 starts with
three preparatory sections on predictive planning, its application to the project,
and the governance frameworks. Day 5 accepts Sprint 1 without a points estimate
and compares only sprints with points. The historical notes below describe the
previous sequence.

## What is built (24 Nov 2026)

- **`index.html`** — the hub (ia-production's, recoloured by nothing: same umef
  theme). `DAYS` (six, `live` flips as pages ship) + the exam card; the three
  sprints in `.sprints`; the project panel (a, b, c, d) with the 22 Jan
  deadline; the grading; prerequisites (read the Scrum Guide, two accounts,
  bring a real project); the syllabus's reading list with DOIs for Cooper &
  Sommer and Conforto & Amaral. QR `qr-mpm503.svg` (segno, #0f4c60, `?app=1`).
- **`journee1.html` · *Pourquoi agile ? Scrum en pratique*** (w1, 8 sections,
  denominator 64): 1.1 **the short-cycle game** — ⚠ since 28 Nov 2026 (the
  morning of day 1; Jan Erik: "suggest rather a game where they make a webpage
  (1 page using ai) and add it to netlify. that is 'a real' development") it is
  **« Le site d'une page »**: the team builds a one-page site for the fictional
  *Boulangerie du Lac* with an AI assistant, deploys it on Netlify (drag the
  `site` folder, free account), and the client (the instructor) checks TWELVE
  requirements on the live URL, each with its acceptance test printed in the
  order table (exact title, the three client sentences, a 7-row hours table,
  three CHF prices with two decimals, a drawn star, a mailto « Commander »
  button, the footer address, a map link, phone width, a brown #8B4513 band,
  a photo with its caption, an e-mail-typed form). Four roles (rédacteur,
  intégrateur, testeur, scribe). Round A = 2 min roles + 8 min production
  without feedback, one delivery, all twelve checked; rounds B–E = 3 min,
  deploy, the client checks only what the scribe claims, 1 min to adapt. The
  table (`#rounds`, `mpm503_w1_rounds`; columns « exigences livrées /
  acceptées ») computes accepted per minute (A ÷ 8, B–E ÷ 3) and the refused
  share, a bar chart, hidden `w1_rounds`, step `rounds` when five rounds are
  filled, `w1_site` (the Netlify URL, new field), carnet `w1_cycle`
  (`data-board`); s1 needs rounds + w1_site + w1_site2 + w1_cycle.
  ⚠ 28 Nov 2026 (Jan Erik): round A = the bakery (Boulangerie du Lac);
  rounds B–E = a SECOND client, Fleurs du Rhône (florist, twelve requirements
  of the same kind, own card, new folder `site2`, address `w1_site2`), so the
  short rounds do not just fix A's leftovers. Section 1.4 still grows the
  BAKERY site (`w1_site`). A change may be announced mid-round and counts
  from the next delivery (the A change, at minute 5: the first sentence gets
  « le dimanche à sept heures »). Both address fields carry `data-board`:
  the board draws a URL answer as a clickable link. The mid-game changes
  (A: the sentence; florist: euros at 1 CHF = 1,05 €, pink flower, Monday
  13h00–19h00), the minuted
  run sheet and what to say are in `_private/j1-jeu-site-enseignant.md`
  (never committed). The plane version (three requirements, 6 + 2 min) is in
  git history before 28 Nov 2026; the two classify sentences, journée 3's
  opening line and one Jeopardy answer that named planes were reworded · 1.2
  the four values (classify `valRows`, 8), the three principles, four
  documented failures — Denver baggage (opened Feb 1995, 16 months late, ≈ $560 m,
  de Neufville 1994), FBI Virtual Case File ($170 m, DOJ OIG 2005), NHS NPfIT
  (≈ £9.8 bn, PAC 2013), Universal Credit (£34 m written off, NAO Sept 2013,
  "agile without governance") — classify `failRows` (6) · 1.3 the positioning
  quiz (Scrum Guide + Manifesto, positions `1 2 0 3 1 0 2 3`, `markSection('s3')`)
  · 1.4 **the Scrum simulation** — ⚠ since 28 Nov 2026 (Jan Erik: "i do not have paper and scissors… is
  there a web page again we can develop using ai and netlify") the paper city is gone: the team grows
  the morning's Boulangerie du Lac site, SAME Netlify address, through twelve backlog items with points
  (1, 3, 2, 5, 8, 5, 3, 5, 2, 5, 8, 8 = 55; banner, nav menu, « Nos pains », open/closed by Geneva time,
  pre-order form, holiday calculator → CHF 75.00, a second page « Mentions légales », gallery, back-to-top,
  three reviews with a computed mean, English version, persistent dark mode), each with its acceptance
  criterion as the item's grey line; a three-line definition of done (on Netlify · meets its criterion ·
  nothing accepted before is broken, checked first at each review — a regression refuses the whole
  sprint); one Scrum Master + three Developers; one item per AI prompt with the whole current file. How to
  check each criterion in ten seconds and what usually happens: `_private/j1-jeu-site-enseignant.md`.
  Same engine (ids changed, state key unchanged `mpm503_w1_sim`), three sprints: "Ce sprint" selects, the client ✓/✗ at
  the review, *Clore la revue* needs every engaged item decided (refused items
  go back), velocity per sprint, KPIs, a burndown (SVG, dashed = all 55 in
  three sprints), steps `sp1–sp3`, hidden `w1_sim`, `w1_retro1–3`; state
  `mpm503_w1_sim` · 1.5 roles / events / artefacts from the Guide 2020 (team ≤ 10,
  sprint ≤ 1 month, planning ≤ 8 h, daily 15 min, review ≤ 4 h, retro ≤ 3 h;
  classify `roleRows` 6 and `evRows` 6) · 1.6 Jira in eight `buildSteps`
  (`jira`) + Miro, the definition of done linter (`dod` = 5 lines ≥ 12 chars,
  `w1_dod`), `w1_outils` · 1.7 the AI backlog: a copyable prompt, the Dupraz
  bakery backlog (8 lines, classify `iaRows`: bon · trop gros · tâche
  technique · sans critère · sans raison · inventé), `w1_ia` · 1.8 the project
  launch: `w1_pitch` (`data-board`), `w1_choix`, `w1_vision` (Moore's template,
  `data-board`), `w1_charte`, `buildPick` role (`role`), the sprint calendar,
  `w1_calendrier`.
- **`journee2.html` · *Backlog, estimation et flux*** (w2, 9 sections,
  denominator 56): 2.1 the user story, acceptance criteria, INVEST (classify
  `investRows`, 8, seven levels) · 2.2 stories linter (`recits` = 8 lines with
  "en tant qu / je veux / afin d"), `w2_criteres`, story mapping (Patton),
  `w2_carte`, the stakeholders' review `w2_revue` · 2.3 points, planning poker,
  velocity, forecast; `buildNum` v1–v4 (120 pts, velocities 20/25/15: 6, 8, 5,
  7 with 140 pts) · 2.4 **planning poker**: titles pasted one per line
  (`#pokerStories`), cards 1…100 and ?, "retenu" input, hidden `w2_poker`, step
  `poker` at ≥ 4 stories with both · 2.5 **the Monte-Carlo forecast**
  (`mulberry32(503)`, 10 000 runs, P50/P85/P95, histogram), step `mc`;
  `buildNum` m1–m3 (6, 8, 4); `w2_prevision` · 2.6 quiz (positions
  `2 0 3 1 0 2 1 3`) · 2.7 **the Kanban flow game** — 30 days, 3 arrivals a day,
  Analyse → Réalisation → Test (a three-sided die, the structural bottleneck) →
  Mise en service, same dice in A (no limit) and B (limit 3 per post:
  finished work waits upstream, the door holds the surplus); ⚠ **the FIRST
  model (20 items, each post's die used both to pull and to push) showed no
  effect (5.3 vs 5.2 days) and was replaced** — the current one, checked in
  Node: A 53 delivered, lead 9.5 d (11.9 over the last ten days), WIP 23, 28
  queued before Test; B 52 delivered, 5.5 d, WIP 8.6, 29 at the door — same
  throughput, half the wait inside; two CFDs on one scale (90), sequential
  teal ramp + a legend; steps `kbA`/`kbB`; Little's law `buildNum` l1–l2 (4, 6);
  `w2_kanban` (`data-board`) · 2.8 Kanban's six practices, Scrum / Kanban /
  Scrumban (classify `methRows`, 8), `w2_choixmethode` · 2.9 **sprint 1
  planning, the real ceremony**: `w2_objectif` (`data-board`), `w2_selection`,
  `w2_taches`, `w2_daily`, `buildPick` checklist p1–p5, `w2_retro`, what to do
  before J3 (hold the sprint, read HERMES 2022 pp. 2–12, bring the hours spent).
- `courseprogress.js` CHAPTERS w1 total 8, w2 total 9 live; w3–w6 live:false
  (totals 9/9/9/6 placeholders). `presence.js` SESSIONS = the six day titles.
- `courses.json`: id/ns `mpm503`, joinCode `AGIL`, features (progress, announce,
  admin, login, workbook, chat, presence, releases), modules w1–w2, `project`
  sections "1" (14 fields) and "2" (13 fields). `shared/config.js` entry.
  `firebase-database-rules.json`: the mia506 block cloned as `mpm503`.
  `robots.txt` already disallowed `/UMEF/gestion-agile/`.

Tested headlessly 24 Nov 2026 (Playwright, Firebase and track.js aborted,
1280 and 390 px): hub, J1 (every widget to its step, 7/7 non-quiz sections,
55/63 with the quiz locked, replay after reload) and J2 (8/8 non-quiz
sections, 48/56), no page errors, no sideways scroll (the rounds and Kanban
tables scroll inside `.tblwrap`).

- **`journee3.html` · *Les méthodes prédictives et leur gouvernance*** (w3, 6
  sections, denominator 63; built 24 Nov 2026): 3.1 the sprint-1 review as a
  STEERING COMMITTEE (`w3_revue` `data-board`, `w3_prevision`, `w3_retro1`),
  `buildNum` v1–v3 on a fixed case (34 pts, velocity 11: 4 sprints; 23 left: 3;
  minus 8: 2), `buildPick` d1 (did the daily happen) · 3.2 charte, registre des
  parties prenantes (pouvoir × intérêt), WBS (règle des 100 %), jalons and the
  CRITICAL PATH on an SVG network A3→{B4,C6}→D2 (`cpNum` c1–c4: 11, 2, 13, 13),
  classify `docRows` 8 · 3.3 the team frames ITS project predictively: `w3_charte`,
  `w3_parties`, `w3_wbs` with a linter (`wbs` = ≥ 2 level-2 lines, ≥ 8 level-3
  lots each with « (n h) »), `w3_jalons`, `w3_compare` (`data-board`) · 3.4 PRINCE2
  7th ed. (7 principes/pratiques/processus, gestion par exception, séquences),
  PMBOK 7 (12 principes, 8 domaines), HERMES 2022 (phases, jalons de décision,
  scénarios, modules, three approaches); classify `refRows` = the TWENTY
  SITUATIONS · 3.5 quiz (positions `2 1 0 3 1 2 0 1`) · 3.6 sprint-2 planning under
  an IMPOSED CONTRACTUAL MILESTONE: `w3_jalon`, `w3_objectif2` (`data-board`),
  `w3_selection2`, `buildPick` p1–p5, `w3_tension` (`data-board`), `w3_retro`;
  "avant la journée 4" = Cooper & Sommer 2016, Conforto & Amaral 2016 (DOIs).
- **`journee4.html` · *Concevoir et piloter un modèle hybride*** (w4, 7 sections,
  denominator 55): 4.1 sprint-2 review (`w4_revue2` `data-board`, `w4_retro2`) ·
  4.2 the definition (Agile–Stage-Gate), the SIX DECISIONS of the canvas (phases,
  jalons et portes, instances et rythme, rôles, contrat et budget, reporting);
  classify `phRows` 8 (P/I/M) and `instRows` 6 (comité/PO/équipe) · 4.3 THE CANVAS
  (`#cv`: seven phases, renamable, mode P/I/M/–, a reason; state `mpm503_w4_cv`;
  « Copier le canevas dans le carnet » → hidden `w4_canevas`, step `cv` at ≥ 5
  modes), `w4_portes`, `w4_instances`, `w4_justif` (`data-board`, linter `just` ≥ 120
  words) · 4.4 five contract forms (table), money for nothing / change for free
  (Sutherland), budget par incréments, the fixed-price supplier via interface
  milestones; `ctNum` k1–k4 (24'000 € a sprint, 192'000, early exit after 5 at
  20 % = 134'400, 150'000 envelope = 6 sprints); the ROLE PLAY client vs
  prestataire: `w4_contrat` (`data-board`), `w4_negociation` · 4.5 burndown /
  burnup / CFD / velocity; the BURN SIMULATOR (`#bScope`, `#bDone`, `#bAdd` →
  SVG burnup + burndown, step `burn`); AgileEVM (Sulaiman, Barton, Blackburn
  2006): `evNum` e1–e6 (1'200 €/pt, PV 96'000, EV 76'800, SPI 0,8, CPI 0,77 —
  TWO decimals: the engine's `num()` reads « 0,768 » as 768, a comma followed by
  three digits is a thousands separator — EAC 250'000 tol 1 %); the dashboard
  `w4_tableau` (`data-board`) presented in three minutes, `buildPick` f1–f3 ·
  4.6 quiz (`1 2 0 3 1 0 2 1`) · 4.7 the CRISIS (scope + 25 % cut + a leaver,
  the one `.timer` 45 min = the exercise's rule): `crNum` x1–x3 (8,4; 6; 4
  sprints → 34 of 50 points), `w4_arbitrage`, `w4_prevision`, `w4_communication`
  (`data-board`, the five-line note), sprint 3 `w4_sprint3` (`data-board`),
  `w4_retro`; "avant la journée 5" = SAFe, LeSS, Spotify (2012).
- **`journee5.html` · *Mise à l’échelle, organisation et conduite du changement***
  (w5, 6 sections, denominator 69): 5.1 sprint-3 review (`w5_revue3`
  `data-board`, `w5_retro3`), the THREE-SPRINT TABLE (`#spTable` 9 inputs → KPIs:
  mean velocity, sd ÷ mean, acceptance, h/point, min–max; hidden `w5_sprints`,
  step `sprints`; state `mpm503_w5_sp`), `spNum` sp1–sp4 on a fixed case (12;
  85,7 %; 2,39 h; 2 sprints), `w5_enseignements` (`data-board`) · 5.2 SAFe, LeSS,
  Scrum@Scale, Nexus, Spotify (table: idée, ajoute, coûte), « descale first »,
  when not to scale; classify `scRows` 10 and `whRows` 6 · 5.3 THE PI BOARD
  (`#piTable`: two teams A Paiement / B Comptabilité, ten features with points
  and dependencies, five iterations, capacity 20, B4 due by it. 4; « Vérifier le
  plan » lists every conflict in words, rows turn red; zero conflicts → hidden
  `w5_pi`, step `pi`; state `mpm503_w5_pi`; a valid plan: A1:1 B1:1 A2:2 B2:2
  A3:3 A5:3 B3:3 A4:4 B4:4 B5:5), `w5_objectifs_pi` (`data-board`), `w5_roam` ·
  5.4 the CFO (budget par incrément, capitalisation IAS 38 / art. 959a CO,
  retour par version, SPI/CPI/EAC), the compliance officer (trace, séparation des
  rôles, backlog = registre des changements, nLPD and art. 958f CO as stories),
  the PMO in hybrid mode (kanban de portefeuille, three measures); `cfoNum` f1–f3
  (7'200 €, 7'200 €/an, 12 months payback); classify `obRows` 8 (objection ↔
  argument); the ROLE PLAY: `w5_cfo` (`data-board`), `w5_conformite`, `w5_pmo` ·
  5.5 quiz (`1 3 0 2 1 0 2 1`) · 5.6 the AI demonstration: four prompts
  (compte rendu, risques, récits, synthèse des rétrospectives), classify
  `iaRows` 8 (juste / inventé / lissé / vague), `w5_ia_verif` (`data-board`); the
  dossier plan (7 parts, due Fri 22 Jan 2027 23h59 on the UMEF platform),
  `buildPick` d1–d7 (fait / brouillon / rien), `w5_repartition`, `w5_retro`.
- **`journee6.html` · *Présentations, bilan et révision*** (w6, 6 sections,
  denominator 29): 6.1 the presentation (what the committee grades; the one
  `.timer` 20 min = the presentation's rule), `w6_plan_presentation`,
  `w6_questions` (`data-board`), `buildPick` au1–au4 · 6.2 PRÉVU CONTRE LIVRÉ
  (`#ecTable` 8 inputs → deltas in points, hours, budget, milestones, h/point;
  hidden `w6_ecart`, step `ecart`; state `mpm503_w6_ec`), `w6_ecart_expl`
  (`data-board`), classify `rcRows` 8 (which day taught it), `w6_retro_cours`
  (`data-board`) · 6.3 THE TRAINER: twenty PSM I / PMI-ACP-style questions in
  the page's own widget (not `buildQuiz`: no release needed), immediate
  commented correction, score line, « Refaire les questions manquées » (clears
  only the wrong ones), state `mpm503_w6_tr`, step `trainer` when all twenty are
  answered (right or wrong) · 6.4 the exam's form (6 Feb 2027 13h30, 2 h: définitions,
  calculs, cas à argumenter) and FIVE EXAMPLE QUESTIONS with model answers in
  `<details class="ex">` (invented for the page, labelled so — never the exam's
  questions), `w6_examen_prep` · 6.5 the JEOPARDY (`jeopardy.html?set=syn`,
  gen110's engine copied: six columns = journées 1–5 + « Votre projet », scores
  in this browser `mpm503_jeo_syn`), `w6_bilan` (`data-board`) · 6.6 the hand-in
  list `buildPick` rm1–rm6, `w6_remise`, `w6_questions_examen`.
- Registry: `courses.json` modules w1–w6, project sections 1–6 (every
  `data-work` field with its `data-worklabel`); `courseprogress.js` totals
  8 / 9 / 6 / 7 / 6 / 6, all live; hub `DAYS` all live.

Tested headlessly 24 Nov 2026 (scratchpad `agile-test2.mjs`, Firebase and
track.js aborted, 1280 and 390 px): J3 5/5 non-quiz sections (55/63), J4 6/6
(47/55), J5 5/5 (61/69), J6 6/6 (29/29) — every numeric control accepts its
answer, the WBS and justification linters count, the canvas copies, the burn
chart draws, the PI board refuses a bad plan and accepts the valid one, the
trainer scores and redoes, replay after reload; hub seven cards, Jeopardy 30
cells; no page errors, no sideways scroll.

## Not built

Slides and PDFs for the six days; a corrigé of the fixed-case controls. The
`mpm503` rules block must be DEPLOYED before the link goes to students (Jan
Erik publishes it); until then sign-in, presence, quiz release and messages
are refused. The Jira menu names in J1 §1.6 and the free-tier limits are
still unverified.

## Day 2 morning slides (4 Dec 2026)

Jan Erik: "make slides for the day 2 morning". `_build/j2_slides.py` is the one source (template and keys copied from `UMEF/ia-production/_build/j2_slides.py`); run `python3 _build/j2_slides.py`. It writes `journee2-slides.html` (41 slides, linked from the Day 2 topbar, the Day 2 home and the hub's Day 2 card), `journee2-slides-enseignant.html` (50 slides with the "Solution" slides for every exercise and the quiz; unlinked, noindex, and the Day 2 buttons point to it on a device holding `jem_fb_session` outside student view) and `_private/journee2-slides.html`. The slides follow sections m1–m8 of `journee2.html` table by table: ⚠ change a table or an exercise on the page, change it in the generator too.

## Day 2 afternoon slides and the course menu (5 Dec 2026)

- `_build/j2pm_slides.py` (imports the template and `render()` from `j2_slides.py`) writes `journee2-apres-midi-slides.html` (26 slides, sections 2.9–2.12), `journee2-apres-midi-slides-enseignant.html` (28, with two example slides: questions per heading and a definition of done) and the `_private` copy. Linked from the Day 2 home, the top of section 2.9, the hub's Day 2 card and the course menu; the Day 2 swap sends the instructor device to the `-enseignant` versions. ⚠ The teacher deck is PUBLIC (unlinked): never put the client's hidden answers from `_private/camj-client-enseignant.md` in it.
- The shared course menu (`/shared/coursemenu.js`) is on for mpm503 (`menu` in courses.json, `fold:"icon"`: folded = no coloured bar, only ☰ in the top bar). ⚠ Its `sessions` MIRROR the hub's `DAYS` array, and the exam line the hub's exam card: change a date or a title in both. `projet.html` got `data-course`, `config.js` and `/track.js` for it.

## ⚠ Day 3 rebuilt as the TOOLS DAY (11 Dec 2026)

Jan Erik, the evening before: "tomorrow is learning the tools day. combine theory, applied learning, quizz for jira, github … ci/cd, git basics … (the Scrum ↔ GitHub mapping table) … and of vs-code in codespace". `journee3.html` was REPLACED (key `mpm503_w3_outils_progress_v1`, 12 sections, denominator 92, quiz 16). **The old Day 3 (INVEST, story map, planning poker, Monte-Carlo forecast, Kanban game, Scrumban) is only in git history before this date** — J4 (l.205, 450–451), J5 (l.392, d2), J6 (l.149, rcRows J3 lines), projet.html l.69, outils.html l.76/125, the hub's reading list (Cohn, Patton, Anderson "pour la journée 3") and the Jeopardy column still refer to it: decide where that content goes (exam material) before Day 4.
Sections: 3.1 `review1` sprint 1–2 review (`w3_projet_render`, `w3_revue`, `w3_retro1` now also names the tool that cost most time) · 3.2 `git` twelve words, commit-graph SVG, ten commands with the VS Code button, `.gitignore`; classify `gitRows` 8 · 3.3 `code` Codespace: what it is + quota (120 core-hours / 15 GB a month on a free account = 60 h on 2 cores, "as displayed fin 2026", NOT re-verified), `buildSteps` `cs` ten steps on a personal repo `essai-scrum` (create, codespace, tour, `!`+Tab page, `python3 -m http.server 8000` + Open in Browser, branch/commit/publish by buttons, PR, same in the terminal, a manufactured README conflict resolved with `git fetch; git merge origin/main`, stop the codespace); `w3_pr`, `w3_conflit` · 3.4 `ghscrum` the Scrum | GitHub | Jira table (Jan Erik's 12 rows + a Jira column; issue types = organizations only, labels otherwise; `Closes #n` only into the default branch); classify `ghRows` 9 · 3.5 `ghlab` eight steps on `essai-scrum` (labels, `.github/ISSUE_TEMPLATE/recit.md` with the DoD checklist, epic + sub-issues, Board project + In review, Iteration "Sprint" 1 week from 12 Dec + Number "Points", view `iteration:@current` + Fields sum, milestone 19.12, workflows, a PR `Closes #1`, Insights Burn up); `buildPick` g1–g8, `w3_gh_projet`, `w3_gh_compare` · 3.6 `jira` hierarchy, JQL table (4 queries), column limit, automation, reports, GitHub for Jira + smart commits; classify `jiraRows` 8 · 3.7 `ci` CI vs CD, `verifier.yml` line by line (checkout@v5, setup-node@v5 node 22, `node verifier.mjs`), cost; classify `ciRows` 6; the ten-step circuit to click in order (step `ordre`) · 3.8 `cilab` on the TEAM repo: `verifier.mjs` (no dependency: html lang/title/viewport, Supabase SECRET key = `sb_secret_…` or a JWT whose payload role is `service_role`, `node --check` every .js, JSON parse; tested in the scratchpad on a clean and a broken repo), the workflow, ruleset "Require status checks" = `verifier`, Render Auto-Deploy "After CI Checks Pass" if offered, each member breaks a PR on purpose; `buildPick` c1–c5, `w3_ci_run`, `w3_ci_rouge` · 3.9 `quiz` 16 questions, positions `1 3 0 2 1 0 3 2 1 0 2 3 1 0 2 3` · 3.10 `jiralab` `buildPick` j1–j7 on the team's Jira, `w3_jql`, `w3_jira_auto` · 3.11 `plus` eight more features (PR template, required approval + CODEOWNERS, secret scanning/push protection, Dependabot, releases/tags, Discussions, Copilot, devcontainer), `w3_plus` · 3.12 `s9` the sprint-3 planning with the 19 Dec milestone (unchanged fields; checklist p1–p6, p6 = DoD includes the green check). `journee.js`: the quiz messages now use the SHARE right (7/8, 5/8), identical for the 8-question quizzes. outils.html #vscode got a Codespaces paragraph (Codespaces is now taught; installed VS Code remains the project's default). courseprogress w3 total 12; registry labels and project section 3 (17 fields) updated. Tested headlessly (1280 + 390 px): 11/11 non-quiz sections, 76/92 with the quiz locked, quiz 16/16 closes the section, replay after reload, no errors, no sideways scroll. No slides for Day 3.

## `applications.html` · Comment une application est construite (12 Dec 2026)

Jan Erik: "create a tool to explain types of applications and the main programming languages roles in those applications. explain also front, back, server, api and other related topics". A tool page (no module, no progress, nothing written to the database; the self-check keeps its answers in `localStorage mpm503_apps_chk`), linked from the hub (card 11 in « Les outils du projet », and a sentence in the tools box), the course menu (`courses.json → menu.tools`, after `outils.html`) and the `outils.html` top bar (« Architecture »). Eight sections: #trajet (the path of a click, three scenarios × five steps — open the platform, save a quiz score through Supabase, an app with its own server), #mots (42 terms, each with a one-sentence definition and where it appears in the CAMJ project; search + six families), #types (ten application types, four layers each + what the PM must know; selecting one highlights its column in the matrix), #langages (19 languages with year, where they run, detail on click; filter by where they run), #tableau (language × type, ● common / ○ possible, "usages in 2026, not rules"), #camj (the platform layer by layer + what the current architecture cannot do: own results only, company sees its apprentices, monthly PDF), #verifier (12 items → front / hosting / API-back-end / database / team tool, immediate explanation), #questions (eight PM questions: web vs native, data location nLPD/RGPD, access rights, build/buy/rent, language choice, hosting cost at scale, release circuit, vendor dependency). Data lives in the page's own arrays (`SCEN`, `GL`, `TYPES`, `LG`, `MX`, `CHK`): add a language to both `LG` and `MX`, a type to both `TYPES` and every `MX` row. Tested headless 12 Dec 2026 at 1280 and 390 px (every widget, reload keeps the check, no errors, no sideways scroll).

## `scrum-jeu.html` · Le jeu Scrum (19 Dec 2026, Day 4)

Jan Erik, the morning of Day 4: "a business game (scrum) for my class today … 8 rounds real scrum … an e-commerce page for dentists and doctors, patient data, reservations … the client is a small hospital in Dakar … the participants should be the stakeholders of a scrum team (7-8 students) and should make decisions that impact the others and the client". ONE Scrum team, eight ROLES, one student per role on their own laptop: Product Owner (orders the Sprint Backlog, accepts or refuses the director's mid-sprint request), Scrum Master (shields the sprint, the retrospective improvement), front-end and back-end developers (pace, % on technical debt; back-end chooses hosting: clinic server / cloud outside Senegal / Senegal data centre), tester (manual / automated / minimal, strict definition of done), data-protection officer (strict / standard / minimal, approves health-data items going live), the clinic's director (mid-sprint request, budget, comes to the review), the chief physician (review, the item to push, training). A role nobody plays uses `SJ.defaultDec`. The client is the INVENTED Clinique Baobab, Dakar (8 doctors, 4 dentists, 30 % no-shows, budget 40 M FCFA ≈ 61,000 € at 655.957); 16 backlog items B1–B16 (value total 96, health-data items `s`, dependencies `need`); eight sprint events in `SJ.NEWS` (power cuts S3, press milestone B3+B5 by S4, CDP audit S5 with a 5 M FCFA fine under 60 compliance, a sick developer S6, screening campaign S7, board S8). Senegal's law 2008-12 and the CDP are named; the rules are simplified and say so. Team score = 35 % value + 15 % director + 15 % practitioners + 15 % compliance + 10 % morale + 10 % budget; personal score = 60 % team + 40 % the role's own measure. Calibrated in Node (scratch `scrum/cal.js`, 200 games): good play ≈ 94, defaults ≈ 73, everything blocked ≈ 64, rushing ≈ 48.
Files: `scrum-jeu.js` (model `SJ`, id `scrumdakar`, + the French display helpers shared by both pages), `scrum-jeu.html` (player page, no module, nothing counted), `scrum-jeu-tv.html` (the instructor's screen). Runs on the GBS engine `/GBS/bizgame/`, which got two options the same day, English defaults unchanged: **`cfg.tr`** (every visible string goes through `tx()`; the French dictionaries are in the two pages) and **`cfg.regForm()` / `cfg.regRead()`** (custom registration fields; the team record carries `r`, the role, which the screen now copies into `RES.teams`). Database: `mpm503/_release/scrumdakar/state|res`, `mpm503/<sid>/game/<g>/team|r<n>`; no rules change. Linked from J4's hero, the hub's Day 4 card and the course menu (`courses.json → menu.tools`). Tested headless with a stubbed database (seven players incl. `_jem`, three sprints, 1280 and 390 px, no errors); the escwa diplomacy game was re-run on the changed engine with no errors.

### The game from sprint 5 (19 Dec 2026, during the class)

Jan Erik, before launching sprint 4: "that game in the current state is too simple. there is no communication between the roles … enhance it from sprint 5 but allow us to keep the data until sprint 4". Every new rule is gated by `r >= SJ.NEXT` (5); 60 simulated games give identical sprints 1–4 with the old and the new code. From sprint 5: **the team room** (`#sjRoom`, every role's sent decision and a 200-character message, re-read every 4 s) · **the sprint goal** (`SJ.GOALS`; the PO picks, every other role states the goal it understood; ≥ 70 % agreement → capacity ×1.1, < 40 % → ×0.92; goal reached or missed moves the director's satisfaction) · **a dilemma per sprint** (`SJ.DIL[5..8]`: CDP audit, sick developer, untested screening page, fake demo; everyone votes, the accountable role decides, deciding against the majority costs morale) · **the developers' commitment** (`commit`, the forecast is the sum; a PO plan over 115 % of it costs morale, a kept forecast raises trust) · **the tester's focus item**. `SJ.norm` fills the new market fields on an old state.

## The Clinique Baobab project replaces CAMJ sprint 4 (19 Dec 2026)

Jan Erik: "for the remainder of day 4 I want them to actually build this platform … codespace, github, render, supabase, and the AI … 3 sprints", then "replace CAMJ sprint 4, two teams, Sunday dates, build it" and "I am the client … build also tools for me to give them instructions and feedback online". The two CAMJ teams (A, B) each build the game's appointment platform for real. Sprint 1 Sat 19 Dec in class (hand-in 16h30, client answers Sun 20 Dec 12h00) · sprint 2 Mon 21 → Sun 27 Dec (20h00; answer Tue 29 Dec 12h00) · sprint 3 Mon 28 Dec → Sun 3 Jan (20h00; answer Tue 5 Jan 12h00) · final review Sat 9 Jan (Day 5 §5.1, where "sprint 4" now means these three sprints). CAMJ resumes with sprint 5 on 9 Jan; the J4 crisis simulation is gone (in git history before this date). PO and SM fixed; three hats rotate (intégrateur, responsable données, responsable qualité); each member merges at least one pull request per sprint.

- **`_build/clinique_build.py`** is the one source (people, sprints, 20 stories = 100 points, nine prepared client messages). `python3 _build/clinique_build.py` writes `clinique-data.js` (`window.CLIN`) and `clinique-kit.zip` (from `_build/clinique-kit/`; `verifier.mjs`, the workflow and the issue template are copied out of `journee3.html`; `backlog.sh` creates the 20 issues with `gh`). ⚠ Change a date or a story there, never in the generated files.
- **`clinique.html`** (students): why, the client, teams and hats, the sprints, ten setup steps, the backlog, the data rules, the AI prompt, **the client's messages** (team A/B choice, re-read every 60 s) and **the hand-in form**.
- **`clinique-client.html`** (instructor only, AdminGate + FBAuth like `shared/results.html`): the newest hand-in per team and sprint, the review item by item (a refusal needs a reason), messages to A, B or both as one of four invented people, the list of what was sent with Withdraw.
- Data: hand-in `mpm503/<sid>/clin/s<n>` = {team, sp, site, repo, video, done[], prs, notdone, question, next, by, ts} and `clin/team`; client → `mpm503/_release/clinique/m_<ts>` = {to:'A'|'B'|'AB', who, kind, title, text, sp, ts} and `rev_<team>_<sp>` = {team, sp, who, items:{id:{d:'ok'|'ko'|'nv', c}}, text, next, ts}. No rules change (`_release/$mod/$ex`).
- J4 §4.7 is the clinic's sprint 1 (`w4_cl_equipe`, `w4_cl_objectif`, `w4_cl_site`, `w4_cl_retro`, `w4_retro`; the `crNum` controls and `w4_arbitrage/prevision/communication/sprint3` are gone). Hub card `#clinique`, sprint list, DAYS 4 and 5, `projet.html`, `journee5.html` §5.1 and `courses.json` (menu tool, project section 4) updated.
- Private: `_private/clinique-schema.sql` (the full database solution, tested on a local Postgres) and `_private/clinique-client-enseignant.md` (which message when, what to check per sprint).
- Tested headless 19 Dec 2026 with a stand-in database (hand-in, review, messages to one team, withdrawal, locked on a student device, J4 §4.7 completes; 1280 and 390 px, no errors, no sideways scroll). ⚠ NOT verified: `backlog.sh` against the real GitHub, the free-plan claims on the page (Copilot, Codespaces, Render static site settings, Supabase regions).
- ⚠ **Same day, later (Jan Erik: "ne leur décide pas les sprints … juste info sur le projet et des outils pour travailler et livrer. peut-être nous pourrons utiliser Jira aussi")**: the client fixes only the DATES. The students' data (`clinique-data.js`) no longer carries a sprint goal or a sprint per story (`sp` and `goal` stay in the generator as the instructor's own idea); the page's sprint table has no goal column, the backlog no "sprint" column, `backlog.sh` creates three EMPTY milestones and assigns no issue to them, the hand-in form lists all twenty elements and asks for the goal the team set itself (`goal`). Jira was considered and dropped the same hour ("qu’on utilise GitHub plutôt"): the backlog and the sprints are kept in GitHub issues and milestones only (`build_jira_csv()` stays in the generator, unused). The game and the clinic pages no longer name the CAMJ ("le sprint 4 prévu au cours", "votre premier projet").
- ⚠⚠ **Same afternoon (Jan Erik, about clinique.html: "this is doing the job for them. i do not want that. just give a good description on a new page. link it to the landing page and hide the old page")**: the students' page is now **`clinique-projet.html`**, a DESCRIPTION only: the client, the problem, the ten consultations with prices and the twelve practitioners, the need per user (patient, practitioner, director, data-protection officer) in prose, the constraints, what the team decides itself, the dates, the client's messages and the hand-in form. No backlog, no points, no setup steps, no kit, no AI prompt; it does not load `clinique-data.js`. `clinique.html` is a redirect to it; the old page is kept UNLINKED as `clinique-ancien.html` (the kit zip and `clinique-data.js` are still served, linked from nowhere a student goes). A hand-in's `done` is now a list of FREE LINES the team writes; the console reviews line by line and publishes `rev_<team>_<sp>.lines = [{t, d, c}]` (no ids, no points). J4 §4.7 is six steps: read the description, write your backlog, plan, build, hand in before 16h30, retrospective. The prepared client messages no longer name the kit's files.

## `cartes.html` · Les 200 cartes de l’examen (19 Dec 2026)

Jan Erik: "I said that the exam will be 50 cards randomly chosen out of 300 cards (multiple choice) … theory around this course (not necessarily covering the text in the 6 sessions). Agile and scrum project management + github (both project and code), codespace, and supabase … categories … level 1,2,3,4 … 4 options … hint, 50%-50% … minus point for wrong answer … draw 50 cards, but also … 1-300. Give a TIMER", then "200 not 300 cards". ⚠ **The exam's questions are these cards, and they are public on purpose** (the students train on them); the exam of 6 Feb 2027 = 50 of the 200.

- **`cartes-data.js`** (`window.CARTES`): ten categories × twenty cards (agile values · Scrum accountabilities · Scrum events · artefacts and commitments · stories and estimation · Kanban, predictive, hybrid · Git · GitHub project and review · Codespaces · Supabase). Per category 6 cards of level 1 (a definition), 6 of level 2 (one notion applied), 5 of level 3 (two notions), 3 of level 4 (a whole situation). A row = `[level, question, [RIGHT answer, three wrong], hint, cards of the same category it builds on (rank 1–20)]`; card number = 20 × category rank + rank. ⚠ The right answer is always FIRST in the file (the page shuffles), and a wrong answer must be about as long as the right one: the first draft had the right answer longest on 168 of 200 cards, now 27. Facts follow the Scrum Guide 2020; the Codespaces figures (120 core-hours, 15 GB, stop after 30 min, deleted after 30 days) were written from memory, not re-verified.
- **`cartes.html`**: three ways to work. (1) *Simulation de l’examen*: 50 cards drawn at random, a countdown (30/45/60/90/120 min, default 60 — the real duration of the 50 cards is NOT decided), no aid, no correction before the end, a grid to go back, handed in automatically at zero. (2) *Entraînement, 50 au hasard* and (3) *dans l’ordre* (all 200, or one category, or only the cards never answered right): immediate correction, **Indice** and **50 : 50**, a stopwatch. Marking: +1 right, **−0,25 wrong (`MALUS` at the top of the script; my choice, Jan Erik said only "minus point")**, 0 unanswered. Result per category and per level, the missed cards with the right answer, "refaire les cartes manquées". Kept on the device: `mpm503_cartes_run`, `_hist`, `_ok`. A finished SIMULATION is written to `mpm503/<sid>/mod/cartes/attempts/<id>` (the dashboard's Mock exam tab; `b` = the answered cards right or wrong); trainings are not sent.
- Linked from the hub (tool card 12, the grading line, the exam panel, the exam card) and the course menu. The hub's exam text was rewritten to say 50 cards; ⚠ `journee6.html` §6.4 still describes the old form (definitions, calculations, a case) and `index.html` still says "deux heures".
- Tested headless 19 Dec 2026 (70 checks, 1280 and 390 px). ⚠ The first test run was not stubbed for `firebasedatabase.app` and wrote four attempts under the invented student **`mpm503/awa-test`** in the real database: delete that node in the Firebase console.
