/* =====================================================================
   SHARED · the student's own "how you work" note (11 Dec 2026).

   Jan Erik: "show the student the lable as well so that they are allowed
   to react". The dashboard (/shared/admin2.html, a course with
   workstyle:true) computes a label per student. Nothing reaches a
   student until the instructor presses "Show each student their own
   label"; that writes <ns>/<sid>/ws = {c, ts, m, d, f}:
     c  the category (thorough · ontrack · fast · struggling · behind · stopped)
     m  this student's figures      d  the class medians
     f  flags: cur (nothing in the session the class is on), same
        (longer answers word for word a classmate's), team
     o  the "Over time" label (11 Dec 2026), as figures: c (steady ·
        inclass · waves · burst · rush), p busiest 7 days %, l late %,
        s on session days %, w/n active weeks of weeks, e end of the
        busiest 7 days, x/xd the exam just after them
   This file reads the signed-in student's OWN node on the course home
   page, shows the note in plain words in the course language, and lets
   the student answer: <ns>/<sid>/wsr = {a:'yes|partly|no', t, c, ts}.
   The wording is written here, from the figures; the instructor's
   sentence (which may name a classmate) never leaves the dashboard.

   Loaded by /track.js on every course page, after /shared/topbar.js: the
   label is a button in the top banner (JemBar.slot); the bar that
   announces it is drawn on the course home page only. Silent when there
   is no note, no sign-in, or the hidden instructor student.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.CourseConfig; if (!CFG || !CFG.current) return;
  var C = CFG.current(); if (!C || !C.ns) return;   /* a course on the platform too: config.js sends the reads to it (13 Dec 2026) */
  var auth = null; try { auth = JSON.parse(localStorage.getItem(C.key + "_auth") || "null"); } catch (e) {}
  if (!auth || !auth.sid || String(auth.sid).charAt(0) === "_") return;
  var DB = CFG.DB, NS = C.ns, SID = auth.sid, T = C.theme || {}, FR = C.lang === "fr";
  var SEEN = C.key + "_ws_seen";
  var URL_WS = DB + "/" + NS + "/" + encodeURIComponent(SID) + "/ws.json";
  var URL_RE = DB + "/" + NS + "/" + encodeURIComponent(SID) + "/wsr.json";

  var S = FR ? {
    pill: { thorough: "Travail approfondi", ontrack: "Au rythme de la classe", fast: "Très rapide, peu d’écrit", struggling: "Quiz souvent faux", behind: "En retard sur la classe", stopped: "Aucun travail récent" },
    pillT: "Comment votre enseignant lit votre travail dans ce cours. Cliquez pour voir les chiffres et pour lui répondre.",
    bar: "Votre enseignant vous montre comment votre travail dans ce cours lui apparaît, et vous pouvez lui répondre.",
    open: "Lire la note et répondre", close: "Fermer", hide: "Masquer ce bandeau",
    title: "Comment votre travail dans ce cours apparaît à votre enseignant",
    intro: "Le site compte ce que vous faites sur les pages du cours : les sections terminées, le temps passé, les réponses écrites. Votre enseignant compare ces chiffres avec ceux de la classe. Voici ce que votre enseignant voit pour vous. Ce n’est pas une note.",
    sent: "Chiffres envoyés ",
    cat: {
      thorough: "Vous travaillez le cours de façon approfondie.",
      ontrack: "Vous suivez le cours à peu près au même rythme que la classe.",
      fast: "Vous parcourez les pages beaucoup plus vite que la classe, et vous écrivez peu.",
      struggling: "Vous passez du temps sur les pages, et beaucoup de vos réponses aux quiz sont fausses.",
      behind: "Vous avez fait une plus petite part du cours que la plupart de la classe.",
      stopped: "Rien n’a été enregistré de votre part depuis {n} jours."
    },
    why: {
      thorough: "Vous êtes au niveau de la moitié de la classe, ou au-dessus, sur chaque chiffre du tableau.",
      ontrack: "Vos chiffres sont proches de ceux de la moitié de la classe.",
      fast: "Vous passez {a} par section terminée ; la moitié de la classe y passe {b} ou plus.",
      struggling: "{a} de vos réponses aux quiz sont justes ; la moitié de la classe en a {b} ou plus.",
      behind: "Vous avez fait {a} du cours ; la moitié de la classe en a fait {b} ou plus.",
      stopped: "La moitié de la classe a travaillé sur le site dans les {b} derniers jours."
    },
    cur: "La classe travaille en ce moment sur « {l} ». Rien n’y est enregistré pour vous (la moitié de la classe y a terminé {b} sections ou plus).",
    same: "{a} de vos {b} réponses longues sont, mot pour mot, les mêmes que celles d’un autre étudiant. Si vous les avez écrites en équipe, dites-le dans votre réponse.",
    otPill: { steady: "Travail régulier", inclass: "Pendant les séances", waves: "Par vagues", burst: "D’un seul coup", rush: "Au dernier moment" },
    otT: "Comment votre travail se répartit dans le temps",
    ot: {
      steady: "Vous travaillez régulièrement : vous avez travaillé sur le site pendant {w} des {n} semaines depuis la première séance.",
      inclass: "Vous travaillez surtout les jours des séances : {s} de votre travail est fait ces jours-là.",
      waves: "Vous travaillez par vagues : vous avez travaillé sur le site pendant {w} des {n} semaines, avec des pauses entre elles.",
      burst: "Vous avez fait la plus grande partie de votre travail d’un seul coup : {p} de votre travail tombe dans les sept jours qui finissent le {e}.",
      rush: "Vous avez fait la plus grande partie de votre travail au dernier moment : {p} de votre travail tombe dans les sept jours qui finissent le {e}{x}."
    },
    otWhy: {
      steady: "Aucune période de sept jours ne contient plus de {p} de votre travail.",
      inclass: "Entre les séances, peu de travail est enregistré pour vous.",
      waves: "Vos sept jours les plus chargés, jusqu’au {e}, contiennent {p} de votre travail.",
      burst: "{l} de vos réponses datées appartiennent à des séances qui avaient alors plus d’une semaine.",
      rush: "{l} de vos réponses datées appartiennent à des séances qui avaient alors plus d’une semaine."
    },
    otX: ", juste avant « {x} » le {d}",
    otZ: {
      steady: "Vous travaillez régulièrement : vous avez travaillé sur le site pendant {w} des {n} semaines depuis que la classe a commencé à y travailler.",
      waves: "Vous travaillez par vagues : vous avez travaillé sur le site pendant {w} des {n} semaines depuis que la classe a commencé à y travailler, avec des pauses entre elles.",
      late: "Le cours dure depuis {n} semaines."
    },
    otNote: "Le site compte, jour par jour, les réponses que vous enregistrez et les minutes passées sur les pages du cours.",
    th: ["Ce que le site compte", "Vous", "La moitié de la classe a au moins"],
    row: { cov: "Part du cours terminée", pace: "Temps passé par section terminée", filled: "Réponses écrites remplies", words: "Nombre de mots par réponse écrite",
      quiz: "Réponses justes aux quiz", steps: "Étapes faites sur les pages", att: "Séances où vous avez marqué votre présence", cur: "Sections terminées dans « {l} »", idle: "Dernier travail enregistré" },
    of: " sur ", days: "il y a {n} j", today: "aujourd’hui", none: "pas encore de chiffre",
    notT: "Ce que ces chiffres ne montrent pas",
    not: ["Le site ne lit pas si une réponse écrite est juste. Il compte le temps et les mots.",
      "Si vous travaillez en équipe sur l’ordinateur d’un autre étudiant, le travail est enregistré à son nom, pas au vôtre.",
      "Le travail fait sur papier, dans un autre outil ou sans être connecté au site n’est pas compté."],
    askT: "Votre réponse à l’enseignant",
    ask: "Cochez une des trois phrases. Vous pouvez ajouter une explication : par exemple, avec qui vous travaillez, ou ce qui vous a empêché d’avancer.",
    ans: { yes: "C’est juste.", partly: "C’est en partie juste.", no: "Ce n’est pas juste." },
    ph: "Écrivez ici ce que l’enseignant doit savoir.", send: "Envoyer ma réponse", sending: "Envoi…",
    ok: "Votre réponse est envoyée. Votre enseignant la lit sur son tableau de bord. Vous pouvez la modifier et l’envoyer à nouveau.",
    need: "Cochez une des trois phrases, ou écrivez une explication, avant d’envoyer.",
    fail: "La réponse n’a pas pu être enregistrée (le serveur a refusé). Écrivez à votre enseignant par la messagerie du cours.",
    prev: "Vous avez déjà répondu ",
    min: " min", h: " h ", sec: " s"
  } : {
    pill: { thorough: "Thorough work", ontrack: "At the pace of the class", fast: "Very fast, little written", struggling: "Quiz often wrong", behind: "Behind the class", stopped: "No recent work" },
    pillT: "How your instructor reads your work in this course. Click to see the figures and to answer.",
    bar: "Your instructor is showing you how your work in this course looks from the instructor’s side, and you can answer.",
    open: "Read the note and answer", close: "Close", hide: "Hide this bar",
    title: "How your work in this course looks to your instructor",
    intro: "The site counts what you do on the course pages: the sections you finish, the time you spend, the answers you write. Your instructor compares these figures with the class. This is what your instructor sees for you. It is not a grade.",
    sent: "Figures sent ",
    cat: {
      thorough: "You work through the course thoroughly.",
      ontrack: "You follow the course at about the same pace as the class.",
      fast: "You go through the pages much faster than the class, and you write little.",
      struggling: "You spend time on the pages, and many of your quiz answers are wrong.",
      behind: "You have done a smaller part of the course than most of the class.",
      stopped: "Nothing has been recorded from you for {n} days."
    },
    why: {
      thorough: "You are level with half of the class, or above it, on every figure in the table.",
      ontrack: "Your figures are close to those of half of the class.",
      fast: "You spend {a} per section you finish; half of the class spends {b} or more.",
      struggling: "{a} of your quiz answers are right; half of the class has {b} or more.",
      behind: "You have done {a} of the course; half of the class has done {b} or more.",
      stopped: "Half of the class has worked on the site in the last {b} days."
    },
    cur: "The class is now working on “{l}”. Nothing is recorded for you there (half of the class has finished {b} sections or more in it).",
    same: "{a} of your {b} longer answers are word for word the same as another student’s. If you wrote them as a team, say so in your answer.",
    otPill: { steady: "Steady", inclass: "In the sessions", waves: "In waves", burst: "In one burst", rush: "At the last minute" },
    otT: "How your work is spread over time",
    ot: {
      steady: "You work regularly: you worked on the site in {w} of the {n} weeks since the first session.",
      inclass: "You work mostly on the days of the sessions: {s} of your work is done on those days.",
      waves: "You work in waves: you worked on the site in {w} of the {n} weeks, with gaps between them.",
      burst: "You did most of your work in one go: {p} of your work falls in the seven days that end on {e}.",
      rush: "You did most of your work at the last minute: {p} of your work falls in the seven days that end on {e}{x}."
    },
    otWhy: {
      steady: "No stretch of seven days holds more than {p} of your work.",
      inclass: "Little work is recorded for you between the sessions.",
      waves: "Your busiest seven days, up to {e}, hold {p} of your work.",
      burst: "{l} of your dated answers belong to sessions that were more than a week old by then.",
      rush: "{l} of your dated answers belong to sessions that were more than a week old by then."
    },
    otX: ", just before “{x}” on {d}",
    otZ: {
      steady: "You work regularly: you worked on the site in {w} of the {n} weeks since the class started working on it.",
      waves: "You work in waves: you worked on the site in {w} of the {n} weeks since the class started working on it, with gaps between them.",
      late: "The course has been running for {n} weeks."
    },
    otNote: "The site counts, day by day, the answers you save and the minutes you spend on the course pages.",
    th: ["What the site counts", "You", "Half of the class has at least"],
    row: { cov: "Part of the course finished", pace: "Time spent per section finished", filled: "Written answers filled in", words: "Words per written answer",
      quiz: "Quiz answers right", steps: "Steps done on the pages", att: "Sessions where you marked your presence", cur: "Sections finished in “{l}”", idle: "Last work recorded" },
    of: " of ", days: "{n} d ago", today: "today", none: "no figure yet",
    notT: "What these figures do not show",
    not: ["The site does not read whether a written answer is right. It counts time and words.",
      "If you work as a team on another student’s laptop, the work is recorded under that student’s name, not yours.",
      "Work done on paper, in another tool, or without being signed in to the site is not counted."],
    askT: "Your answer to the instructor",
    ask: "Tick one of the three sentences. You can add an explanation: for example who you work with, or what kept you from going on.",
    ans: { yes: "This is right.", partly: "This is partly right.", no: "This is not right." },
    ph: "Write here what the instructor should know.", send: "Send my answer", sending: "Sending…",
    ok: "Your answer is sent. Your instructor reads it on the course dashboard. You can change it and send it again.",
    need: "Tick one of the three sentences, or write an explanation, before you send.",
    fail: "The answer could not be saved (the server refused it). Write to your instructor in the course messages.",
    prev: "You already answered ",
    min: " min", h: " h ", sec: " s"
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : o[k]; }); }
  function dur(s) { if (s == null) return null; s = Math.round(s); if (s < 90) return s + S.sec; var m = Math.round(s / 60); if (m < 60) return m + S.min; return Math.floor(m / 60) + S.h + ("0" + (m % 60)).slice(-2); }
  function pct(v) { return v == null ? null : Math.round(v) + (FR ? " %" : "%"); }
  function ago(ts) { var d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? S.today : fill(S.days, { n: d }); }
  function idle(d) { return d == null ? null : (d < 1 ? S.today : fill(S.days, { n: Math.round(d) })); }

  function css() {
    if (document.getElementById("wsn-css")) return;
    var bar = T.bar || "#152a5e", c = document.createElement("style"); c.id = "wsn-css";
    c.textContent =
      "#wsn-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#fff;color:#1c2430;border-bottom:3px solid " + bar + ";padding:10px 18px;font:14px/1.45 'Helvetica Neue',Helvetica,Arial,sans-serif;position:relative;z-index:79;}" +
      "#wsn-bar .wsn-t{flex:1 1 260px;}" +
      "#wsn-bar button{font:inherit;cursor:pointer;border-radius:6px;padding:7px 14px;}" +
      "#wsn-bar .wsn-o{background:" + bar + ";color:#fff;border:1px solid " + bar + ";font-weight:700;}" +
      "#wsn-bar .wsn-x{background:none;border:1px solid #c9d0d9;color:#4a5563;}" +
      "#wsn-scrim{position:fixed;inset:0;background:rgba(10,16,26,.55);z-index:2147483000;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;}" +
      "#wsn-box{background:#fff;color:#1c2430;max-width:640px;width:100%;border-radius:10px;font:15px/1.55 'Helvetica Neue',Helvetica,Arial,sans-serif;box-shadow:0 18px 60px rgba(0,0,0,.35);}" +
      "#wsn-box .wsn-h{background:" + bar + ";color:#fff;border-radius:10px 10px 0 0;padding:16px 20px;display:flex;gap:12px;align-items:flex-start;}" +
      "#wsn-box .wsn-h h2{margin:0;font:800 19px/1.3 'Helvetica Neue',Helvetica,Arial,sans-serif;color:#fff;flex:1;}" +
      "#wsn-box .wsn-h button{background:none;border:1px solid rgba(255,255,255,.6);color:#fff;border-radius:6px;font:inherit;font-size:13px;padding:5px 10px;cursor:pointer;flex:none;}" +
      "#wsn-box .wsn-b{padding:18px 20px 22px;}" +
      "#wsn-box p{margin:0 0 12px;}" +
      "#wsn-box .wsn-cat{font-weight:800;font-size:17px;line-height:1.4;border-left:4px solid " + bar + ";padding:4px 0 4px 12px;margin:0 0 8px;}" +
      "#wsn-box .wsn-flag{background:#FFF6E0;border-radius:6px;padding:9px 12px;}" +
      "#wsn-box h3{font:800 14px/1.3 'Helvetica Neue',Helvetica,Arial,sans-serif;margin:20px 0 8px;color:#1c2430;}" +
      "#wsn-box .wsn-tw{overflow-x:auto;}" +
      "#wsn-box table{width:100%;border-collapse:collapse;font-size:14px;}" +
      "#wsn-box th{font-size:12px;text-align:left;color:#4a5563;font-weight:700;padding:6px 8px;border-bottom:2px solid #dfe4ea;vertical-align:bottom;}" +
      "#wsn-box td{padding:7px 8px;border-bottom:1px solid #e8ecf1;vertical-align:top;}" +
      "#wsn-box td.n,#wsn-box th.n{text-align:right;} #wsn-box td.n{white-space:nowrap;} #wsn-box th.n{min-width:64px;}" +
      "#wsn-box ul{margin:0 0 4px;padding-left:20px;} #wsn-box li{margin:0 0 5px;}" +
      "#wsn-box label.wsn-r{display:flex;gap:9px;align-items:flex-start;margin:0 0 7px;cursor:pointer;}" +
      "#wsn-box label.wsn-r input{margin-top:4px;flex:none;}" +
      "#wsn-box textarea{width:100%;box-sizing:border-box;min-height:96px;font:inherit;border:1px solid #c9d0d9;border-radius:6px;padding:9px 10px;margin:6px 0 10px;color:#1c2430;background:#fff;}" +
      "#wsn-box .wsn-s{background:" + bar + ";color:#fff;border:0;border-radius:6px;font:inherit;font-weight:700;padding:10px 18px;cursor:pointer;}" +
      "#wsn-box .wsn-s[disabled]{opacity:.6;cursor:default;}" +
      "#wsn-box .wsn-m{margin:10px 0 0;font-size:14px;} #wsn-box .wsn-m.bad{color:#B3261E;font-weight:700;} #wsn-box .wsn-m.good{color:#1B6B3A;font-weight:700;}" +
      "#wsn-box .wsn-dim{color:#5b6675;font-size:13px;}" +
      "#wsn-pill{font:700 12px/1.2 'Helvetica Neue',Helvetica,Arial,sans-serif;color:inherit;background:transparent;border:1.5px solid currentColor;border-radius:99px;padding:4px 11px;cursor:pointer;white-space:nowrap;opacity:.92;}" +
      "#wsn-pill:hover{opacity:1;}";
    document.head.appendChild(c);
  }

  function sentence(w) {
    var m = w.m || {}, d = w.d || {}, c = w.c, a = "", b = "";
    if (c === "fast") { a = dur(m.pace); b = dur(d.pace); }
    else if (c === "struggling") { a = pct(m.quiz * 100); b = pct(d.quiz * 100); }
    else if (c === "behind") { a = pct(m.cov); b = pct(d.cov); }
    else if (c === "stopped") { b = Math.max(1, Math.round(d.idle || 0)); }
    if ((c === "fast" || c === "struggling" || c === "behind") && (!a || !b)) return "";
    return fill(S.why[c] || "", { a: a, b: b });
  }

  function table(w) {
    var m = w.m || {}, d = w.d || {}, R = [];
    function row(k, a, b) { R.push("<tr><td>" + esc(k) + "</td><td class='n'><b>" + esc(a == null ? S.none : a) + "</b></td><td class='n'>" + esc(b == null ? "" : b) + "</td></tr>"); }
    row(S.row.cov, pct(m.cov == null ? 0 : m.cov), pct(d.cov));
    if (d.pace != null) row(S.row.pace, dur(m.pace), dur(d.pace));
    if (d.nRef) row(S.row.filled, (m.filled || 0) + S.of + d.nRef, d.filled == null ? null : d.filled + S.of + d.nRef);
    if (d.nRef && d.words != null) row(S.row.words, m.words == null ? null : String(m.words), String(d.words));
    if (d.quiz != null) row(S.row.quiz, m.quiz == null ? null : pct(m.quiz * 100), pct(d.quiz * 100));
    if (d.steps != null) row(S.row.steps, String(m.steps || 0), String(d.steps));
    if (m.held) row(S.row.att, (m.att || 0) + S.of + m.held, d.attR == null ? null : Math.round(d.attR * m.held) + S.of + m.held);
    if (d.curL && d.cur != null) row(fill(S.row.cur, { l: d.curL }), String(m.cur || 0), String(d.cur));
    row(S.row.idle, idle(m.idle), null);
    return "<div class='wsn-tw'><table><tr><th>" + S.th[0] + "</th><th class='n'>" + S.th[1] + "</th><th class='n'>" + S.th[2] + "</th></tr>" + R.join("") + "</table></div>";
  }

  function day(iso) { if (!iso) return ""; var t = Date.parse(iso + "T12:00:00Z"); if (!isFinite(t)) return ""; return new Date(t).toLocaleDateString(FR ? "fr-FR" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }); }
  function overTime(o) {
    if (!o || !S.ot[o.c]) return "";
    var v = { w: o.w, n: o.n, p: pct(o.p * 100), s: pct(o.s * 100), l: pct(o.l * 100), e: day(o.e), x: o.x ? fill(S.otX, { x: o.x, d: day(o.xd) }) : "" };
    /* z: the course has no session dates, so no sentence about sessions */
    var a = o.z && S.otZ[o.c] ? S.otZ[o.c] : S.ot[o.c], b = o.z && (o.c === "burst" || o.c === "rush") ? S.otZ.late : S.otWhy[o.c];
    return "<h3>" + esc(S.otT) + "</h3><p class='wsn-cat'>" + esc(fill(a, v)) + "</p><p>" + esc(fill(b, v)) + "</p><p class='wsn-dim'>" + esc(S.otNote) + "</p>";
  }

  var W = null, RE = null;

  function openBox() {
    css();
    var old = document.getElementById("wsn-scrim"); if (old) old.remove();
    var m = W.m || {}, d = W.d || {}, f = W.f || {};
    var h = "<div id='wsn-box' role='dialog' aria-modal='true' aria-labelledby='wsn-ttl'><div class='wsn-h'><h2 id='wsn-ttl'>" + esc(S.title) + "</h2><button type='button' id='wsn-close'>" + esc(S.close) + "</button></div><div class='wsn-b'>" +
      "<p>" + esc(S.intro) + "</p>" +
      "<p class='wsn-cat'>" + esc(fill(S.cat[W.c] || S.cat.ontrack, { n: Math.round(m.idle || 0) })) + "</p>";
    var why = sentence(W); if (why) h += "<p>" + esc(why) + "</p>";
    if (f.cur && d.curL) h += "<p class='wsn-flag'>" + esc(fill(S.cur, { l: d.curL, b: d.cur })) + "</p>";
    if (f.same && m.long) h += "<p class='wsn-flag'>" + esc(fill(S.same, { a: m.same, b: m.long })) + "</p>";
    h += table(W) + overTime(W.o) + "<p class='wsn-dim' style='margin-top:8px'>" + esc(S.sent) + esc(ago(W.ts || Date.now())) + ".</p>" +
      "<h3>" + esc(S.notT) + "</h3><ul>" + S.not.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + esc(S.askT) + "</h3><p>" + esc(S.ask) + "</p>" +
      ["yes", "partly", "no"].map(function (k) { return "<label class='wsn-r'><input type='radio' name='wsn-a' value='" + k + "'" + (RE && RE.a === k ? " checked" : "") + "><span>" + esc(S.ans[k]) + "</span></label>"; }).join("") +
      "<textarea id='wsn-txt' maxlength='800' placeholder='" + esc(S.ph) + "'>" + esc(RE && RE.t || "") + "</textarea>" +
      "<button type='button' class='wsn-s' id='wsn-send'>" + esc(S.send) + "</button>" +
      "<p class='wsn-m" + (RE ? " wsn-dim" : "") + "' id='wsn-msg'>" + (RE && RE.ts ? esc(S.prev) + esc(ago(RE.ts)) + "." : "") + "</p>" +
      "</div></div>";
    var sc = document.createElement("div"); sc.id = "wsn-scrim"; sc.innerHTML = h; document.body.appendChild(sc);
    function close() { sc.remove(); document.removeEventListener("keydown", key); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    sc.addEventListener("click", function (e) { if (e.target === sc) close(); });
    document.getElementById("wsn-close").addEventListener("click", close);
    document.getElementById("wsn-send").addEventListener("click", send);
    document.getElementById("wsn-close").focus();
  }

  function send() {
    var btn = document.getElementById("wsn-send"), msg = document.getElementById("wsn-msg");
    var pick = document.querySelector("#wsn-box input[name='wsn-a']:checked"), txt = document.getElementById("wsn-txt").value.trim().slice(0, 800);
    if (!pick && !txt) { msg.className = "wsn-m bad"; msg.textContent = S.need; return; }
    var body = { c: W.c, ts: Date.now() }; if (pick) body.a = pick.value; if (txt) body.t = txt;
    btn.disabled = true; btn.textContent = S.sending;
    /* fetch does not reject on a refused write: read the status, and never say "sent" unless it was */
    fetch(URL_RE, { method: "PUT", body: JSON.stringify(body) }).then(function (r) {
      btn.disabled = false; btn.textContent = S.send;
      if (!r.ok) { msg.className = "wsn-m bad"; msg.textContent = S.fail; return; }
      RE = body; msg.className = "wsn-m good"; msg.textContent = S.ok;
      try { sessionStorage.setItem(C.key + "_ws_cache", JSON.stringify({ t: Date.now(), sid: SID, w: W, r: RE })); } catch (e) {}
    }).catch(function () { btn.disabled = false; btn.textContent = S.send; msg.className = "wsn-m bad"; msg.textContent = S.fail; });
  }

  /* the label in the top banner, on every page of the course; a click opens the note */
  function pill() {
    if (!window.JemBar || document.getElementById("wsn-pill")) return;
    var s = JemBar.slot(); if (!s) return;
    css();
    var b = document.createElement("button"); b.type = "button"; b.id = "wsn-pill"; b.title = S.pillT;
    b.textContent = (S.pill[W.c] || S.pill.ontrack) + (W.o && S.otPill[W.o.c] ? " · " + S.otPill[W.o.c] : "");
    s.appendChild(b); b.addEventListener("click", openBox); if (JemBar.fit) JemBar.fit();
  }
  var HOME = /\/(index(-en)?\.html)?$/.test(location.pathname || "");
  function bar() {
    pill();
    if (!HOME) return;
    var seen = 0; try { seen = parseInt(localStorage.getItem(SEEN) || "0", 10) || 0; } catch (e) {}
    if (W.ts && seen >= W.ts) return;     /* hidden by the student; a newer note shows again */
    css();
    var b = document.createElement("div"); b.id = "wsn-bar";
    b.innerHTML = "<span class='wsn-t'>" + esc(S.bar) + "</span><button type='button' class='wsn-o'>" + esc(S.open) + "</button><button type='button' class='wsn-x'>" + esc(S.hide) + "</button>";
    document.body.insertBefore(b, document.body.firstChild);
    b.querySelector(".wsn-o").addEventListener("click", openBox);
    b.querySelector(".wsn-x").addEventListener("click", function () { b.remove(); try { localStorage.setItem(SEEN, String(W.ts || Date.now())); } catch (e) {} });
  }

  /* one read of the student's own node per ten minutes on session pages; the home page always reads again */
  var CK = C.key + "_ws_cache", cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(CK) || "null"); } catch (e) {}
  if (!HOME && cached && cached.sid === SID && Date.now() - cached.t < 6e5) {
    if (cached.w && S.cat[cached.w.c]) { W = cached.w; RE = cached.r || null; bar(); }
    return;
  }
  fetch(URL_WS).then(function (r) { return r.ok ? r.json() : null; }).then(function (w) {
    if (!w || !w.c || !S.cat[w.c]) { try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), sid: SID, w: null })); } catch (e) {} return; }
    W = w;
    fetch(URL_RE).then(function (r) { return r.ok ? r.json() : null; }).then(function (x) { RE = x || null; }).catch(function () {}).then(function () {
      try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), sid: SID, w: W, r: RE })); } catch (e) {}
      bar();
    });
  }).catch(function () {});
})();
