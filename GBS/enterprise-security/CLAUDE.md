# GBS · Enterprise Security — notes for Claude

Split out of the root `CLAUDE.md` on 23 Oct 2026 (one file per course, loaded when working in this folder). The site-wide rules — shared runtime, data model, rules, secrets, conventions — stay in the root `CLAUDE.md`; read that first.

## GBS · Enterprise Security, Cyber Warfare & Asset Protection — `GBS/enterprise-security/`

Built 9 Oct 2026 from the module specification "ESCWA" (5 graduate credits;
the PDF carries the **International Institute in Geneva** letterhead, Jan Erik
filed it under GBS).
⚠ **Branded IIG, not GBS (9 Oct 2026, Jan Erik: "change the icon and style to
iig.ch")**: theme `/shared/themes/iig.css` (IIG's own palette from iig.ch's
stylesheet — navy `#0a2540`, gold `#c9a961`, warm surface `#faf9f7` — plus
its type: Cormorant Garamond headings, Montserrat labels, Avenir body, each
with a system fallback because the repo ships no web fonts), the white
`iig-logo.avif` with an `iig-logo.png` fallback in a `<picture>`, on a navy
bar. Gold is a fill: readable gold text is `--accent-deep #86692c`, and gold
buttons carry **navy** text (white on IIG gold is 2.25:1). `courses.json`
has an `iig` theme and the `config.js` mirror an `iig` entry. The folder,
`school:"GBS"` (shared sign-in with the GBS courses) and the listing on
`/GBS/` stay as they are — Jan Erik confirmed 9 Oct 2026 that it remains on
the GBS landing page. Fridays **17:00–19:00** (corrected 16 Oct 2026; it was written as 17:15–19:15), first **16 Oct 2026**, **14
sessions**. On the creator-economy run-sheet pattern (`esc.css` = `creator.css`
+ additions at the END; `wall.js` = creator's with the namespace changed,
global `EscWall`; `courseprogress.js` a port).

- ⚠ **Session 7 is the MIDTERM (27 Nov), Session 14 the FINAL.** *(Superseded 12 Nov 2026: the midterm is Session 9 on 11 Dec and `w7` is the hybrid-threats page — see the bullet "Midterm moved" below.)* Neither has a
  page or a chapter; module ids are session numbers `w1`…`w6`, `w8`…`w13`, and
  `w7`/`w14` must never be reused. **Dates after the winter break are
  provisional** (15/22/29 Jan, final 5 Feb 2027); change `date` in the hub's
  `TERM`, the only place the plan is written.
- The syllabus's 17 slots are fitted into 14: topics 2+4 share Session 2,
  12+13 share Session 11, revision is folded into Session 13. Readings on the
  hub are proposals; Mazarr (Session 2) is "Summary and Chapter 1" — check the
  pages before students are told.
- **Assessment is the syllabus's: 10% weekly reflections · 45% midterm · 45%
  final.** The reflection (quote 1–5 lines + max 300 words, before class, 3
  picked at random, unsubmitted = 0) is collected **on the session page, not
  Google Classroom** as the PDF says: `work/refl<N>_quote|_ref|_text|_ai|_submitted`,
  `N` = the session it is DUE for (Session 1's page collects `refl2_*`). It is
  not a step, so it never enters the bar. The random pick is done from the
  dashboard by hand — there is no picker yet.
- Session pages count `.step` blocks pressed (SECTIONS), like creator — the
  `.q`/`.cl-row`/`[data-work]` trap does not apply, but `total` in
  `courseprogress.js` must equal `SECTIONS.length` (w1 = 7).
- Session 1's two walls: `_wall/w1p` (the sealed prediction, `T:<k>|K:<k>`)
  and `_wall/w1` (the threshold game, an 8-letter string over `CESGWA-`).
  No answer key on purpose. The Step 2 reveal stays hidden until the student
  has sealed Step 1 (or presses "arrived late").
- **Running case: Arvane Commodities SA**, fictional Geneva trader with a
  Constanța terminal, twelve chartered vessels and a Singapore office; the
  incidents around it (Viasat/Enercon, NotPetya, Balticconnector, ICRC,
  CrowdStrike…) are real and kept to the public record.
- ⚠ **The `escwa` rules block (a copy of `creator`'s) must be DEPLOYED** before
  the link goes to students, or registration and the walls fail (both say so).
- **`roles.html` — "Who answers" (20 Oct 2026), a reference page, not a
  session.** Written from the job profile of the practitioner who was first
  meant to teach this course (the top incident seat at a large technology
  company); the person is **never named and nothing is quoted** — each duty
  is rewritten as what the role does, with an "at Arvane" line under it.
  Five blocks: the **incident director** role card (eight duties: decides
  the approach · designs and runs dry-runs · leads the investigation and
  keeps the CISO informed · expertise to projects · oversees the security
  services incl. **automated validation** at the scale of tens of thousands
  of launches · product-issue mitigation · sets the team up to the third
  line · FIRST); the **three lines of defence** with Arvane examples and a
  six-case "which line failed?" self-check (local only, answers 1,0,2,1,2,0,
  mixed on purpose); **FIRST** (CVSS, TLP, first.org); where Sessions 5, 9,
  10 and 12 use it; and the **Session 9 scorecard** (three 0–2 questions =
  duties 1–3), published in advance. No `.step`, no ticks, nothing counted.
  The hub's plan entries for S5/S9/S10/S12 and its References block link
  it, and **Session 2's tripwire step gained a fourth part, `w2_owner`
  "who decides"** (the seat, not a person) — on the board too; the hand-in
  still requires only the first three.
- **Session 2 (`week2.html`, 23 Oct 2026) — seven steps, `total:7`.** Opens
  Session 1's sealed `w1_nx` pick from localStorage and boards `w1_next`; a
  six-case classify against Mazarr's four marks (answers 1,0,3,2,0,0, mixed
  on purpose, first attempt wins, a reason per pick); the **salami game**
  (eight fictional slices against the Constanța terminal arriving one at a
  time, absorb/act, the first "act" is the line → `_wall/w2` as `L:<n>`, 9 =
  never acted); the **GNSS mechanism in detail** with a live link-budget
  widget (FSPL = 20 log d + 20 log f − 147.55 at 1575.42 MHz; a 1 W jammer
  at 10 km arrives at −86 dBm, ≈ 23,000× the −130 dBm signal — recomputed in
  Python), jamming vs spoofing, C4ADS 2019 (9,883 instances / 1,311
  vessels), Finnair–Tartu April 2024, five defender checks; the **asymmetry
  table** (six instruments × attacker/Arvane cost, five orders of magnitude →
  `_wall/w2a` as `A:dddddd|D:dddddd`, medians per instrument); **Arvane's
  tripwires** (`w2_absorb`, `w2_act`, `w2_tell` — the first page of the
  crisis protocol Session 9 plays); the close seals `w2_nx` on Rid and
  collects **Reflection 2 as `refl3_*`** (Rid 2012, DOI verified on
  Crossref). The team is prefilled from `work_w1_team`; **no roles** since
  23 Oct 2026 (Jan Erik: "some groups are 4 — they will work together"),
  so `w2_team` is `Team X · mates` and an old saved role is skipped. Written in the factual register
  (no instructor first person); Session 1 and the hub still carry the older
  voice. The `_wall/$mod` wildcard covers both new nodes — no rules change.

- **Teams on the wall + the written Jeopardy (30 Oct 2026, built for Session 3).**
  `teams.js` (`EscTeams`) is BI's `teams.js` with the namespace changed and five
  teams A–E: `_wall/teams/<row> = {n:name, src:'J:<T>'}` (newest row per name wins),
  `_wall/tn_<T>` for names — the `_wall/$mod` wildcard covers it, **no rules
  change**. Mounted on the hub (`#teamsBox`, section "Teams · for the term") and on
  Session 3 step 5 (the old letter + mates text field is gone; `f_teamsel`/`f_mates`
  are hidden and filled by the board, `w3_team` still saved). Anyone may add or
  remove anyone; any member renames. Jan Erik: "let the teams select a name (like
  for the business intelligence course) · let users be able to delete and add team
  members". **`jeopardy.html`** (two boards of 30 on Sessions 1–3 + Mazarr + Rid,
  `?set=r1|r2`, 45-min clock) is the GAME MASTER's screen; **`jeopardy-team.html`**
  is the teams' page: the open square is broadcast as `_wall/jeo_cur/master`
  (`Q:<set>|<key>|<pts>|<cat>|<question>`, written with a plain PUT because
  `EscWall.post` refuses instructor devices), a team types its answer →
  `_wall/jeo_<set>_<key>` as `T:<T>|<answer>` (newest per team, a device re-sends
  over its own row), "Answer" on the master lists every team's text with ✓ (+pts) /
  ✗ (0), scores go out on `_wall/jeo_score/master` (`S:name=pts;…`) and show on the
  team page; Close sends `Q:`. Manual +/− stays behind a button. Tested headlessly
  (fake DB, 20 checks). Tamperable like every wall; the scores that count are the
  master's browser.

