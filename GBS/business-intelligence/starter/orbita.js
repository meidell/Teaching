/* orbita.js — the small library behind both pages. You do NOT need to edit this file.
   It reads CSV files, gives dashboard.js a few short functions for adding up rows,
   and draws tiles, bar charts and line charts. It uses no outside library. */
(function () {
  'use strict';
  var O = window.ORBITA = {};

  /* ---------- CSV ---------- */
  O.parseCSV = function (text) {
    var rows = [], row = [], cell = '', q = false, i = 0, c;
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    for (; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    var head = rows.shift() || [], out = [];
    for (i = 0; i < rows.length; i++) {
      if (rows[i].length === 1 && rows[i][0] === '') continue;
      var o = {};
      for (var j = 0; j < head.length; j++) o[head[j]] = rows[i][j] === undefined ? '' : rows[i][j];
      out.push(o);
    }
    out.columns = head;
    return out;
  };
  O.toCSV = function (rows, columns) {
    columns = columns || (rows.length ? Object.keys(rows[0]) : []);
    function q(v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
    var out = [columns.join(',')];
    for (var i = 0; i < rows.length; i++) { var r = rows[i], line = []; for (var j = 0; j < columns.length; j++) line.push(q(r[columns[j]])); out.push(line.join(',')); }
    return out.join('\n') + '\n';
  };
  function numify(rows) {
    if (!rows.length) return rows;
    var cols = rows.columns || Object.keys(rows[0]);
    cols.forEach(function (c) {
      if (/_id$|_key$|^month$|^week$|^date$|^opened$/.test(c)) return;
      var ok = true, any = false;
      for (var i = 0; i < rows.length && ok; i++) { var v = rows[i][c]; if (v === '') continue; any = true; if (isNaN(+v)) ok = false; }
      if (ok && any) for (var k = 0; k < rows.length; k++) if (rows[k][c] !== '') rows[k][c] = +rows[k][c];
    });
    return rows;
  }
  O.numify = numify;

  /* ---------- short functions for dashboard.js (also available without "ORBITA.") ---------- */
  function n(v) { v = +v; return isNaN(v) ? 0 : v; }
  var F = {
    /* add up one column */
    sum: function (rows, col) { var s = 0; for (var i = 0; i < rows.length; i++) s += n(rows[i][col]); return s; },
    /* how many rows */
    count: function (rows) { return rows.length; },
    /* a ÷ b in per cent, two decimals */
    percent: function (a, b) { return b ? Math.round(a / b * 10000) / 100 : 0; },
    round: function (v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; },
    /* the middle value of one column (empty cells are left out) */
    median: function (rows, col) {
      var v = []; for (var i = 0; i < rows.length; i++) if (rows[i][col] !== '' && rows[i][col] != null) v.push(n(rows[i][col]));
      if (!v.length) return 0; v.sort(function (a, b) { return a - b; });
      var m = Math.floor(v.length / 2); return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
    },
    mean: function (rows, col) { return rows.length ? F.sum(rows, col) / rows.length : 0; },
    /* keep the rows where a column has a value: where(W.accounts, 'plan', 'city-flex') */
    where: function (rows, col, value) { return rows.filter(function (r) { return String(r[col]) === String(value); }); },
    /* one bar per group, bar = sum(numCol) ÷ sum(denCol) in per cent */
    rateBy: function (rows, by, numCol, denCol) {
      return groups(rows, by).map(function (g) { var a = F.sum(g.rows, numCol), b = F.sum(g.rows, denCol); return { label: g.key, value: F.percent(a, b), detail: fmt(a) + ' of ' + fmt(b) }; });
    },
    /* one bar per group, bar = sum of a column */
    sumBy: function (rows, by, col) { return groups(rows, by).map(function (g) { return { label: g.key, value: F.round(F.sum(g.rows, col), 1) }; }); },
    /* one bar per group, bar = number of rows */
    countBy: function (rows, by) { return groups(rows, by).map(function (g) { return { label: g.key, value: g.rows.length }; }); },
    /* one bar per group, bar = median of a column */
    medianBy: function (rows, by, col) { return groups(rows, by).map(function (g) { return { label: g.key, value: F.median(g.rows, col), detail: g.rows.length + ' rows' }; }); },
    /* one line per value of seriesCol, one point per value of xCol.
       With denCol: point = sum(numCol) ÷ sum(denCol) in per cent. Without: point = sum(numCol).
       Write 'rows' as numCol to count the rows instead of adding up a column. */
    linesBy: function (rows, seriesCol, xCol, numCol, denCol) {
      var sg = seriesCol ? groups(rows, seriesCol) : [{ key: 'All', rows: rows }];
      return sg.map(function (s) {
        return { name: s.key, points: groups(s.rows, xCol).sort(function (a, b) { return a.key < b.key ? -1 : 1; }).map(function (g) {
          var a = numCol === 'rows' ? g.rows.length : F.sum(g.rows, numCol); return { x: g.key, y: denCol ? F.percent(a, F.sum(g.rows, denCol)) : F.round(a, 1) };
        }) };
      });
    },
    /* put a number column into named bands: band(W.accounts, 'rides', [[0,0,'no ride'],[1,4,'1 to 4'],[5,999,'5 or more']])
       returns the same rows with a new column called "band" */
    band: function (rows, col, bands) {
      var out = [];
      rows.forEach(function (r) {
        if (r[col] === '' || r[col] == null) return;
        var v = n(r[col]), o = {}; for (var k in r) o[k] = r[k]; o.band = '';
        for (var i = 0; i < bands.length; i++) if (v >= bands[i][0] && v <= bands[i][1]) { o.band = bands[i][2]; o._b = i; break; }
        if (o.band) out.push(o);
      });
      out.sort(function (a, b) { return a._b - b._b; });
      return out;
    }
  };
  function groups(rows, by) {
    var m = {}, order = [];
    for (var i = 0; i < rows.length; i++) { var k = String(rows[i][by]); if (!m[k]) { m[k] = []; order.push(k); } m[k].push(rows[i]); }
    return order.map(function (k) { return { key: k, rows: m[k] }; });
  }
  function fmt(v) { return (typeof v === 'number' ? v : n(v)).toLocaleString('en-GB', { maximumFractionDigits: 2 }); }
  O.fmt = fmt;
  Object.keys(F).forEach(function (k) { O[k] = F[k]; if (typeof window[k] === 'undefined') window[k] = F[k]; });

  /* ---------- drawing ---------- */
  var INK = '#191919', INK2 = '#666666', GRID = '#e7e7e7', AXIS = '#c2c2c2', BLUE = '#257de0';
  /* a colour belongs to a name, so Barcelona is the same colour in every chart */
  var FIXED = { Barcelona: '#257de0', Madrid: '#f47230', Lisbon: '#00b894', Milan: '#f2a600', 'Zürich': '#ee7fac', London: '#008a17' };
  var SLOTS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  O.esc = esc;
  function host(sel, kind) {
    var el = document.querySelector(sel);
    if (!el) {
      el = document.createElement('div'); el.id = sel.replace(/^#/, '');
      var parent = document.getElementById(kind === 'tile' ? 'tiles' : 'charts') || document.body; parent.appendChild(el);
    }
    el.className = kind === 'tile' ? 'tile' : 'card'; el.innerHTML = ''; return el;
  }
  var tip;
  function showTip(html, ev) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'o-tip'; document.body.appendChild(tip); }
    tip.innerHTML = html; tip.style.display = 'block';
    var x = ev.clientX + 14, y = ev.clientY + 14, w = tip.offsetWidth;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - 14;
    tip.style.left = Math.max(4, x) + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { if (tip) tip.style.display = 'none'; }
  function need(o, keys, what) { keys.forEach(function (k) { if (o[k] === undefined) throw new Error(what + ' needs "' + k + '". Add a line  ' + k + ': …  inside the { } of this ' + what + '.'); }); }
  function tableOf(rows, cols, heads) {
    return '<details class="o-tab"><summary>Show the numbers as a table</summary><div class="o-scroll"><table><thead><tr>' + heads.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + cols.map(function (c) { var v = r[c]; return '<td' + (typeof v === 'number' ? ' class="r"' : '') + '>' + esc(typeof v === 'number' ? fmt(v) : v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
  }

  /* a tile: one number with its name */
  O.tile = function (sel, o) {
    need(o, ['label', 'value'], 'tile');
    var el = host(sel, 'tile');
    el.innerHTML = '<div class="t-l">' + esc(o.label) + '</div><div class="t-v">' + esc(typeof o.value === 'number' ? fmt(o.value) : o.value) + (o.unit ? '<span> ' + esc(o.unit) + '</span>' : '') + '</div>' + (o.note ? '<div class="t-n">' + esc(o.note) + '</div>' : '');
  };

  /* a bar chart: one horizontal bar per row {label, value} */
  O.barChart = function (sel, o) {
    need(o, ['title', 'rows'], 'barChart');
    var el = host(sel, 'chart'), rows = o.rows.slice(), unit = o.unit || '';
    if (o.sort === 'value') rows.sort(function (a, b) { return b.value - a.value; });
    if (o.sort === 'label') rows.sort(function (a, b) { return a.label < b.label ? -1 : 1; });
    var head = '<h3>' + esc(o.title) + '</h3>' + (o.note ? '<p class="o-note">' + esc(o.note) + '</p>' : '');
    if (!rows.length) { el.innerHTML = head + '<p class="o-empty">This chart has no rows yet. If the warehouse is not loaded, do page 1 first.</p>'; return; }
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) || 1;
    var lw = Math.min(250, Math.max.apply(null, rows.map(function (r) { return String(r.label).length; })) * 7 + 16), W = 640, bh = 22, gap = 10, top = 6;
    var rpad = Math.max.apply(null, rows.map(function (r) { return (fmt(r.value) + ' ' + unit).length; })) * 7.4 + 14;
    var H = top + rows.length * (bh + gap), pw = W - lw - rpad, s = '';
    rows.forEach(function (r, i) {
      var y = top + i * (bh + gap), w = Math.max(2, r.value / max * pw);
      s += '<text x="' + (lw - 8) + '" y="' + (y + bh / 2 + 4) + '" text-anchor="end" font-size="12.5" fill="' + INK + '">' + esc(r.label) + '</text>' +
        '<rect class="o-bar" data-i="' + i + '" x="' + lw + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + bh + '" rx="4" fill="' + (o.color || BLUE) + '"/>' +
        '<text x="' + (lw + w + 6).toFixed(1) + '" y="' + (y + bh / 2 + 4) + '" font-size="12.5" fill="' + INK + '" style="font-variant-numeric:tabular-nums">' + fmt(r.value) + (unit ? ' ' + esc(unit) : '') + '</text>' +
        '<rect class="o-hit" data-i="' + i + '" x="0" y="' + (y - gap / 2) + '" width="' + W + '" height="' + (bh + gap) + '" fill="transparent"/>';
    });
    s = '<line x1="' + lw + '" y1="0" x2="' + lw + '" y2="' + H + '" stroke="' + AXIS + '"/>' + s;
    el.innerHTML = head + '<div class="o-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.title) + '">' + s + '</svg></div>' +
      tableOf(rows.map(function (r) { return { a: r.label, b: r.value, c: r.detail || '' }; }), rows[0].detail ? ['a', 'b', 'c'] : ['a', 'b'], rows[0].detail ? ['Group', unit || 'Value', 'From'] : ['Group', unit || 'Value']);
    el.querySelectorAll('.o-hit').forEach(function (h) {
      h.addEventListener('mousemove', function (ev) { var r = rows[+h.getAttribute('data-i')]; showTip('<b>' + esc(r.label) + '</b><br>' + fmt(r.value) + (unit ? ' ' + esc(unit) : '') + (r.detail ? '<br><span>' + esc(r.detail) + '</span>' : ''), ev); });
      h.addEventListener('mouseleave', hideTip);
    });
  };

  /* a line chart: series = [{name, points:[{x, y}]}], one line per series */
  O.lineChart = function (sel, o) {
    need(o, ['title', 'series'], 'lineChart');
    var el = host(sel, 'chart'), unit = o.unit || '', ser = o.series.filter(function (s) { return s.points.length; });
    var head = '<h3>' + esc(o.title) + '</h3>' + (o.note ? '<p class="o-note">' + esc(o.note) + '</p>' : '');
    if (!ser.length) { el.innerHTML = head + '<p class="o-empty">This chart has no rows yet. If the warehouse is not loaded, do page 1 first.</p>'; return; }
    var xs = []; ser.forEach(function (s) { s.points.forEach(function (p) { if (xs.indexOf(p.x) < 0) xs.push(p.x); }); }); xs.sort();
    var all = []; ser.forEach(function (s) { s.points.forEach(function (p) { all.push(p.y); }); });
    var max = Math.max.apply(null, all), step = niceStep(max / 4), top = Math.ceil(max / step) * step || 1;
    var W = 640, H = 300, L = 46, Rr = ser.length > 1 && ser.length <= 4 ? 96 : 26, T = 10, B = 28, pw = W - L - Rr, ph = H - T - B;
    function X(i) { return L + (xs.length === 1 ? pw / 2 : i / (xs.length - 1) * pw); }
    function Y(v) { return T + ph - v / top * ph; }
    var s = '';
    for (var g = 0; g <= top + 1e-9; g += step) s += '<line x1="' + L + '" x2="' + (L + pw) + '" y1="' + Y(g) + '" y2="' + Y(g) + '" stroke="' + (g === 0 ? AXIS : GRID) + '"/><text x="' + (L - 6) + '" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="11" fill="' + INK2 + '">' + fmt(F.round(g, 2)) + '</text>';
    var every = Math.ceil(xs.length / 8);
    xs.forEach(function (x, i) { if (i % every === 0 || i === xs.length - 1 && every === 1) s += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="' + INK2 + '">' + esc(shortX(x)) + '</text>'; });
    var used = 0;
    ser.forEach(function (sr, k) {
      sr.color = FIXED[sr.name] || SLOTS[(used++) % SLOTS.length];
      var d = sr.points.map(function (p, i) { return (i ? 'L' : 'M') + X(xs.indexOf(p.x)).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join(' ');
      s += '<path d="' + d + '" fill="none" stroke="' + sr.color + '" stroke-width="2" stroke-linejoin="round"/>';
      if (xs.length <= 14) sr.points.forEach(function (p) { s += '<circle cx="' + X(xs.indexOf(p.x)).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="4" fill="' + sr.color + '" stroke="#fff" stroke-width="2"/>'; });
    });
    if (ser.length > 1 && ser.length <= 4) {
      var ends = ser.map(function (sr) { var p = sr.points[sr.points.length - 1]; return { n: sr.name, y: Y(p.y) }; }).sort(function (a, b) { return a.y - b.y; });
      for (var i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;
      ends.forEach(function (e) { s += '<text x="' + (L + pw + 8) + '" y="' + (e.y + 4) + '" font-size="11.5" fill="' + INK + '">' + esc(e.n) + '</text>'; });
    }
    s += '<line id="xh" x1="0" x2="0" y1="' + T + '" y2="' + (T + ph) + '" stroke="' + AXIS + '" style="display:none"/><rect class="o-over" x="' + L + '" y="' + T + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    var legend = ser.length > 1 ? '<div class="o-leg">' + ser.map(function (sr) { return '<span><i style="background:' + sr.color + '"></i>' + esc(sr.name) + '</span>'; }).join('') + '</div>' : '';
    var trows = xs.map(function (x) { var r = { x: x }; ser.forEach(function (sr, k) { var p = sr.points.filter(function (q) { return q.x === x; })[0]; r['s' + k] = p ? p.y : ''; }); return r; });
    el.innerHTML = head + legend + '<div class="o-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.title) + '">' + s + '</svg></div>' + (unit ? '<p class="o-unit">The vertical axis is in ' + esc(unit === '%' ? 'per cent' : unit) + ' and starts at zero.</p>' : '') +
      tableOf(trows, ['x'].concat(ser.map(function (sr, k) { return 's' + k; })), [''].concat(ser.map(function (sr) { return sr.name; })));
    var over = el.querySelector('.o-over'), xh = el.querySelector('#xh'), svg = el.querySelector('svg');
    over.addEventListener('mousemove', function (ev) {
      var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W, i = Math.max(0, Math.min(xs.length - 1, Math.round((px - L) / (pw || 1) * (xs.length - 1))));
      xh.setAttribute('x1', X(i)); xh.setAttribute('x2', X(i)); xh.style.display = '';
      var rowsT = ser.map(function (sr) { var p = sr.points.filter(function (q) { return q.x === xs[i]; })[0]; return p ? { n: sr.name, c: sr.color, y: p.y } : null; }).filter(Boolean).sort(function (a, b) { return b.y - a.y; });
      showTip('<b>' + esc(xs[i]) + '</b>' + rowsT.map(function (t) { return '<br><i style="background:' + t.c + '"></i>' + esc(t.n) + ': ' + fmt(t.y) + (unit ? ' ' + esc(unit) : ''); }).join(''), ev);
    });
    over.addEventListener('mouseleave', function () { hideTip(); xh.style.display = 'none'; });
  };
  function niceStep(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
  function shortX(x) { var m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(x); if (!m) return x; var mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m[2] - 1]; return m[3] ? (+m[3]) + ' ' + mo : mo; }

  /* a plain table of rows */
  O.tableChart = function (sel, o) {
    need(o, ['title', 'rows'], 'tableChart');
    var el = host(sel, 'chart'), cols = o.columns || (o.rows.length ? Object.keys(o.rows[0]).filter(function (c) { return c[0] !== '_'; }) : []);
    el.innerHTML = '<h3>' + esc(o.title) + '</h3>' + (o.note ? '<p class="o-note">' + esc(o.note) + '</p>' : '') + '<div class="o-scroll"><table><thead><tr>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      o.rows.slice(0, o.limit || 50).map(function (r) { return '<tr>' + cols.map(function (c) { var v = r[c]; return '<td' + (typeof v === 'number' ? ' class="r"' : '') + '>' + esc(typeof v === 'number' ? fmt(v) : v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  ['tile', 'barChart', 'lineChart', 'tableChart'].forEach(function (k) { if (typeof window[k] === 'undefined') window[k] = O[k]; });

  /* the heading of the page: page({title:…, team:…, user:…, decision:…}) */
  O.page = window.page = function (o) {
    function set(id, v) { var e = document.getElementById(id); if (e && v !== undefined) e.textContent = v; }
    set('pTitle', o.title); set('pTeam', o.team); set('pUser', o.user); set('pDecision', o.decision);
    if (o.title) document.title = o.title;
  };

  /* ---------- errors, said in plain words ---------- */
  function explain(msg) {
    if (/is not defined/.test(msg)) return 'A name is misspelled, or a quotation mark is missing around a word. Names are written exactly: barChart, lineChart, rateBy, W.accounts.';
    if (/Unexpected token|Unexpected identifier|missing \)|Unexpected end|Invalid or unexpected/.test(msg)) return 'A comma, a quotation mark, a bracket ) or a brace } is missing or is one too many near that line. Each line inside { } ends with a comma, and every ( [ { must be closed.';
    if (/is not a function/.test(msg)) return 'A function name is misspelled, or brackets ( ) follow something that is not a function.';
    if (/Cannot read prop|undefined/.test(msg)) return 'The code uses a table or a column that does not exist. Check the table name after "W." and the column name in quotation marks.';
    return '';
  }
  O.fail = function (msg, line, file) {
    var box = document.getElementById('o-error');
    if (!box) { box = document.createElement('div'); box.id = 'o-error'; box.className = 'o-error'; (document.querySelector('main') || document.body).prepend(box); }
    box.innerHTML = '<b>The dashboard code stopped' + (line ? ' at line ' + line + (file ? ' of ' + esc(file) : '') : '') + '.</b><br>The browser says: <code>' + esc(msg) + '</code>' + (explain(msg) ? '<br>' + esc(explain(msg)) : '') + '<br>Correct the line in dashboard.js, commit, wait one minute and reload this page. If the page was working before, compare with the last version under <b>History</b> on GitHub.';
  };
  window.addEventListener('error', function (e) { if (e && e.message) O.fail(e.message, e.lineno, (e.filename || '').split('/').pop()); });

  /* ---------- the dashboard runner ---------- */
  var FILES = { churn: 'fact_churn_month', sub: 'fact_subscription_month', dim: 'dim_subscriber', rides: 'fact_ride_day', spend: 'fact_spend_week', tickets: 'fact_ticket', log: 'load_log' };
  O.dashboard = function (fn) {
    var keys = Object.keys(FILES), T = {};
    Promise.all(keys.map(function (k) {
      return fetch('warehouse/' + FILES[k] + '.csv', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }, function () { return ''; }).then(function (t) { T[k] = /^\s*</.test(t) ? [] : numify(O.parseCSV(t || '')); });
    })).then(function () {
      var dim = {}; T.dim.forEach(function (d) { dim[d.subscriber_key] = d; });
      var accounts = T.sub.map(function (s) { var d = dim[s.subscriber_key] || {}, o = {}; for (var k in d) o[k] = d[k]; for (var j in s) o[j] = s[j]; o.promotion = +o.promo_1eur === 1 ? 'Joined with the 1-euro promotion' : 'Joined at the normal price'; return o; });
      var loaded = T.sub.length > 0, st = document.getElementById('o-state');
      if (st) {
        var bad = T.log.filter(function (r) { return r.kind === 'check' && r.result === 'FAIL'; }).length;
        st.className = 'o-state ' + (!loaded ? 'warn' : bad ? 'warn' : 'ok');
        st.innerHTML = !loaded ? '<b>October 2026 is not in the warehouse yet.</b> The charts below show only what the warehouse held before: churn by city from May to September. Open <a href="load.html">page 1, Load the data</a>, load the five files, and put the tables it makes into the <b>warehouse</b> folder of your repository.'
          : bad ? '<b>This warehouse was loaded with ' + bad + ' failing check' + (bad > 1 ? 's' : '') + '.</b> Some figures below are wrong. Open <a href="load.html">page 1</a>, choose a rule for each failing check, and replace the tables in the <b>warehouse</b> folder.'
            : 'The warehouse holds October 2026, and every check of the load passed. <a href="load.html">See how the data was loaded</a>.';
      }
      var sel = document.getElementById('city');
      if (sel && !sel.options.length) {
        var cities = []; T.churn.forEach(function (r) { if (cities.indexOf(r.city) < 0) cities.push(r.city); });
        sel.innerHTML = '<option>All cities</option>' + cities.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
        sel.addEventListener('change', run);
      }
      function run() {
        var c = sel ? sel.value : 'All cities', all = c === 'All cities';
        var W = {
          churn: T.churn,
          accounts: all ? accounts : accounts.filter(function (r) { return r.home_city === c; }),
          paying: (all ? accounts : accounts.filter(function (r) { return r.home_city === c; })).filter(function (r) { return +r.paying === 1; }),
          rides: all ? T.rides : T.rides.filter(function (r) { return r.city === c; }),
          spend: all ? T.spend : T.spend.filter(function (r) { return r.city === c; }),
          tickets: T.tickets, log: T.log, city: c, loaded: loaded
        };
        var old = document.getElementById('o-error'); if (old) old.remove();
        try { fn(W); } catch (e) {
          var m = /dashboard\.js:(\d+)/.exec(e.stack || ''); O.fail(e.message, m ? m[1] : '', 'dashboard.js');
        }
      }
      run();
    });
  };
})();
