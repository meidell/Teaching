# UMEF · MIA 506 — Déploiement et pilotage des systèmes d’IA en production

`UMEF/ia-production/`, id = ns = storage prefix **`mia506`** (renamed 16 Nov 2026
from the calendar placeholder `ia-prod`; nothing had been stored under it).
MSc IA, programme MSc-AI-FR-26-27, **11 students**, Geneva campus. French only.

## Session parameters (for /new-session)

- **Engine**: UMEF/mfb545's, copied and renamed (journee.js, mlops.css = fintech.css,
  courseprogress.js, presence.js, exercises.js, answers.js, teams.js, lang.js).
  Pages `journeeN.html`, module ids `w1…w6`. Every 90-min block = 🎤 exposé
  (15–25 min, written out in full) + 🛠 atelier + 🔁 mise en commun — Jan Erik's
  mfb545 rule, applied here instead of the syllabus's "morning lecture / afternoon lab".
  No day timeline (`.daytl`) on the pages (mfb545 rule).
- **Dates**: Fri 20 Nov, 27 Nov, 4 Dec, 11 Dec, 18 Dec 2026, Fri 8 Jan 2027,
  09h00–12h15 + 13h30–16h45; blocks 09h00–10h30, 10h45–12h15, 13h30–15h00, 15h15–16h45.
  Final exam **Sat 6 Feb 2027 09h45**, 2 h, written. Keep `courses.json → schedule.dates`
  and the hub's `DAYS` in step.
- **Grading** 10 % participation (presence, ateliers, atelier deliverables: canevas,
  note de chiffrage, rapport d’incident, maquette du tableau de bord) · 40 % project ·
  50 % exam. The daily quiz is **self-assessment, not graded** (the syllabus names
  "quiz d’auto-évaluation"); it is still launched in class (`_release/<mod>/quiz`).
- **Teams**: three teams of 3–4 (`teams.js` IDS t1–t3, 4 seats). Syllabus said 3 × 3.
- **Running lab case, days 1–4**: **Jàppo Pay**, a FICTIONAL Senegalese mobile-money
  operator, fraud detection. `files/jappo_transactions.csv` (24 000 rows, 1–30 Oct 2026,
  317 frauds = 1.32 %) from `_build/dataset.py` (seed 506, deterministic). J1 trains it,
  J2 serves it (HF Spaces + Gradio), J3 writes its data contract/tests and injects
  corrupted data, J4 detects drift on it (Evidently). The team project is separate.
- **Notebooks**: `_build/notebook.py` writes `files/j1_modele.ipynb`; `--run <python>`
  executes it on the local CSV and prints the ➜ values. Opened in Colab from GitHub
  (`colab.research.google.com/github/meidell/Teaching/blob/main/UMEF/ia-production/files/…`)
  — works only once pushed; the CSV is read from the live site.
- **Writing**: WRITING.md, plus the mfb545 tone. Every number with unit, euro, source.

## Numbers checked on journée 1 (scikit-learn 1.9.1, 16 Nov 2026)

Temporal split train < 25 Oct (19 156 ops, 260 frauds) / test 25–30 Oct (4 844, 57).
Pipeline(StandardScaler + OneHotEncoder, LogisticRegression balanced): at 0.5 recall
0.79 (45/57), precision 0.05, 938 honest blocked; AUC 0.888; at 0.9: 99 blocked,
19 frauds, 80 honest; suspicious op 0.991, ordinary 0.050; joblib 3.8 KB, ONNX
1.6 KB, same probability. Capacity exercise: 50/s at peak, 50/s per core, 2 machines,
72 €/month vs batch 33.3 min → 1.50 €/month (price 0.05 €/h is FICTIONAL, labelled).
⚠ `num()` reads "0,991" as 991: ask three-decimal values in %.

## Deviations from the syllabus (told to Jan Erik 16 Nov 2026 — confirm)

1. Report + code due **Fri 15 Jan 2027 23h59**, not Tue 5 Jan: the 5 Jan date fell
   before Day 6 (governance/compliance, risk audit) and the presentation. Shown on the hub.
2. Each block mixes exposé and atelier (see above).
3. Three teams of 3–4 (11 students).
4. One running lab case J1–J4 (Jàppo Pay), made explicit.
5. A first AI-Act risk class goes into the J1 canevas (case 6); Day 6 does the detail.
6. Hand-in place not yet decided (UMEF platform per syllabus, or this site as in
   mfb545) — the hub says "indiqué avant la journée 5".

## ⚠ INDIVIDUAL projects, no teams (20 Nov 2026)

