/* /shared/qr.js — a QR code drawn in the page, no library (15 Dec 2026).
   Byte mode, error correction M (15 %) by default, version 1–40, the mask
   with the lowest penalty. Written for /shared/applink.js (the app sign-in
   code); usable by any page:  JemQR.svg('https://…', {px: 220})  → an SVG
   string;  JemQR.matrix(text, {ecc:'M', mask:n}) → rows of booleans.
   Follows ISO/IEC 18004 the way Project Nayuki's reference encoder lays it
   out; checked module for module against the Python `qrcode` library
   (versions 1–21, levels L and M, all eight masks; scratchpad test of
   15 Dec 2026). */
(function () {
  var ECL = { L: 0, M: 1 }, FMT = [1, 0];
  var EPB = [
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]];
  var NB = [
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]];

  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v, e) { return Math.floor(rawModules(v) / 8) - EPB[e][v] * NB[e][v]; }
  function utf8(s) { return Array.prototype.slice.call(new TextEncoder().encode(String(s))); }

  function gmul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 255;
  }
  function rsDivisor(d) {
    var r = []; for (var i = 0; i < d; i++) r.push(0); r[d - 1] = 1;
    var root = 1;
    for (i = 0; i < d; i++) {
      for (var j = 0; j < d; j++) { r[j] = gmul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; }
      root = gmul(root, 2);
    }
    return r;
  }
  function rsRemainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      div.forEach(function (c, i) { r[i] ^= gmul(c, f); });
    });
    return r;
  }

  function encode(text, opt) {
    opt = opt || {};
    var e = ECL[opt.ecc || 'M'] == null ? 1 : ECL[opt.ecc || 'M'];
    var bytes = utf8(text), v, cap;
    for (v = 1; v <= 40; v++) {
      cap = dataCodewords(v, e) * 8;
      if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= cap) break;
    }
    if (v > 40) throw new Error('Text too long for a QR code');
    if (opt.version && opt.version >= v) { v = opt.version; cap = dataCodewords(v, e) * 8; }
    /* the bit stream */
    var bits = [];
    function put(val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) { var x = 0; for (var k = 0; k < 8; k++) x = (x << 1) | bits[i + k]; data.push(x); }
    /* blocks, error correction, interleaving */
    var nb = NB[e][v], el = EPB[e][v], raw = Math.floor(rawModules(v) / 8);
    var nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = rsDivisor(el), blocks = [], at = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(at, at + shortLen - el + (i < nShort ? 0 : 1)); at += dat.length;
      var ecc = rsRemainder(dat, div);
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ecc));
    }
    var cw = [];
    for (i = 0; i < blocks[0].length; i++)
      for (var j = 0; j < blocks.length; j++)
        if (i !== shortLen - el || j >= nShort) cw.push(blocks[j][i]);
    return { v: v, e: e, cw: cw };
  }

  function build(enc, maskWanted) {
    var v = enc.v, size = v * 4 + 17, M = [], F = [];
    for (var y = 0; y < size; y++) { M.push([]); F.push([]); for (var x = 0; x < size; x++) { M[y].push(false); F[y].push(false); } }
    function set(x, y, d) { M[y][x] = !!d; F[y][x] = true; }
    for (var i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = cx + dx, yy = cy + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var al = [];
    if (v > 1) {
      var n = Math.floor(v / 7) + 2, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2;
      al = [6]; for (var p = size - 7; al.length < n; p -= step) al.splice(1, 0, p);
    }
    al.forEach(function (ay, a) {
      al.forEach(function (ax, b) {
        if ((a === 0 && b === 0) || (a === 0 && b === al.length - 1) || (a === al.length - 1 && b === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    function format(mask) {
      var d = FMT[enc.e] << 3 | mask, r = d;
      for (var k = 0; k < 10; k++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = (d << 10 | r) ^ 0x5412, bit = function (k) { return (b >>> k) & 1; };
      for (k = 0; k <= 5; k++) set(8, k, bit(k));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (k = 9; k < 15; k++) set(14 - k, 8, bit(k));
      for (k = 0; k < 8; k++) set(size - 1 - k, 8, bit(k));
      for (k = 8; k < 15; k++) set(8, size - 15 + k, bit(k));
      set(8, size - 8, true);
    }
    format(0);
    if (v >= 7) {
      var r = v;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = v << 12 | r;
      for (i = 0; i < 18; i++) { var bt = (vb >>> i) & 1, a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bt); set(c, a, bt); }
    }
    /* the codewords, in the zigzag */
    var cw = enc.cw, idx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var jj = 0; jj < 2; jj++) {
        var xx = right - jj, up = ((right + 1) & 2) === 0, yy = up ? size - 1 - vert : vert;
        if (!F[yy][xx] && idx < cw.length * 8) { M[yy][xx] = ((cw[idx >>> 3] >>> (7 - (idx & 7))) & 1) === 1; idx++; }
      }
    }
    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; },
      function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
      function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
      function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    function apply(m) {
      for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && MASKS[m](x, y)) M[y][x] = !M[y][x];
    }
    function penalty() {
      var s = 0, y, x, run, dark = 0;
      function lines(get) {
        for (var a = 0; a < size; a++) {
          run = 1;
          for (var b = 1; b <= size; b++) {
            if (b < size && get(a, b) === get(a, b - 1)) run++;
            else { if (run >= 5) s += run - 2; run = 1; }
          }
          /* 1:1:3:1:1 with four light modules on one side */
          for (b = 0; b + 7 <= size; b++) {
            if (get(a, b) && !get(a, b + 1) && get(a, b + 2) && get(a, b + 3) && get(a, b + 4) && !get(a, b + 5) && get(a, b + 6)) {
              var before = true, after = true;
              for (var k = 1; k <= 4; k++) { if (b - k >= 0 && get(a, b - k)) before = false; if (b + 6 + k < size && get(a, b + 6 + k)) after = false; }
              if (before || after) s += 40;
            }
          }
        }
      }
      lines(function (a, b) { return M[a][b]; });
      lines(function (a, b) { return M[b][a]; });
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) {
        var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) s += 3;
      }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      var tot = size * size; s += (Math.ceil(Math.abs(dark * 20 - tot * 10) / tot) - 1) * 10;
      return s;
    }
    var mask = maskWanted;
    if (mask == null) {
      var best = 1e9;
      for (var m = 0; m < 8; m++) {
        apply(m); format(m);
        var pz = penalty(); if (pz < best) { best = pz; mask = m; }
        apply(m);
      }
    }
    apply(mask); format(mask);
    return { rows: M, version: v, mask: mask };
  }

  function matrix(text, opt) { opt = opt || {}; return build(encode(text, opt), opt.mask).rows; }

  function svg(text, opt) {
    opt = opt || {};
    var rows = matrix(text, opt), n = rows.length, q = 4, w = n + 2 * q, d = '';
    rows.forEach(function (r, y) { r.forEach(function (on, x) { if (on) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z'; }); });
    var px = opt.px || 220;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + w + '" width="' + px + '" height="' + px +
      '" shape-rendering="crispEdges" role="img" aria-label="' + (opt.label || 'QR code') + '"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  var api = { matrix: matrix, svg: svg, _encode: encode, _build: build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.JemQR = api;
})();