- **Session 4 = "The arsenal" (`week4.html`, inserted 1 Nov 2026, `total:6`).**
  Jan Erik: "put in another week instead of week 4 (and make week 4 week 5)
  where we explain the main weapons and how this actually is done — by
  creating interactive gadgets". The plan shifted: **S5 = cables and
  satellites** (13 Nov, reading Bueger, Liebetrau & Franken 2022, European
  Parliament PE 702.557), **S6 = supply chain + risk frameworks merged**
  (20 Nov, topics 6+7, ENISA; NIST CSF for reference); the midterm stays S7
  on 27 Nov. Changed together: the hub's `TERM` (+ its header comment and the
  hero figure's S4/S5 labels), `courseprogress.js`, `courses.json` modules,
  `roles.html` (duty 5 is now Session 6, 20 Nov), and Session 3's "Session 4
  is about the physical layer" → Session 5. Session 3's sealed `w3_nx`
  prediction (cables as targets) and its Reflection 3 (Bueger & Liebetrau
  2021, `refl4_*`, due 6 Nov) were NOT moved: the reflection is drawn in S4
  step 1, the prediction opens in S5.
  Gadgets, all local simulations (nothing sent anywhere): URL dissector
  (registered domain read from the right; look-alike, punycode, brand-in-name
  verdicts), a phishing mail with five tells (`w4_tells`, step needs ≥ 3), a
  password guessing-time table (four illustrative speeds + "reused = 0 s"),
  a SQL-injection login backed by a real mini WHERE interpreter (`sqRun`:
  strings, `--`, AND/OR/NOT, parameterised toggle), a 16-byte buffer overflow
  into `is_admin` and the return address, the patch gap (MS17-010 → WannaCry
  59 d / NotPetya 105 d, Struts → Equifax 67 d), a lateral-movement simulation
  (9 machines, 5 defences; **the smallest set that contains it is patch +
  unique local admin + admin workstations — keep it so no single switch is
  enough**), a beacon in a seeded firewall log (answer GVA-PC-0231), real
  AES-256-GCM ransomware/wiper demo (WebCrypto), amplification calculator
  (CISA TA14-017A factors). Close: team attack path → `_wall/w4` as
  `P:<4 of a|b|c>|B:<1-4>`; Reflection 4 = `refl5_*` on the EP study.

- **Bueger & Liebetrau (2021) as a protected PDF (1 Nov 2026).** The article
  is Taylor & Francis, paywalled — NOT open access (the hub and Session 3
  said so wrongly until 1 Nov; now "journal"). It is served only encrypted,
  `readings/bueger-liebetrau-2021.pdf.enc`, through `/shared/vault.js` (see
  root CLAUDE.md §3): a `🔒 PDF` link beside the DOI on the hub's S4 card
  (`rdv`/`rdf` in `TERM`), Session 3's Reflection 3 box and Session 4 step 1.
  Never commit the plain PDF. **Replaced 5 Nov 2026** (Jan Erik: "add this
  article to download here … replace the old link"): the three `🔒 PDF`
  links now point at the authors' own copy on ResearchGate
  (`…/links/656d7129ce88b8703131aefb/Protecting-hidden-infrastructure-….pdf`),
  with the DOI kept beside it as the version of record. The `.enc` file and
  the `vault.js` script tags stay (nothing else uses them yet; the vault is
  still the mechanism for the next paywalled file). ResearchGate answers 403
  to curl; it serves the PDF to a browser.

- **`lab.html` + `lab/` — live terminal demos (6 Nov 2026).** Jan Erik: a
  screen-shared Mac demo "to show how hackers connect, exploit, try out
  passwords". Four **pure-stdlib, localhost-only** Python scripts (macOS ships
  Python 3, no pip, no network) that run the Session 4 weapons for real, each
  paired with its defence: `demo1_passwords.py` (in-process guessing sim vs a
  toy account; `--defended` adds PBKDF2 + lockout-at-5 — attacker and victim
  are the SAME process, deliberately not a network brute-forcer), `demo2_hashing.py`
  (SHA-256 vs PBKDF2-200k guesses/sec on the room's laptop; small slow-hash
  sample scaled to a rate so it finishes in ~10 s), `demo3_connection.py`
  (two terminals, `listen`/`connect`, a text relay on `127.0.0.1:65432` —
  port 9000 was already taken on the Mac; **deliberately NOT wired to a shell**,
  and the code/README say so as the lesson), `demo4_sqli.py` (`' OR '1'='1' --`
  against an in-memory sqlite table, glued-in query vs parameterised). All four
  tested here. `lab.html` is the IIG-skeleton instructor run sheet (safety rule
  callout "every target is this laptop", command/output/lesson/defence +
  download per demo); a reference page, NOT a counted session (no
  courseprogress/`total`). Linked from the hub's "Course reference" list and
  Session 4's footer. Safe to be public: every script is non-weaponizable by
  design.