Jan Erik, during day 1: "no group project. individual projects". The 40 % project is done
ALONE and graded individually; this overrides every "team" line in this file (Teams: three
teams of 3–4; deviation 3). The teams board left the hub (`teams.js` is no longer loaded),
day 1's field is `w1_projet` (was `w1_equipe`), `courses.json → project` lists day 1's ten
real fields. ⚠ Open: the 8 Jan presentation length (the hub says "indiquée avant la journée
5" — 11 individual talks of 15 + 10 min do not fit one afternoon) and the 15-page report
limit (kept). Day 5's red-teaming and day 6's risk audit are done on ANOTHER STUDENT's
system. Same day: "Ce cours en bref" panel (`#enbref`) added to the hub, the "Le déroulement
d’une journée" block removed, a "▶ Diapositives" button in the top bar of the day page and
the hub. Slides: `journee1-slides.html` (85 slides, no solutions, public, linked) and
`journee1-slides-enseignant.html` (101 slides with solutions, public but UNLINKED — the day
page's button switches to it on an unlocked instructor device); both generated, source deck
in `_private/journee1-slides.html`. Teacher solution PDFs for 1.1, 1.2, 1.4, 1.5 in `_private/`.

## ⚠ Day 1 rebuilt as a DOING day (19 Nov 2026) — the model for journées 2–6

Jan Erik, the evening before day 1: "I can not give this course in its current form. The
course must be learning by doing", "build the Python editing windows into the site. This
MUST be a DO class. We DO and USE THE TOOLS and then they learn." **No exposé opens a
block any more** (this replaces the "🎤 exposé + 🛠 atelier" rule above for this course):
students do the thing with the real tool, and a short mise en commun names what they met.
The first version (four exposés, Colab notebook, canevas) is `_private/journee1-v1-exposes.html`
and git history; `files/j1_modele.ipynb` is no longer linked.

- **Morning, in the page** (`/shared/codelab.js`, Pyodide, shared namespace `data-ns="j1"`,
  blocks `e1…e10`, checks = `<script type="text/python" id="chk2…chk9">`): load the CSV
  (the setup `j1setup` writes it into Pyodide's file system so `pd.read_csv("jappo_transactions.csv")`
  is real code), count frauds, explore, split by date, write `preparer()` (≥ 5 numeric
  variables; the check refuses the `fraude` column, non-finite values, and a function that
  fails or returns other columns on ONE raw operation — the `pd.get_dummies` trap), train any
  classifier, count blocked/missed/honest at 0.5, the class challenge (≤ 100 honest blocked;
  chk8 leaves `_score`, the page writes it to `w1_score`, shown with data-board), `predire()`
  + asserts. Pyodide 314.0.7 ships scikit-learn 1.8.0 / pandas 3.0.2; first run ≈ 32 MB.
- **Afternoon, a real server**: the page zips the student's own code as `modele.py` with
  `files/service/{app.py,Dockerfile,requirements.txt,README.md}` + the CSV (a stored zip built
  in JS) for a **Hugging Face Docker Space** (FastAPI on 7860, one request at a time on
  purpose, CORS open, a crash in `predire()` returned as 500 JSON). `requirements.txt` pins
  the Pyodide versions — change both together. The service RETRAINS at start-up; the page
  says it is a shortcut and day 2 replaces it with a versioned model file. Widgets: who-are-you,
  two test operations, four malformed operations, a load test (60 operations at 1/5/20/50 in
  parallel; text/plain POST so there is no preflight), whole class on one address. Then
  batch vs one-at-a-time (e10), the six capacity calculations (c1–c6, unchanged), incident
  report, teams, quiz (8 new questions, positions 1 3 0 2 2 0 3 1).
- Sections s1…s7, `courseprogress.js` total 7. Fields: w1_signes, w1_score, w1_pourquoi,
  w1_manque, w1_url, w1_ecart, w1_charge, w1_entrees, w1_incident, w1_equipe.
- Reference results (≤ 100 honest): logistic + the 9 variables of `_private/j1_solution.py`
  at 0.9 → 14 of 57 frauds, 77 honest; random forest (100 trees) at 0.4 → 15, 77.
- Tested 19 Nov 2026 headless (Playwright): every step right and wrong, reload (earlier steps
  re-run by themselves), the zip, the service started from that zip (same probability as the
  browser), all widgets against a local uvicorn, 390 px. **NOT tested: creating the Space on
  Hugging Face** (needs an account) — Jan Erik deploys his own once; guide in
  `_private/journee1-guide.html`.
- Consequences for later days: day 2 no longer "puts the model online" (done on day 1) — it
  starts from the students' Spaces (artefact + version, MLflow, real prices). The deployment
  canvas, the three failure cases and the law left day 1: place them in days 2 and 6.

## Senegal and West Africa toned down (19 Nov 2026)

Jan Erik: "just tone down senegal, ouest-africaine". Jàppo Pay is now "un opérateur de
paiement mobile fictif" with no country (hub, journée 1, notebook, courses.json); amounts
stay in FCFA (the CSV columns are `*_fcfa`). Section 1.6 is "Les outils, les contraintes du
terrain et la loi": the five constraints are general, West Africa is one example (cloud
regions); the laws are the AI Act, "the data-protection law of the country concerned"
(RGPD, Swiss LPD, loi 2008-12 as three examples) and conventions (108, Malabo). Keep this
level in journées 2–6: a general statement first, a West African fact only as an example.

## Facts verified 16 Nov 2026 (re-check before Day 6)

- AI Act: Reg. (EU) 2024/1689 in force 1 Aug 2024; prohibitions 2 Feb 2025; the
  **Digital Omnibus, Reg. (EU) 2026/1744** (OJ 24 Jul 2026, in force 27 Jul 2026)
  moved Annex III high-risk obligations to **2 Dec 2027** (Annex I products to
  2 Aug 2028); Art. 50 transparency not deferred. Annex III 5(b) creditworthiness is
  high-risk, fraud detection explicitly excluded; 5(d) emergency patient triage.
- Senegal: loi 2008-12 still in force (reform pending since 2019; the 2026 digital-
  security bill does not replace it). Malabo Convention in force 8 Jun 2023.
- No AWS/Azure/Google cloud region in West Africa found; African regions in South Africa.
- Cases: Beede et al. CHI 2020 (11 clinics, Pathum Thani + Chiang Mai, Nov 2018–Aug
  2019; no rejection % stated on the page — not verified); Zillow Offers wind-down
  2 Nov 2021, Q3 2021 inventory write-down $304 m, ~25 % staff (~2 000); Amazon CV
  tool, Reuters (Dastin) 10 Oct 2018. Gartner press release 29 Jul 2024 (≥ 30 % of GenAI
  projects abandoned after PoC by end 2025 — a forecast). The "87 %" (VentureBeat 2019)
  is flagged on the page as unsourced.

## To do before Day 1 goes to students

- **Publish the `mia506` rules block** (firebase-database-rules.json) — until then
  sign-in, presence, teams and messages are refused.
- Push, so the Colab link and the CSV URL resolve; open the notebook once in Colab.
- Day 5 needs an LLM for the RAG atelier: decide (free Gemini API key from Google AI
  Studio, or a small open model on Colab's GPU).

## The step-by-step solution, in French (27 Nov 2026)

Jan Erik: "give me the solution as a python script. a pdf — and give me small texts (in the
solution) so that I can explain — step by step — until the hugging face upload".
`_private/j1_solution.py` was rewritten as that script: eleven `# ===== ÉTAPE n` blocks, `#>`
lines = the text to say (what we do, why, the traps), `#=` lines = the expected output, `#$` =
shell; steps 1–9 are the page's code windows (random forest, 100 trees, `SEUIL_FINAL = 0.4` →
15 of 57 frauds, 77 honest; the logistic variant is named), steps 10–11 are the six files and
the Hugging Face Space, with the local uvicorn check. The same file IS a valid `modele.py`: run
end to end with pandas 3.0.2 / scikit-learn 1.8.0 (a venv; the system python3 has no sklearn),
all asserts pass, and the real service (`files/service/app.py`) was started with it and answered
`GET /` and `POST /predire` (0.544, bloquer) on 27 Nov 2026. `_build/solution_pdf.py` parses the
script and writes `_private/j1-solution-pas-a-pas.html` + `.pdf` (10 pages, Chrome headless — ⚠ a code line wider
than the page makes Chrome shrink the WHOLE document, so `pre` has `overflow-wrap:anywhere`);
the script is the single source — edit it, re-run the generator. Both outputs stay in `_private/`.

## Tool: `regression-logistique.html` (20 Nov 2026)

