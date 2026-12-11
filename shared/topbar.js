/* =====================================================================
   SHARED · the top banner of a course page (11 Dec 2026).

   Jan Erik: "remove slide or outil or any other buttons that has to do
   with the parcours or course from the top banner. add the progress bar
   in the top banner and show the labelled status of the student as well."

   Three parts, no page edited:
   1. /track.js moves the slides, lecture, PDF, transcript and tool
      buttons out of the banner into a row just under it (#jemTools).
      The elements themselves are moved, so their ids and click handlers
      keep working. Back links, language switches, the 👁 button and the
      name stay.
   2. THIS FILE adds the student's course progress to the banner, where
      the page does not already show one (#coursePct, #courseBar, #cbar).
      It reads the course's own courseprogress.js (CHAPTERS, pct) and
      this device's <key>_done_<mod>, and repaints every 2 s. Nothing is
      drawn until one step is done: an empty bar on a first visit tells a
      student "you have done nothing" before anything was asked.
   3. /shared/workstyle.js adds the status label, once the instructor
      has chosen to show the labels.
   JemBar.slot() gives both files the same place in the banner.
   ===================================================================== */
(function () {
  "use strict";
  if (window.JemBar) return;
  function bar() { return document.querySelector(".topbar") || document.querySelector("nav.nav"); }
  function css() {
    if (document.getElementById("jtb-css")) return;
    var c = document.createElement("style"); c.id = "jtb-css";
    c.textContent =
      "#jemSlot{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;color:inherit;font:700 12px/1.2 'Helvetica Neue',Helvetica,Arial,sans-serif;margin:0 8px;}" +
      "#jemSlot .jtb{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;}" +
      "#jemSlot .jtb-k{width:90px;height:7px;border-radius:99px;background:rgba(127,127,127,.32);overflow:hidden;display:inline-block;}" +
      "#jemSlot .jtb-f{display:block;height:100%;width:0;background:currentColor;border-radius:99px;transition:width .5s;}" +
      "#jemSlot .jtb-l{opacity:.8;font-weight:600;letter-spacing:.3px;}" +
      "@media(max-width:640px){#jemSlot .jtb-l{display:none;}#jemSlot .jtb-k{width:56px;}#jemSlot{margin:0 4px;gap:6px;}}" +
      "@media(prefers-reduced-motion:reduce){#jemSlot .jtb-f{transition:none;}}";
    document.head.appendChild(c);
  }
  /* one place in the banner for the progress bar and the status label: before the name, else at the end */
  var H0 = null, W0 = null;
  function slot() {
    var s = document.getElementById("jemSlot"); if (s) return s;
    var b = bar(); if (!b) return null;
    css();
    H0 = b.getBoundingClientRect().height; W0 = document.documentElement.scrollWidth;
    s = document.createElement("span"); s.id = "jemSlot";
    var who = b.querySelector(".who"), right = b.querySelector(".navright");
    if (who && who.parentNode) who.parentNode.insertBefore(s, who);
    else if (right) right.insertBefore(s, right.firstChild);
    else b.appendChild(s);
    return s;
  }
  /* A banner that has no room (a phone, or a bar already full of buttons) must not grow a second line
     or push the page sideways: the progress bar and the label then go on one line just under it. */
  function fit() {
    var s = document.getElementById("jemSlot"), b = bar(); if (!s || !b || s.parentNode.id === "jemSlotRow") return;
    if (b.getBoundingClientRect().height <= H0 + 6 && document.documentElement.scrollWidth <= W0 + 1) return;
    var row = document.createElement("div"); row.id = "jemSlotRow";
    row.style.cssText = "display:flex;justify-content:flex-end;padding:6px 14px 0;box-sizing:border-box;max-width:1180px;margin:0 auto;";
    b.parentNode.insertBefore(row, b.nextSibling); row.appendChild(s); s.style.margin = "0";
  }
  window.JemBar = { slot: slot, bar: bar, fit: fit };

  var CFG = window.CourseConfig; if (!CFG || !CFG.current) return;
  var C = CFG.current(); if (!C) return;
  var FR = C.lang === "fr";

  function draw() {
    var b = bar(); if (!b) return;
    if (document.getElementById("coursePct") || document.getElementById("courseBar") || document.getElementById("cbar")) return;   /* the page has its own */
    var CP = window.CourseProgress; if (!CP || !CP.CHAPTERS || !CP.pct) return;
    function read() {
      var data = {}, any = false;
      CP.CHAPTERS.forEach(function (c) {
        var n = 0; try { var o = JSON.parse(localStorage.getItem(C.key + "_done_" + c.mod) || "{}"); for (var k in o) if (o[k]) n++; } catch (e) {}
        if (n) any = true; data[c.mod] = { done: Math.min(c.total || 0, n) };
      });
      var p = 0; try { p = CP.pct(data); } catch (e) { p = 0; }
      return any ? p : null;
    }
    var el = null, last = -1;
    function paint() {
      var p = read(); if (p == null) return;
      if (!el) {
        var s = slot(); if (!s) return;
        el = document.createElement("span"); el.className = "jtb";
        el.title = FR ? "La part du cours publié que vous avez terminée, d’après les étapes faites sur cet appareil." : "The part of the published course you have finished, from the steps done on this device.";
        el.innerHTML = "<span class='jtb-l'>" + (FR ? "Cours" : "Course") + "</span><span class='jtb-k'><span class='jtb-f'></span></span><span class='jtb-p'></span>";
        s.insertBefore(el, s.firstChild);
      }
      if (p !== last) { last = p; el.querySelector(".jtb-f").style.width = p + "%"; el.querySelector(".jtb-p").textContent = p + (FR ? " %" : "%"); fit(); }
    }
    paint(); setInterval(paint, 2000);
  }
  if (window.CourseProgress) draw();
  else {
    /* a home or tool page that does not load the course's progress script: fetch it from the course folder */
    var s = document.createElement("script");
    s.src = (location.pathname || "/").replace(/[^\/]*$/, "") + "courseprogress.js";
    s.onload = draw; s.onerror = function () {};
    document.head.appendChild(s);
  }
})();
