# ESM · Trading (`trading`)

Built 23 Nov 2026 from the **discussion grid** Jan Erik sent Vivian (ESM) —
`~/Desktop/Grille_Discussion_Parcours_Trading_JEM.xlsx`, three sheets:
*Objectifs* (CLO 1–5), *Grille de discussion* (16 séances with his *Avis* and
*Proposition de modification*), *Ateliers pratiques* (6 days) — and his
covering email. The site-wide rules (shared runtime, data model, rules,
secrets, WRITING.md) stay in the root `CLAUDE.md`; read that first.

## ⚠ On the platform from the start (25 Dec 2026)

Jan Erik: "I want this course to run on our 'new' system in the db we created." `trading` has `lms:true` in
`shared/config.js`: students sign in with an email code and the join code `TRAD` (courses.json `joinCode`), and
progress, answers and quizzes go to the Teaching API. No student was ever on Firebase, so nothing was migrated.
Presence and announcements are on the platform too (see the root CLAUDE.md, `config.js` → `lmsShim`); only messages still need the `trading` Firebase rules block.
The edition is made by `node scripts/import-registry.js "../Teaching Web/courses.json" --only trading` in
`Teaching API` (`--only` and `schedule.times`, the ateliers' own hours per date, were added that day). Until that
has run on the live database, a student who signs in gets "pas encore inscrit" and the join code is refused.
Tested 25 Dec 2026 against a local API at 390 px: email code, join code, an answer and a section saved.

## ⚠ UPDATE 25 Dec 2026: the school's final programme and dated calendar

Jan Erik sent three school documents ("if we already have this class then
updated with the info in these files"): `Grille_Discussion_Parcours_Trading_Final.pdf`,
`Trading - Brochure 2027 - ESM x SQ.pdf` and `2027.01 Planning Trading - complete.pdf`.
**Where this section and the older text below disagree, this section is right.**

- **The product**: ESM *Executive Certificate en Trading, en partenariat avec
  Swissquote*. 48 h of séances + 48 h of ateliers, Geneva, in person, French.
- **Dates** (planning, "sous réserve de modification"): 16 séances Monday and
  Tuesday 18h00–21h00; 6 ateliers Thursday 8h00–12h00 / 13h00–17h00 (all six
  are Thursdays now, the "vendredi / mardi" question is closed).
- **The site numbers the séances as the planning dates them** (module ids
  w1…w16 = these numbers):

| # | Date 2027 | Thème | Qui | Page |
|---|---|---|---|---|
| 1 | Mon 18 Jan | Formation des prix, contrepartie et coûts | JEM | **built** |
| 2 | Tue 19 Jan | Investissement et produits d’investissement de base | ADU | locked |
| 3 | Mon 25 Jan | Gestion du risque et money management (3a, JEM) + Plateformes, ordres, levier et marge (3b, IMA, Swissquote), ONE evening | JEM + IMA | **built** (the 3a part) |
| 4 | Tue 26 Jan | Fondamentaux et indicateurs macroéconomiques | CBM | locked |
| 5 | Mon 1 Feb | Analyse technique I : décrire le prix | JEM | locked |
| 6 | Tue 2 Feb | Marchés des matières premières | LLE | locked |
| 7 | Mon 22 Feb | Marchés actions, obligations et indices | CBM | locked |
| 8 | Tue 23 Feb | Analyse technique II : des indicateurs aux règles testables | JEM | locked |
| 9 | Mon 1 Mar | Produits dérivés, convictions de marché et mise en œuvre ("à discuter" in the grid) | ADU | locked |
| 10 | Tue 2 Mar | Monnaies, cryptomonnaies et Forex | LLE | locked |
| 11 | Mon 8 Mar | Stratégies I : tendance, breakout et retour à la moyenne | JEM | locked |
| 12 | Tue 9 Mar | Stratégies II : scalping et intraday | JEM | locked |
| 13 | Mon 15 Mar | Stratégies III : spreads et pair trading | JEM | locked |
| 14 | Tue 16 Mar | Finance comportementale et discipline | LLE | locked |
| 15 | Mon 22 Mar | Backtesting et évaluation d’une stratégie | JEM | locked |
| 16 | Tue 23 Mar | Atelier intégratif : plan de trading · test | JEM | locked |

  Ateliers: Thu 15, 22, 29 Apr, 13, 20, 27 May 2027 (themes unchanged).
- ⚠ **The grid PDF holds TWO orders** (pages 3–4 = the calendar's order, with a
  LU/MA column; pages 5–6 = grouped by bloc), and its atelier sheet's "Lien
  avec les séances" column uses the bloc order. The site translates those
  links into the calendar's numbers: A1 → 1, 3, 12 · A2 → 2, 4 · A3 → 5, 8,
  11 · A4 → 6, 13 · A5 → 14, 15 · A6 → 16. Jan Erik was told.
- **`seance2.html` (risk) was RENAMED `seance3.html`**: module `w3`, sections
  3.1–3.7, fields `w3_regles`, `w3_serie`, progress key
  `trading_w3_progress_v1`. Safe only because no student existed (rules not
  deployed, course starts 18 Jan 2027). `w2` is now the intervenant's séance
  2 and has no page. ⚠ The page was written for a whole 3-hour evening and
  now shares the evening with the Swissquote part; it tells students to
  finish at home what the class did not finish. Not shortened; whether 3a or
  3b comes first that evening is ASSUMED (risk first, as the grid lists it).
- **Intervenants now teach 2, 3b, 4, 6, 7, 9, 10, 14** (initials above; the
  names are in the older table below). Séance 4 (macro) is no longer Jan
  Erik's. Jan Erik's to build: 5, 8, 11, 12, 13, 15, 16.
- **"CLO" is now "ISLO"** (Intended Student Learning Outcomes), same five
  texts; defined on the hub where first used.
- ⚠ **Live or simulated ateliers**: the brochure says the six ateliers are
  "trading live encadrés (prise de positions réelles)" with CHF 200 of
  trading credit from Swissquote for transaction fees; the grid's atelier
  sheet says "en simulation toute la journée". The hub follows the BROCHURE
  and says so in words ("La brochure du programme annonce que…"). Jan Erik
  was asked to confirm. The gain still does not count, on either account.
- courses.json has `period`, `schedule` (22 dates = 16 séances then 6
  ateliers; `time` is the séances' 18:00–21:00 only, the ateliers are 8–17)
  and the new description. No `menu` yet. Hub cards carry the dates; `PLAN`
  in bloc.js carries them too (`d`).
- Tested headless 25 Dec 2026 with the database stubbed (hub, séance 1,
  séance 3, journal, dashboard at 1280 and 390 px): 16 + 6 cards, two live,
  séance 3 writes under `w3`, its plan row is marked, no sideways scroll.
  Not tested with a signed-in student or on the real database.

## The course, as proposed on 23 Nov 2026 (superseded where the update above differs)

| | |
|---|---|
| School | ESM, École de Management et de Communication, Genève (`school:"ESM"`, folder `ESM/trading`) |
| Format | 16 séances de 3 h in three blocs + 6 ateliers pratiques of one day on a simulator |
| Langue | français, partout |
| id / ns / keyPrefix | `trading` · `trading` · `trading_` · joinCode `TRAD` · theme `esm` |
| Évaluation (proposed) | the **journal de trading** and the **respect of the plan de trading**, plus a test de connaissances at séance 16 and the soutenance at atelier 6; the gain realised on the simulator does NOT count ("noter le gain récompense la prise de risque") |
| Dates | séance dates **unknown**; ateliers Thu 15/22/29 Apr 2027 and Fri 14/21/28 May 2027 (the school planning said « mardi » — raised with Vivian). No `schedule`, `period` or `menu` in courses.json until the dates exist |
| Level | none: a standalone course, not part of a Bachelor or MBA programme (Jan Erik, 23 Nov 2026); `level` is null in the registry |

⚠ **The programme is a proposal, not an agreed plan** (email to Vivian, 23
Nov 2026): risk moved from séance 13 to 2; the Swissquote platform séance
from 8 to 3; « Crypto » and « Analyse financière » merged into one séance
(8) to free a third strategies séance (13); the order of several séances
changed. If Vivian changes the order, the hub's `SEANCES`, `presence.js`
`SESSIONS`, `courseprogress.js` `CHAPTERS`, courses.json `modules`, the
plan table and `renderPlan` text in `bloc.js` (`PLAN`) and the table in
séance 1's section 1.1 all change together — the same titles are typed in
all six places.

| # | Bloc | Thème | Qui | Page |
|---|---|---|---|---|
| 1 | Fondamentaux | Formation des prix, contrepartie et coûts | JEM | **built** |
| 2 | Risque | Gestion du risque et money management | JEM | **built** |
| 3 | Fondamentaux | Plateforme, ordres, levier et marge · compte simulé · journal starts | Swissquote | locked |
| 4 | Fondamentaux | Fondamentaux et indicateurs macroéconomiques | JEM | locked |
| 5–6 | Fondamentaux | Classes d’actifs et instruments I / II | Duchossoy | locked, « attente du contenu de l'intervenant » |
| 7 | Fondamentaux | Matières premières | Levan | locked |
| 8 | Fondamentaux | Le marché des cryptomonnaies | Boya-Musitelli | locked |
| 9–10 | Analyse technique | AT I décrire le prix · AT II des indicateurs aux règles testables (backtest method) | JEM | locked |
| 11–13 | Analyse technique | Stratégies I tendance/breakout/retour à la moyenne · II scalping/intraday · III spreads/pair trading | JEM | locked |
| 14 | Risque | Finance comportementale et discipline | Levan | locked |
| 15 | Risque | Backtesting et évaluation d'une stratégie (students present their rule's test) | JEM | locked |
| 16 | Risque | Atelier intégratif : plan de trading · test de connaissances | JEM | locked |

Intervenant names are NOT on the student pages (cards say « Intervenant·e »);
they are in the grid and here only.

## Files

- `index.html` — the hub: Kalaidos/fl3's hub (the HEG look) in ESM colours;
  `SEANCES` (16, `live` flips as pages ship) and `ATELIERS` (6, with dates)
  render the two grids; the fil rouge, the journal/evaluation panels, the
  CLOs, the two tools. QR `qr-trading.svg` (segno, navy, `?app=1`).
- `seance1.html`, `seance2.html` — on `bloc.js` (fl3's engine renamed: the
  only edits are the course name, `eea` mode relabelled « Après la séance »,
  and `PLAN` + `renderPlan(box, n)` replacing fl3's EEA calendar). Sections
  carry NO `min` and the pages have no `#dayTl` and no `.timer` — WRITING.md
  rule 7, no minute timings on student pages.
- `outils.html` — five calculators, nothing recorded (position size,
  breakeven p* = (1 + c)/(1 + R) and the scalping version in ticks,
  expectancy, drawdown recovery, a 500-trader streak simulator).
- `journal.html` — the trading journal. Rows in localStorage
  `trading_journal_v1`; mirrored on every change into two hidden
  `[data-work]` fields (`journal_trades` JSON, `journal_bilan` a one-line
  summary) that progress.js saves under `<sid>/work/`, so admin2's workbook
  reader shows them; `journal_lecon` is the visible field. Loads from the
  work field when its own store is empty (another device, after the login
  merge). KPIs: closed trades, win rate, expectancy, mean gain/loss, profit
  factor, max drawdown of the cumulative result, plan respected %, mean R
  (= result ÷ |entrée − stop| × taille), cumulative; equity curve; CSV.
- `biais.html` — **four rounds on a simulated EUR/CHF market (6 Dec 2026)**.
  Jan Erik: "vulgarise finance comportementale … a live trading box that
  allows us to make them live through Surconfiance, FOMO, aversion aux
  pertes, biais de confirmation". A standalone tool (séance 14 belongs to an
  intervenant), linked from the hub's tools. Prices are SCRIPTED from seeded
  generators, the same for the whole class; the page says "marché simulé"
  and never names a bias before the round's reveal (menu titles: Seize
  prévisions · Une dépêche tombe · Deux positions, puis deux trades · Huit
  articles). Account CHF 10 000 per round, 100 000 € = CHF 10 a pip, no
  costs. **R1 overconfidence**: 16 calls (direction, confidence 50–100 %,
  stake 100/250/500) on a random walk with 8 ups and 8 downs → mean
  confidence vs hit rate, stake after a win vs after a loss. **R2 FOMO**:
  free trading (`tradeBox`), a headline at tick 25, +71 pips by tick 60, a
  scripted chat and buyer counter, back to +6 → did they buy after the jump,
  how many pips late, size, stop. **R3 loss aversion**: close one of two
  positions (+200 / −200); then two trades whose price is MIRRORED on the
  student's direction — the first goes their way (+42 pips at the end), the
  second against (−90) with two small returns; stop 10/20/30 pips that can
  be moved away or removed → hold time and result of each, real loss vs
  planned loss. **R4 confirmation**: a position + confidence, eight articles
  (four for, four against), four may be opened → how many agree, confidence
  before/after, keep / double / close. Each reveal says what the page had
  prepared, the student's own figures, the definition and one protective
  rule. Store `trading_biais_v1` = {first, last}; the FIRST attempt is
  mirrored into hidden `[data-work]` fields `biais_r1`, `biais_r2`,
  `biais_r3a`, `biais_r3b`, `biais_r4` (short sentences that board.html
  tallies — the `data-board` on the bilan has the five panels) and
  `biais_chiffres`; `biais_regle` is the student's own two sentences.
  Replays show on screen only. Tested headless 6 Dec 2026 with Playwright's
  clock (a biased and a disciplined run, 1280 and 390 px, dark): no page
  errors, no sideways scroll. Not built: surtrading, revenge trading,
  ancrage; a class view for students (they cannot list the cohort — the
  class result is the board on the TV).
- `trading.css` = fl3.css recoloured (orange `#DF5727`, accent-deep
  `#B5431A` for text on the wash, navy `#11317F`, cream `#F3F2EE`) + the
  course's widgets at the end (`.ob` order book, `.obout`, `.sr` pick rows,
  `.jt` journal, `.kpis`). `/shared/themes/esm-full.css` = kalaidos-full.css
  mapped the same way (dark values chosen for contrast on `#151D23`). The
  `esm` theme is also in courses.json `themes` and config.js `THEMES`.
