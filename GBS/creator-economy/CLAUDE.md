# GBS · Creator Economy — notes for Claude

Split out of the root `CLAUDE.md` on 23 Oct 2026 (one file per course, loaded when working in this folder). The site-wide rules — shared runtime, data model, rules, secrets, conventions — stay in the root `CLAUDE.md`; read that first.

## GBS · The Creator Economy & SEO 2.0 — `GBS/creator-economy/`

Bachelor specialisation, Thursdays 14:15–16:00 from 15 Oct 2026; the run-sheet
archetype (`creator.css`, `wall.js`, `courseprogress.js`), one `.step` per timed
block, progress = steps pressed. Two instructions from Jan Erik shape every page:

- **Tone (9 Oct 2026): factual and instructional, never the instructor talking
  to the room.** No "I", no asides, no chatty alerts; imperatives to the student
  are fine. Session 1 and the hub were rewritten to this; the other GBS hubs
  were not.
- ⚠ **Mechanisms, in detail (9 Oct 2026): "be more specific to the mechanisms
  and give more details to how the various procedures and algorithms for these
  technologies are used."** `week1.html` Step 4 is the model: the search
  engine's crawl → index → rank (robots.txt and the per-operator crawler
  tokens, render queue, inverted index with a worked excerpt, BM25 with its
  formula, PageRank with its formula, passage ranking, quality raters and
  E-E-A-T) and the answer engine's RAG pipeline (query fan-out, hybrid
  lexical + dense retrieval with cosine similarity and ANN, cross-encoder
  reranking, grounded generation in the context window, citation
  attribution), each stage with "eliminated here". Step 4 C is a **working
  BM25 toy** (`TOYDOCS`, k₁ = 1.2, b = 0.75, four editable passages, the
  lexical stage only, and it says so); its scores were checked against an
  independent Python BM25. Step 4 D separates what is **established**
  (Chen et al. 2025 on earned-media bias; Aggarwal et al. 2024, the GEO
  paper, up to ~40 % visibility) from **hypotheses tied to a stage**, which
  Session 2 tests. Every operator claim is from the operator's own docs
  (Google How Search Works, the AI Mode query fan-out post, OpenAI's bots
  page, Perplexity's bots page), linked at the foot of the page. Later
  sessions should be built to this depth.
- **Attendance (22 Oct 2026)** — `presence.js` is a renamed port of
  `UMEF/mfb545/presence.js` (ns `creator`, English only, the GBS rule: at
  most two absences, so the student's summary is coloured by absences, not
  a % band). The button is on the HUB ONLY (`hub()`; Jan Erik, 22 Oct 2026:
  "add it on the landing page") — it turns red for whichever window
  `_presence_now` points at, so session pages do not carry it. `features` has `"presence"`, `presenceSessions` is 11, so
  the dashboard picker offers w1…w11: **never open w9** (Specialization
  Module); `wp` is not in the register. The `_presence` rules were already
  in the deployed `creator` block.
- Session 1's cells are **dealt in arrival order** through `_wall/w1cells`
  (see the comment in the page); the name hash is only the offline fallback.
- `data-board` on the steps feeds `/shared/board.html` (the TV board).
- ⚠ **Session 2 was REWRITTEN in plain language the same morning** (Jan
  Erik: "this language is to complicated. these are business students …
  give more interactions and examples they can click on"). Every check in
  Step 2 now has one fixed shape — *one question · why it matters · Do
  this (clicks) · Try it (a toy) · What the real page showed · Write down*
  — and six toys: a **robots.txt tester** on the two real files (rtings,
  tomsguide; `parseRobots`/`evalRobots`: a named robot obeys every block
  naming it, else the `*` blocks; longest path wins, Allow on ties), a
  **JavaScript on/off switch** showing the winner's page as a browser and
  as a simple robot see it, the **chunker** with three one-click samples
  (review site · brand page · forum thread), a **label finder** that
  highlights JSON-LD in a mock product page and in the real rtings header,
  a **PageRank toy** (five sites, tick links, d = 0.85, 40 rounds —
  Retailer → Review moves it 7 → 21, the news-site link barely moves it),
  and a **link builder** (Wayback · `-site:` mentions · Rich Results Test ·
  robots.txt for any URL). Business vocabulary throughout ("quoted", "the
  robots", "pieces", "labels", "votes"); the eight pipeline stage names
  stay only in the Step 1 bet. ⚠ Probe gotcha: the label finder's sample
  source contains `</body>`, so a probe must inject at the LAST `</body>`
  (`rfind`), or it cuts the string and reports a syntax error that the
  real page does not have. Run sheets on both session pages print step
  numbers, not clock times (same morning).
- **Session 2 — *Reverse-engineer a winner* (`week2.html`, built 22 Oct
  2026, the morning of the session), seven steps, `total:7`.** Step 1 reads
  the Session 1 wall back from `_wall/w1` (21 Oct: rtings.com 9 of 14
  rows, youtube 4, reddit 3) and the student's own `w1_next`; a revised
  bet on the stage (`w2_bet`). Step 2 is the instructor's 20 minutes: **six
  audit checks, one per pipeline stage, each with its browser procedure** —
  robots.txt block semantics and the AI tokens (OAI-SearchBot ≠ GPTBot,
  Google-Extended ≠ Search, noindex/nosnippet, llms.txt is a proposal) ·
  the HTML before JavaScript (View Source, Disable JavaScript, Network →
  Doc, Google's Web Rendering Service) · chunking and the **stand-alone
  test**, with a working chunker (`chunkText`/`testChunk`: slider length,
  cut at headings; subject / number-or-comparison / query-term) · JSON-LD
  and schema.org types · referring domains (Ahrefs/Moz, `-site:` mentions,
  Wikipedia) · freshness (dateModified, Wayback). Each check carries an
  **"Observed · 22 Oct 2026"** box with what a Googlebot-UA fetch actually
  returned: rtings allows all crawlers; tomsguide names 11 AI bots but none
  of OpenAI's/Perplexity's; soundguys blocks SEO bots; **reddit answered
  with a network-policy "Blocked" page**; the rtings best-budget page is
  304 KB with ~190 visible words before JS, its claim in the meta
  description, JSON-LD = WebSite + Organization only. Re-fetch before
  reusing — sites change. Step 3: one cited URL per team (A and B both
  rtings, to compare two records), six-line record posted to **`_wall/w2`**
  (`n` = "Team X · first name", `meta` = the six lines "·"-joined) and
  saved per student as `w2_url … w2_fresh`; roles rotate from `w1_team`
  (Operator → Skeptic → Scribe). Step 4 the audit wall + three reasons
  (`w2_r1..3`, stage first). Step 5 **the falsification round**: a control
  page with the same properties and no citation, posted to **`_wall/w2ctrl`**.
  Step 6 findings v1 (`w2_f_keep`, `w2_f_dead`, `w2_f_open`). Step 7 terms,
  the open claim's verdict (`w2_claim`), the Session 3 prediction
  (`w2_next`). The `_wall/$mod` wildcard covers both new nodes — no rules
  change. Factual register throughout. Probed headlessly: every step
  completes, no errors; the walls degrade to "unavailable (rules not
  published)" when the database refuses. Run sheet:
  `_private/week2-runsheet.md`.
- ⚠ **Session 2's walls never filled** (found 27 Oct 2026): the rules
  validate `_wall/$mod/$row/meta` at **≤ 120 characters**, week2 posted
  up to 900, so every audit and control row was refused (students were
  told "rules not published"). Their records are only in their own
  `w2_*` fields. week2.html now slices `meta` to 120. **Every wall post
  in this course must keep `meta` ≤ 120 and `n` ≤ 40.**
- **Session 3 — *The intervention goes live* (`week3.html`, built 27 Oct
  2026), seven steps, `total:7`.** Step 1 reads back the student's own
  `w2_f_keep` (or `w2_r1..3`) and splits the six checks into *can change
  by writing* / *cannot*; `w3_brought`. Step 2, four mechanisms, each in
  Session 2's check shape: **A found** (a signals × engines table: Google
  = sitemap · link · Search Console; Bing/Copilot adds IndexNow;
  ChatGPT and Perplexity are credited only with "link" — neither
  documents sitemap use; Google's "a few days to a few weeks" quote),
  **B asked** (query fan-out, six illustrative sub-questions; a click
  fills phrasing 1; labelled a hypothesis), **C picked** (the rewrite lab:
  one e-bike-battery paragraph, five toggles, Session 2's `testChunk`
  with the query passed in + a "names its source" test; GEO paper:
  statistics/quotations/citations up to ~40 %, keyword stuffing little),
  **D held still** (outcome × baseline × links → what can be concluded).
  Rule callout: every number sourced, no invented measurements, a
  disclosure line on every page. Step 3: three exact phrasings
  (`w3_q/q2/q3`) and a **3 × 3 baseline grid** (`w3_base`, `w3_base_top`)
  → `_wall/w3base`. Step 4: the **editor** — track A (owner's site) / B
  (the lab), title, ≤ 60-word short answer, four sections
  (`w3_h1..4`/`w3_t1..4`, generated by `secsInit()` BEFORE
  `StatsTrack.init`, which wires `[data-work]`), a pipe table, method,
  sources, byline; a live nine-check panel and an iframe preview of the
  exact published page; download. Step 5 fact-check swap (A→B→…→A,
  `w3_fc`). Step 6 publish: B sets `w3_url` + `w3_ready` (ISO time) and
  posts `_wall/w3`; A needs a live URL + `w3_perm`. Step 7 the seal:
  `w3_p10`, `w3_p11` (of 9), `w3_pfirst`, `w3_pwhy`, `w3_pwrong` →
  SHA-256 of `sealText()` → `w3_seal` + `_wall/w3seal`. Roles rotate twice
  from `w1_team`. Probed headlessly (CDP, stubbed writes): all seven
  steps complete, no errors, no overflow at 400 px.
- ⚠ **Session 3 REWRITTEN in plain words, 28 Oct 2026** (Jan Erik: "very
  unclear what you actually want the students to do here, e.g. what list? …
  be more specific and layman"). Title now *Write a page and put it online*
  (also in index.html TERM, courseprogress.js, presence.js, courses.json).
  Every step says what to look at, what to type, where, and who on the team
  does it; "the lab" → "the course's website", "baseline" → "the before
  record", "phrasing" → "question, way 1/2/3", "seal" → "lock your guess";
  the live checklist and role box too. No field ids, steps or toys changed.
  Same rule for later sessions: name the thing ("the reasons that held up in
  Session 2, Step 6"), never a bare "the list".
- ⚠ **Session 3 REBUILT 29 Oct 2026 (the day of the session) from Jan
  Erik's own text, "Get Your Page Quoted by AI"** — students follow it alone,
  the instructor walks around. Replaces everything above for week3.html (the
  28 Oct plain-words pass included). Teams of 2–3 (not A–E); Intro rules A–D
  + six steps = 7 `.step`s, `total:7` unchanged. Pages are hosted by the teams
  on **Netlify** (Netlify Drop, renamed project), registered in **Google
  Search Console** (URL prefix, HTML-file verification, Request indexing) and
  **Bing Webmaster Tools** (import from GSC, URL Submission); measuring is in
  each team's own **Google Sheet** (9 columns, Week 0 = 9 rows). Fields:
  `w3_team`, `w3_q/q2/q3`, `w3_sheet`, `w3_base_top`, `w3_facts`, `w3_url`,
  `w3_pubtime`, `w3_gsc`, `w3_bing`, `w3_who`, `w3_hyp`; the page address is
  posted to `_wall/w3` (n = team name ≤ 40, meta = Q1 ≤ 120). Step 3 builds
  Jan Erik's prompt verbatim with the team's fields filled in, plus a Copy
  button. Experiment: version A frozen 3 weekly checks, then version B (first
  paragraph only) if GSC says "URL is on Google". **The lab below (`live/`,
  publish_live.py) is no longer used by Session 3**; the hub's link to it was
  removed. "ChatGPT's web search draws on Bing" is Jan Erik's wording.
- ⚠ **The lab — `live/` — is the experiment.** `_build/publish_live.py`
  (asks for the instructor password, reads every sid's `work/`, keeps the
  newest track-B submission per team) writes `live/<slug>.html`,
  `live/index.html`, `live/sitemap.xml`; `--indexnow` pings with the key
  file `live/<32 hex>.txt`. It builds pages from **escaped fields, never
  HTML from the database** (a page on this origin can read the
  instructor's session in localStorage). `page_html()` mirrors
  `buildDoc()` in week3.html byte for byte (checked with node on a
  fixture) — change both. Re-running refuses to overwrite a changed page
  without `--force`: any edit after 29 Oct is a second intervention and
  is logged here with its date. robots.txt carries the lab's sitemap and
  must **never** disallow `/GBS/creator-economy/`; the hub links to
  `live/` (the one internal link every team shares). Links are held at
  zero on purpose. GitHub Pages keeps no log: crawler visits are not
  observable; the evidence is the nine answers per team in W10 (17 Dec)
  and W11 (14 Jan), plus referrers in `/shared/site.html`. Run sheet:
  `_private/week3-runsheet.md`.

- **Session 4 — *The creator draft* (`week4.html`, built 1 Nov 2026 for Thu 5
  Nov), seven steps, `total:7`.** Step 1 = the Session 3 experiment's Week 1
  check (`w4_gsc`, `w4_quoted`). Step 2, four mechanisms at Session 1 depth:
  **A distribution** (Mosseri 31 May 2023: per-surface ranking, Feed by
  follow graph, Reels/Explore by interest; TikTok Newsroom 18 Jun 2020:
  "neither follower count nor … previous high-performing videos are direct
  factors"; median vs mean of last 10; ER denominators — HypeAuditor 2025:
  Instagram 1.59 % in 2024, TikTok < 10k 10.3 %) with a ratio toy; **B the
  funnel** sales = views × action rate × share who can buy × shop CVR, a
  calculator with views-to-break-even; **C counting** (UTM per Google
  Analytics help 10917952, codes leak to coupon sites, affiliate cookies,
  last click, holdout → S6) with a tagged-link builder; **D the fee**
  (deliverable, usage rights, exclusivity; IMH survey: about half pay nano/
  micro < USD 500). ⚠ The benchmark literature contradicts itself by an
  order of magnitude (secondary sites, unstated denominators); only the
  figures above were traced to the publisher on 1 Nov 2026 — keep it that
  way. Step 3: the brief — **Sonnaz Audio SA (fictional)**, Sonnaz Q1,
  CHF 199, ships only in CH, margin CHF 90, shop CVR 3.0 %, budget
  CHF 6,000, ≤ 3 creators; a **pool of 16 FICTIONAL creators** (`POOL`;
  TERM had said "real live profiles" — real people's fees and audiences
  cannot be published or verified, so each team instead measures one real
  profile's median views, `w4_real`); shortlist `w4_short`; registration
  `_wall/w4teams`. Step 4: **snake draft replayed from the wall** —
  `_wall/w4pick1..3` (one node per round, because `CreatorWall.post` PUTs
  over the device's own row), order = hash of team names (registered
  before the first pick), a slot waits for its team or is skipped when the
  next team posts > 2 min after the previous pick; budget and taken
  enforced in `replay()`; picks saved to `w4_picks`; a manual fallback if
  the board fails. Step 5 locks `w4_cpa`/`w4_sales`/`w4_why` (`w4_locked`)
  → `_wall/w4cpa`. Step 6 opens only after the lock: the brand's fictional
  spring campaign (CPA 48 / 350 / 1,238), the verified public figures,
  the class's predictions, then **the simulation** — `HID` = hidden
  action rate and fit per creator, sales = views × tap × 2 × CH share ×
  3 % × fit, views log-normal (σ 0.35) seeded by a djb2 hash of the id —
  calibrated in Python (scratch `sim.py`) and identical in the browser:
  CPA from CHF 23 (zug.commute) and 38 (leman.sound) to 1,900 (techbro.ch);
  the hidden values are shown with a reason each. Step 7: `w4_change`,
  `w4_sign`, the pick list to copy. Probed headlessly: a five-team draft
  with stubbed walls resolves the snake, budget and taken rules, all seven
  steps complete, no errors, no overflow at 500 px. Run sheet:
  `_private/week4-runsheet.md`. Session 5 (negotiation) should reuse
  `w4_picks` — one of the team's own creators.

- **Hub titles and blurbs rewritten from Session 4 on (5 Nov 2026).** Jan
  Erik: "your titles for the sessions are so unclear, noone realizes what we
  will do. Give a title that indicates what we will learn … make them CLEAR
  AND SPECIFIC". Every `TERM` entry from `w4` to `wp` (and the two gap
  cards and both section heads) now has a title that states what is learned
  ("How to negotiate a creator contract: the fee, usage rights, exclusivity
  and disclosure") and a blurb in two parts, **What you learn** (each term
  defined in one sentence: CPA, usage rights, exclusivity, disclosure, reach,
  impressions, engagement rate, earned media value, bought followers, live
  shopping stream, playbook) and **What you do** (the exact activity), per
  WRITING.md. Sessions 1–3 were left as they were (already taught). Session
  4's own `<title>`, `<h1>` and description carry the new title. The
  `nextCard` prints `w.title`, so the long titles show there too. A future
  session page must take its title from the hub entry, and when it is built
  the blurb may need the mechanics the page actually has. **The word is
  "content creator", everywhere** (5 Nov 2026, Jan Erik: "what is a
  creator?" … "use rather content creator everywhere"): defined on the S4
  card and page (publishes under their own name on a platform, has
  followers there, earns from them, among other ways by being paid by a
  brand to show a product; the older word is influencer), and every prose
  "creator(s)" on the hub, S1, S3, S4, the two module-name strings and the
  presence labels now reads "content creator(s)". Untouched: the course
  name, `data-course="creator"`, the `creator_*` keys, `?course=creator`,
  `CreatorWall`, the namespace comments, paths. S4's title was then made
  explicit about the brand PAYING them ("huh? employing creators?"):
  "Paying content creators to sell a product: how a sponsored post turns
  into a sale, and which content creators to pay with a fixed budget".

- **`week4-slides.html` — the instructor's deck for Session 4 (5 Nov 2026,
  the morning of the session).** Jan Erik: "make slides for this session 4 ·
  include also a 'safety plan' (redo) for those who did not do the page or
  not completely · be specific · low grade bba business students · how much
  time for slides and how much for exercise?" The GBS deck engine
  (finmod's `session2-slides.html`: navy/gold, `data-clock` HUD, N notes, P
  print), 23 slides, **about 35 min of slides and 70 of page work in the
  105-min slot** (clock plan in slide 2's notes). Slides 5–7 are the safety
  plan, written from the sheets read at 12:57 that day; **the per-team
  findings are in `_private/week4-runsheet.md` only** (a first commit that
  named teams on the public deck was refused): no Week 0 → today is Week 1
  and say so in the Plan tab; empty columns → "not recorded", never filled
  from memory; wrong labels → correct them; unshared sheet → send the link in
  the message panel; "not on Google" → Request indexing and date it; a
  non-buying question → keep it, add Q4 from Week 1; no page → republish
  during Step 3, today = Week 0. The worked funnel numbers (20,000 views ×
  1 % × 80 % × 3 % = 4.8 sales, CHF 83; 140,000 × 1 % × 6 % × 3 % = 2.5,
  CHF 2,200; break-even views at 6 % ≈ 247,000; @genevadaily ≈ 1.1 sales
  for 2,400 vs @zug.commute ≈ 4.6 for 350) were recomputed from `POOL`;
  the hidden `HID` values are never on a slide before Step 6. Linked from
  week4.html's banner. The deck is the instructor's: it keeps its clock.
- **Draft fixes during the session (5 Nov 2026, 15:45).** Jan Erik: "they
  are actually selecting several at the same time". Simultaneous clicks
  were already safe (each device posts its own row; `replay()` keeps the
  team's earliest valid row; duplicate registrations dedupe by name). Two
  real risks were fixed: (1) a team that never picks and stands LAST in
  its round froze the draft, because only the next team in the SAME round
  could jump in; now, after the 2-minute wait, the first other team of
  the next round may pick (`pickRound()` returns the round to post into;
  `replay()` skips the slot when that team posted after the wait);
  (2) team names typed differently by teammates made two teams, so Step 3
  now lists the registered teams (`#teamsNow`, refreshed every 8 s while
  Step 3 is on screen) with "Join this team", which copies the exact name.
  Probed with a stubbed board (three teams, the absent one last).

### Session parameters (for /new-session)

- Language EN; no textbook — content is our own, every operator claim from
  the operator's documentation, linked at the foot of the page.
- Archetype: run sheet (`creator.css`, `.step` per timed block, one button
  per step; progress = steps pressed; `total` in courseprogress.js = step
  count). Not the concept-screen/checkpoint/homework structure: no quiz, no
  homework page — the walls (`_wall/<mod>`) and workbook fields are the
  output. Session 1 h 45, Thu 14:15–16:00.
- Running case: one buying question (CHF 200 noise-cancelling headphones)
  and, from S3, each team's published page. Examples off the case are
  labelled as such.
- Register: plain business language, factual, no "I"; every check in the
  fixed shape question · why · do this · try it (a toy) · what the real
  page showed · write down. Mechanisms in detail (Session 1 Step 4 depth).
- Teams A–E from `w1_team`; roles Operator → Skeptic → Scribe rotate
  each session.

- **Session 5 — *How to negotiate a content creator contract* (`week5.html`,
  built 11 Nov 2026 for Thu 12 Nov), six steps, `total:6`.** Step 1 = the
  experiment's Week 2 check (`w5_gsc`, `w5_quoted`; "someone else in my team
  does the check" allowed, since today is one laptop per PERSON). Step 2, six
  parts: **A** fee, deliverables, payment timing, performance bonus (toy: fixed
  fee vs lower fee + bonus, cost per sale in three outcomes, the break-even sales
  count); **B** usage rights (where · how long · countries · editing; partnership
  ads / Spark Ads); **C** exclusivity (toy: deals per year ÷ 12 × months × fee;
  headphones-only 3 m = CHF 400 vs all audio 12 m = CHF 4,000 with the defaults);
  **D** disclosure (the law, from the research pass of 11 Nov 2026 — sources at
  the foot); **E** the termination-for-conduct clause (Session 7 uses it);
  **F** trading vs meeting in the middle, walk-away/BATNA (toy). Step 3: role
  (brand · content creator · observer, `w5_role`), the content creator from
  `w4_picks` (listed first; else the whole pool, `w5_cc`), the private brief,
  `w5_first`, `w5_walk`, `w5_guess`. **The briefs:** `TERMS[k].o[i] = [label,
  brand %, creator %]`, every value = % × that creator's CARD fee, shown in CHF;
  the fee is free (brand gains card − fee). Checked in Python (scratch `neg.py`):
  best joint = **89 %** of the card fee (ads 3 m · headphones 3 m · 50/50 ·
  bonus · script + 1 round · lawful label · end and keep the fee); the brand
  winning every term = −50 % jointly. **The trap:** the brand's brief quotes a
  marketing director asking for a discreet label or none, and both briefs value
  options 2–3 of disclosure; the reveal calls them unlawful and subtracts
  `PEN` = 40 % from each side. The bonus is a compatible issue (both +10 %).
  Step 4: the term sheet (fee + seven selects, live value for one's own side,
  observer log `w5_log`, "No deal"), locked into `w5_terms` (JSON) +
  `w5_locked`; the BRAND's laptop posts `_wall/w5deals` (n = team · handle ≤ 40,
  src `F|B|C|J|D|X`, meta = short terms ≤ 120). Step 5 the reveal: both values,
  together vs the best, money left on the table, a per-term table with the
  best option and the loss, the guess vs the briefs, the class's deals sorted
  by joint value; `w5_cost`. Step 6 the generated term sheet + `w5_sign`.
  The briefs are in the page source (a classroom exercise, not a secret).
  No minute timings on the page (WRITING.md rule 7). Probed headlessly
  (brand, @zug.commute, unlawful label): all steps, no errors, 500 px fits.

- **Instructor controls on the Session 4 board + the open board (12 Nov 2026).** Jan Erik, after
  the draft stalled at Kussh koding's round-2 turn on 5 Nov ("create better tools for the
  instructor … buttons only being available for the instructor/admin", "a plan for how to revive
  this from where they stopped"). On an instructor device (`jem_fb_session`, not 🎓 view) week4.html
  draws `#instrDraft` above the board and under the `?board=1` class view: **Open the board** /
  **Go back to turns** (a row on `_wall/w4mode`, `M:open|M:turns`, newest wins), **Let the next team
  choose now** (posts a pass for the team on turn), **Choose for a team** (team + free content
  creator → a pick row "entered by the instructor"), and the teams as registered with picks and
  budget left. Every action is a NEW row by plain POST (never `CreatorWall.post`, which PUTs over
  the device's own row), so no team's row is changed. **Open mode** (`replay()` → `replaySnake()`
  for the turns, then every pick row the turns did not use, in time order, if still free, within
  budget and < 3): a pass/skip slot is filled by the team's next pick; Team A's rounds 2–3, posted
  at 15:14–15:15 on 5 Nov while it was the only registered team and never reached by the stalled
  turns, count again (@liftlausanne, @zug.commute, matching Lara's `w4_picks`). Students in open
  mode see "The board is open: your team may choose now" and Pick buttons; `pickRound()` = the
  team's number of picks. Tested headlessly with the live wall copied into a stub (instructor
  open + enter, a student in a separate profile sees no controls and picks, class view).
  The generic page panel is `/shared/pagewatch.js` (root CLAUDE.md §3).

- **The student's own progress view (12 Nov 2026).** Jan Erik: "make more obvious their progress …
  without making them block or angry (the ones who do not care)". In `courseprogress.js`
  (`STEPS` = each live page's step ids + h2 headings in page order — **add the new page's list when
  a session ships**, or it gets no dots and no strip). Hub `.mama` is now **"Your sessions so far"**
  (`render({you:true, pick, pct, cap, list, reveal})`): "N steps done" (no course percentage — it
  read like a grade), ONE "Pick up here" link (the newest session if unfinished, else the newest
  started-but-unfinished one; else "You are up to date"), one line saying the participation and
  session-work marks (25 % each) are read from the pages and that every step stays open, then one
  row per published session, newest first, with a dot per step (full = done, outline = open; each
  dot links to `weekN.html#sK`) and "Complete ✓" / "3 of 7 steps · the rest is still open" / "Not
  opened yet · still open". Session pages (the `compact` render) get a strip above `.banner`: the
  page's dots + "You have done 3 of 7 steps on this page. Continue with Step 4: … ↓", or "every step
  ✓"; nothing when no step is done; × hides it for the visit (sessionStorage); it re-reads local
  progress every 3 s. Rules kept on purpose: count what is done, never "missed", no red, no
  comparison with classmates, no pop-up, nothing for a student with nothing logged. Tested headless
  (13 steps across W1/W3/W4, an empty student, 400 px).

- ⚠ **Session 5 Steps 3–6 REBUILT on a two-agent negotiation method, with a deal room (12 Nov 2026,
  the morning of the session).** Jan Erik sent a published negotiation teaching package (a
  confidential review copy, NOT to be reproduced — nothing of its text or fact pattern is on the
  site) and asked: "adapt the structure and the method … build the tool that allows me to
  distribute roles … give each role the secret instructions … type in their outcomes on a tv/wall.
  method and approach = [the case], content = what you have and based on week 4". Method kept:
  agents on both sides with limited authority, confidential instructions per side, a preparation
  memo (BATNA, their BATNA, walk-away, interests, standards, options beyond the fee, first offer),
  every pair's outcome on the wall, then the numbers each side held and four debrief questions
  (BATNA · where the number came from · interests and options · agency and information), an
  optional round 2 with both instructions open. Content is ours: Sonnaz Audio (Q1, CHF 199, margin
  CHF 90) and @leman.sound (Léa Morel, fictional; Session 4's 12 sales for CHF 450). Numbers in the
  instructions (all fictional): brand ceiling CHF 2,400 fixed + up to CHF 25/pair; brand BATNA
  @beatsbasel package CHF 1,500 (~14 pairs); Sonnaz paid her CHF 380 for a Story in March; Pendler
  CHF 900; 1,400 Q1 pairs in stock, −CHF 60 each in January; ~20 pairs organic, ~30 more with 3
  months of ads. Her side: 2026 deals CHF 250–600; BATNA Kleintal Audio CHF 600 (headphones
  exclusive in December); Voltaplex series CHF 9,000 decided in January on "proof of results";
  card package CHF 1,100; usage +30–50 % per 3 months (impact.com); authority 3 months. Bargaining
  zone CHF 600–2,400. The best hidden option: a results letter from Sonnaz for Voltaplex.
  **`deal.html`** (instructor controls only with `jem_fb_session`; the TV part works anywhere):
  ready names (`_wall/w5here`), editable list, **Deal the roles** (shuffle, pairs b/c, an odd
  person = observer of the last pair; rows `_wall/w5roles` `R:<pair>|<b|c|o>|<deal id>`, meta =
  partners; the newest deal id wins), **Round 2** (`_wall/w5ctl` `K:open|1`), tabs: pairs ·
  outcomes (both records per pair, "records differ" flagged, a fee strip, counts) · what each
  side knew (the strip with MARKS) · four questions · round 2 outcomes. Students: Step 3 "I am
  ready for my role" → role, pair, partner and ONLY their own instructions appear (poll 5 s;
  manual fallback), Step 4 memo (`w5_batna`, `w5_theirs`, `w5_walk`, `w5_interests`,
  `w5_standards`, `w5_options`, `w5_first`), Step 5 outcome form → `w5_outcome` (JSON) and
  `_wall/w5out|w5out2` `O:<json>` (own row, re-sendable), Step 6 strip + class table + the other
  side's instructions + `w5_where`, `w5_bstrong`, `w5_option`, `w5_info` + term sheet. The old
  %-of-card-fee briefs, TERMS scoring and `_wall/w5deals` are gone (git history). Tested
  headless with a stubbed wall: three students, deal, roles, two outcomes that differ, TV views,
  420 px.
- **`week5-slides.html` — the instructor's deck for Session 5 (12 Nov 2026, the day of the session).**
  Jan Erik: "make slides for session 5 … so that I can teach them the first part and introduce them
  to the negotiations". The GBS deck engine (as week4-slides.html, generated by a scratch script),
  29 slides: first, three teams show their measurement sheet on the screen (the headings, 9 rows a week, the Notes dates); then three on finishing Session 4 first (the board is open: one person per team picks to 3 for 5
  minutes while the rest do Step 1; Steps 5–7 at home by Wed 18 Nov; no team named), then plan · Step 1 · Step 2 A–F with week5.html's own default numbers (900 vs 600 + 15/sale,
  equal at 20 sales; exclusivity CHF 400 vs CHF 4,000; trade +300 vs middle −50) · Part 2: two
  agents, the shared case, the five words (BATNA, walk-away, interest/position, standard, options),
  one example outside the case (selling a bike; illustrative numbers), authority, how the deal room
  runs (notes say when to press Deal) · Steps 3–5 · debrief: deal.html tab 2, then the numbers each
  side held (shown only at the end), four question slides with what to draw out in the notes ·
  close. No overflow at 1280×720 or 1440×900. A gold "▶ Slides" button in week5.html's top bar.

- **Session 6 — *How to read a campaign report and find the content creator
  with bought followers* (`week6.html`, built 25 Nov 2026; the hub dated it
  Thu 19 Nov, already past — the page names no date), six steps, `total:6`.**
  Step 1 = the experiment's weekly check (`w6_gsc`, `w6_quoted`). Step 2, four
  mechanisms: A reach / impressions / views / frequency (platform-counted,
  the brand sees screenshots); B engagement rate by followers vs by reach,
  with an off-case bakery toy (228 actions: 1.9 % vs 15.2 %); C earned media
  value and why finance rejects it, a toy (EMV CHF 1,200 vs margin CHF 480);
  D clicks, UTM, attribution window, code, attributed sales, CPA;
  `w6_least`. Step 3: how followers/likes are bought (farms, scripts, pods,
  follow-unfollow, platform purges), the six signs each with its innocent
  explanation, an eight-row sort (`w6_sortdone`). Step 4: the agency's report
  on the FICTIONAL Sonnaz Audio November campaign, five content creators of
  the Session 4 pool (`CR`: followers, reach, impressions, likes, comments,
  shares, saves, clicks, sales, fee, countries, 12 weeks of followers and
  median views, five comments). **@objets.zurich (a14) bought followers and
  likes** (+8,800 in week 8, views flat; 1,450 likes from 2,100 reached; India
  22 % / Switzerland 18 % against its S4 card's 60 %; 9 clicks, 0 sales).
  Decoys: @genevadaily (reach 5.6 %, old real account), @techbro.ch (+31,000
  in week 5 = a 1.2-million-view video; international tech audience),
  @zug.commute (ER 26 % by followers on TikTok; 16.5 % by reach, 19 sales).
  Agency EMV = imp × 30/1000 + likes × 0.8 + comments × 5 + shares × 8 +
  saves × 2 = CHF 13,809 for CHF 7,800 fees; 37 sales, CPA CHF 211 — all
  checked in Python. Ticks per card `w6_ticks`; verdict `w6_verdict`,
  `w6_evidence` (≤ 120), `w6_decoy` → `_wall/w6verdict` (src `V:<id>`); the
  answer and the class's verdicts open only after the team posted. Step 5:
  keep / context / drop for 11 numbers (`METRICS`, model answer in `m[3]`),
  a finance table drawn from the choices, `w6_rule`, `w6_std` → `_wall/w6std`
  (src `S:fol=d,imp=c,…`). Step 6: the class tally (Keep when > half keep),
  the model paragraph, `w6_standard`. The verdict is also written to
  `creator_work_w6_verdict` by the page itself (the gate reads it before
  progress.js may have). Tested headless with a stubbed wall: all six steps,
  reload keeps the answer open, no errors, no sideways scroll at 1280/420.

- **Session 7 — *How to handle a content creator crisis* (`week7.html`, built
  26 Nov 2026), six steps, `total:6`.** Jan Erik: "prepare session 7".
  Step 1 = the weekly check + the **version B decision** (`w7_gsc`,
  `w7_quoted`, `w7_version`). Step 2, four parts: **A** why the clip spreads
  (ranking rewards reactions; Brady et al., PNAS 2017: each moral-emotional
  word ≈ +20 % reposts; tagging; the partnership ad keeps running) with a
  growth toy (off-case restaurant; 5,000 × 1.25^h); **B** the four checks of
  the first hour + the holding statement; **C** Coombs' SCCT (Corporate
  Reputation Review 2007: victim / accidental / preventable; deny /
  diminish / rebuild / bolster), the non-apology, an eight-sentence sort
  (`w7_sortdone`); **D** disclosure (Fairness Commission A.4 / B.15, as in
  S5), defamation (StGB 173–174), personality rights (ZGB 28), the contract
  (ads are the brand's to pause; only she deletes her post; ending without a
  clause = breach), a clause toy (fee, keep / repay / none × end / suspend /
  continue; half the fee paid at signing). `w7_never`. Step 3: the team's
  own S5 contract read from `w5_outcome` (fee, usage months, `e` = clause;
  default CHF 1,500 · 3 months · keep), then **four FICTIONAL facts**
  (`FACTS`): the clip by @entendre.ensemble ("Hearing aids are for
  grandpas…", 38,000 views, 212 tags), the full recording (not edited),
  the journalist's three questions (the Reel had NO "Paid partnership"
  label), her DM with a "sorry if" story + the association asking whether
  the Q1 works with hearing aids. Each fact: four options (best = key `a`,
  displayed in the order `ORD`), why, **Log this decision** (locked, with
  the time) → `w7_logmap` + `w7_log` text. The instructor releases Facts 2–4
  from the page (purple box, instructor device only): plain POST rows on
  `_wall/w7ctl` `F:<n>`, newest wins, valid 6 h; students poll every 6 s;
  with no release in the last 6 h a team may open the next fact itself
  after logging the current one (`w7_self`). Step 4: the statement ≤ 480
  chars (`w7_stmt`), four automatic checks (length, no "sorry if",
  no "out of context / no comment / only a joke", an action verb) + four
  ticked after reading aloud (`w7_man`), the contract choice `w7_end` →
  `_wall/w7stmt` (src `T:<text>` ≤ 500, meta = `w7_end`). Step 5: the press
  round, one question per device → `_wall/w7press` (n = first name, src
  `Q:<team>`, meta = question ≤ 120), listed under each statement;
  `w7_hard`, `w7_answer`. Step 6 (after Step 4): the log against the best
  choice and why, the model statement (447 chars), the class's contract
  choices; `w7_rule`. Hub TERM blurb: the minute timings were replaced by
  "four facts arrive one after another" (WRITING.md rule 7). Tested
  headless with a stubbed wall: two teams, facts released 2→4, statement,
  a press question shown under the other team's statement, 6/6, no errors,
  no sideways scroll at 1280/420. No slides yet.
- **`week6-slides.html` — today's work plan for Session 6 (26 Nov 2026, 13:50).** Jan Erik: "give
  me slides for what to do with todays work themselves plan". The class board showed Session 5
  still being finished on 19 Nov and no Session 6 verdicts, so Session 6 is taught 26 Nov and
  **Session 7 moves to 3 Dec** (the hub's TERM dates are NOT yet shifted). The week5-slides engine,
  8 slides: the task · the six steps as a table (who does what) · Step 1 · Steps 2–3 · Step 4 (the
  main task, five actions) · Step 5 · Step 6 · what to finish at home + Session 7 on 3 Dec. A gold
  "▶ Slides" button in week6.html's top bar. No overflow at 1280×720 / 1440×900.
- **Revision games, Sessions 1–5 (26 Nov 2026, during the session).** Jan Erik: "two hours of
  repetition … kahoot … logical sequence session 1,2,3,4,5 … add short texts … 45 mins. Then a
  different game for repeating again in groups the 2nd hour." (1) `revision.html` +
  `revision-tv.html` + `revision.js`: the capstone-ba quiz engine (`creator/_release/revision/state`,
  answers under `creator/<sid>/kahoot/<g>/<q>`), 30 questions, 6 per session in course order, 30 s;
  NEW phase **`card`**: a question carrying `intro {t, txt}` (the first of each session) is preceded
  by a reading card on the screen and on the phones, with the ranking so far. (2) `jeopardy.html`:
  the BI engine, set `rev`, six categories (S1–S5 + "Sonnaz Audio · apply it") × 5, spoken team
  answers, scores in `creator_jeo_rev`; the BI team-board loader was removed (teams A–F, editable).
  Both linked from the hub (`#revGames`; the quiz screen only on a `jem_fb_session` device). Tested
  headless: lobby → card → question → reveal, phone card, Jeopardy cell, no errors, 390 px.

- **`presentations-slides.html` — team presentations, Thu 3 Dec 2026.** Jan Erik: "we never did session 6 —
  so that will be today — but before I do that I want them to present what they have done so far (the
  netlify page and the results + more if required) … after that I want to continue with session 6 (and so
  on)". So **Session 6 is taught from 3 Dec (continuing 17 Dec), Session 7 after it**; the hub's TERM dates
  were not shifted. (The board nevertheless holds S6 verdicts and standards from PCMO and Team A, 26 Nov,
  and one S7 statement from Team A.) The week6-slides engine, 12 slides: why · five parts (the question ·
  the page · Google and Bing indexing · the weekly checks, quoted in N of M · October prediction and next
  change; S4/S5 only if asked) · preparation (Search Console, Bing, the sheet, run today's 9 checks if
  missing) · how it runs · one slide per team (Team A, 3B, PCMO, Kussh Koding, GBS Corporation, Avengers:
  page address, question, S4/S5 from `_wall` that morning) · what the six pages show · next = Session 6.
  All eight Netlify pages answered 200 that morning. `week6-slides.html` was re-dated to 3 Dec, its close
  now points to 17 Dec. Not linked from the hub.
- **Step 1 example of a finished weekly check (3 Dec 2026).** Jan Erik: "create a view (in this session)
  of what such a check would look like". A folded `<details class="wkx">` under Step 1's list in
  `week6.html`: an INVENTED page (brand-deal-prices.netlify.app, live 29 Oct → Week 5), its Q1–Q3, the
  Search Console and Bing results as two cards, the 9 rows under Session 3's nine headings (quoted 2 of 9,
  highlighted; influencermarketinghub.com 3 of 9 instead), and what the two boxes get. CSS `.wkx*` in the
  page's own style block; the table fits at 1280 and scrolls inside its box under 760 px.

- ⚠ **Session 7 is now THE BRAND GAME; the crisis session moved to Session 8 (16 Dec 2026, for Thu 17 Dec).**
  Jan Erik: "I manage a big brand and will hire 5 content [creators] game, that goes for two hours … 10 rounds,
  for each round there are macro news … compare also how the others are doing, at the end there is a winner.
  Very much following the philosophy of the games from cesim.com"; then "tomorrow. session 7. push that session
  to 8", teams of 1–3, a skincare line, sealed bids. **The crisis page is `week8.html`, module `w8`**: every
  `w7_*` field became `w8_*`, its walls `_wall/w8stmt|w8press|w8ctl` (the one S7 statement Team A posted on
  `_wall/w7stmt` is no longer shown), "Session 8" in its texts; week5.html and revision.js now say Session 8
  uses the clause. The planned live-commerce session (old w8) is GONE from the hub, courseprogress.js and
  presence.js (its card was replaced by the crisis). The hub's w7 card has `date:'2026-12-17'` and the
  nextCard uses `w.date` when present (it did not add DAY to it).
  **Files:** `brandgame.js` (the pool of 36 INVENTED content creators, 15 news cards, `DEFAULT_SEQ`, the
  model, the auction; shared by both pages and the Node tests), `week7.html` (the team page: register,
  bids, the decision form, reports, ranking, the lesson `w7_lesson`; steps s1–s4, `total:4`),
  `brandgame-tv.html` (instructor screen and controls; linked from the hub's instructor line and from
  week7.html on an instructor device). **Data:** `creator/_release/brand/state` {g, phase lobby|hire|hired|
  round|results|end, r, rounds, news, scandal, deadline, ts, resTs} and `creator/_release/brand/res` {g,
  teams, auction, rounds:{r1:{news, scandal, market, rep:{sid:report}}}, sim} — written by the screen
  with the token (the deployed `_release/$mod/$ex` rule, no rules change); students write only
  `creator/<sid>/game/<g>/team|bid|r<n>`. The MODEL RUNS ON THE SCREEN ONLY (reads every team's node,
  computes, publishes). Firebase drops empty arrays/objects: `BG.norm()` restores them. A teammate's
  device "follows" a brand (`creator_bg_follow_<g>`) and sees everything but the forms. Before a round
  is computed the screen keeps a copy (`creator_bgtv_snap_<g>_<r>`): "Reopen the last round" undoes it
  on that device only. **The model** (all invented, written out on the page): views = median views ×
  posts^0.85 × format × best-format 1.15/0.9 × fatigue (−7 % per post in the previous two months, floor
  55 %); buyers reached × CH share × skincare share × engagement × format reactions × format persuasion
  (formats short/tutorial/live/stories with fee × 1/1.4/1.2/0.5); hidden ads +15 % reactions; awareness =
  45 % of last month + persuaded + boost (CPM CHF 9, saturating at 30k); website stock keeps 85 %; logit
  choice among the brands and "none" (u0 2.3), demand 1,000 bottles a month per team; price sensitivity
  1.3 around CHF 49; cost CHF 11 a bottle; reputation drifts 12 % towards 65, ± the listed causes;
  score = cumulative profit + CHF 1,000 × (reputation − 65). Calibrated with Node (scratch sens.js): each
  lever has an interior optimum (2 posts, price ≈ CHF 55, boost ≈ CHF 5k, website ≈ CHF 5k, 10 % code
  slightly positive, each creator's best format beats any single format); the strongest lever is
  choosing good-value creators at the auction. Auction: bids sorted by bid ÷ asked fee, ≤ 5 per brand,
  ≤ 8 bids, first price; free creators can be hired in any round at asked fee + 15 %. Scandal card: the
  screen picks the hired creator with a HIGH (else medium) risk mark and the most views, never twice.
  **Tested 16 Dec 2026 headless** (puppeteer, an in-memory database stand-in that strips empty values
  like Firebase): four teams in separate browser contexts, register, bids, auction, ten default rounds
  (one team skipping some), scandal (the owner ends the contract at no cost), the Fairness check fine,
  winner on the screen and on the team page, steps s1–s3 recorded, 390 px with no sideways scroll, no
  page error. Not tested: a real class (Firebase latency, many teams), the follower mode by hand.
- **Cesim-style dashboards in Step 3 (17 Dec 2026, the morning of the session).** Jan Erik sent four Cesim
  Instructor screenshots (decisions with tabs, income statements of every team with a revenue-vs-costs chart,
  industry overview, universe decisions) and asked for "a decision dashboard for every round … a result dashboard
  where they also see which group fares better". week7.html Step 3 is now two framed dashboards. **Decisions**
  (`paintRound`): a forecast strip on every tab (bottles, share, profit, reputation, sent or not) + tabs 1 Market
  outlook (news card, last month's market and every brand's share, price, posts, spending), 2 Content creators,
  3 Price and marketing, 4 Forecast and send (forecasted P&L + Send). `forecast()` runs `BG.round` on a copy of
  `RES.sim` with the draft and the OTHER brands repeating last round's published decisions (hires/drops removed);
  the page says so. **Results** (`paintReport`): a round selector (follows the latest unless another is chosen),
  tabs Overview (market, share bar, your KPIs) · Income statements (all brands in columns + SVG revenue vs stacked
  costs) · Market report (share and price lines by brand over the rounds, decisions observable in the market) ·
  Ratios (best value bold) · Your brand (creators, reputation reasons, history) · Ranking (league + score lines).
  Brand colours = `PAL` by sorted sid. Tab choice kept per device (`creator_bg_dtab`, `_rtab`). The model is
  unchanged (the e2e run gives the same results as on 16 Dec). Tested headless: five brands incl. `_jem`, ten
  rounds, every tab screenshotted, forecast round 4 = 1,081 bottles vs 1,093 real, 390 px, no errors.
- **Brand game: which round is active (17 Dec 2026, Jan Erik: "in step 3 and 4, make more clearly what round that is
  actually active").** `roundStat()` in week7.html draws `#rStat3` (top of Step 3) and `#rStat4` (top of Step 4): a
  green box "Round n of 10 is open now. Send your decisions for round n." while a round is open, an amber box
  "Round n of 10 is closed. Read the results of round n." between rounds, a navy box at the end, and ten round
  markers (grey played · green open · amber just closed · white to come). Step 4 says the game is not over yet
  until the end. The results header reads "Results of round n" and says so when an earlier round is selected. The
  decisions header was dark text on navy (unreadable): now white. Headless test: 10 rounds, no errors, 390 px fits.
- **Brand game: a way back for the teams behind (18 Dec 2026).** Jan Erik after the first run: "the difference between high
  profits and market shares between the first 2-3 and the others went a bit too fast so it was almost not possible to catch up
  after round 3". Replaying the real game (every team's decisions from `_release/brand/res`, identical results) showed two causes:
  the auction fixes the rosters for the whole game (33 of 36 creators hired, only weak ones left), and the awareness stock of the
  leaders. Two changes: (1) **eight more INVENTED creators (`c37`–`c44`, `from:4` in `BG.POOL`) join in round 4**: never in the
  auction (`BG.auction` skips them, the auction table lists only `from` 1), hireable from round 4 (`BG.available(c,r)`; `BG.round`
  refuses an earlier hire with a note; the TV passes `{r}` in `extra`, so does the page's forecast), a "NEW ·" mark in the hire list,
  a box in tabs 1 and 2 from round 4 and on the TV in round 4. (2) **A production limit**: `K.cap` 1,200 bottles a month at CHF 11,
  every bottle above at `K.capCost` CHF 24 (`rep.over`); forecast, income statement, margin ratio, Step 1 rules and the slides say so.
  Rejected after testing: a flatter awareness curve and a "repeat buyers" penalty (both made "post once, price high, no boost" the
  best strategy). Calibration kept (scratch `sens.js`): 2 posts, price ≈ CHF 55, boost ≈ 5k, 10 % code. On today's decisions, a
  trailing team that plays well from round 4 now reaches 3rd (Yasmine 6th → 3rd, Oleg 4th → 3rd); nobody catches the top two, by
  design. Headless e2e passed (five brands, ten rounds, round-4 hire race, cap hit, 390 px, no errors).