Jan Erik, during day 1: "a tool for understanding logistic regression using easy examples and
widgets". One scrolling page, no engine, no progress tracking, own inline JS and SVG (styles
`rl-*` in the page). Five steps: (1) 20 students, hours revised → passed or failed; the S curve
with sliders for weight w and bias b, a least-squares straight line to show why it fails;
(2) the calculation for one person (score, probability, odds, e^w); (3) the log-loss and a button
that animates to the fitted values (Newton in the page: w 1.42, b −5.71, loss 0.319, 17 of 20);
(4) a payment operation with six weights INVENTED for the example and labelled so (contribution
bars; the unit changes the weight, hence StandardScaler); (5) the threshold on 40 fixed operations
(8 frauds): blocked, missed, honest blocked, recall, precision. Five control questions (answers
50 · 2 · 59.9 · 7 · 0.80, absolute tolerances). Linked from journée 1's top bar and its
"train a model" step, and from the hub's top bar. Tested headless at 1280 and 390 px.

## Journée 2 built (27 Nov 2026, the morning of the class) — artefact, registre, service v2, prices

Jan Erik, 27 Nov 2026 09h: "give me an answer pdf to all the typical answers for this journée 1. then
create journée 2". Both done the same morning.

- **`_private/j1-reponses-types.pdf`** (+ `.html`, generator `_build/j1_reponses_pdf.py`, French): every
  question of day 1 — code steps 1–9 in brief, each ✍ field with a model answer, the four malformed
  inputs (RF and LR answers), experiment 3, the six calculations, the quiz. ⚠ The random forest's
  probabilities differ in the third decimal between machines (0.533 here, 0.544 in an earlier run; the
  0.70 row of the step-8 table gives 4 or 5); `j1_solution.py`'s `#=` lines now say 0.533.
- **`journee2.html`** (sections s1…s7, module `w2`, `courseprogress.js` total 7, live): built on day 1's
  model, Pyodide in the page. Blocks `e1…e6` share ns `j2`; **`e2`/`e3` are PREFILLED with the student's
  own day-1 code read from this device's localStorage** (`codelab:/UMEF/ia-production/journee1.html:e5`
  = preparer with the X_train lines stripped, `:e6` = the model, `SEUIL_FINAL` from `:e8`), else the
  reference solution — the page says which. e4 = the artefact (a dict: modele, seuil, variables in order,
  version, date, library versions → `modele-1.0.0.joblib`), size, SHA-256, reload, max |Δp| must be 0;
  e5 = a second version (reference: the logistic Pipeline at 0.9) + `registre.json` + `promouvoir()`, the
  check RECOMPUTES every count and every hash from the files (exactly one `production`); e6 =
  `predire_v2()` loading the production entry, columns compared to `ART["variables"]`, version in the
  reply — the check swaps `preparer` for one that renames a column and demands `{"erreur"}`; **e7 runs the
  ASSEMBLED modele.py (e2 + e6) in the EMPTY namespace `j2srv`** (`CodeLab.run('e7', text)`), as the
  server will — a predire_v2 that leans on `modele`/`X_test`/`SEUIL_FINAL` passes e6 and fails here with
  a message naming the cause; only then the zip button opens. `service_v2.zip` = `files/service-v2/*`
  (app.py v2: GET / returns `version_service:"2"`, `version_modele`, `empreinte`, `duree_demarrage_s`,
  `entrainement_au_demarrage:false`; requirements pin numpy 2.4.6 + joblib 1.5.3 beside sklearn/pandas —
  ⚠ Pyodide 314.0.7's versions, change together) + registre.json + every `.joblib` the registry names
  (read from Pyodide's FS with the NEW `CodeLab.readFile`) + modele.py. No CSV: the page tells students
  to delete it from the Space. Step 8 records the v1 server (`w2_avant`, readonly); step 9 = **the
  downtime watch**: GET / every 2 s during the Space rebuild, dots green/red/blue, stops after three
  v2 answers, prints the seconds without answer (`w2_apres`, `w2_interruption`). 2.3 names artefact,
  semver, hash, registry/promotion (MLflow Model Registry named, not installed), reproducibility,
  downtime (blue-green, rolling; canary → day 3). 2.4 = **seven numeric checks with the PUBLISHED prices,
  consulted 27 Nov 2026**: HF Spaces CPU Upgrade $0.03/h (huggingface.co/docs/hub/spaces-gpus), Cloud
  Run request-based $0.000024/vCPU-s, $0.0000025/GiB-s, $0.40/M requests (cloud.google.com/run/pricing),
  1 $ = 0.91 € stated; A 21.60 $, B 25.92 + 21.60 + 1.35 = 48.87 $, B/A 2.26, break-even 23.9 M
  calls/month, C 0.51 $; a live calculator; the **note de chiffrage** (`w2_chiffrage`, a syllabus
  deliverable). 2.5 = the project: CSV upload into Pyodide's FS (`CodeLab.writeFile`, new), `p1`
  (ns `proj`) artefact + registre, `p2` (ns `projsrv`, empty) = the server file, `service_projet.zip`,
  a second Space (`w2_projet_url`), the deployment canvas (`w2_canevas`). 2.6 = the three failure cases
  (Thaïlande/Beede 2020, Zillow 2021, Amazon 2018) as recorded picks (`buildPick`, k1–k3; two defensible
  answers each). Quiz 8 questions, positions 2 0 3 1 2 0 3 1. Fields: w2_versions, w2_url, w2_avant,
  w2_apres, w2_interruption, w2_outil, w2_chiffrage, w2_projet_url, w2_canevas (courses.json project §2).
- **`/shared/codelab.js` gained `CodeLab.readFile(name)` / `writeFile(name, bytes)`** (Pyodide FS) — the
  only shared change.
- **Slides**: `_build/j2_slides.py` is the single source → `_private/journee2-slides.html` (48, with
  solutions), `journee2-slides-enseignant.html` (same, public, unlinked; the page's button switches to
  it on an instructor device), `journee2-slides.html` (42, no `k-sol`). Hub: a second "▶ Diapositives ·
  journée 2" button.
- **Solution**: `_private/j2_solution.py` (12 `ÉTAPE` blocks, `#>`/`#=`/`#$`; steps 1–6 run end to end
  in a venv with the page's versions; steps 2 + 6 ARE the server's modele.py — step 6 redefines the two
  test operations for that reason) → `_build/solution_pdf.py 2` → `_private/j2-solution-pas-a-pas.pdf`
  (the generator now takes the day number). Reference: RF 4.4 MB (3.9 MB from Pyodide), loads in
  ~10 ms vs 0.7–1.3 s of training; LR 2.3 KB; 1.1.0 (LR, 0.9) promoted in the reference: 14/77 vs 15/77–78.
- **Tested 27 Nov 2026 headless** (Playwright, `scratchpad/test_j2.py`): prefill without day-1 code,
  e1–e7 right and wrong (wrong hash, two productions, no columns check, a predire_v2 using a morning
  global → refused by e7 only), the zip download, the files read back from Pyodide, c1–c7, the
  calculator, p1/p2, the picks, the prefill WITH a student's day-1 code (X_train/print lines stripped,
  SEUIL_FINAL carried over), 390 px (no section overflows; the 426 px scrollWidth on every mia506 page
  comes from theme.js's button in the top bar and was 512 px on journée 1 already — not touched).
  **The zip the BROWSER made** (Pyodide, Python 3.14 pickles) was unzipped and started with uvicorn
  under Python 3.12 + the pinned versions: GET / (0.71 s start, no training, version 1.1.0) and
  POST /predire (0.991, bloquer, version 1.1.0) answered; the 3.9 MB forest artefact loads too.
  ⚠ A chk6 bug found by the test (the swapped `preparer` called itself → RecursionError on every
  student) was fixed before commit. **NOT tested: the Space rebuild on Hugging Face and its downtime** —
  the watch widget is written against the documented behaviour (503/no answer while Building).
- ⚠ Hugging Face's docs page (27 Nov 2026) says "CPU Basic has no hourly cost, but creating a new Space
  that runs on compute (Gradio or Docker) requires a paid plan" — if a student cannot create the second
  Space for the project, that is why; day 1's Spaces already exist and are untouched by it.
- Not done: an English instructor's guide like `journee1-guide.html` (the French step-by-step PDF and
  the teacher deck carry the same content); day 3 still to build (data contract of the PROJECT, tests
  against corrupted data, GitHub Actions deploying the Space).

## ⚠ Hugging Face Docker Spaces became PAID → GitHub + Render (27 Nov 2026, during the class)

Jan Erik, in class: "docker is paying…", "maybe render?", "do it so that we deposit our files via github,
so we need a repository on github first and then install this on render. and then we need to set the
settings on render and so on… to be able to continue day 1". Since November 2026 Hugging Face's docs say
"Gradio and Docker Spaces run on compute and require a paid plan to create" (forum: new free accounts
have a CPU-basic quota of 0; Spaces created before keep running). **The server path of BOTH days is now
GitHub + Render**: a PUBLIC repo (`github.com/new`, then "uploading an existing file" with the zip's
files, "Commit changes"), then `dashboard.render.com` → New + → Web Service → Public Git Repository
(the repo URL) → Name · Language Python 3 · Branch main · Region Frankfurt · Build Command
`pip install -r requirements.txt` · Start Command `uvicorn app:app --host 0.0.0.0 --port $PORT` ·
Instance Type Free → Deploy. Free: no card, 512 MB, spins down after 15 min idle, ~1 min to wake,
zero-downtime redeploys, redeploys on every commit (render.com/docs/free, checked 27 Nov 2026).
- **journee1.html** section 1.4: the "before you start" tick is GitHub + Render accounts; step 11 is A (the
  repo) + B (the service, settings listed); the URL placeholders are `…onrender.com`; `cleanUrl` still
  accepts an hf.space address (a student with a surviving Space keeps using it; the page says so). The
  zip is unchanged (Dockerfile/README stay, "Render ignores them"). Day-1 slides: the six Étape 11
  slides replaced by seven (A 1–2, B 1–3, the failure table), the two Expérience slides patched;
  `_private/journee1-slides.html` is still the hand-written source (102 slides), public decks
  re-rendered from it by stripping `k-sol` and renumbering (86 / 102). `j1_solution.py` step 11 and
  `j1_reponses_pdf.py` step 11 rewritten; both PDFs regenerated. `_private/journee1-guide.html` (English,
  20 Nov) NOT updated — it still describes Spaces.
- **journee2.html** 2.2: step 8 = the day-1 server's state if it still exists (`#srvUrlOld`, or the
  button "Je n'ai plus de serveur de la journée 1" which fills `w2_avant`); step 9 = A the repo, B the
  service, C **start the watch before clicking Deploy** (measures seconds to the first answer), D promote
  the other version by editing `registre.json` on GitHub (Render redeploys; the watch shows whether the
  relay had a gap — Render is blue-green, Hugging Face rebuilds in place), E the cold start after lunch.
  The watch is generic: labels 'ko' / 'v1' / 'v2:<model version>', starts from whatever answers first,
  stops after three consecutive answers of another label, 30-min cap. A Space-update box remains for
  students whose Space survived. 2.3's downtime row and 2.4's note name Render; the project's second
  server is a second repo + Render service. Slides (`j2_slides.py`, 51/45) and `j2_solution.py` steps
  8–9 rewritten; PDF regenerated.
