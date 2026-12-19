/* =====================================================================
   SHARED · the top banner of a course page (11 Dec 2026).

   Jan Erik: "remove slide or outil or any other buttons that has to do
   with the parcours or course from the top banner. add the progress bar
   in the top banner and show the labelled status of the student as well."

   Three parts, no page edited:
   1. /track.js moves the tool and transcript buttons out of the banner
      into a row just under it (#jemTools), and hides a link to a slide
      deck: decks are offered in ONE place, the session's card on the
      course home page (decks() below).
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

  /* ---- the slides of a session, inside its card on the course home page --------------------------
     Jan Erik, 11 Dec 2026: "put slides buttons inside the respective session cards on the landing
     pages - not elsewhere". On a home page, every card that links to <session>.html gets a button
     when <session>-slides.html exists in the course folder (and a PDF button when
     files/<session>-slides.pdf does). The answer is asked with HEAD once per tab and kept. A card
     that already holds its own [data-slides] button is left alone. The card is usually a link, so
     the button is a span; one listener opens the deck in a new tab and stops the card's own link. */
  /* The decks the file-name rule gets wrong. SKIP: a deck that exists but must not be offered (BI's
     week7-slides.html describes the session that was replaced on 10 Dec 2026). EXTRA: decks a session
     page used to link from its banner under another name, keyed by the session page. */
  var SKIP = { "/GBS/business-intelligence/week7-slides.html": 1 };
  var EXTRA = {
    "/GBS/financial-modelling/week8.html": [["files/session7-slides.pdf", "⬇ Slides as a PDF"]],
    "/Kalaidos/fl3/seance10.html": [["seance9-normes-slides.html", "▶ Diapositives · les quatre normes comptables"], ["files/seance9-normes-slides.pdf", "⬇ Les quatre normes en PDF"]]
  };
  function decks() {
    if (!/\/(index(-en)?\.html)?$/.test(location.pathname || "")) return;
    var dir = (location.pathname || "/").replace(/[^\/]*$/, "");
    function exists(u) {
      var k = "jem_deck_" + u, c = null; try { c = sessionStorage.getItem(k); } catch (e) {}
      if (c === "1") return Promise.resolve(true); /* only a deck that exists is remembered: one published later must appear without a new tab */
      return fetch(u, { method: "HEAD" }).then(function (r) { try { sessionStorage.setItem(k, r.ok ? "1" : "0"); } catch (e) {} return r.ok; }).catch(function () { return false; });
    }
    /* a card on a dark background (the "next session" box) gets a white button, else it disappears */
    function isDark(el) {
      for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
        var m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(getComputedStyle(e).backgroundColor || "");
        if (m && (m[4] === undefined || +m[4] > 0.5)) return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) < 128;
      }
      return false;
    }
    function add(card, url, label) {
      var box = card.querySelector(".jem-decks");
      if (!box) { box = document.createElement("div"); box.className = "jem-decks"; box.style.cssText = "position:relative;z-index:3;margin-top:10px;"; card.appendChild(box); }
      var b = document.createElement("span"); b.setAttribute("role", "link"); b.tabIndex = 0; b.setAttribute("data-jem-open", url); b.textContent = label;
      var ink = (C.theme && C.theme.bar) || "#152a5e", dark = isDark(card);
      b.style.cssText = "display:inline-block;margin:0 6px 0 0;background:" + (dark ? "#fff" : ink) + ";color:" + (dark ? ink : "#fff") + ";padding:5px 13px;border-radius:99px;font:800 12px/1.3 'Helvetica Neue',Helvetica,Arial,sans-serif;cursor:pointer;";
      box.appendChild(b);
    }
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var m = /^([\w-]+?)(-en)?\.html([#?].*)?$/.exec(a.getAttribute("href") || ""); if (!m || /slides|index/.test(m[1])) return;
      var card = a.closest("[class*='card']") || a; if (!/card/.test(card.className || "")) return;
      /* a card that is not a session (a break between sessions) may link a session page; it gets no deck */
      if (card.closest(".topbar,nav") || card.querySelector("[data-slides]") || /\bnosession\b/.test(card.className)) return;
      /* once per card, not once per page: the "next session" box links the same session as its card */
      var cs = (card.getAttribute("data-jem-decks") || "").split(" "); if (cs.indexOf(m[1]) >= 0) return;
      cs.push(m[1]); card.setAttribute("data-jem-decks", cs.join(" ").trim());
      var deck = dir + m[1] + "-slides.html", pdf = dir + "files/" + m[1] + "-slides.pdf";
      (SKIP[deck] ? Promise.resolve(false) : exists(deck)).then(function (ok) {
        if (ok) add(card, deck, FR ? "▶ Diapositives" : "▶ Slides");
        return exists(pdf);
      }).then(function (ok) {
        if (ok) add(card, pdf, FR ? "⬇ Diapositives en PDF" : "⬇ Slides as a PDF");
        (EXTRA[dir + m[1] + ".html"] || []).forEach(function (x) { add(card, dir + x[0], x[1]); });
      });
    });
    function open(e) {
      var t = e.target && e.target.closest && e.target.closest("[data-jem-open]"); if (!t) return;
      if (e.type === "keydown" && e.key !== "Enter") return;
      e.preventDefault(); e.stopPropagation(); window.open(t.getAttribute("data-jem-open"), "_blank");
    }
    document.addEventListener("click", open, true); document.addEventListener("keydown", open, true);
  }
  try { decks(); } catch (e) {}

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