- **`demos.html` — the four demos run in the BROWSER (6 Nov 2026).** Jan Erik:
  "is there a way to present them as demos on the site for students?". A
  student-facing page: each of the four `lab/` scripts as an animated terminal
  (mac-dot titlebar, ▶ Run, output types out line by line), all client-side,
  nothing touches a network. Demo 1 mirrors the script with a Defences off/on
  segmented toggle (locks out at 5). Demo 2 **really measures** on the viewer's
  device via WebCrypto (SHA-256 batch vs PBKDF2-200k) — browser async overhead
  makes the ratio smaller than the Python's (~few-thousand× not 130k×), so the
  lesson text says "a huge factor", not a number. Demo 3 animates the two panes
  (listener/caller) and the "never wired to a shell" line. Demo 4 is interactive:
  a username box (default `' OR '1'='1' --`) feeds a compact in-page WHERE
  matcher (`whereMatch`/`atom`/`sidev`) — the injection logs in against the
  glued-in query, the parameterised version rejects it; a real account name
  would log in. Headless-tested (all four, toggle, injection + normal reject).
  IIG skeleton, reference page (no courseprogress). Linked from the hub, Session
  4's footer and `lab.html`; `demos.html` ↔ `lab.html` cross-link. **6 Nov 2026
  the hashing demo (section 2) gained a make-a-hash-and-crack-it widget** (Jan
  Erik: "add a small hash generator so that they can produce a hash and guess a
  very simple password"): `#d2pw` → *Make its hash* shows the real SHA-256
  (`sha256hex` via WebCrypto), *Crack the hash* loops the `CRACKLIST` of 20
  common passwords, hashing each and comparing to the target — a weak one is
  recovered (never reversed), a password not on the list honestly reports "did
  not crack". The point is the password↔hash connection, and that a slow hash
  helps only by making each of those guesses cost more.

- **`code-anatomy.html` — "What the code looks like" (6 Nov 2026).** Jan Erik,
  after the demos: students ask how the password-trying is coded and what
  malware looks like — "put up bogey code that still gives the idea". A
  reference page in two parts, all **illustrative skeleton, nothing runnable**
  (the one network line and every malware body are left as plain-English
  comments; a safe-use callout states the legal line). Part 1: the guessing is
  a `for pw in passwords: try_login(...)` loop — a human types nothing — with
  the single network line marked in red and NOT written, then "what the server
  sees" (a login-log burst of failures from one address) and the defences
  (lockout/MFA/slow hash/log-watching). Part 2: malware as four parts
  (delivery+trigger · persistence · payload · call-home), each a one-line
  commented skeleton + "in the wild" + the WannaCry/NotPetya case + "what
  catches it" (patching, EDR on new services, file-rate monitoring, egress
  control). Deliberately NO working brute-forcer and NO example malware — the
  earlier two refusals held; this is the teachable version (shape + detection).
  Call-home is tied back to demo 3 ("just a socket"). IIG skeleton, reference
  page. Linked from the hub, Session 4 footer and demos.html.

- **Session 5 = "Cables, satellites and the sky" (`week5.html`, built 11 Nov
  2026 for Fri 13 Nov, `total:6`).** Steps: s1 the S4 claim counterexample
  (`w5_counter`) + Reflection 4 draw · s2 the cable (TeleGeography 2026: 607
  systems, 1.5 m km; EP study p. 16 "approximately 99 %"; anatomy; a route
  delay calculator at 5 µs/km — route lengths 13,000 / 23,000 / 27,000 /
  14,500 km are ROUNDED for the exercise, `w5_route`) · s3 faults (ICPC/ITU
  2026: ~200 a year, >80 % fishing and anchors; EP study's older ~100 and
  40 % + 15 % shown beside it; repair "more than two weeks", three EU repair
  ships), an OTDR locator (204,218 km/s at n = 1.468; 1 ms → 102 km) and a
  repair-days calculator (`w5_repair`) · s4 four cases (Balticconnector /
  Newnew Polar Bear; Yi Peng 3; Eagle S — District Court dismissed 3 Oct 2025
  under UNCLOS art. 97, Court of Appeal revived 27 Aug 2026, **case open: check
  before telling students it is settled**; Red Sea 2024 and Sep 2025), an
  evidence sort (answers A I A I N I N A) and a cut-the-routes simulator
  (the overland route adds a jurisdiction note) (`w5_evidence`) · s5 orbit
  delay (4 × altitude ÷ c: GEO 477 ms, 65× LEO 550 km) and the Viasat chain,
  five clickable lines quoted from Viasat's 30 Mar 2022 report, Enercon,
  EEAS/UK 10 May 2022 (`w5_sat`) · s6 opens `w3_nx`, AP I arts. 52(2) (quoted),
  51(5)(b), 57, the team's weakest link + first measure → `_wall/w5` as
  `W:<k>|F:<k>`, claim for S6 (trusted vendor), prediction `w5_nx` (NotPetya
  / SolarWinds / MOVEit / CrowdStrike: most damage), **Reflection 5 =
  `refl6_*` on ENISA 2021**. Not verified and therefore NOT on the page: the
  Swedish SHK report itself (press only), HGC's 25 % (press), Enercon's
  5,800 turbines, a world count of repair ships, Spark/US attribution text.
  ⚠ The EP study's threats are in **chapter 5, not 3**: Session 4's
  reflection box and the hub card said chapter 3 and were corrected the
  same day. Probed headlessly: 6/6, no errors, 500 px fits.

- **Team F (12 Nov 2026).** Jan Erik: "create a new team F — let them choose their name, the members
  are Telia, Jenna and Elfat. just add them." `teams.js` IDS A–F, the `[A-F]` team regexes in
  week2–5 and jeopardy.html (a saved score sheet gains Team F). Rows `J:F` posted to
  `_wall/teams` for Jenna Mehdi, Elfat Hamami and "Telia" — Telia had no account in escwa that day,
  so her row carries the first name only; when she signs in with her full name she presses "Join
  Team F" and the "Telia" row is removed with ×. Name left empty for the team to choose.

- ⚠ **Midterm moved to Fri 11 Dec 2026 (12 Nov 2026).** Jan Erik: "the exam is pushed to the 11th
  of December". Sessions renumbered by date: **S7 = Hybrid threats (27 Nov, `w7`)**, **S8 = the
  tabletop (4 Dec, `w8`)**, **S9 = the midterm (11 Dec, `w9`, no page)**, S10–S14 unchanged. So the
  rule above now reads: **`w9` and `w14` must never be reused**; `w7` is a teaching page. Changed:
  hub `TERM` (part two now "Sessions 7–8 and 10–14", the midterm card after the tabletop), the hub's
  exam/plan/arc texts, `courseprogress.js`, `presence.js` names, roles.html (the tabletop and its
  scorecard are Session 8, 4 Dec), week1's arc, week2's "Sessions 8 and 10" / "Session 8's crisis
  exercise", week4's "Session 7" (the story payload). The midterm still covers Sessions 1–6; the
  final covers 7–8 and 10–13. Dates in courses.json did not change (same Fridays).