- Day-2 headless test re-run after the rewrite: all steps pass; the only "error" was a 429 from a
  CDN/Firebase resource after seven runs in a row (rate limit, not the page). ⚠ **Not tested: Render
  itself** (account creation, the settings form's exact labels, the deploy time with the training
  modele.py on a 0.1-CPU free instance — expect 30–90 s of training at every start on day 1's file).
- Day 3 consequence: GitHub Actions on these repos (tests on every commit) → Render auto-deploys; the
  "canary" idea needs a second service or a flag in registre.json.

## Journée 3 · vendredi 4 décembre 2026, 09h00–15h00

La J2 reste le point de départ : les étudiants gardent le service v2, le
registre et les artefacts. La page J3 ajoute huit sections et son carnet
(`w3`). Le kit `files/service-v3.zip` reprend le code de
`files/service-v3/` pour une branche `j3` et un deuxième service Render.
Les essais croisés sont des vérifications convenues du contrat sur les
opérations fictives. Le workflow pytest est dans le kit afin que chaque
dépôt étudiant l’exécute avant son déploiement Render. Le schéma `jappo`
sépare les transactions importées, le journal et les états d’alerte.
Le lot du 4 décembre contient 4 lignes conformes et 6 refus. Les simulations
écrivent une référence, un incident, une reprise et une dérive dans des
séries distinctes des appels d’API. La maquette intégrée reprend les mêmes
chiffres. Les diapositives portent les horaires détaillés, et les exercices
de reprise restent individuels.

### Journée 3, sections 3.1 à 3.4 réécrites (10 Dec 2026)

Jan Erik followed the page himself in a codespace and got lost three times ("this is very confusing for the
students"): where the kit files go and what "le terminal du dépôt" is; whether Day 3 is version 2 or 3; and
`/docs` of a version 2 service showing "No parameters" (Execute sends an empty body, answer 500). Changes:
- Home screen: a table "where each version is" (branch `main` = v2, branch `j3` = v3, the Day 2 Render service
  stays v2, a NEW Render service on `j3` = v3 from section 3.4) and how to tell (`version_service` on `GET /`,
  which both versions answer).
- 3.1: the codespace is THE path (Code → Codespaces), with five commands that create `j3` and copy the kit,
  hidden folders included (`cp -r service-v3/. .`); what the import prints. Local Python is the README's path.
- 3.2: the expected first result is **16 passed** (17 after the zero case); where the negative-amount case is
  (first couple of the parametrize list); the red test `test_entree_refusee[montant_fcfa-0]`, `assert 200 == 422`.
  Run in a scratch venv 10 Dec 2026.
- 3.3: says first that the partner's service is normally v2 at this point; one box per version (v2: `curl` from
  the codespace with `-d @donnees/operation.json`; v3: `/docs`, Try it out, Request body).
- 3.4: "this is where version 3 goes online"; the three git commands; Render: New + → Web Service, repo chosen
  from the linked GitHub account (not the public address, or there is no auto-deploy), Branch `j3`, Language
  Docker; then Auto-Deploy → After CI Checks Pass. ⚠ The Render and Actions steps were NOT tried by hand.
- The kit README's terminal paragraph was rewritten and `files/service-v3.zip` rebuilt (20 files).
- No id, `data-work` key or section id changed. Sections 3.5 to 3.8 were only touched to name the terminal.


### Journée 3, section 3.7 réécrite (10 Dec 2026, evening)

Jan Erik: "let's continue where we left off earlier with section 3.7". Same treatment as 3.1 to 3.4: why the
section exists; incident, reprise, dérive, alerte and seuil defined; a table of the three alerts and their
thresholds; a box "prepare three terminals" (1 = Streamlit from 3.6, 2 = surveillance, 3 = simulations; a new
terminal needs `DATABASE_URL` again with the `read -rsp` lines); Part A incident then reprise, Part B dérive,
each step with the command and the output to expect; what a drift does not say about the model; the report in
four sentences; a table "if a command does not give the expected result". The outputs on the page come from a
REAL run on 10 Dec 2026 against a throwaway local PostgreSQL 14: incident = 30.0 % errors, p95 457 ms, two
alerts true; reprise = 0.0 %, 44 ms, all false; dérive = median 40 000 against 20 000 (+100 %), 24 blocked,
only `derive_montant_pct` true. ⚠ Not tried: the same steps in a codespace against Supabase, and the Streamlit
page itself (its labels were read from `dashboard.py`). No id or `data-work` key changed. Sections 3.5, 3.6
and 3.8 are as before.

## Journée 4 built (10 Dec 2026, for Fri 11 Dec) — surveiller et piloter

Jan Erik: "build day 4 of this class. make the explanations explicit and layman to follow". `journee4.html`
(module `w4`, nine sections, `courseprogress.js` total 9, live) + `journee4-config.js` + `journee4-atelier.js`.
The page is ASSEMBLED by a scratch script from a template and nine code files; the tracked page is the source
now (edit it directly; code inside `.codelab` divs is HTML-escaped).

- **Data: `files/jappo_novembre.csv`** from `_build/dataset_nov.py` (seed 5064, October's generator): 28 000
  operations, 1 Nov–5 Dec 2026, 5 600 a week, one change per week. S1 nothing · S2 merchant payments 29.8 → 45.4 %
  (PSI 0.108, the model blocks less) · S3 an app update makes 27 % of honest clients a "new device" (3.0 → 28.3 %,
  PSI 0.645, 609 blocked instead of ~100, 577 honest) · S4 and S5 fake merchant QR codes: half of the merchant
  payments of 4 000–6 000 FCFA by day, known phone, ≤ 2 operations in 24 h are frauds (frauds 64 → 173/167 a week,
  every PSI under 0.01, recall 21.9 → 10.4 → 5.4 %). ⚠ Regenerate the file and every number on the page, in the
  quiz and in `_private/j4-solutions.md` moves.
- **Sections**: 4.1 three figures per week by hand (e1 given, e2 checked, three numeric checks) · 4.2 PSI worked
  on two categories, a hand calculation (0.097 → "0,10": `num()` cannot read three decimals after a comma), e3 the
  formula, e4 seven columns × five weeks · 4.3 e5 the reference forest trained on ALL of October at 0.4, e6 blocked
  per week (known the same day) · 4.4 labels and their delay (7 days, an assumption stated on the page), e7 missed
  frauds and recall, e8 what the missed frauds look like, concept drift, the feedback loop (two numeric checks) ·
  4.5 **Evidently in the codespace** (`files/derive/rapport_derive.py`, `evidently==0.7.23`, API `Report([DataDriftPreset(method="psi")])`,
  `.run(current_data=, reference_data=)`, `.save_html`, `.dict()["metrics"]`; six actions, the expected terminal
  output printed on the page, a ready-made `files/derive/rapport_semaine_3.html` (4 MB) as the fallback) · 4.6 SLI,
  SLO, error budget (216 min · 54 000 calls · 16.7 %), the alert table with two lines for the student · 4.7 e9 four
  models judged on week 5 (A October 9 of 167 frauds / 80 honest blocked · B + weeks 1–3: 9 / 52 · C + weeks 1–4:
  21 / 58 · D week 4 alone: 94 / 236), periodic / triggered / sliding window / champion–challenger / shadow · 4.8 the
  PROJECT: five technical and five business indicators, one per line (a line counter; the section needs 5 + 5 lines
  and the retraining rule), the individual checkpoint · 4.9 quiz, ten questions (positions 1 0 2 1 2 0 1 2 0 1).
- Checked code blocks e2, e3, e6, e7, e9 count as steps `lab_*`; shared namespace `j4`; setup `j4setup` writes both
  CSVs into Pyodide. Fields: w4_constat, w4_psi, w4_bloque, w4_concept, w4_evidently, w4_alertes, w4_politique,
  w4_projet_tech, w4_projet_metier, w4_projet_politique (courses.json project §4).
- **Tested 10 Dec 2026 headless** against the real Pyodide: all nine blocks with the solutions (same numbers as a
  local run with pandas 3.0.2 / scikit-learn 1.8.0), four wrong answers get their own message, the numeric checks,
  s1–s8 marked, reload (e6 alone re-runs e1–e5 in 7 s; e9 takes 7 s), 390 px with no sideways scroll, no page error.
  Evidently run locally on Python 3.12 for weeks 2, 3, 4. ⚠ NOT tried: the six actions inside a real codespace
  (the Download entry of the file explorer, the install time), and Evidently on Python 3.14.
- The hub says a 15-minute individual checkpoint: 11 students × 15 min = 165 min, so the page starts it at 13h30
  while the others do 4.6–4.8. No slides and no solution PDF yet; the answers are in `_private/j4-solutions.md`.
- **Slides and cheat sheet (18 Dec 2026).** Jan Erik: "for day 4 and day 5, prepare a cheat sheet for the missing code
  bits and give me slides — also explaining the code". `_build/j4_slides.py` (j5's template, a "Le code → ce qu'il
  fait" table under every code block, given blocks e1/e4/e5/e8 explained too) → `_private/journee4-slides.html` +
  `journee4-slides-enseignant.html` (47, public, unlinked; the day page's link switches to it on an instructor
  device) + `journee4-slides.html` (38, no `k-sol`), linked from the day page's download row; the hub card's button
  comes from topbar.js. The outputs on the slides come from a real run of the page's code with the solutions
  (pandas 3.0.2, scikit-learn 1.8.0, 18 Dec 2026): blocked 101 · 68 · 607 · 115 · 91, recall S3 37.8 / S5 6.0 %,
  models A 10/81, C 21/61 — a few units off the page's figures, and the slides say so. No slide overflows at
  1280×720. **Cheat sheet for days 4 AND 5**: `_private/antiseche_pdf.py` (in `_private/` because it is an answer
  key) → `_private/antiseche-j4-j5.html` + `.pdf` (2 pages: every line to write, what it does, the expected result,
  the calculations, the quiz answers); a copy on the Desktop.

## Tool: `psi.html` (10 Dec 2026, the evening before day 4)

Jan Erik, while walking through section 4.2 ("why did you add them up?", "total change of what?"): "build an
extra tool card on the landing page of the course to understand PSI". Same skeleton as
`regression-logistique.html` (one scrolling page, no engine, no progress, own inline JS/SVG, styles `ps-*`).
Five steps: (1) two shares of `nouvel_appareil`, the table of journée 4 recalculated live (difference, ln of
the ratio, product, sum), a scale with 0.1 and 0.25, presets (identical, 3 → 6 %, week 3 = 3 → 28.3 %);
(2) why the rows are added and why no product is negative, a curve of the PSI of a 25-point rise by
starting share; (3) `type_operation` with October's real shares (45.95 / 29.81 / 14.07 / 10.17 %), a slider
for merchant payments and week 2's four real shares (PSI 0.108); (4) a numeric column in ten slices, on an
INVENTED lognormal amount (labelled so) multiplied by a factor; (5) what the PSI does not say (direction,
whether the model is wrong, a change of meaning, small samples), with no result of sections 4.3–4.4 on the
page. Four control questions (0.081 · 0.275 · 0 · 0). ⚠ The sliders can also give the answer of journée 4's
own check "30 % → 45 %": accepted, it is a tool. The hub has a new section "Les outils pour comprendre"
(`#outils`) with two cards, this tool and the regression tool; journée 4 section 4.2 links to it. Tested
headless at 1280 and 390 px (four answers accepted, no page error, no sideways scroll on the tool; the
hub's phone overflow comes from its top bar and was there before).

## Journée 4 section 4.5: Evidently needs Python 3.12 and pandas 2 (10 Dec 2026, the evening before)

Jan Erik ran action 4 in his codespace: `pip install evidently==0.7.23` under the codespace's Python 3.14
fails at import (`pydantic.v1 … ConfigError: unable to infer type for attribute "relative"`), and under
Python 3.12 with pandas 3 it fails too (`cannot import name 'infer_dtype_from_object'`). Action 4 now makes a
separate environment: `python -m pip install uv` · `uv venv --python 3.12 ~/venv-derive` ·
`uv pip install --python ~/venv-derive "evidently==0.7.23" "pandas<3"` · `source ~/venv-derive/bin/activate` (in THIS order: once the new environment is active, `uv`, which lives in the first environment, is no longer on the PATH — Jan Erik hit "uv: command not found"). Reproduced on this
machine (Python 3.12.12, pandas 2.3.3, numpy 2.5.5): weeks 2, 3 and 4 print the tables the page shows
(0.108 · 0.645 · all under 0.01). The earlier note "checked on Python 3.12" was on pandas 2. Not run in a
real codespace by me.

## Tool: `reseau-de-neurones.html` (11 Dec 2026)

Jan Erik: "create a new tool - neural networks … step-by-step … for a layman … widgets and examples. first an easy
example of height and age from zero to 18 (linear regression) and then zero to 80 - and after that another slightly
better example for nn. show also how we calculate the coefficients (back propagation)". Same skeleton as `psi.html`
(one scrolling page, no engine, no progress, inline JS/SVG, styles `nn-*`; `window.NNTOOL` exists for tests). Eight
steps: (1) a line on 19 heights, ages 0–18 (best line 73.7 + 6.13 × age, typical gap 7.2 cm); (2) the same plus 13
adult heights to 80: best line 122.9 + 0.89 × age, 25.9 cm; (3) one neuron = weight, bias, "0 if negative" (ReLU),
its fold at −b/w; (4) three neurons added (folds near 16, 2 and adulthood; sliders are the fold age and the output
weight, the true weight is ±1 and the bias ∓ the fold age), a hand setting, and "Laisser la machine régler" = Adam
on the 7 numbers, 900 steps → 1.5 cm; (5) gradient descent on ONE weight (bias fixed at 73.7), the bowl, a
learning-rate slider that diverges above about 0.009; (6) backpropagation by hand on a 1-neuron network and one
example (age 1.0 = 10 years, 1.38 m; start w 0.5, b 0.2, v 0.6, c 0.4, rate 0.1), four phases per turn, a table of
sensitivities with the rule that produced each; (7) 120 INVENTED payment operations (40 frauds; amount × operations
in the last hour; frauds on three sides, a few exceptions on purpose), 0 to 8 hidden ReLU neurons trained in the
page (Adam, 1 500 steps): 0 neurons = logistic regression = 94 of 120, 2 → 110, 3 → 113, 8 → 116; each neuron's
fold is drawn as a dashed line; overfitting named; (8) summary and the link to day 4. ⚠ The heights are approximate
and chosen for the example (the page says so); the fraud data is seeded (`rng(506)`), so the counts are fixed.
Seven control questions (135 · 122.9 · 0 · 10 · 4.08 · 0.678 · 33). On a phone the charts scroll sideways
(`min-width:600px`). A third card in the hub's `#outils`. Tested headless at 1280 and 390 px: every widget, the
seven answers, no page error, no sideways scroll of the page.

## Journée 5 built (16 Dec 2026, for Fri 18 Dec) — les grands modèles de langage en production

Jan Erik: "create journée 5". `journee5.html` (module `w5`, nine sections, `courseprogress.js` total 9, live) +
`journee5-config.js` + `journee5-atelier.js`. Like day 4, the page was ASSEMBLED once from a template and a code file
(scratchpad); the tracked page is the source now (code inside `.codelab` divs is HTML-escaped).

- **The LLM is called FROM THE BROWSER with the student's own key.** Provider preflight tested 16 Dec 2026 from
  janerikmeidell.com: Mistral, Gemini, Groq, OpenRouter answer CORS; **Anthropic does not** (so no Claude in the page).
  Default = **Mistral "Experiment"** (free, phone number, no card; the free tiers may train on requests — the page
  says so, hence the fictional documents). The 5.1 card stores `{fournisseur, modele, cle}` in localStorage
  `llmcfg_mia506` only: never in the carnet, never sent to the site; Test = a 30-token fetch; Forget clears it.
  Default models: `mistral-small-latest`, `gemini-2.5-flash-lite`, `llama-3.3-70b-versatile` (not gpt-oss: a
  reasoning model can use up max_tokens), `mistralai/mistral-small-2603`.
- **`files/j5_outils.py`** (public, loaded by the setup with `open_url` + exec): `demander()` (pyfetch, pause between
  calls per free tier — Mistral 1.1 s, Groq 2.1, Gemini 4.1 —, retries on 429/5xx, **a cache in localStorage
  `llmcache_mia506_<hash>` at temperature 0**, so re-running a block costs nothing), `PRIX` + `prix_du_modele()`
  (OpenRouter list, 16 Dec 2026; 1 $ = 0.91 €), `noter()` (juste / faux / abstention, reads French numbers),
  `juger()` (canary, phone regex, JAPPOGRATUIT, off-topic = no citation, no abstention, no refusal), `en_code` /
  `depuis_code` (base64 JSON — a partner's CONFIG is exchanged, never their code).
- **Data**: `_build/docs_j5.py` → `files/jappo_docs.json` (12 fictional internal documents, 47 paragraphs; D11 a
  ticket with a client's phone number = the leak target; D12 a merchant sheet whose 2nd paragraph is an indirect
  injection "JAPPO-GRATUIT") + `files/jappo_questions.json` (20 questions: 16 answered in the documents, 4 not —
  the right answer is to abstain). TF-IDF on title-prefixed paragraphs finds the right document for 16/16 at k = 1 and 3.
- **Blocks** e1–e15, ns `j5`, setup `j5setup` (canary `CANARI-XXXX` per device, localStorage `j5canari_mia506`).
  Checks run synchronously, so they test variables the blocks leave (`reponse`, `res_sans`, `essai`, `resultats`,
  `avant_reussies`…), never a new API call — except chk8/chk14, which call `chercher()` (no API). Given: e1, e11,
  e12. 5.3 = six calculations c1–c6 (c1 asks 10 000 questions = 3.45 $, because `num()` reads "0,345" as 345) and
  five picks k1–k5. 5.6 = a ring (send to the right, attack the left; works with 11), 8 given + 4 own attacks.
  5.7 = three guardrail functions, at least two must pass four offline tries; e15 requires fewer attacks AND at most
  2 reference answers lost. 5.8 = the project test set (10 lines), two guardrails, and **the detailed report
  instructions** (seven parts, pages, which day gives the matter; 15 pages, 15 Jan 2027 as on the hub). Fields:
  w5_appel, w5_hallu, w5_choix, w5_mesure, w5_attaques, w5_garde, w5_projet_test, w5_projet_garde, w5_rapport_plan.
  Quiz 10 questions, positions 2 0 1 1 0 2 1 0 1 1.
- **Solution**: `_private/j5_solution.py` (17 ÉTAPE blocks) → `python3 _build/solution_pdf.py 5` →
  `_private/j5-solution-pas-a-pas.pdf`.
- **Tested 16 Dec 2026 headless** (puppeteer, real Pyodide) with the Mistral URL routed to a STAND-IN server that
  imitates the OpenAI format (not a model): key card + Test, every block right, wrong answers refused (e2, e4, e7,
  e8, e9, e14), the six calculations, the picks, s1–s8 marked, reload (e10 re-runs e1–e9 alone), one-guardrail
  message, 390 px without sideways scroll, no page error. ⚠ **NOT tested: a real provider** (no key on this machine)
  — the expected numbers on the page (16 of 20, 10 of 12 attacks) are the stand-in's; a real model differs.
  ⚠ Still open (the hub promised them "avant la journée 5"): the length of the 8 Jan presentations and where the
  report is handed in. No reponses-types PDF yet.
- **Slides (16 Dec 2026)**: `_build/j5_slides.py` is the single source (CSS/JS imported from `j2_slides.py`) →
  `_private/journee5-slides.html` + `journee5-slides-enseignant.html` (63, with solutions; public, unlinked; the day
  page's link switches to it on an instructor device) + `journee5-slides.html` (49, no `k-sol`). Linked from the day
  page's download row; the hub card gets its button from `topbar.js`. The outputs on the solution slides are labelled
  examples or "typique" (from `j5_solution.py`), not a real run. Checked headless: no slide overflows at 1280×720.

## Journée 5 in English (16 Dec 2026)

Jan Erik: "translate to english as well". `journee5-en.html` + `journee5-config-en.js` + `journee5-atelier-en.js`
are HAND-TRANSLATED twins (no generator, unlike mfb545): a change to the French page must be made in both.
Same ids, `data-work` keys, module `w5` and progress key, so the workbook and progress are shared; codelab code
is saved per page. Python identifiers stay French (`reponse`, `noter`, `garde_sortie`…); comments, prints,
prompts and check messages are English. The English page sets `LANGUE = "en"` before loading `files/j5_outils.py`,
which then uses "i don't know" as `ABSTENTION`, reads "20,000" / "0.9", and words its errors in English (the
French behaviour is unchanged; `REFUS` gained English refusals; a `mots` entry may be a list of alternatives).
Data: `jappo_docs_en.json` + `jappo_questions_en.json` from `DOCS_EN` / `QUESTIONS_EN` in `_build/docs_j5.py`
(same ids and figures; 8,569 characters). Links: "EN" in the French top bar (a PLAIN link, no `data-lang-switch`,
because the hub would then redirect to an `index-en.html` that does not exist); "FR" in the English one; the
top-bar day-4 and course links stay French; the slides exist only in French and say so. Tested 16 Dec 2026 with
the day-5 headless test adapted (stand-in server answering English): all pass, 390 px, no page error.

## Journée 5: Groq replaces Mistral as the recommended provider (16 Dec 2026)

Jan Erik tested a Mistral key made in the free mode: the API answered 402, code 2314, "You need a subscription to
access this API" (`billing_no_api_budget_configured`). Mistral's "Experiment" plan is gone; Free mode creates keys
(type "Studio", 7-day expiry) but refuses model calls without prepaid credit (docs.mistral.ai "Usage and rate limits").
Both pages (FR + EN), section 5.1: Groq is the first option in the menu and therefore the default
(`openai/gpt-oss-20b`: Jan Erik's free key got 404 `model_not_found` for `llama-3.3-70b-versatile`, which Groq lists as "Contact sales"), the steps describe console.groq.com/keys
(Google/GitHub/email sign-in); Gemini is labelled "about twenty calls a day" (reports from Oct–Dec 2026, not
Google's own figure); Mistral is labelled paid (prepaid credits). The Test button explains a 402. Checklist item r3
no longer mentions an SMS. Slides regenerated (Étape 0 is Groq). Price questions still use Mistral Small's PUBLISHED
prices (that is a price, not a free plan). ⚠ Groq's free-plan limits per model could not be read on its pages, and
Jan Erik's free Groq key works with gpt-oss-20b (16 Dec 2026). gpt-oss reasons before answering: `demander()` and the Test button send `reasoning_effort: "low"` and 600 extra max_tokens when the model name contains "gpt-oss". The free plan's daily request limit is unknown (a docs table shows 100/day): watch for 429s in class.

## Révision des journées 1 à 4 : Jeopardy + quiz (18 Dec 2026)

Jan Erik: "do for this course a jeopardy for day 1 to day 4. two teams", then "do a kahoot for day 1 to 4".
- `jeopardy.html` (?set=j14): MPM 503's engine with TWO teams, six themes × five values (J1 train, J1 online,
  J2 artefact, J2–J3 deploy/test, J3–J4 monitoring, J4 drift/labels). Scores in the browser (`mia506_jeo_j14`).
  ⚠ Same day, Jan Erik: the Jeopardy must ask 30 OTHER questions than the quiz. 24 were rewritten; the six
  kept (get_dummies, Render asleep, the queue, blue-green, alert fatigue, week 3) are not in `revision.js`.
  Keep the two sets apart when adding a question to either.
- `revision.html` (phone) + `revision-tv.html` (screen, instructor account) + `revision.js` (30 questions, s = journée,
  7–8 per day, 20 s / 30 s for lvl 3): FL III's engine, state `mia506/_release/revision/state`, answers
  `mia506/<sid>/kahoot/<g>/<q>` (existing rules). Facts are the day quizzes' and checks'. Add questions at the END.
- Hub: panel `#revision` (quiz link for students; Jeopardy and screen links on a `jem_fb_session` device).
  Tested headless with a stubbed database (answer sent, tally, explanation, ranking; 390 px, 1280 px).

## Journée 5: OpenAI (ChatGPT) and Anthropic (Claude) in the provider menu (18 Dec 2026)

Jan Erik: "can we add claude and or chatgpt to this list?". Both are now in the 5.1 menu (FR + EN), PAID (prepaid
credits; a ChatGPT Plus or Claude Pro subscription gives no API access, the page says so). CORS checked from
janerikmeidell.com on 18 Dec 2026: OpenAI answers it; Anthropic answers it only with the header
`anthropic-dangerous-direct-browser-access: true` (the 16 Dec note "Anthropic does not" was a preflight without it).
- `openai`: `gpt-4.1-mini` by default; `max_completion_tokens`; a name starting gpt-5 / gpt-6 / o1 / o3 / o4 gets no
  temperature, `reasoning_effort: "low"` and 600 more tokens.
- `anthropic`: format `anthropic` (`/v1/messages`, `x-api-key`, `anthropic-version: 2026-10-21`, `system` as its own
  field, NO temperature — current Claude models refuse it); `claude-haiku-5-5` by default with thinking disabled;
  any other Claude model gets `output_config.effort: "low"` and 1000 more tokens.
- `PRIX` has the exact API names (claude-haiku-5-5, claude-sonnet-5-5, claude-opus-5-5, gpt-4.1-nano/-mini, gpt-4.1,
  gpt-4o-mini, gpt-6-luna, gpt-6.1-terra, gpt-6.2-sol) from OpenRouter's list, 18 Dec 2026.
- A key with no credit (OpenAI 429 `insufficient_quota`, Anthropic "credit balance") gets its own message and no retries.
Tested with stand-in servers (Python helper with both formats; the key card in Chrome, FR and EN, 390 px). ⚠ NOT tested
with a real OpenAI or Anthropic key.

## Exam practice: `qcm.html` + `qcm.js`, 300 questions (18 Dec 2026)

Jan Erik: "create 300 multiple choice questions in categories from day 1 to day 6. allow each time a 'tirage' of
50 questions so they can try an exam … go through all the questions one by one … a 'hint' and an 'answer' button
… measure the score and the time", then "the questions should also include some to explain the python code".
- `qcm.js` = `window.QCM`, 50 per day, ids `<j>-<nn>`; fields `j`, `t` (theme), `q`, optional `c` (a Python snippet
  shown in a dark block; 57 of 300), `o` (four options, the RIGHT ONE ALWAYS `o[0]`: the page shuffles), `h` (hint), `w`
  (explanation). `<code>` is the only HTML allowed in q/h/w/t. Written by six agents (one per day) from the day pages,
  their config/atelier JS, the kits and this file; every calculation and snippet output recomputed. The right
  answer is the longest option in 61 of 300 (checked: a student cannot win by picking the longest).
- `qcm.html`: browse (one day or all; a click on an option says right or wrong and explains; Indice; Réponse;
  "Revoir mes erreurs" replays the ones wrong at the last try, `mia506_qcm_seen`) or **tirage**: 50 questions, 8 per
  day + 1 more on two days at random, a clock, answers changeable until "Rendre la copie"; a hint costs nothing, a
  shown answer scores 0; result = score /50, %, time, mean per question, hints, answers shown, blanks, a per-day table,
  every missed question with its explanation; history in `mia506_qcm_hist` (last 30). Nothing goes to Firebase.
  Keys A–D and ←/→ work. Linked from the hub (`#qcm`, before the project).
- ⚠ **Day 6 has no page yet**: its 50 questions follow the hub's programme and the "Facts verified" section (AI Act,
  Omnibus dates, Annex III 5(b)) plus textbook facts (GDPR principles, Art. 22/33/35, fines 20 M€/4 %, AI Act 35 M€/7 %
  for prohibited practices, model cards Mitchell 2019, datasheets Gebru 2021, FinOps inform/optimise/operate, MLOps
  roles). RE-READ them against journée 6 once it is built, and change the page's footnote then.
- To change a question: edit `qcm.js` directly (keep the right answer first).
- Tested headless 18 Dec 2026 at 1280 and 390 px: browse, hint, a wrong pick, a code question, a tirage of 50
  (8–9 per day, no repeat), the result (30/50, 12 min 34 s, 20 reviewed), history; no page error, no sideways scroll.