- `presence.js` (SESSIONS w1…w16 + a1…a6, information only), `courseprogress.js`
  (CHAPTERS: w1 and w2 live, total 6 and 7; the rest total 0), `exercises.js`,
  `answers.js`, `lang.js`, `admin.html` — fl3's, renamed.
- `_private/check_s12.py` (not tracked) recomputes every figure of séances 1
  and 2 and the tools.

## Séance 1 and 2 — what is on them

S1 (w1, 6 sections, 41 counted steps): 1.1 the course (plan table, the
evaluation, V/F) · 1.2 the order book (six-step walk; a 5 × 5 book at 100,
mid 100.075, an order walks the levels: 600 at market → 100.11, 21 CHF
above mid; liquid/illiquid classify) · 1.3 the round trip (200 titres at
CHF 50, spread 0.10, 9/order → CHF 38 = 0.38 %; expectancy E = p·G − (1 −
p)·P − C, 55 %/150/100/38 → − 0.5; p* = (P + C)/(G + P) = 55.2 %; order
types classify) · 1.4 **the biased-coin game** (the grid's « jeu de pari en
classe » — 60 % heads, 50 flips, stake f of the capital; one series drawn,
1 000 players simulated; g(f) = p ln(1 + f) + (1 − p) ln(1 − f), Kelly f* =
2p − 1 = 20 %, g < 0 from 40 %; field `w1_pari`, `data-board`) · 1.5 quiz
(answers 1 2 0 1 3 2 1 0) · 1.6 after (`w1_contrepartie`, `w1_attente`).

