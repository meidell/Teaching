/* =====================================================================
   SHARED · an exam result shown ONCE to the student (11 Dec 2026).

   Jan Erik (ESCWA midterm): "publish these results to these users. the
   next time they login show them the points and the percentage and when
   they click to close that popup disappears and never comes back."

   The instructor publishes from /shared/results.html, which writes, with
   the instructor token, <ns>/<sid>/res/<exam id> = {t, s, of, p, ts}
     t  the exam's name ("Midterm exam")   s  points   of  out of
     p  percent (one decimal)              ts when it was published
   This file, loaded by /track.js on every course page, reads the signed-in
   student's OWN res node (never anyone else's) and shows each result that
   has no `seen` mark in a box. Closing the box writes
   <ns>/<sid>/res/<id>/seen = <time> (a write that leaves data, allowed by
   the $sid rule) and a mark on this device, so the box never opens again,
   on this device or any other. If the student is not signed in when the
   page opens, it looks again every 5 s for ten minutes (they may sign in
   on the page). Silent for the hidden instructor student `_jem`, for an
   instructor device in instructor view. A course on the platform works the same: config.js sends the read and the "seen" mark there.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.CourseConfig; if (!CFG || !CFG.current) return;
  var C = CFG.current(); if (!C || !C.ns) return;   /* a course on the platform too: config.js sends the reads to it (13 Dec 2026) */
  var FR = C.lang === "fr", DB = CFG.DB, T = C.theme || {};
  function instructorView() {
    try { return !!localStorage.getItem("jem_fb_session") && localStorage.getItem("jem_view") !== "student"; } catch (e) { return false; }
  }
  function auth() { try { return JSON.parse(localStorage.getItem(C.key + "_auth") || "null"); } catch (e) { return null; } }
  function seenHere(id) { try { return localStorage.getItem(C.key + "_res_seen_" + id) === "1"; } catch (e) { return false; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var tries = 0, started = false;
  function tick() {
    if (started) return;
    var a = auth();
    if (a && a.sid && String(a.sid).charAt(0) !== "_" && !instructorView()) { started = true; fetchRes(a.sid); return; }
    if (++tries < 120) setTimeout(tick, 5000);
  }

  function fetchRes(sid) {
    var base = DB + "/" + C.ns + "/" + encodeURIComponent(sid) + "/res";
    fetch(base + ".json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (res) {
      if (!res || typeof res !== "object") return;
      var list = Object.keys(res).filter(function (id) {
        var x = res[id]; return x && typeof x.s === "number" && !x.seen && !seenHere(id);
      }).sort(function (a, b) { return (res[a].ts || 0) - (res[b].ts || 0); });
      (function next(i) { if (i < list.length) show(base, list[i], res[list[i]], function () { next(i + 1); }); })(0);
    }).catch(function () {});
  }

  function css() {
    if (document.getElementById("jemResCss")) return;
    var acc = T.accent || "#1F3A5F";
    var st = document.createElement("style"); st.id = "jemResCss";
    st.textContent =
      "#jemRes{position:fixed;inset:0;z-index:2147483000;background:rgba(10,15,26,.55);display:flex;align-items:center;justify-content:center;padding:18px;}" +
      "#jemRes .rb{background:#fff;color:#1a1f29;border-radius:10px;max-width:420px;width:100%;padding:26px 26px 22px;box-shadow:0 18px 50px rgba(0,0,0,.3);font:15px/1.5 system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;text-align:center;}" +
      "#jemRes .rk{font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:" + acc + ";margin:0 0 6px;}" +
      "#jemRes h2{font-size:21px;margin:0 0 16px;line-height:1.25;color:#1a1f29;}" +
      "#jemRes .rs{display:flex;justify-content:center;gap:26px;margin:0 0 14px;}" +
      "#jemRes .rs div{min-width:110px;}#jemRes .rs b{display:block;font-size:34px;line-height:1.1;color:" + acc + ";font-variant-numeric:tabular-nums;}" +
      "#jemRes .rs span{font-size:13px;color:#5b6675;}" +
      "#jemRes p{margin:0 0 18px;font-size:13.5px;color:#5b6675;}" +
      "#jemRes button{background:" + acc + ";color:#fff;border:0;border-radius:99px;padding:10px 26px;font:700 15px/1 inherit;cursor:pointer;}";
    document.head.appendChild(st);
  }

  function show(base, id, x, done) {
    css();
    var of = x.of || 40, pct = typeof x.p === "number" ? x.p : Math.round(x.s / of * 1000) / 10;
    var fmt = function (n) { return FR ? String(n).replace(".", ",") : String(n); };
    var name = x.t || (FR ? "Examen" : "Exam");
    var el = document.createElement("div"); el.id = "jemRes";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "jemResT");
    el.innerHTML = '<div class="rb"><div class="rk">' + esc(C.code || "") + '</div>' +
      '<h2 id="jemResT">' + esc(FR ? "Votre résultat : " + name : "Your result: " + name) + "</h2>" +
      '<div class="rs"><div><b>' + fmt(x.s) + " / " + of + "</b><span>" + (FR ? "points" : "points") + "</span></div>" +
      "<div><b>" + fmt(pct) + " %</b><span>" + (FR ? "des points" : "of the points") + "</span></div></div>" +
      "<p>" + (FR ? "Ce message s’affiche une seule fois. Pour des questions sur votre copie, écrivez à votre enseignant par la messagerie du cours."
                  : "This message is shown only once. For questions about your paper, write to your instructor through the course messages.") + "</p>" +
      '<button type="button">' + (FR ? "Fermer" : "Close") + "</button></div>";
    document.body.appendChild(el);
    var btn = el.querySelector("button"); try { btn.focus(); } catch (e) {}
    btn.addEventListener("click", function () {
      try { localStorage.setItem(C.key + "_res_seen_" + id, "1"); } catch (e) {}
      fetch(base + "/" + encodeURIComponent(id) + "/seen.json", { method: "PUT", body: JSON.stringify(Date.now()) }).catch(function () {});
      el.remove(); done();
    });
  }

  tick();
})();