- **`numbers.html` + `data.js` — "Cyber risk in numbers" (13 Nov 2026), from Jan Erik's build brief
  ("Build brief: Cyber statistics session").** Every figure is in `data.js` (`DATA`), copied from the
  brief unchanged; `null` = gap. Charts are **inline SVG drawn by the page's own script, not Chart.js**:
  the brief allowed a CDN only if the repo had no chart library, and the repo forbids CDN scripts.
  Kinds: `line` (breaks = dashed segment + numbered † footnote; `gapAfter` = an axis gap, A3),
  `bar`, `barline` (two axes), `inside` (W3: North Korea drawn inside the total, no subtraction),
  `hbar` (`log` for A4, `diverging` for A6), `hbarGroup` (W4). Guess-first: values, tick numbers and
  footnotes hidden until Reveal (hbar items alphabetical while hidden, so the order gives nothing
  away); "Show all" in the header. Three categories × blocks A–D (evolution · type cards + charts ·
  two most serious · most avoidable, marked), each block opening with a one-sentence business case
  and closing with one sentence of theory (written by Claude, no numbers). Sticky scoreboard of seven
  teams, names from the escwa team board (`_wall/tn_A..F`) unless typed, ±`DATA.game.points`;
  localStorage `escwa_numbers_v1`. Closing "Which number do you trust?" lists every chart note + the
  final wager (won when both reasons say what the number counts and who reported it). Light and dark
  (page-local tokens, Okabe-Ito accents). The brief's "game section" was not in the PDF; the rules on
  the page are Claude's. **Source links the brief named without an address are plain text** (HIPAA
  Journal, CodeAnt, Reuters/NBC, CPO Magazine, EuRepoC, Nextgov, Defense One, The Register, Claroty,
  SOCRadar, ITPro, Reinsurance News, Dark Reading, CBS News, freezer-case Wikipedia); linked: Emsisoft,
  Wikipedia MOVEit, SentinelOne AcidRain, CISA AA23-335A. The brief's `check` values (DBIR ransomware
  2022/2023, vuln 2024, Dragos 2023, Chainalysis NK 2022, IBM 2019–21, IC3 2019–23) match the
  published reports as Claude knows them. Not a counted session (no data-module). Tested headless at
  1280/390 px, light and dark: no errors, no sideways scroll. Linked from the hub's Course reference.
  **The words first (13 Nov 2026, same day).** Jan Erik: "cards before the game explaining the vocabulary
  … back up every word with real examples and explain to layman". `DATA.vocab` in data.js: six groups,
  54 cards (basic words · how attackers get in · what they do inside · who attacks · machines, money and
  losses · who counts and how to read the charts), each = plain definition + one real, dated, public case
  + "In the game" pointer. Rendered as section `#words` BEFORE the game (`#play`, scoreboard, rules).
  Cases chosen for being well documented (Colonial Pipeline, Equifax, WannaCry/NHS, Ukraine grid 2015,
  MGM, SolarWinds, Mirai, NotPetya/Maersk, Stuxnet, LockBit/Cronos, Estonia 2007, Samsung/ChatGPT,
  Arup deepfake, DORA testing, Bybit, the Google/Facebook invoice fraud).

- ⚠ **13 Nov 2026 became an EXTRA session; Sessions 5 and 6 share Fri 20 Nov.** Jan Erik: "do this as an
  extra session (today) and continue with session 5 next time"; asked how to fit four sessions before the
  11 Dec midterm, he chose "merge S5 and S6". Hub `TERM`: a new entry `{n:'+', extra:true, date:'2026-11-13',
  href:'numbers.html'}` (the card and the next-session box print "Extra session" and do not count it);
  S5's date is 20 Nov and S5/S6 each open with "Together with Session 6/5, on the same evening". S7–S8 and
  the midterm (11 Dec) unchanged. `courses.json` escwa `schedule.dates[4]` = 2026-11-20 (the extra session
  is not in the list). week5.html: date 20 Nov "together with Session 6"; the trusted-vendor claim is now
  due Fri 27 Nov and opens Session 7; the S6 prediction is "sealed before Session 6 starts". Reflection 4's
  "due before 17:00" line was left as it is, so it now reads as due on 20 Nov. **Session 6's page is still to
  build, and it runs the same evening as Session 5.**

