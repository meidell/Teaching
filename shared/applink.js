/* /shared/applink.js — "Open on my phone": a QR code that signs the Insights app in
   as the student who is signed in on this page (15 Dec 2026).

   Jan Erik: "if someone is logged in on the site, then they can get a qr code or a
   link to download the app and login automatically on the app from their browser
   account". Loaded by track.js with topbar.js on every course page. A button in the
   top banner (JemBar.slot) appears only when this browser holds something to hand
   over: the platform session (`jem_lms`) and/or the old site's sign-ins
   (`<key>_auth` with a password, any course). Never in the app, never for the hidden
   student `_jem`, never on an instructor device in instructor view.

   A click asks the Teaching API for a one-time code (POST /auth/handoff, API SPEC
   §3c): valid 10 minutes, once. The QR holds only `<site>/app/?k=<code>&app=1`; the
   phone opens the app (universal link) or /app/, which offers the stores. */
(function () {
  if (window.JemAppLink) return;
  /* OFF until the app build that reads the code is in the stores (15 Dec 2026). Until
     then the button shows only on a device where localStorage.jem_applink_test = "1"
     (to try it). Switch on for everyone: ON = true. */
  var ON = false;
  try { if (!ON && localStorage.getItem("jem_applink_test") !== "1") return; } catch (e) { return; }
  var UA = navigator.userAgent || "";
  if (/JEMCourses/.test(UA)) return;
  var FR = /^fr/i.test(window.COURSE_LANG || document.documentElement.lang || "");
  var S = FR ? {
    btn: "📱 Ouvrir sur mon téléphone",
    btnT: "Un code QR qui ouvre ce cours dans l’application Insights, déjà connecté·e",
    h: "Ouvrir ce cours sur votre téléphone",
    why: "L’application Insights vous envoie une notification quand votre enseignant vous écrit ou publie une annonce. Ce code vous connecte dans l’application avec le compte de cette page : vous n’avez rien à taper.",
    wait: "Préparation du code…",
    s1: "Ouvrez l’appareil photo de votre téléphone et visez le code.",
    s2: "Si l’application Insights est installée, elle s’ouvre et demande « Se connecter en tant que {n} ? ». Touchez Oui.",
    s3: "Si elle n’est pas installée, la page qui s’ouvre indique où la télécharger. Installez-la, puis visez ce code une seconde fois.",
    phone: "Vous lisez cette page sur votre téléphone ? Touchez ce lien à la place du code :",
    link: "Ouvrir dans l’application",
    warn: "Le code fonctionne une seule fois, pendant 10 minutes. Ne le montrez à personne : la première personne qui le vise est connectée avec votre compte.",
    left: "Valable encore {m} min {s} s.",
    gone: "Ce code a expiré.",
    again: "Faire un nouveau code",
    close: "Fermer",
    fail: "Le code n’a pas pu être préparé. Vérifiez votre connexion internet, puis touchez « Faire un nouveau code ».",
    many: "Vous avez fait trop de codes en une heure. Utilisez le dernier, ou réessayez dans une heure."
  } : {
    btn: "📱 Open on my phone",
    btnT: "A QR code that opens this course in the Insights app, already signed in",
    h: "Open this course on your phone",
    why: "The Insights app sends you a notification when your teacher writes to you or posts an announcement. This code signs you in to the app with the account of this page, so you type nothing.",
    wait: "Making the code…",
    s1: "Open your phone’s camera and point it at the code.",
    s2: "If the Insights app is installed, it opens and asks “Sign in as {n}?”. Tap Yes.",
    s3: "If it is not installed, the page that opens shows where to download it. Install it, then point the camera at this code a second time.",
    phone: "Reading this page on your phone? Tap this link instead of scanning:",
    link: "Open in the app",
    warn: "The code works once, for 10 minutes. Show it to nobody: whoever scans it first is signed in with your account.",
    left: "Still valid for {m} min {s} s.",
    gone: "This code has expired.",
    again: "Make a new code",
    close: "Close",
    fail: "The code could not be made. Check your internet connection, then tap “Make a new code”.",
    many: "You made too many codes in one hour. Use the last one, or try again in an hour."
  };

  function js(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function instructorView() {
    try { return !!localStorage.getItem("jem_fb_session") && localStorage.getItem("jem_view") !== "student"; } catch (e) { return false; }
  }
  function lms() { var s = js("jem_lms"); return s && s.t ? s : null; }
  /* every old-site sign-in this browser holds, newest first, at most five distinct */
  function oldIds() {
    var C = window.CourseConfig, out = [], seen = {};
    if (!C || !C.ids) return out;
    var all = [];
    C.ids().forEach(function (id) {
      var c = C.get(id); if (!c || !c.key) return;
      var a = js(c.key + "_auth");
      if (!a || !a.sid || a.pass == null || a.pass === "" || String(a.sid).charAt(0) === "_") return;
      all.push({ sid: String(a.sid), name: String(a.name || ""), pass: String(a.pass), ts: +a.ts || 0 });
    });
    all.sort(function (x, y) { return y.ts - x.ts; });
    all.forEach(function (a) {
      var k = a.sid + "\u0000" + a.pass;
      if (seen[k] || out.length >= 5) return;
      seen[k] = 1; out.push({ sid: a.sid, name: a.name, pass: a.pass });
    });
    return out;
  }
  function available() { return !instructorView() && (!!lms() || oldIds().length > 0); }
  function api() { return window.CourseConfig && CourseConfig.lmsApi ? CourseConfig.lmsApi() : "https://teaching-api-1t2r.onrender.com"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function css() {
    if (document.getElementById("jal-css")) return;
    var st = document.createElement("style"); st.id = "jal-css";
    st.textContent =
      "#jal-pill{font:700 12px/1.2 'Helvetica Neue',Helvetica,Arial,sans-serif;color:inherit;background:transparent;border:1.5px solid currentColor;border-radius:99px;padding:4px 11px;cursor:pointer;white-space:nowrap;opacity:.92;}" +
      "#jal-pill:hover{opacity:1;}" +
      "#jal-m{position:fixed;inset:0;z-index:2147483000;background:rgba(10,15,26,.55);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;}" +
      "#jal-b{background:#fff;color:#1b2430;border-radius:14px;max-width:440px;width:100%;max-height:calc(100vh - 28px);overflow:auto;padding:20px 20px 16px;box-sizing:border-box;font:15px/1.5 'Helvetica Neue',Helvetica,Arial,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.3);}" +
      "#jal-b h3{margin:0 0 6px;font-size:19px;line-height:1.25;}" +
      "#jal-b p{margin:0 0 10px;}#jal-b ol{margin:6px 0 12px;padding-left:22px;}#jal-b li{margin:0 0 6px;}" +
      "#jal-q{display:flex;justify-content:center;margin:10px 0 6px;min-height:220px;align-items:center;color:#5b6675;}" +
      "#jal-q svg{width:220px;height:220px;max-width:100%;}" +
      "#jal-t{text-align:center;font-size:13px;color:#5b6675;margin:0 0 10px;}" +
      "#jal-w{background:#FFF4E5;border-left:4px solid #E08A00;padding:8px 10px;font-size:13.5px;border-radius:6px;margin:0 0 12px;}" +
      "#jal-b .jal-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:6px;}" +
      "#jal-b button,#jal-b a.jal-a{font:700 14px/1.2 'Helvetica Neue',Helvetica,Arial,sans-serif;border-radius:99px;padding:9px 15px;cursor:pointer;border:1.5px solid #1F3A5F;background:#fff;color:#1F3A5F;text-decoration:none;display:inline-block;}" +
      "#jal-b a.jal-a{background:#1F3A5F;color:#fff;}" +
      "#jal-e{color:#B3261E;font-size:14px;margin:0 0 10px;}";
    document.head.appendChild(st);
  }

  var timer = null, until = 0;
  function close() { var m = document.getElementById("jal-m"); if (m) m.remove(); clearInterval(timer); document.removeEventListener("keydown", onKey); }
  function onKey(e) { if (e.key === "Escape") close(); }

  function open() {
    css(); close();
    var m = document.createElement("div"); m.id = "jal-m";
    m.innerHTML = '<div id="jal-b" role="dialog" aria-modal="true" aria-labelledby="jal-h">' +
      '<h3 id="jal-h">' + esc(S.h) + '</h3><p>' + esc(S.why) + '</p>' +
      '<div id="jal-q">' + esc(S.wait) + '</div><div id="jal-t"></div>' +
      '<div id="jal-body"></div><div id="jal-e"></div>' +
      '<div class="jal-row"><button type="button" id="jal-again">' + esc(S.again) + '</button><button type="button" id="jal-x">' + esc(S.close) + '</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) close(); });
    document.getElementById("jal-x").addEventListener("click", close);
    document.getElementById("jal-again").addEventListener("click", make);
    document.addEventListener("keydown", onKey);
    make();
  }

  function request(withSession) {
    var s = withSession ? lms() : null, h = { "content-type": "application/json" };
    if (s) h.authorization = "Bearer " + s.t;
    return fetch(api() + "/auth/handoff", { method: "POST", headers: h, body: JSON.stringify({ ids: oldIds() }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { return { st: r.status, b: b }; }); });
  }

  function make() {
    var q = document.getElementById("jal-q"); if (!q) return;
    var e = document.getElementById("jal-e"), body = document.getElementById("jal-body"), t = document.getElementById("jal-t");
    q.textContent = S.wait; e.textContent = ""; body.innerHTML = ""; t.textContent = ""; clearInterval(timer);
    request(true).then(function (r) {
      /* an expired platform session: the old sign-ins alone may still do */
      if (r.st === 401 && lms() && oldIds().length) return request(false);
      return r;
    }).then(function (r) {
      if (!document.getElementById("jal-q")) return;
      if (r.st !== 200 || !r.b || !r.b.url) { q.textContent = ""; e.textContent = r.st === 429 ? S.many : S.fail; return; }
      var name = (lms() && lms().user && lms().user.name) || (oldIds()[0] && oldIds()[0].name) || "";
      q.innerHTML = window.JemQR ? JemQR.svg(r.b.url, { px: 220, label: S.h }) : "";
      body.innerHTML = '<ol><li>' + esc(S.s1) + '</li><li>' + esc(S.s2.replace("{n}", name)) + '</li><li>' + esc(S.s3) + '</li></ol>' +
        '<div id="jal-w">' + esc(S.warn) + '</div>' +
        '<p style="font-size:14px;margin-bottom:6px;">' + esc(S.phone) + '</p>' +
        '<p><a class="jal-a" href="' + esc(r.b.url) + '">' + esc(S.link) + '</a></p>';
      until = new Date(r.b.expires_at).getTime() || (Date.now() + 600e3);
      tick(); timer = setInterval(tick, 1000);
    }).catch(function () {
      if (!document.getElementById("jal-q")) return;
      q.textContent = ""; e.textContent = S.fail;
    });
  }
  function tick() {
    var t = document.getElementById("jal-t"); if (!t) { clearInterval(timer); return; }
    var left = Math.max(0, Math.round((until - Date.now()) / 1000));
    if (!left) {
      clearInterval(timer); t.textContent = S.gone;
      var q = document.getElementById("jal-q"); if (q) q.innerHTML = "";
      var b = document.getElementById("jal-body"); if (b) b.innerHTML = "";
      return;
    }
    t.textContent = S.left.replace("{m}", Math.floor(left / 60)).replace("{s}", left % 60);
  }

  function pill() {
    if (document.getElementById("jal-pill") || !available() || !window.JemBar) return;
    var s = JemBar.slot(); if (!s) return;
    css();
    var b = document.createElement("button"); b.type = "button"; b.id = "jal-pill"; b.title = S.btnT; b.textContent = S.btn;
    b.addEventListener("click", open);
    s.appendChild(b); if (JemBar.fit) JemBar.fit();
  }
  function needQR(cb) {
    if (window.JemQR) return cb();
    var s = document.createElement("script"); s.src = "/shared/qr.js"; s.onload = cb; document.head.appendChild(s);
  }

  window.JemAppLink = { open: function () { needQR(open); }, available: available };
  needQR(function () {
    pill();
    /* a student who signs in on this page after it loaded */
    var n = 0, iv = setInterval(function () { pill(); if (document.getElementById("jal-pill") || ++n > 120) clearInterval(iv); }, 5000);
  });
})();
