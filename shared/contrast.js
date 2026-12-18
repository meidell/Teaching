/* /shared/contrast.js — no unreadable text on the site's look (18 Dec 2026).
   Jan Erik, after a GBS button showed black text on the navy accent: "Never black on dark blue background".
   strict.css re-points the school themes' tokens, so a page that wrote "dark ink on --accent" (gold in the GBS
   theme) now draws dark ink on navy. Such pairs are spread over rules, inline styles and HTML built by scripts,
   so they cannot all be listed. This guard looks at the result instead: any text whose contrast with the solid
   background behind it is under 2.5 : 1 (text drawn under 30 % opacity is left as decoration) takes white or the site's ink, whichever reads better. It runs at load,
   on every element a script adds or re-classes, and again when the reader switches light / dark.
   Loaded by /track.js only on pages that load /shared/strict.css. Disabled controls and SVG are left alone. */
(function () {
  'use strict';
  if (window.JemContrast) return;
  var INK = [20, 23, 26], WHITE = [255, 255, 255];
  function parse(c) {
    var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  function lum(c) {
    var a = c.slice(0, 3).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function over(top, under) { var a = top[3]; return [0, 1, 2].map(function (i) { return top[i] * a + under[i] * (1 - a); }).concat(1); }
  /* the colour behind an element: layers composited up to the first solid one; null when an image or a
     gradient is in the way (its colour is not known) */
  function behind(el) {
    var layers = [];
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== 'none') return null;
      var c = parse(s.backgroundColor);
      if (c && c[3] > 0.02) { layers.push(c); if (c[3] >= 0.98) break; }
    }
    var base = [255, 255, 255, 1];
    if (!layers.length || layers[layers.length - 1][3] < 0.98) {
      var root = parse(getComputedStyle(document.documentElement).backgroundColor);
      if (root && root[3] > 0.5) base = root;
    }
    for (var i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
    return base;
  }
  function hasText(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return false;
  }
  function skip(el) {
    return el.closest('svg,[disabled],[aria-disabled="true"],.jem-mp iframe') || el.matches(':disabled');
  }
  function fix(el) {
    if (!hasText(el) || skip(el)) return;
    var s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none') return;
    var bg = behind(el); if (!bg) return;
    var fg = parse(s.color); if (!fg || fg[3] < 0.3) return;   /* a faint watermark number is decoration */
    fg = over(fg, bg);
    if (ratio(fg, bg) >= 2.5) return;   /* muted greys at 2.5–3 : 1 are a choice; dark on navy is ~1.1–1.4 */
    var best = ratio(WHITE, bg) >= ratio(INK, bg) ? '#fff' : '#14171A';
    el.style.setProperty('color', best, 'important'); el.setAttribute('data-jc', '');
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    root.querySelectorAll('[data-jc]').forEach(function (e) { e.style.removeProperty('color'); e.removeAttribute('data-jc'); });
    if (root.hasAttribute('data-jc')) { root.style.removeProperty('color'); root.removeAttribute('data-jc'); }
    fix(root); root.querySelectorAll('*').forEach(fix);
  }
  var queue = new Set(), timer = 0;
  function later(el) { queue.add(el); if (!timer) timer = setTimeout(flush, 250); }
  function flush() {
    timer = 0; var list = Array.from(queue); queue.clear();
    list.forEach(function (el) { if (el.isConnected && !list.some(function (o) { return o !== el && o.contains(el); })) scan(el); });
  }
  function start() {
    scan(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.target === document.documentElement) { later(document.body); return; }
        if (m.type === 'attributes') { later(m.target); return; }
        var t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        if (t && !(m.addedNodes.length === 1 && m.addedNodes[0].nodeType === 3 && t.hasAttribute('data-jc'))) later(t);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-theme', 'data-atheme'] });
  }
  window.JemContrast = { scan: scan, ratio: function (a, b) { return ratio(parse(a), parse(b)); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