- **Session 6 — "The update you trusted, and putting a number on it" (`week6.html`, built 13 Nov 2026
  for Fri 20 Nov, the SAME evening as Session 5, so `total:5`).** s1 opens Session 5's sealed `w5_nx`
  and a five-case table (what was trusted · attacker? · how far it reached): NotPetya (M.E.Doc update;
  Maersk USD 250–300 m; ~USD 10 bn per the White House adviser, Wired 2018), SolarWinds (Orion
  updates Mar–Jun 2020, ~18,000 installs, 9 agencies + ~100 firms; SVR, Apr 2021), MOVEit (2,773 /
  95.8 m, Emsisoft), XZ Utils (CVE-2024-3094, "Jia Tan", found 29 Mar 2024 by Andres Freund from a
  half-second login delay, no attribution), CrowdStrike (19 Jul 2024, no attacker, 8.5 m machines per
  Microsoft, Delta ~7,000 flights, Parametrix USD 5.4 bn for the largest US firms) → "most damage
  depends on the measure", `w6_measure`. s2 the three doors (code runs / logs in / holds data), a
  nine-supplier classify for fictional Arvane (answers L D C C C L L D D), Kaseya → Visma EssCom →
  Coop (~800 stores) as the fourth-party case, staged rollout + SBOM (roles.html duty 5), `w6_vendor`.
  s3 four fictional Arvane risks ranked by a 5×5 matrix and by expected annual loss (editable; default
  disagreement: D last by matrix, 2nd by expected loss; A first by matrix, 3rd by loss), Cox (2008),
  scenarios when there is no base rate, `w6_matrix`. s4 NIST CSF 2.0 (six functions, Govern added,
  GV.SC) and ISO/IEC 27001:2022 (93 controls, 5.19–5.23 suppliers), an eight-row CSF classify
  (GV DE ID RC PR PR RS GV). s5 team board, riskiest supplier + first control → `_wall/w6` as
  `S:<k>|C:<k>`, the midterm brief (11 Dec, S1–6, dictionary, 45 %), prediction `w6_nx` for S7 (which
  pressure is hardest: cyber/economic/legal/information), **Reflection 6 = `refl7_*` on EC (2016)
  JOIN(2016) 18, due 27 Nov**. Hub `href`, courseprogress `w6 live, total:5`, courses.json module w6.
  week5.html ends with a button "Session 6 follows this evening". Tested headless (1280/500 px):
  5/5, no errors.
  **Guesses, live reveals, the instructor bar (13 Nov 2026).** Jan Erik: "where do the students enter their
  guess? add student view and reset (also including the reveal) for me … on the bar down in the middle".
  `login.js` is loaded, so an instructor device gets the bottom-centre bar (👁 / 🎓 Student / ↺ Reset).
  Instructor view (`body.inst`): scoreboard buttons, Reveal, Show all, the wager table, and under every
  chart and incident card **the teams' guesses** (read from the whole `_wall` every 6 s). Student view
  (`body.stud`, also the instructor's 🎓): no Reveal/score/wager controls; a box under each question,
  "Send our guess" → `EscWall.post('numg_<key>', {n: team name, src:'T:<A–G>|<guess ≤200>'})` (needs
  the student's team, `escwa_team`; the team board is mounted under the rules). **The instructor's laptop is
  the master**: every save PUTs `_wall/numrev/master` (`R:<keys>[|ALL]`) and `_wall/numscore/master`
  (`S:name=pts;…`), and student screens follow every 4 s (newly revealed charts animate in). ↺ Reset clears
  `escwa_numbers_v1` (course prefix) and, through a sessionStorage flag set when the bar's Reset is clicked,
  publishes empty reveals and zero scores on the reload; a second instructor device with nothing saved adopts
  what the room sees. Tested headless with an in-memory database: guess → instructor list, reveal + score →
  student screen, reset → student hidden again, 🎓 view = student page.
  **Game-only reset (13 Nov 2026).** Jan Erik: "I do not want to reset the whole course — just the graphics
  that have been revealed in that session and the team points". `gameReset()` = the "↺ Reset reveals and
  points" button beside Show all and in the scoreboard header (it replaced "New game"): reveals, Show all,
  points and wagers to zero, team names kept, published to every student screen; nothing else in
  localStorage is touched. Instructor view only. The bar's ↺ Reset still resets the whole course.
  **Bold and sources on the word cards (13 Nov 2026).** Jan Erik: "make bold the most important words";
  "find references to the real cases, just hide the url behind source or link". In data.js `**x**` marks
  bold in a vocab card's `what`/`eg` and a type card's `def` (`rich()` in numbers.html escapes, then turns
  it into `<b>`; never use `**` in any other field, it would print). Each vocab item may carry `src` (a URL),
  shown as "Source ↗" after the real case, or "Link ↗" after the definition when there is no case (DBIR,
  IBM, IC3). 48 of 54 have one; every URL answered 200 on 13 Nov 2026 except SentinelOne (429, rate
  limit) — Wikipedia, CISA, NAO, DOJ, Europol, gov.uk, IC3, EUR-Lex, TechCrunch (Samsung), CNN (Arup),
  Wired (NotPetya). No source yet: Scanning (Taiwan's NSB figure: no URL found). The "Network" card's
  example was invented (a generic hospital) and was replaced by WannaCry in England (NAO: 81 of 236 trusts).
  **Cut to 32 cards (13 Nov 2026).** Jan Erik: "for the 6 sections — cut the cards by 40%. Keep the most
  important". Kept per group 3 · 9 · 5 · 5 · 6 · 4: the terms the charts and incident cards lean on most.
  Removed (22): Network, Server, Internet-facing, Credential abuse, VPN, Social engineering, Scanning,
  Default password, Moving through the network, Pre-positioning, Sabotage, Insider, Shadow AI, AI-enabled
  attack, Pentest, Router, Wiretap, DevSecOps, Cyber insurance, The others, Average · median, Log scale
  (several survive as type-card definitions). The CVE, Equifax-timeline and KEV wording was clarified the
  same day. The listening PDF on the Desktop still has the 54-card version.
  **The pair quiz, `vquiz.js` (13 Nov 2026).** From Jan Erik's memo "turn the vocabulary section into a pair
  quiz", plus "allow logged-on users to connect and ask each other". Two tabs over the word cards: "Read the
  cards" (the existing view) and "Quiz mode · pairs". Two students share one phone and play another pair on
  another phone. The phones connect through the wall, no rules change: the lobby `_wall/vqlobby`
  (`O:<match>|<s|x>|<seed>` open, `T:<match>` taken) and one append-only log per match `_wall/vq_<match>`
  (`H:<order>|<seed>` host, `J` guest, `V:<step>` reveal, `S:<step>|1|0` right/wrong). Both phones REPLAY the
  log in push-id order and derive everything else from the seed: card order (by section or shuffled), the
  prompt per card (definition → name the term · real case → name the term · term → give the case or year;
  a card without a case always gets the definition), who asks (host first, then alternating). The asking
  phone sees the full card and presses Reveal, then right/wrong; the other sees only the prompt until
  Reveal. A point goes to the answering pair; a wrong card goes once to the "missed" pile at the end. The
  term's own words are blanked in a prompt (`termWords`/`redact`, with a STOP list so "attackers" survives).
  Sign-in is required (the pair is named from `escwa_auth` + a typed partner name); the instructor's device
  can play. The repaint happens only when the log changed — repainting every poll swallowed taps. Not
  stored anywhere else; tamperable like every wall. The memo's minute plan (0–20, 20–60, hour two) is on the
  page as three numbered steps, per WRITING.md rule 7. Tested headless with two phones at 390 px
  (start, list, join, ask, reveal on both, wrong → missed pile, right → point, alternate).

- **Online class with team rooms (15 Nov 2026).** Every page of the course shows the strip from
  `/shared/meet.js` (loaded by track.js; `meeting` in courses.json, provider jitsi, prefix
  `GBS-escwa-a3fc89a2`): *Join the class room* and *Join your team room* (A–F from `escwa_team`, the
  teams board), opened in a panel inside the page with *Open in a new tab* for when meet.jit.si cuts the
  embedded call after about 5 minutes. Jan Erik opens each room first (meet.jit.si sign-in) and has a menu
  of all six team rooms on his device. See the root CLAUDE.md, `meet.js`.
  **Switched to JaaS the same day** (provider `jaas`, app `vpaas-magic-cookie-d385d91070b7474195943739154d47b9`, worker secrets set by Jan Erik, worker deployed): no 5-minute cut, Jan Erik enters as moderator.

- **`cables.html` — the undersea cable map (15 Nov 2026), a course tool for Session 5.** A full-width
  `<canvas>` world map (equirectangular, own code, no library or CDN): drag, wheel, pinch, + / − / ⌂,
  arrow and +/− keys; hover = tooltip, click/tap = a side panel with length, owners, ready-for-service
  date, landing points and the owners' site; search by cable or country (combobox), "Show only the cables
  that land in <country>" (the Natural Earth shape lights up), a ready-for-service year slider with
  "Play the growth from 1989", and **"Show Arvane's routes"**: gold = cables landing in Marseille, Toulon
  or Genoa AND in Singapore or Malaysia (AAE-1, SeaMeWe-4, SeaMeWe-5), blue = cables landing in Romania
  or Bulgaria (KAFOS, Caucasus Cable System); Geneva, Constanța and Singapore are gold diamonds. A link
  can carry `#arvane`, `#country=Egypt` or `#cable=<id>`. Three-question task (Marseille–Singapore
  cables, cables landing in Egypt by 2021 — 14 of 18 in the data, the Red Sea cut with the 2024 Rubymar
  and Sep 2025 Jeddah facts as in week5) with optional notes in localStorage only
  (`escwa_cablemap_n1..3`), no `data-work`, no database. Not a counted session (no `data-module`).
  ⚠ **DATA AND LICENCE, verified 15 Nov 2026:** the live API (`submarinecablemap.com/api/v3/…`) sends
  no CORS header, and TeleGeography now says the underlying data is "restricted to paying subscribers"
  (licence page); only maps/screenshots are CC BY-SA 4.0, and the interactive map "is not an embeddable
  resource". The CC BY-NC-SA 3.0 licence belonged to the old GitHub repo, deleted in 2022. So the page
  uses **the last openly licensed release, TeleGeography's commit of 12 Nov 2021** (author Nicholas
  Browning, TeleGeography), taken from the unmodified mirror `naushad2007/Submarinecablemap786`
  at `fbdba6a1a15d148ca7fed871519db5195396aeb8` (LICENSE file = CC BY-NC-SA 3.0): 497 cables, 1,327
  landing points, 61 still planned in 2021 (dashed; 2Africa, PEACE…); nothing announced since is on it,
  and the page says so. Files: `data/cables-2021.json` (381 KB, routes Douglas-Peucker 0.03°, ×100
  integers, metadata merged from the per-cable JSONs), `data/cables-world.json` (390 KB, Natural Earth
  1:50m countries, public domain, DP 0.04°), `data/cables-LICENSE-CC-BY-NC-SA-3.0.txt`. Attribution,
  licence, "simplified" and the 2021 date are on the page (ShareAlike: the simplified file is offered
  under the same licence). The build script is not in the repo (it was a one-off in the session
  scratchpad); to rebuild, download the mirror's `web/public/api/v3/cable/*.json`, `cable-geo.json`,
  `landing-point-geo.json` and NE `ne_50m_admin_0_countries.geojson` and repeat the simplification. If
  Jan Erik ever licenses current data from TeleGeography, swap the file; the page reads only
  `{k, cables:[{id,n,len,o,rfs,y,pl,u,c,lp,g}], lp:[{id,n,k,x,y}]}`. Linked from week5 step 2 (after
  "The scale") and the hub's Course reference. Tested headless at 1320 and 390 px: no errors, hover,
  click, search, country filter, slider, Arvane preset, drag, wheel, buttons, tap, two-finger pinch,
  `#arvane` deep link, scrollWidth = viewport width.

- **week5 step 7 — an OPTIONAL real case in groups (20 Nov 2026).** Jan Erik: "add a real case study at the
  end of session 5 to solve in groups of 3–5 and if time permits — and for the answers to be written on the
  course screen (tv)". `#s7`, NOT in `SECTIONS` (progress stays 6 steps; its button only marks the step on the
  device, `escwa_w5_case_ready`). The Matsu Islands, 2 and 8 Feb 2023: two cables cut, ~14,000 people, a
  2.2 Gbps microwave backup against 8–9 Gbps of normal use, 27 cuts in five years, no evidence of intent,
  one cable back after ~50 days; the reveal (a `<details>`): the link enlarged, and in Jan 2025 both cables
  failed again while the microwave link carried 12.6 Gbps against a 9.5 Gbps peak. Three group answers
  (`w5_case_first`, `w5_case_evid`, `w5_case_buy`), one writer per group, each starting with the team
  letter; `data-board` gives the three panels on `/shared/board.html`. Facts checked by web search on
  20 Nov 2026 from search summaries (AP 8 Mar 2023, Taipei Times 17 Feb 2023 and 22 Jan 2025, The Diplomat
  Apr 2023, Taiwan News) — the articles themselves were not opened. Same day: step 5's question on the
  ships' satellite provider was rewritten (situation + what each of the two sentences must say), and the
  four "What breaks it" lines of the Viasat chain became full sentences.

- **Session 7 — "Hybrid threats, resilient firms" (`week7.html`, built 25 Nov 2026 for Fri 27 Nov,
  `total:6`).** Syllabus topic 9; the reading drawn in s1 is Reflection 6 (EC 2016, `refl7_*`). s1 the
  Session 5 trusted-vendor claim (`w7_counter`, may be empty), the instructor's reflection-draw link, and
  Session 6's sealed `w6_nx` opened. s2 the EU definition quoted verbatim from JOIN(2016) 18 §1 (text
  checked on EUR-Lex 25 Nov 2026, via a headless browser — EUR-Lex refuses curl), its four marks, the
  Hybrid Fusion Cell (EU INTCEN, "a single focus for the analysis of hybrid threats", §3.1), Hybrid CoE
  (Helsinki 2017), 22 actions; an eight-event classify by instrument (answers LG CY EC PH IN EC PH LG:
  China's Feb 2022 phytosanitary bans, Estonia 2007, China's customs Dec 2021, Russian MoD 19 Jul 2023,
  Doppelganger + DOJ's 32 domains 4 Sep 2024, pressure on multinationals, Houthis, Decree 302 /
  Unipro 83.7 % + Danone/Carlsberg); the Lithuania case (EC's DS610 page: measures from Dec 2021, bans
  Feb 2022, consultations 27 Jan 2022 — **the case's later status is NOT stated on the page**: press
  reports suspension/resumption/abandonment, unverified); Anti-Coercion Instrument (EU) 2023/2675, in
  force 27 Dec 2023; `w7_combo`. s3 a FICTIONAL eight-move six-week campaign against Arvane, classify by
  the desk that sees it first (answers CO IT TR LE OP TR IT CO), then a desk × week grid ("nobody saw
  more than two"), tied to the Fusion Cell and the incident director (roles.html); `w7_desk`. s4 the
  Black Sea in July 2023 (BSGI 22 Jul 2022, expired 17 Jul 2023, Marsh's USD 50 m cargo facility paused,
  the MoD quote, Ukraine's mirror warning from 21 Jul) and the Red Sea (IMF Blog 7 Mar 2024: Suez trade
  −50 %, Cape +74 %, 10+ days); a Red-Sea-or-Cape calculator whose defaults are INVENTED except the 10
  days (24 days, USD 45,000/day, toll USD 400,000, hull USD 30 m, premium 0.7 % → break-even 0.17 %,
  `escwa_w7_route_v`); `w7_route`. s5 EU resilience definition (§4, quoted), ISO 22316:2017
  (paraphrased: the final wording could not be read), Sheffi 2005 redundancy/flexibility, Philips fire
  March 2000 (WSJ 29 Jan 2001: Ericsson ≥ USD 400 m potential revenue) and Aisin 1 Feb 1997 (Nishiguchi
  & Beaudet 1998; first valves 5 Feb), JOIN(2016) 18 Action 8 on a single GNSS timing signal; the
  single-points-of-failure gadget (9 fictional resources, 5 activities, Cut it / Buy the backup, CHF
  800,000 budget against CHF 1,640,000 for all nine, `escwa_w7_spf`); `w7_spof`. s6 team board,
  hardest pressure (Session 6's four `w6_nx` keys, so the wall compares with the sealed predictions) +
  first backup → `_wall/w7` as `P:<cy|ec|lg|in>|R:<resource key>`; claim for Session 8 ("A company that
  has a written crisis plan is ready for a crisis", due 4 Dec); prediction `w7_nx` for Session 8 (what
  runs short first: info / ppl / cash / trust); **Reflection 7 = `refl8_*` on NIST SP 800-61 Rev. 3,
  sections 1–2, pp. 2–9** (contents checked in the PDF); a note that the midterm (11 Dec) covers S1–6
  only. The page styles its own `.cl-row` classify rows (week6's were unstyled, because esc.css has no
  rules for them and lesson.css is not loaded). Registered: hub `TERM` w7 `href`, courseprogress `w7
  live, href`; **courses.json (module w7 + `menu.sessions[n=7].href`) left to Jan Erik**. Tested
  headless with an in-memory database at 1280 and 420 px: 6/6, wall row, DB work keys and done map,
  state after reload, no page errors, no sideways scroll. Session 8 should open `w7_nx`, the crisis-plan
  claim and Reflection 7.

- **Midterm, 11 Dec 2026: 40 multiple-choice questions on paper, 60 minutes, Sessions 1–6 + the extra session of
  13 Nov** (S1 6, S2 6, S3 7, S4 7, extra 3, S5 5, S6 6; 1 point each, no negative marking, paper dictionary).
  Jan Erik changed it from short-answer that morning. Built in `_private/midterm/` (never committed): `pick.py`
  (picks from the candidate files, `reword.json` trims correct options that were the longest, spreads the correct
  letters 10/10/10/10) → `midterm.json`; `build.py` → `paper.html`, `key.html` and the public `midterm.html` from
  `page.tpl.html`; `node pdf.js` → the two PDFs on the Desktop. `midterm.html` is closed until 18:15 Geneva time
  (`Date.UTC(2026,11,11,17,15)`), then shows the questions, marks a clicked answer and explains the right one.
  ⚠ The lock is a timer only (Jan Erik's choice): the questions and answers are in the page source as base64
  from the moment it is pushed. The hub card links to it only from 18:15 (`href` computed in `TERM`); the
  course menu in courses.json does not link it. Change a question → rerun pick.py, build.py and pdf.js.


## Midterm results (11 Dec 2026)

Published to students through `/shared/results.html?course=escwa` (exam id `midterm`, out of 40): each student sees points and percent once, in a box, on their next signed-in page. The scores are only in `_private/midterm-results.csv` (from Jan Erik's marked sheets PDF, 21 students), never in a tracked file.

**Each student's own answer sheet on the course home page (18 Dec 2026).** Jan Erik: "give them a personal card on the course page with the questions, options, their answers, their result." `/shared/results.html` now reads an optional field after the points, one letter per question (`CBDD…`, `-` = no answer), and publishes it as `a` in `<ns>/<sid>/res/<exam>`; for a student already published with the same points it PATCHes only `a` (the result box is not shown again, `seen` is kept). The hub has `#mtCard` under the attendance button: `midterm-card.js` reads the signed-in student's own `res/midterm` and, when `a` is there, draws the score, correct answers per session, and the questions (wrong ones first; "Show all 40") with the four options, the student's pick and the correct one, and the explanation. The questions come from `midterm-q.js`, the same base64 string as `midterm.html`. Nothing for a visitor who is not signed in, for `_jem`, or for an instructor device in instructor view. The lines to paste are in `_private/midterm-answers-paste.txt` (11 students from the marked-sheet CSV of 18 Dec; every recomputed score equals the published one; the 10 others have no answer sheet yet). ⚠ The answers are as exposed as the score: `<ns>/<sid>` is world-readable to someone who guesses a sid.

- **Session 10 (`week10.html`, `w10`, Fri 18 Dec 2026, built 17 Dec 2026): THE BOARD'S CYBER YEAR, a Cesim-style
  business game on the GBS game engine `/GBS/bizgame/`** (the third game on it, after finmod's acquirers and BI's
  retention desk). Jan Erik: "now build the game for the escwa class". Title (hub `TERM`, page, courseprogress,
  courses.json): "Who answers for it? The board's cyber year". `total:3` (s1 register + eight ideas + rules, s2 the
  rounds, s3 the lesson `w10_lesson` + `w10_line`). The model is `boardroom.js` (`BR`, also loaded by Node); the
  screen `boardroom-tv.html` runs it. Database: `escwa/_release/boardroom/state|res` (instructor),
  `escwa/<sid>/game/<g>/team|r<n>` (team laptop); no rules change. ⚠ `BR.round` must return `{sim, rep, market}`:
  the engine stores `out.sim`.
  **The game:** each team is the board of a rival trader like Arvane (Geneva head office, Constanța terminal in the
  EU, a Swiss fuel depot = critical infrastructure); a round = one quarter, Q1 2027–Q4 2028 (8 rounds). Each quarter:
  trading margin (EUR 4–14/t; logit share by margin and reputation²), EUR k on six controls (NIS2 Art. 21: backups,
  access/MFA, patching, suppliers, training, 24/7 monitoring; stock keeps 60 % a quarter, level = stock ÷ (stock +
  0.6), ~EUR 240 k holds 50 %), governance (board approves once 0.05, trained once 0.1, CISO reports to CIO free /
  CEO 0.05 / board 0.1 a quarter), internal audit 0.2 (true levels), insurance (bought this quarter, covers NEXT
  quarter's incident, 60 % of damage, never fines or ransom), and the response to the incident drawn at the last
  close: recipients (Romania CSIRT under NIS2, BACS, FDPIC, police, customers) and, for ransomware, pay EUR 1.5 m.
  Required reports: DDoS of the website (everyone, round 1) nobody · ransomware at the terminal / vendor's poisoned
  update: CSIRT + customers · depot: BACS + customers · stolen personal data: FDPIC + customers · fake invoice:
  nobody (police optional, 50 % chance EUR 0.7 m back). An unreported required report is found 50 % (75 % from
  round 5): NIS2 fine EUR 3 m (× 0.5 approved, × 0.8 trained) + CEO barred EUR 1 m if never approved; BACS EUR 0.09 m;
  FDPIC investigation 0.3; customers hidden from a press incident −10 reputation. A CISO under the CIO rates
  controls +18 points and tells the board late 45 % of the time (a late report can be fined). The CISO's estimate,
  not the true level, is what teams see. Score = profit since Q1 2027 (EUR m). Calibrated in Node 17 Dec 2026, 500
  games: good security + governance + correct reports ≈ 47; starting budget + correct reports ≈ 46; good security
  but hiding ≈ 14; starting budget hiding ≈ 5; overspending 5.4 m a quarter ≈ 26; cheap and hiding ≈ −13 (scratch
  `cal.js`). Every company, figure, chance and formula is invented; the legal duties are simplified (NIS2 Arts.
  20–23, the Swiss ISA reporting duty since 1 Apr 2025 with fines since 1 Oct 2025, the Swiss FADP breach report).

- ⚠ **Session 10 REPLACED on the day (18 Dec 2026): "Who did it, and what do we answer? A cyber diplomacy game"
  (`week10.html`, `w10`, `total:3`).** Jan Erik: "let's not do arvane … a more political situation" (many students
  follow a master in international policy), with readings, videos and a hand-in over the winter break, then Session 11
  goes through it in detail. Model `diplomacy.js` (`DP`, id `cyberdiplo`, 8 rounds, Q1 2027–Q4 2028), screen
  `diplomacy-tv.html` (BizScreen). The board game (`boardroom.js`, `boardroom-tv.html`) is KEPT, UNLINKED, ready for
  another session. Each team = the government of an invented EU + NATO state; actors the Eastern Federation's military intelligence,
  the Krait group (proxy sheltered by the Eastern Federation), criminals with no state, Ostrania (false flags). Each quarter: EUR 40 m
  over defence / intelligence / offensive / the joint fund (stock keeps 70 %, level = s/(s+1)), share intelligence,
  attribution (who; private / alone / joint — joint counts when ≥ half name the same actor), answer (protest / expel /
  counter-operation needing offensive ≥ 35 %), NATO Art. 4, the EU sanctions vote (unanimity: one "no" blocks;
  abstain does not), a solidarity payment ≤ EUR 10 m. Six links between teams: attackers pick weak defence and weak
  answers; the fund cuts spill for all; shared intelligence improves everyone's clue; the veto; one escalation meter
  (losses 5/15 at 4/7, final crisis 6 × E); joint deterrence. Score = trust + standing − losses ÷ 5 − 3 × escalation
  caused (start 100). Calibrated in Node (scratch `cal.js`, 300 games): all cooperative ≈ 86, a veto free-rider ≈ 10,
  a hawk ≈ 17, all hawks ≈ −84, all passive ≈ 42. ⚠ The model skips only the key `_w` (world state) in `sim`, never
  every `_` key: `_jem` is a team. Tested headless 18 Dec 2026 with a stubbed database, six countries incl. `_jem`,
  eight rounds, 1280 and 390 px, no errors. Step 3 = `w10_lesson`, `w10_hard`, and the winter-break block `#christmas`:
  four readings (Egloff & Smeets 2021/2023 open access; UN A/70/174 §13; Council conclusions 10474/17 of 19 Jun 2017 +
  the 30 Jul 2020 sanctions press release on EEAS; CCDCOE toolkit pages), the CyCon 2019 panel (1:10:45, natoccdcoe)
  and *Zero Days* (116 min, rent; trailer linked) — all checked by a sub-agent 18 Dec 2026 — and the text `w10_essay`,
  800–1,200 words, due **Sun 10 Jan 2027 23:59** (date set by Claude, to confirm with Jan Erik). Session 11 (15 Jan)
  is now "Attribution, norms and answers" (+ syllabus topic 13); Physical Asset Protection (12) moved to Session 12's
  syl line. roles.html still describes a "Session 10 · governance" use of the three lines: out of date.
  **Three more decisions, added at 17:00 the same evening** (Jan Erik: "can we add another layer of decisions that make
  sense? … build that now"). Tab 3: **rules for companies** (`rules` voluntary | mandatory: EUR 3 m a quarter, defence
  stock +0.12, own clue +5 points) and **ransom policy** (`ransom` ban | allow; acts only when the country is hit in a
  quarter with `ransom:true`, Q1 2027 and Q3 2028: allow = half the damage avoided, EUR 3 m paid, −1 standing, and
  `_w.kr` += 0.35 per payer (×0.9 a quarter) which multiplies the next criminal attacks by 1 + kr and the state's by
  1 + 0.4 kr; ban = −1 trust, +1 standing). Tab 4: **secret back channel** (`talk`): if ≥ half the countries talk, the
  escalation added falls by 0.25 per talker; if fewer, each talker −2 standing. Old decisions without the fields fall
  back to the country's last `rules`/`ransom` and no talk, so a game started before the change keeps running.
  Calibration (`cal2.js`, 300 games): one payer 85.6 vs the others 83.7, all pay 74.6 vs none 86.2; one talker alone
  70 vs 86, all talk 89 (meter 0); mandatory rules ≈ +2 for the country.

## `cards.html` · The 300 test cards, and Sessions 12–13 renamed (19 Dec 2026)

Jan Erik: "1. remove the slides from the winter-card session on the landing page. 2. make session 12 and 13 on concepts of science of policy and cyber warfare 3. create 300 multiple choice questions exam/test cards on the topics of my 14 session and following the same logic as you just created for the agile course at UMEF."

- **Winter break card**: it links to `week10.html#christmas`, so `/shared/topbar.js → decks()` gave it the Session 10 deck. `decks()` now skips a card with the class `nosession` (any course). The Session 10 card keeps its button.
- **Sessions 12 and 13** (hub `TERM` + `courses.json → menu.sessions`, titles only, no page yet): 12 = "The concepts of policy science: how a state decides, deters and coerces" (power, sovereignty, security dilemma, deterrence by punishment and by denial, coercion, signalling, escalation, alliances, norms, the policy cycle; teams explain an earlier incident with three concepts), 13 = "The concepts of cyber warfare, and revision" (domain of operations, espionage / sabotage / subversion, use of force and armed attack, offence–defence balance, cyber deterrence, persistent engagement, proxies, distinction and proportionality; second hour = the cards). "Science of policy" was read as policy science / international relations concepts. The old Session 12 (four company cases) is gone from the programme; ⚠ `roles.html` (l.24 and l.137) still names "Session 12 · four companies, four bad days" and the hub lede still says the final is short-answer.
- **`cards-data.js`** (`window.CARDS`): fifteen categories × twenty cards, same shape as UMEF/gestion-agile (`[level, question, [RIGHT, wrong ×3], hint, builds-on ranks]`, right answer FIRST, 6/6/5/3 cards of levels 1/2/3/4 per category). Categories: kinds of incident · gray zone · state actors, kill chain, cyber-war debate · how attacks are carried out · risk in numbers · cables and satellites · supply chain · risk frameworks · hybrid threats and resilience · crisis response · attribution, norms, the state's answer · governance, roles, compliance · concepts of policy science · concepts of cyber warfare · corporate incidents and what comes next. Written from general knowledge of the topics, NOT from `midterm-q.js` (the real midterm questions were not opened). The sources live in the scratchpad only; the data file is the source now.
- **`cards.html`**: the UMEF page in English (mock test of 50 with a countdown, practice on 50 at random, practice in order / one category / never answered right; Hint, 50 : 50; +1 / −0.25 / 0, `MALUS` at the top of the script). Its own classes carry the prefix `tc-` because `esc.css` already styles `.btn`, `.opt`, `.opts`, `.wrap`. Device keys `escwa_cards_run|hist|ok`; a finished mock test goes to `escwa/<sid>/mod/cards/attempts/<id>` (admin2's Mock exam tab). ⚠ module id `cards`, never `w9` / `w14`. The page does NOT say the final exam is drawn from the cards (Jan Erik wrote "exam/test cards"; not decided).
- Linked from the hub's "Course reference" list, the Session 13 card and the course menu (`menu.tools`).
- **Same day, later** (Jan Erik: "when clicking the right answer then show a short explanation of the answer/concept. remove the bordered numbers below the previous and next buttons"): every row of `cards-data.js` has a SIXTH element, an explanation of 25–40 words; the page shows it as a blue "Why." box after any answer in practice (right, wrong or skipped) and beside each missed card in the result. The hint is now only the Hint aid. The mock test has no number grid any more: Previous card / Next card only.
