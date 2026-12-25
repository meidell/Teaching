/* =====================================================================
   SHARED · course configuration.
   The runtime mirror of /courses.json — deliberately inline so the
   critical path (identity pill, announcement bar) never waits on a
   fetch. /courses.json stays authoritative for content (titles,
   descriptions, module lists); this file holds only what the runtime
   needs to draw itself: namespace, storage prefix, language, theme.

   Keep the two in sync when you add a course. CourseConfig.load()
   fetches the full registry for pages that need the rest of it
   (the root catalogue, the admin dashboard).

   Every other /shared/ module depends on this one. Load it first:
     <script src="/shared/config.js" defer></script>
   ===================================================================== */
window.CourseConfig = (function () {
  "use strict";

  var DB = "https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app";

  /* The new platform (Teaching API on Render, 3 Nov 2026). A course whose
     entry below carries `lms:true` keeps its pages as they are, but
     progress.js and login.js step aside and /shared/lms.js records to the
     API instead of Firebase. On localhost, localStorage `jem_lms_api`
     points at a local API and `jem_lms_test` = a course id switches that
     one course over for testing. */
  var LMS_API = "https://teaching-api-1t2r.onrender.com";
  function local() { return /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }
  function lmsApi() { if (local()) { try { var a = localStorage.getItem("jem_lms_api"); if (a) return a; } catch (e) {} } return LMS_API; }
  function lmsOn(id, c) {
    if (c.lms) return true;
    if (!local()) return false;
    try { return localStorage.getItem("jem_lms_test") === id; } catch (e) { return false; }
  }

  /* BEFORE a course moves: /shared/lmslink.js asks every student who is
     signed in the old way to add their email, and links their Firebase
     history to it (3 Nov 2026). A course id listed here turns it on; a
     course that is already lms:true never needs it. On localhost,
     localStorage.jem_lmslink_test = "<course id>" turns it on for one. */
  /* 13 Dec 2026 · Jan Erik: close the gaps first, then move every course.
     On for every RUNNING course with student records. Not for the courses
     that have ended (mfb545, green-ai, e1410, umef407), wind (passive),
     trading (no students yet) or demo. A course whose students have no
     edition on the platform to link to shows nothing (lmslink.js asks
     GET /link/<ns> first). ⚠ The codes go out through one Gmail account,
     about 500 emails a day at most. */
  var LMS_LINK = { omba401: 1, ombafr455: 1, statistics: 1, mba401: 1, mba406: 1, gen110: 1, qm1: 1, mia506: 1, mpm503: 1,
                   flc: 1, fl3: 1, creator: 1, bi: 1, finmod: 1, escwa: 1, omba500: 1, "capstone-ba": 1 };
  function lmsLinkOn(id) {
    var c = COURSES[id]; if (!c || !c.ns || lmsOn(id, c)) return false;
    if (local()) { try { if (localStorage.getItem("jem_lmslink_test") === id) return true; } catch (e) {} }
    return !!LMS_LINK[id];
  }
  function lmsLinkBoot() {
    if (window.__lmsLink) return;
    var id = currentId(); if (!id || !lmsLinkOn(id)) return;
    window.__lmsLink = true;
    var s = document.createElement("script"); s.src = "/shared/lmslink.js"; s.defer = true; document.head.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lmsLinkBoot); else setTimeout(lmsLinkBoot, 0);

  /* ATTENDANCE ON/OFF PER COURSE (6 Nov 2026). Jan Erik: "an option for each
     class to switch on and off attendance - if off, then tools related to
     attendance on the course pages do not show". The switch is on /admin/ and
     writes _site/attendance/<course id> = false (off) or removes it (on).
     Every presence.js copy draws into #presSlot or an element of class .pres,
     so one style rule hides them all. The last answer is cached per device
     (jem_att_off_<id>) and applied at once, so a switched-off button does not
     flash up while the database answers. */
  /* The attendance switch no longer hides anything (16 Dec 2026, Jan Erik: "always visible", for every course):
     the presence button is grey when no window is open and red when one is. This only clears what an
     older version left on the device. */
  function attBoot() {
    var id = currentId(); if (!id) return;
    try { localStorage.removeItem("jem_att_off_" + id); } catch (e) {}
    window.ATTENDANCE_OFF = false;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", attBoot); else setTimeout(attBoot, 0);

  /* deep = headings · bar = announcement bar · main = buttons & borders
     glow = highlight on the bar · pale = soft panel · surface = page bg */
  var THEMES = {
    sumas: { deep:"#2C5530", bar:"#2C5530", main:"#4A8B3A", glow:"#8FCB5E",
             pale:"#E8F2E2", surface:"#F4EDE0", ink:"#1A2B1C", grey:"#6B7A6C" },
    ideas: { deep:"#7C0A00", bar:"#AB0E00", main:"#AB0E00", glow:"#FF4133",
             pale:"#FBEAE8", surface:"#F8FAFC", ink:"#0F172A", grey:"#64748B" },
    umef:  { deep:"#0F4C60", bar:"#176B87", main:"#176B87", glow:"#2A93B0",
             pale:"#E3EEF2", surface:"#F4F6F8", ink:"#232A31", grey:"#6B7280" },
    navy:  { deep:"#0a1a3a", bar:"#152a5e", main:"#1e5aa8", glow:"#f0b33d",
             pale:"#E8EEF8", surface:"#F4F6FA", ink:"#0a1a3a", grey:"#5A6B87" },
    heg:   { deep:"#002C46", bar:"#002C46", main:"#CC0000", glow:"#FF3127",
             pale:"#FFF0EF", surface:"#F6F7F7", ink:"#24272A", grey:"#5F6B76" },
    kalaidos: { deep:"#0B5862", bar:"#007A87", main:"#007A87", glow:"#00B4E0",
             pale:"#DFF1F3", surface:"#F4F6F5", ink:"#232A31", grey:"#6E7672" },
    iig:   { deep:"#0a2540", bar:"#0a2540", main:"#305875", glow:"#c9a961",
             pale:"#f6f0e3", surface:"#faf9f7", ink:"#0d1b3e", grey:"#6b7080" },
    esm:   { deep:"#11317F", bar:"#DF5727", main:"#DF5727", glow:"#F19DF6",
             pale:"#FBEAE3", surface:"#F3F2EE", ink:"#05170A", grey:"#4B5A4F" }
  };

  /* key = the data-course value on the page.
     ns    — Firebase namespace
     key   — localStorage prefix. Defaults to the id; `statistics` is the one
             historical exception (students already have stats_* keys) and
             changing it would orphan their saved progress.
     login — the course is on the shared roster (name + personal code, so a
             student resumes on any device). false = the older name-box
             identity, where progress lives on one device only.
     groups— the course is ONE cohort taught in two (or more) subgroups: same
             material, same week, different room. Omit it and nothing in the
             runtime changes. THE FIRST ENTRY IS THE DEFAULT — a student
             registered before the split has no group recorded and is read as
             that one, and its presence sessions keep the bare module id, so
             no mark already taken moves. */
  /* `school` is the school FOLDER — the first segment of `dir` in
     courses.json — and must agree with it: two courses with the same
     `school` share a student's sign-in (login.js, "one school, one
     sign-in"). Three copies of a course's facts live here, in courses.json
     and in the course folder; a course that moves folders changes all. */
  var COURSES = {
    "omba401":   { school:"SUMAS", ns:"omba401",   theme:"sumas", lang:"en", login:true,
                   label:"OMBA401 · Quantitative Methods" },
    "ombafr455": { school:"SUMAS", ns:"ombafr455", theme:"sumas", lang:"en", login:true,
                   label:"OMBAFR455 · Marchés financiers durables" },
    "e1410":     { school:"UMEF", ns:"e1410",     theme:"ideas", lang:"en", login:true,
                   label:"E1410 · Advanced Project Management in AI" },
    "umef407":   { school:"UMEF", ns:"umef407",   theme:"umef",  lang:"en", login:true,
                   label:"UMEF407 · Digital Innovation" },
    "statistics":{ school:"HEG", ns:"statistics",theme:"heg",   lang:"en", login:true, key:"stats", trial:true,
                   label:"HEG · Applied Statistics",
                   groups:[{id:"g1",label:"Monday",short:"Mon",n:1},
                           {id:"g2",label:"Wednesday",short:"Wed",n:2}] },
    "mba401":    { school:"SUMAS", ns:"mba401",    theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · MBA401 Quantitative Methods" },
    "mba406":    { school:"SUMAS", ns:"mba406",    theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · MBA406 Managerial Finance" },
    "gen110":    { school:"UMEF", ns:"gen110",    theme:"umef",  lang:"fr", login:true,
                   label:"SWISS UMEF · GEN 110 Intelligence artificielle" },
    "mfb545":    { school:"UMEF", ns:"mfb545",    theme:"umef",  lang:"fr", login:true,
                   label:"SWISS UMEF · MFB 545 Fintech" },
    "mia506":    { school:"UMEF", ns:"mia506",    theme:"umef",  lang:"fr", login:true,
                   label:"SWISS UMEF · MIA 506 Déploiement et pilotage des systèmes d’IA en production" },
    "mpm503":    { school:"UMEF", ns:"mpm503",    theme:"umef",  lang:"fr", login:true,
                   label:"SWISS UMEF · MPM 503 Gestion de projet agile et méthodes hybrides" },
    "flc":       { school:"Kalaidos", ns:"flc", theme:"kalaidos", lang:"fr", login:true, lms:true,   /* on the platform since 13 Dec 2026 (Jan Erik: "move now") */
                   label:"Kalaidos · Financial Leadership & Controlling" },
    "fl3":       { school:"Kalaidos", ns:"fl3", theme:"kalaidos", lang:"fr", login:true,
                   label:"Kalaidos · Financial Leadership III" },
    "omba408":   { school:"SUMAS", ns:"omba408", theme:"sumas", lang:"en", login:true, lms:true,   /* on the platform from the start (25 Dec 2026) */
                   label:"OMBA408 · Managerial Accounting" },
    "trading":   { school:"ESM", ns:"trading", theme:"esm", lang:"fr", login:true, lms:true,   /* on the platform from the start (25 Dec 2026): no student was ever on Firebase */
                   label:"ESM · Trading" },
    "qm1":       { school:"HEG", ns:"qm1",       theme:"heg",   lang:"en", login:true,
                   label:"HEG · Quantitative Methods I" },
    "creator":   { school:"GBS", ns:"creator",   theme:"gbs",   lang:"en", login:true,
                   label:"GBS · Creator Economy & SEO 2.0" },
    "bi":        { school:"GBS", ns:"bi",        theme:"gbs",   lang:"en", login:true,
                   label:"GBS · Business Intelligence" },
    "finmod":    { school:"GBS", ns:"finmod",    theme:"gbs",   lang:"en", login:true,
                   label:"GBS · Finance Modelling" },
    "escwa":     { school:"GBS", ns:"escwa",     theme:"iig",   lang:"en", login:true,
                   label:"GBS · Enterprise Security & Cyber Warfare" },
    "wind":      { school:"SUMAS", ns:"wind",      theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · MA/MBA500 Capstone — European wind to 2040" },
    "omba500":   { school:"SUMAS", ns:"omba500",   theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · OMBA500 Capstone — European wind to 2040" },
    "capstone-ba": { school:"SUMAS", ns:"capstone-ba", theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · Capstone (Bachelors) — European wind to 2040" },
    "green-ai":  { school:"SUMAS", ns:"green-ai",  theme:"sumas", lang:"en", login:true,
                   label:"SUMAS · CrS Green AI" },
    /* the presentation demo (/demo/): a copy of ombafr455 with its own namespace, so a
       visitor who tries the front end never lands in the real cohort (24 Oct 2026) */
    "demo":      { school:"Demo", ns:"demo",      theme:"sumas", lang:"en", login:true,
                   label:"Demo · Sustainable Financial Markets" }
  };

  /* ---- language strings, so a French course speaks French everywhere ---- */
  var STR = {
    en: {
      pillUnset:  "① Enter your name to save progress",
      pillSynced: " · synced",
      title:      "Save your progress",
      blurb:      "Enter your name so your professor can see your progress (who, when, time spent, what you completed). It saves on this device and syncs automatically.",
      backTitle:  "Left it blank earlier?",
      backBody:   "No work is lost — everything you have already done in this browser is recorded locally and will be sent the moment you enter your name here.",
      namePh:     "First and last name",
      save:       "Save & continue",
      skip:       "continue without saving",
      saving:     "Saving…",
      saved:      "Saved ✓"
    },
    fr: {
      pillUnset:  "① Entrez votre nom pour enregistrer votre progression",
      pillSynced: " · synchronisé",
      title:      "Enregistrer votre progression",
      blurb:      "Entrez votre nom pour que votre professeur puisse suivre votre progression (qui, quand, temps passé, ce que vous avez terminé). Tout est enregistré sur cet appareil et synchronisé automatiquement.",
      backTitle:  "Vous l'aviez laissé vide ?",
      backBody:   "Rien n'est perdu — tout ce que vous avez déjà fait dans ce navigateur est enregistré localement et sera envoyé dès que vous entrerez votre nom ici.",
      namePh:     "Prénom et nom",
      save:       "Enregistrer et continuer",
      skip:       "continuer sans enregistrer",
      saving:     "Enregistrement…",
      saved:      "Enregistré ✓"
    }
  };

  function currentId() {
    if (window.COURSE_ID) return window.COURSE_ID;
    var b = document.body, h = document.documentElement;
    return (b && b.getAttribute("data-course")) ||
           (h && h.getAttribute("data-course")) || "";
  }

  function get(id) {
    var c = COURSES[id];
    if (!c) return null;
    return {
      id:     id,
      ns:     c.ns,
      key:    c.key || id,
      /* A page may override the course language — window.COURSE_LANG, set
         before this file loads — so a bilingual course (UMEF/gen110, whose
         English pages set it to "en") gets login, progress and chat in the
         language of the page the student chose, not the registry default. */
      lang:   (window.COURSE_LANG && STR[window.COURSE_LANG]) ? window.COURSE_LANG : (c.lang || "en"),
      label:  c.label || id,
      login:  !!c.login,
      lms:    lmsOn(id, c),     /* recorded on the new platform (lms.js), not Firebase */
      school: c.school || "",     /* the school FOLDER (first segment of `dir` in courses.json) — what makes two courses siblings for sign-in */
      groups: c.groups || null,
      theme:  THEMES[c.theme] || THEMES.navy,
      themeName: c.theme,
      str:    STR[(window.COURSE_LANG && STR[window.COURSE_LANG]) ? window.COURSE_LANG : c.lang] || STR.en
    };
  }

  /* Called by progress.js and login.js on an lms course. Installs stand-ins
     for StatsTrack and CourseLogin that queue every call, then loads
     /shared/lms.js, which replaces them and replays the queue — so a page
     calling StatsTrack.init() on DOMContentLoaded loses nothing while the
     script is still on its way. Idempotent. */
  function lmsBoot() {
    if (window.__lmsBoot) return; window.__lmsBoot = true;
    var Q = window.__lmsQ = [];
    function later(o, name) { return function () { Q.push([o, name, [].slice.call(arguments)]); }; }
    function saved() { try { var c = get(currentId()), a = JSON.parse(localStorage.getItem(c.key + "_auth") || "null"); return a && a.lms ? a : null; } catch (e) { return null; } }
    window.StatsTrack = {
      init: later("StatsTrack", "init"), complete: later("StatsTrack", "complete"), setScore: later("StatsTrack", "setScore"),
      quizAnswer: later("StatsTrack", "quizAnswer"), attach: later("StatsTrack", "attach"), askName: later("StatsTrack", "askName"),
      setIdentity: later("StatsTrack", "setIdentity"),
      identified: function () { return !!saved(); }, name: function () { var a = saved(); return a ? a.name : ""; },
      sid: function () { var a = saved(); return a ? a.sid : ""; }, course: function () { return get(currentId()); }
    };
    window.CourseLogin = {
      open: later("CourseLogin", "open"), logout: later("CourseLogin", "logout"), sync: function () {},
      current: saved, handoffUrl: function (u) { return u || location.href; }, inApp: function () { return false; },
      groups: function () { return []; }, group: function () { return ""; }, groupLabel: function (g) { return g; }
    };
    var s = document.createElement("script"); s.src = "/shared/lms.js"; document.head.appendChild(s);
  }

  /* 8 Dec 2026 · the instructor pages and a course on the platform.
     admin2, the console, insights, messages, "one student across courses"
     and "who did this page" all read `<ns>.json` from Firebase. For a course
     with lms:true the students' progress and answers are NOT there: they
     are on the platform. lmsMerge(id, root) takes what the page read from
     Firebase (presence, messages, announcements stay there) and lays the
     platform's cohort over it, in the same shape (GET /courses/<id>/namespace,
     keyed by the student id the platform gives each enrolment), so the page
     needs no other change. A course that is not on the platform is returned
     untouched. Without a platform session, or when the API refuses, the
     Firebase data is returned alone and a bar at the top of the page says
     what is missing: it never fails the page's own read. */
  function lmsNotice(txt) {
    var b = document.getElementById("lms-inote");
    if (!txt) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("div"); b.id = "lms-inote";
      b.style.cssText = "position:sticky;top:0;z-index:500;background:var(--a-warn-bg,#F7F2E6);color:var(--a-ink,#14171A);border-bottom:1px solid var(--a-warn,#8A5A00);font:600 13px/1.5 system-ui,sans-serif;padding:9px 16px;text-align:center";
      (document.body || document.documentElement).insertBefore(b, document.body ? document.body.firstChild : null);
    }
    b.innerHTML = txt;
  }
  function lmsMerge(id, root) {
    var c = COURSES[id];
    if (!c || !lmsOn(id, c)) return Promise.resolve(root);
    if (root && root._lmsMerged) return Promise.resolve(root);     /* the read went through lmsShim, already merged */
    var s = null; try { s = JSON.parse(localStorage.getItem("jem_lms") || "null"); } catch (e) {}
    var label = c.label || id;
    if (!s || !s.t) {
      lmsNotice(label + " records on the platform. <a href=\"/lms/\" style=\"color:inherit\">Sign in to the platform</a> on this device, then reload: until then this page shows no student of that course.");
      return Promise.resolve(root);
    }
    return fetch(lmsApi() + "/courses/" + encodeURIComponent(id) + "/namespace", { headers: { authorization: "Bearer " + s.t } })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j && j.error) || ("HTTP " + r.status)); return j; }); })
      .then(function (api) {
        var out = {}, k;
        root = root || {};
        for (k in root) out[k] = root[k];
        for (k in api) {
          if (k === "_roster" || k === "_quizmeta") { out[k] = Object.assign({}, root[k] || {}, api[k]); continue; }
          /* presence and the announcement of a platform course are on the platform only (25 Dec 2026) */
          if (k.charAt(0) === "_") { out[k] = api[k]; continue; }
          var fb = root[k] && typeof root[k] === "object" ? root[k] : {}, n = Object.assign({}, fb, api[k]);
          /* what a page still writes to Firebase under the student (steps, grids, chats, teams) is kept */
          n.mod = Object.assign({}, fb.mod || {});
          Object.keys(api[k].mod || {}).forEach(function (m) { n.mod[m] = Object.assign({}, (fb.mod || {})[m] || {}, api[k].mod[m]); });
          n.work = Object.assign({}, fb.work || {}, api[k].work || {});
          out[k] = n;
        }
        lmsNotice("");
        return out;
      })
      .catch(function (e) {
        lmsNotice(label + " records on the platform, and the platform did not answer (" + String(e.message || e).replace(/[<>&]/g, "") + "). This page shows no student of that course. <a href=\"/lms/\" style=\"color:inherit\">Open the platform</a>");
        return root;
      });
  }

  /* 13 Dec 2026 · EVERY Firebase path of a student, for a course on the platform.
     About forty pages write straight to Firebase under the student: the steps
     done on a page (mod/<m>/steps), scoring grids, revision-game answers
     (kahoot), a team, exam runs, the day-by-day trace, the label the
     instructor shows (ws) and the student's answer (wsr), exam results (res),
     and some answers (work/…). Rather than edit each page, a request to
     DB/<ns>/<sid>/<path>.json, when <ns> belongs to a course with lms:true,
     goes to the platform's GET/PUT/PATCH/POST/DELETE
     /courses/<id>/node/<sid>/<path> (API SPEC §12), which answers as Firebase
     does. Left on Firebase: every "_" node (_roster, _chat, _release,
     _wall, the hidden student _jem …) EXCEPT _presence, _presence_now,
     _announce and _chat (the messages), which went to the platform on
     25 Dec 2026 together with the student's own list "chats"; and, under a student,
     push, webpush and tutor. A read of the whole namespace is
     answered by Firebase and the platform together (lmsMerge, marked
     _lmsMerged so a page that merges again does nothing twice); a shallow
     read lists the students of both. The caller is the platform session on
     this device (jem_lms): the student's own node, or the instructor's. */
  var LMS_KEEP = { push: 1, webpush: 1, tutor: 1 };
  var LMS_SHARED = { _presence: 1, _presence_now: 1, _announce: 1, _chat: 1 };
  function lmsByNs(ns) {
    for (var id in COURSES) { var c = COURSES[id]; if (c.ns === ns && lmsOn(id, c)) return id; }
    return null;
  }
  function lmsToken() { try { var s = JSON.parse(localStorage.getItem("jem_lms") || "null"); return s && s.t ? s.t : null; } catch (e) { return null; } }
  function jsonResponse(v, status) { return new Response(JSON.stringify(v === undefined ? null : v), { status: status || 200, headers: { "content-type": "application/json" } }); }
  function lmsShim() {
    if (window.__lmsShim || !window.fetch) return;
    var any = false; for (var id in COURSES) if (COURSES[id].ns && lmsOn(id, COURSES[id])) any = true;
    if (!any) return;
    window.__lmsShim = true;
    var raw = window.fetch.bind(window);
    window.__fbFetch = raw;
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      if (url.indexOf(DB + "/") !== 0) return raw(input, init);
      var rest = url.slice(DB.length + 1), qi = rest.indexOf("?"), query = qi >= 0 ? rest.slice(qi + 1) : "";
      var path = (qi >= 0 ? rest.slice(0, qi) : rest).replace(/\.json$/, "");
      var segs = path.split("/").filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
      var id = segs.length ? lmsByNs(segs[0]) : null;
      if (!id) return raw(input, init);
      var method = ((init && init.method) || (typeof input !== "string" && input.method) || "GET").toUpperCase();
      var shallow = /(^|&)shallow=true(&|$)/.test(query);
      var t = lmsToken();
      /* the whole namespace */
      if (segs.length === 1) {
        if (method !== "GET") return raw(input, init);
        if (shallow) {
          return raw(input, init).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (fb) {
            if (!t) return jsonResponse(fb);
            return raw(lmsApi() + "/courses/" + encodeURIComponent(id) + "/node?shallow=true", { headers: { authorization: "Bearer " + t } })
              .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
              .then(function (api) { return jsonResponse(Object.assign({}, fb || {}, api || {})); });
          });
        }
        /* a namespace whose Firebase rules were never published answers 401: the course is on the
           platform, so that is "nothing on Firebase", not a failed read (25 Dec 2026) */
        return raw(input, init).then(function (r) { return r.ok ? r.json() : {}; }, function () { return {}; })
          .then(function (root) { return lmsMerge(id, (root && !root.error) ? root : {}); })
          .then(function (m) { m = m || {}; m._lmsMerged = true; return jsonResponse(m); });
      }
      var sid = segs[1];
      /* presence and the announcement (25 Dec 2026): the platform's /shared/ routes answer as
         Firebase did. Reading the announcement and "which window is open" needs no session. */
      /* messages (25 Dec 2026): <ns>/_chat… and the student's own list <ns>/<sid>/chats… */
      var chats = segs.length > 2 && segs[2] === "chats" && sid.charAt(0) !== "_";
      if (LMS_SHARED[sid] || chats) {
        var sh = { method: method, headers: {}, keepalive: !!(init && init.keepalive) };
        if (t) sh.headers.authorization = "Bearer " + t;
        if (method !== "GET" && method !== "DELETE") { sh.headers["content-type"] = "application/json"; sh.body = (init && init.body) == null ? "null" : init.body; }
        var sp = chats ? ["chats", sid].concat(segs.slice(3)) : segs.slice(1);
        var lim = /(?:^|&)limitToLast=(\d+)/.exec(query);
        return raw(lmsApi() + "/courses/" + encodeURIComponent(id) + "/shared/" + sp.map(encodeURIComponent).join("/") + (lim ? "?limitToLast=" + lim[1] : ""), sh);
      }
      if (sid.charAt(0) === "_" || (segs.length > 2 && LMS_KEEP[segs[2]])) return raw(input, init);
      if (!t) return Promise.resolve(jsonResponse({ error: "Sign in to the platform first." }, 401));
      var api = lmsApi() + "/courses/" + encodeURIComponent(id) + "/node/" + segs.slice(1).map(encodeURIComponent).join("/") + (shallow ? "?shallow=true" : "");
      var body = init && init.body;
      var noBody = method === "GET" || method === "DELETE";
      /* no JSON content type on a request with no body: the platform answered 400 to such a DELETE */
      return raw(api, { method: method, headers: noBody ? { authorization: "Bearer " + t } : { authorization: "Bearer " + t, "content-type": "application/json" },
        body: noBody ? undefined : (body == null ? "null" : body), keepalive: !!(init && init.keepalive) });
    };
  }
  lmsShim();

  /* ---- the trial course (20 Dec 2026) --------------------------------------
     Jan Erik: "allow one trial course that anyone can browse without
     registering and without it saving from session to session. e.g. the
     applied statistics course for HEG - accessible via a card/section on the
     main page". A course with `trial:true` above, opened with ?trial=1 (the
     card on the root page), runs as a TRIAL on that device:
       · login.js asks nothing (the pill says the work is not saved);
       · nothing reaches the database, because no page writes without a
         signed-in student;
       · the answers stay in this browser for the visit only: the trial is
         marked by <key>_trial (a time) and a cookie that dies with the
         browser session; when the cookie is gone, or after 24 hours, the
         next page load deletes every <key>_ entry and reloads.
     It never starts on a device that already holds anything of this course
     (a student's sign-in or unsaved work), so it cannot delete real work.
     Registering during a trial keeps the work (login.js removes the mark). */
  var TRIAL = false;
  function trialBoot() {
    var id = currentId(), c = COURSES[id];
    if (!c || !c.trial) return;
    var K = c.key || id, ck = "jem_trial_" + K;
    function cookie() { return document.cookie.indexOf(ck + "=1") >= 0; }
    function keys() { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(K + "_") === 0) o.push(k); } return o; }
    try {
      var mark = +localStorage.getItem(K + "_trial") || 0;
      if (/[?&]trial=1(&|$)/.test(location.search)) {
        try { var u = new URL(location.href); u.searchParams.delete("trial"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
        if (!mark && !keys().length) { mark = Date.now(); localStorage.setItem(K + "_trial", String(mark)); document.cookie = ck + "=1;path=/;samesite=lax"; }
      }
      if (!mark) return;
      if (localStorage.getItem(K + "_auth")) { localStorage.removeItem(K + "_trial"); return; }   /* they registered */
      if (cookie() && Date.now() - mark < 864e5) { TRIAL = true; return; }
      /* the visit is over: forget it, and draw the page again without it */
      var ks = keys(); ks.forEach(function (k) { localStorage.removeItem(k); });
      if (ks.length > 1) location.reload();
    } catch (e) {}
  }
  if (document.body) trialBoot(); else document.addEventListener("DOMContentLoaded", trialBoot);

  return {
    trial: function () { return TRIAL; },
    DB: DB,
    lmsApi: lmsApi,
    lmsMerge: lmsMerge,
    lmsBoot: lmsBoot,
    lmsLinkOn: lmsLinkOn,
    themes: THEMES,
    strings: function (lang) { return STR[lang] || STR.en; },
    ids: function () { return Object.keys(COURSES); },
    currentId: currentId,
    current: function () { return get(currentId()); },
    get: get,
    /* The other courses in the same school folder that use the shared
       sign-in — login.js looks in their saved identities before asking a
       student who is already known to the school to register again. */
    siblings: function (id) {
      var me = COURSES[id]; if (!me || !me.school) return [];
      return Object.keys(COURSES).filter(function (k) {
        return k !== id && COURSES[k].login && COURSES[k].school === me.school;
      }).map(function (k) { return { id:k, key:COURSES[k].key||k, ns:COURSES[k].ns, label:COURSES[k].label||k }; });
    },
    /* Registry courses grouped by school folder (the first segment of
       `dir`, as adminnav.js does; the web root and lower-case folders such
       as demo/ go under "Other"), schools in a
       fixed order, courses by code — for the instructor pages' course
       pickers, which render one <optgroup> per school (28 Oct 2026). */
    bySchool: function (list) {
      var ORDER = ["SUMAS", "UMEF", "GBS", "HEG", "Kalaidos", "ESM"], g = {};
      (list || []).forEach(function (c) {
        var d = String(c.dir || ""), s = d.indexOf("/") > 0 && /^[A-Z]/.test(d) ? d.split("/")[0] : "Other";
        (g[s] = g[s] || []).push(c);
      });
      return Object.keys(g).sort(function (a, b) {
        var i = ORDER.indexOf(a), j = ORDER.indexOf(b);
        return (i < 0 ? 99 : i) - (j < 0 ? 99 : j) || a.localeCompare(b);
      }).map(function (s) {
        return { school: s, courses: g[s].sort(function (a, b) {
          return String(a.code || a.id).localeCompare(String(b.code || b.id));
        }) };
      });
    },
    /* the full /courses.json, for pages that need titles, modules, status */
    load: function () {
      /* `no-cache` = revalidate with the server every time (a conditional
         request, normally answered 304, so it costs almost nothing). Plain
         caching is not safe here: a browser holding a /courses.json from
         before a course was added simply does not know that course exists,
         and anything keyed on the registry — the dashboard's course picker
         most of all — then behaves as though it had been deleted. */
      if (!this._p) this._p = fetch("/courses.json", { cache: "no-cache" })
        .then(function (r) { return r.json(); });
      return this._p;
    }
  };
})();