S2 (w2, 7 sections, 38 steps): 2.1 drawdown and recovery (perte ÷ (1 −
perte)) · 2.2 position size (taille = risque ÷ distance; 20 000 × 1 % ÷
2.00 = 100; levier changes the margin, not the size; actions/contrats
rounded down/devises) · 2.3 R and p* = (1 + c)/(1 + R), six strategies
to judge · 2.4 streaks (q^k; 1 − (1 − f)^k; 500-trader simulator, ruin =
under half) · 2.5 **the student's risk rules** (`buildPick` × 5: risque
par trade, perte max jour, semaine, positions, levier — recorded, not
marked; three sizes to compute; `w2_regles` with `data-board`, `w2_serie`)
· 2.6 quiz (1 2 1 0 2 1 3 0) · 2.7 after.

Tested headless 23 Nov 2026 (Playwright, 1280 and 390 px): no page errors,
no sideways scroll on the five pages, every numeric check accepts its
answer (8/8, 14/14), all sections but the locked quizzes mark, the journal
computes (3 trades → 33 %, E − 100, PF 0.57, plan 67 %, R + 2 / − 1 / − 2.5)
and survives a reload, the tools render their six readouts.

## Not built (deliberately, until Vivian confirms the programme)

Séances 3–16 and the six atelier pages: locked cards on the hub, module ids
reserved. Jan Erik's own séances to build next in this grammar: 4 (macro
calendar, expected vs observed), 9–13, 15, 16. The intervenants' séances
(3, 5–8, 14) get a page only once their content arrives. A `menu` block,
`schedule` and `period` once the dates exist. No slides/PDF yet (fl3 has a
`seanceN-slides.html` pattern to copy if wanted).

⚠ The `trading` rules block in `firebase-database-rules.json` must be
DEPLOYED before the link goes to students (Jan Erik publishes it).

Messages are on the platform too since 25 Dec 2026 (root CLAUDE.md, `LMS_SHARED._chat`); the alert of a new message is not yet.
