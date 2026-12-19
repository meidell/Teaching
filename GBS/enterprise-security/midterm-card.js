/* =====================================================================
   Enterprise Security · "Your midterm exam", a personal card on the
   course home page (18 Dec 2026).

   Jan Erik: "give them a personal card on the course page with the
   questions, options, their answers, their result."

   The instructor publishes each student's answers from
   /shared/results.html (exam id `midterm`): <ns>/<sid>/res/midterm =
   {t, s, of, p, ts, a}, where `a` is one letter per question ("CBDD…",
   "-" = no answer). Nothing about a student is in this file or in the
   repository. This script reads the signed-in student's OWN node only,
   and draws the card into #mtCard when `a` is there. The questions,
   options and explanations come from midterm-q.js (the same text that
   midterm.html has shown to everyone since 11 Dec 2026, 18:15).
   Nothing is drawn for a visitor who is not signed in, for the hidden
   instructor student `_jem`, or on an instructor device in instructor
   view. If the student signs in on the page, it looks again every 5 s
   for ten minutes.
   ===================================================================== */
(function () {
  "use strict";
  var NS = "escwa", KEY = "escwa", EXAM = "midterm", L = "ABCD";
  var host = document.getElementById("mtCard"); if (!host) return;
  var DB = (window.CourseConfig && window.CourseConfig.DB) || "https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function auth() { try { return JSON.parse(localStorage.getItem(KEY + "_auth") || "null"); } catch (e) { return null; } }
  function instructorView() { try { return !!localStorage.getItem("jem_fb_session") && localStorage.getItem("jem_view") !== "student"; } catch (e) { return false; } }
  function questions() { try { return JSON.parse(decodeURIComponent(escape(atob(window.ESC_MIDTERM_D)))); } catch (e) { return null; } }

  /* 19 Dec 2026, Jan Erik: "can i see the answer for a student having the view of that student?" On a device signed in as
     instructor, index.html?mtas=<sid>&mtn=<name> (linked from /shared/results.html) draws that student's card, marked as a preview.
     Reading <ns>/<sid>/res needs no token, so this only spares the instructor from typing the address. */
  var PV = null;
  try { var qs = new URLSearchParams(location.search); if (qs.get("mtas") && localStorage.getItem("jem_fb_session")) PV = { sid: qs.get("mtas"), name: qs.get("mtn") || qs.get("mtas"), preview: true }; } catch (e) {}
  var tries = 0, done = false;
  function tick() {
    if (done) return;
    if (PV) { done = true; load(PV); setTimeout(function () { try { host.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 600); return; }
    var a = auth();
    if (a && a.sid && String(a.sid).charAt(0) !== "_" && !instructorView()) { done = true; load(a); return; }
    if (++tries < 120) setTimeout(tick, 5000);
  }
  function load(who) {
    fetch(DB + "/" + NS + "/" + encodeURIComponent(who.sid) + "/res/" + EXAM + ".json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (x) { var Q = questions(); if (x && typeof x.a === "string" && Q) draw(who, x, Q);
        else if (who.preview) host.innerHTML = '<div class="mtc" style="border:1px solid #b3261e;padding:16px;margin:18px 0">No answer sheet is published for ' + esc(who.name) + ' (' + esc(who.sid) + ').</div>'; })
      .catch(function () {});
  }

  function css() {
    var st = document.createElement("style");
    st.textContent =
      "#mtCard .mtc{background:var(--surface,#fff);border:1px solid var(--line,#d9dde3);border-radius:4px;padding:20px 22px;margin:18px 0;}" +
      "#mtCard h2{margin:0 0 6px;font-size:22px;}" +
      "#mtCard .lead{margin:0 0 12px;}" +
      "#mtCard .sm{font-size:13.5px;color:var(--muted,#5b6472);margin:0 0 12px;}" +
      "#mtCard .ses{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;padding:0;list-style:none;}" +
      "#mtCard .ses li{border:1px solid var(--line,#d9dde3);border-radius:4px;padding:5px 9px;font-size:13px;}" +
      "#mtCard .ses b{font-variant-numeric:tabular-nums;}" +
      "#mtCard .bar{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px;}" +
      "#mtCard .bar button{font:inherit;font-size:14px;padding:6px 12px;border-radius:4px;border:1px solid var(--accent,#1F3A5F);background:transparent;color:var(--accent,#1F3A5F);cursor:pointer;}" +
      "#mtCard .bar button.on{background:var(--accent,#1F3A5F);color:#fff;}" +
      "#mtCard .mh{font-weight:700;font-size:13px;letter-spacing:.04em;text-transform:uppercase;margin:18px 0 6px;color:var(--muted,#5b6472);}" +
      "#mtCard .mq{border-top:1px solid var(--line,#d9dde3);padding:12px 0;}" +
      "#mtCard .mq .qt{margin:0 0 8px;}" +
      "#mtCard .mq .st{font-weight:700;margin-left:6px;}" +
      "#mtCard .ok{color:#1d7a43;}#mtCard .no{color:#b3261e;}" +
      "#mtCard .op{display:grid;grid-template-columns:auto 1fr auto;align-items:start;gap:4px 10px;padding:6px 10px;border:1px solid var(--line,#d9dde3);border-radius:4px;margin:4px 0;font-size:15px;}" +
      "#mtCard .op b{flex:0 0 auto;}" +
      "#mtCard .op .tg{font-size:12.5px;font-weight:700;white-space:nowrap;}" +
      "#mtCard .op.right{border-color:#1d7a43;background:rgba(29,122,67,.08);}" +
      "#mtCard .op.wrong{border-color:#b3261e;background:rgba(179,38,30,.08);}" +
      "#mtCard .why{font-size:14px;margin:8px 0 0;color:var(--muted,#5b6472);}" +
      "@media(max-width:600px){#mtCard .op{grid-template-columns:auto 1fr}#mtCard .op .tg{grid-column:2}}";
    document.head.appendChild(st);
  }

  function draw(who, x, Q) {
    css();
    var ans = x.a.split(""), right = 0, wrong = [], ses = {}, order = [];
    Q.forEach(function (q, i) {
      var p = L.indexOf(ans[i]), ok = p === q.a;
      if (ok) right++; else wrong.push(i);
      if (!ses[q.s]) { ses[q.s] = { n: 0, r: 0 }; order.push(q.s); }
      ses[q.s].n++; if (ok) ses[q.s].r++;
    });
    var of = x.of || Q.length, pts = typeof x.s === "number" ? x.s : right, pc = typeof x.p === "number" ? x.p : Math.round(pts / of * 1000) / 10;
    var h = '<div class="mtc">' + (who.preview ? '<p style="margin:0 0 12px;padding:8px 12px;border:1px dashed #b3261e;border-radius:4px;font-size:14px"><b>Instructor preview.</b> This is the card ' + esc(who.name) + ' sees when signed in. Remove <code>?mtas=…</code> from the address to leave the preview.</p>' : '') + '<h2>Your midterm exam of 11 December 2026</h2>' +
      '<p class="lead">You answered <b>' + right + ' of ' + Q.length + ' questions</b> correctly. Your result is <b>' + pts + ' points out of ' + of + ' (' + pc + ' %)</b>.</p>' +
      '<p class="sm">This card shows the answers on your own answer sheet, as the instructor read them from the paper. Only you see it: it appears on this page while you are signed in as ' + esc(who.name || who.sid) + '. If you think a letter was read wrongly, send the instructor a message with the question number.</p>' +
      (pts !== right ? '<p class="sm">Your published result (' + pts + ') differs from the count of correct letters here (' + right + '). The instructor explains the difference in your result message or in class.</p>' : '') +
      '<ul class="ses">' + order.map(function (s) { return '<li>' + esc(s) + ': <b>' + ses[s].r + ' of ' + ses[s].n + '</b> correct</li>'; }).join("") + '</ul>' +
      '<div class="bar"><button type="button" data-f="wrong" class="on">Show the ' + wrong.length + ' questions I answered wrongly</button><button type="button" data-f="all">Show all ' + Q.length + ' questions</button><button type="button" data-f="none">Hide the questions</button></div>' +
      '<div class="mql"></div></div>';
    host.innerHTML = h;
    var list = host.querySelector(".mql");
    function paint(f) {
      [].forEach.call(host.querySelectorAll(".bar button"), function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
      if (f === "none") { list.innerHTML = ""; return; }
      if (f === "wrong" && !wrong.length) { list.innerHTML = '<p>You answered every question correctly.</p>'; return; }
      var out = "", last = "";
      Q.forEach(function (q, i) {
        if (f === "wrong" && wrong.indexOf(i) < 0) return;
        if (q.s !== last) { last = q.s; out += '<div class="mh">' + esc(q.s) + '</div>'; }
        var p = L.indexOf(ans[i]), ok = p === q.a;
        out += '<div class="mq"><p class="qt"><b>Question ' + (i + 1) + '.</b> ' + esc(q.q) +
          '<span class="st ' + (ok ? 'ok">Correct' : 'no">' + (p < 0 ? 'No answer' : 'Wrong')) + '</span></p>';
        q.o.forEach(function (o, j) {
          var cls = j === q.a ? " right" : j === p ? " wrong" : "",
              tg = j === q.a ? (j === p ? "Your answer · correct" : "Correct answer") : (j === p ? "Your answer · wrong" : "");
          out += '<div class="op' + cls + '"><b>' + L[j] + '</b><span>' + esc(o) + '</span>' + (tg ? '<span class="tg ' + (j === q.a ? 'ok' : 'no') + '">' + tg + '</span>' : '') + '</div>';
        });
        out += '<p class="why"><b>Why ' + L[q.a] + ' is correct:</b> ' + esc(q.w) + '</p></div>';
      });
      list.innerHTML = out;
    }
    host.querySelector(".bar").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) paint(b.getAttribute("data-f")); });
    paint(wrong.length ? "wrong" : "none");
  }
  tick();
})();
