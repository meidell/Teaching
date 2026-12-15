/* Séance 11 — builds the PowerPoint (the transcript in the speaker notes) and the
   reading transcript (HTML) from part0 … part4.
   node build.js <outdir>
   needs pptxgenjs: NODE_PATH=<folder with node_modules> node build.js out */
const fs = require('fs'), path = require('path');
const pptxgen = require('pptxgenjs');
const OUT = path.resolve(process.argv[2] || 'out');
fs.mkdirSync(OUT, { recursive: true });

const PARTS = [
  ['part0', 'Ouverture'],
  ['partA', 'Partie 1 · Cas particuliers'],
  ['partB', 'Partie 2 · Évaluation'],
  ['partC', 'Partie 3 · Comptes consolidés'],
  ['part4', 'Conclusion']
];
const SLIDES = [];
for (const [f, sect] of PARTS) {
  const p = path.join(__dirname, f + '.js');
  if (!fs.existsSync(p)) { console.warn('missing ' + f); continue; }
  require(p).forEach(s => SLIDES.push(Object.assign({ part: f, sect }, s)));
}

const THEME = {
  name: 'FL III Kalaidos',
  headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: {
    dk1: '1E2A30', lt1: 'FFFFFF', dk2: '0B4F58', lt2: 'E7F1F2',
    accent1: '007A87', accent2: '0096C7', accent3: 'C1D8DB', accent4: 'D9822B',
    accent5: '5B6770', accent6: 'B23A48', hlink: '007A87', folHlink: '5B6770'
  }
};
const HEX = THEME.colors;
const COURSE = 'Financial Leadership III · Séance 11 · Résumé du cours';
const PAUSE_LINE = 'Mettez la vidéo en pause et faites l’exercice seul·e, avec vos documents.';

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 × 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Financial Leadership III · Séance 11 · Résumé du cours';
pres.author = 'Jan Erik Meidell';
pres.subject = 'Vidéo de révision pour l’examen du 25 janvier 2027';
const C = pres.SchemeColor;
const W = 13.333, M = 0.6, CW = W - 2 * M;

/* ---------- layouts ---------- */
const footer = dark => [
  { text: { text: COURSE, options: { x: M, y: 7.02, w: 9, h: 0.3, fontSize: 11, color: dark ? C.background2 : C.accent5, margin: 0 } } }
];
const slideNum = dark => ({ x: W - M - 1, y: 7.02, w: 1, h: 0.3, fontSize: 11, color: dark ? C.background2 : C.accent5, align: 'right' });

pres.defineSlideMaster({
  title: 'S11 Titre', background: { color: HEX.dk2 },
  objects: [
    { placeholder: { options: { name: 'sec', type: 'body', x: M, y: 1.7, w: CW, h: 0.5, fontSize: 20, bold: true, color: C.accent3, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 2.3, w: CW, h: 2.3, fontSize: 44, bold: true, align: 'left', color: C.background1, valign: 'top', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'sub', type: 'body', x: M, y: 4.8, w: CW, h: 1.4, fontSize: 22, color: C.background2, valign: 'top', margin: 0 }, text: '' } },
    ...footer(true)
  ],
  slideNumber: slideNum(true)
});
pres.defineSlideMaster({
  title: 'S11 Partie', background: { color: HEX.accent1 },
  objects: [
    { placeholder: { options: { name: 'sec', type: 'body', x: M, y: 1.9, w: CW, h: 0.5, fontSize: 20, bold: true, color: C.background2, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 2.5, w: CW, h: 1.8, fontSize: 48, bold: true, align: 'left', color: C.background1, valign: 'top', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'sub', type: 'body', x: M, y: 4.5, w: CW, h: 1.5, fontSize: 22, color: C.background1, valign: 'top', margin: 0 }, text: '' } },
    ...footer(true)
  ],
  slideNumber: slideNum(true)
});
pres.defineSlideMaster({
  title: 'S11 Contenu', background: { color: HEX.lt1 },
  objects: [
    { placeholder: { options: { name: 'sec', type: 'body', x: M, y: 0.35, w: CW, h: 0.35, fontSize: 14, bold: true, color: C.accent1, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.7, w: CW, h: 0.95, fontSize: 28, bold: true, color: C.text2, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    ...footer(false)
  ],
  slideNumber: slideNum(false)
});
pres.defineSlideMaster({
  title: 'S11 Exercice', background: { color: HEX.lt2 },
  objects: [
    { placeholder: { options: { name: 'sec', type: 'body', x: M, y: 0.35, w: CW, h: 0.35, fontSize: 14, bold: true, color: C.accent4, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.7, w: CW, h: 0.95, fontSize: 28, bold: true, color: C.text2, valign: 'top', align: 'left', margin: 0 }, text: '' } },
    ...footer(false)
  ],
  slideNumber: slideNum(false)
});

/* ---------- text helpers ---------- */
// rough Calibri metrics: average glyph ≈ 0.5 em; line height 1.2 em
function lines(text, w, pt) {
  const per = Math.max(1, Math.floor(w / (pt / 72 * 0.44)));
  return String(text).replace(/\*\*/g, '').split('\n').reduce((n, para) => {
    const words = para.split(/\s+/); let l = 1, c = 0;
    for (const wd of words) { if (c && c + 1 + wd.length > per) { l++; c = wd.length; } else c += (c ? 1 : 0) + wd.length; }
    return n + l;
  }, 0);
}
function fit(texts, w, h, max, min, gap = 0) {
  texts = [].concat(texts);
  for (let pt = max; pt > min; pt -= 1) {
    const hh = texts.reduce((s, t) => s + lines(t, w - 0.1, pt) * pt * 1.25 / 72, 0) + gap * (texts.length - 1);
    if (hh <= h - 0.1) return pt;
  }
  return min;
}
// "**x**" → runs
function runs(t, base = {}) {
  const out = [];
  String(t).split(/(\*\*[^*]+\*\*)/).forEach(p => {
    if (!p) return;
    const b = /^\*\*.*\*\*$/.test(p);
    out.push({ text: b ? p.slice(2, -2) : p, options: Object.assign({}, base, b ? { bold: true } : {}) });
  });
  return out.length ? out : [{ text: '', options: base }];
}
const plain = t => String(t).replace(/\*\*/g, '');
const head = t => plain(t).replace(/^\d+\s*·\s*/, '');
let objN = 0;
const nm = k => `${k}-${++objN}`;
function box(slide, text, o) {
  slide.addText(Array.isArray(text) ? text : runs(text), Object.assign({ isTextBox: true, margin: 0.05, valign: 'top', color: C.text1, objectName: nm('texte') }, o));
}
function circle(slide, x, y, d, label, fill) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill || C.accent1 }, line: { color: fill || C.accent1 }, objectName: nm('pastille') });
  slide.addText(String(label), { x, y, w: d, h: d, align: 'center', valign: 'middle', fontSize: Math.round(d * 30), bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: nm('numéro') });
}
function card(slide, x, y, w, h, fill) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || C.background2 }, line: { color: fill || C.background2 }, objectName: nm('carte') });
}

const TOP = 1.8, BOT = 6.8, AH = BOT - TOP;

/* ---------- table (shared by table / entries / exercise data) ---------- */
function table(slide, head, rows, x, y, w, h, opts = {}) {
  const ncol = head.length;
  const widths = opts.colW || (() => {
    const lens = head.map((hd, i) => Math.max(plain(hd).length, ...rows.map(r => plain(r[i] || '').length), 4));
    const sum = lens.reduce((a, b) => a + b, 0);
    return lens.map((l, i) => Math.max(0.9, plain(head[i]).length * 0.15 + 0.3, w * l / sum));
  })();
  const k = w / widths.reduce((a, b) => a + b, 0);
  const cw = widths.map(v => v * k);
  // per-cell estimate uses the same glyph factor as lines()
  // font: rows must fit h
  let pt = opts.max || 22;
  for (; pt > (opts.min || 15); pt--) {
    const rh = [head, ...rows].map(r => Math.max(...r.map((c, i) => lines(plain(c || ''), cw[i] - 0.16, pt))) * pt * 1.25 / 72 + 0.14);
    if (rh.reduce((a, b) => a + b, 0) <= h) break;
  }
  const num = i => opts.numCols ? opts.numCols.includes(i) : false;
  const hdr = head.map((hd, i) => ({ text: plain(hd), options: { bold: true, color: C.background1, fill: { color: C.accent1 }, align: num(i) ? 'right' : 'left' } }));
  const body = rows.map((r, ri) => r.map((c, i) => ({
    text: runs(c || ''), options: { fill: { color: ri % 2 ? C.background2 : C.background1 }, align: num(i) ? 'right' : 'left', bold: /^\s*(=|Total|Résultat)/.test(plain(c || '')) ? true : undefined }
  })));
  slide.addTable([hdr, ...body], {
    x, y, w, colW: cw, fontSize: pt, fontFace: THEME.bodyFontFace, color: C.text1, valign: 'middle',
    border: { type: 'solid', pt: 0.75, color: HEX.accent3 }, margin: [0.05, 0.08, 0.05, 0.08], objectName: nm('tableau')
  });
  const rh = [head, ...rows].map(r => Math.max(...r.map((c, i) => lines(plain(c || ''), cw[i] - 0.16, pt))) * pt * 1.25 / 72 + 0.14);
  return rh.reduce((a, b) => a + b, 0);
}
const isNum = s => /^[\s−\-+()=]*[\d’'.,\s%]+(\s*(%|KCHF|CHF|pts|ans))?\s*$/.test(plain(s));
function numCols(head, rows) { return head.map((_, i) => i).filter(i => i > 0 && rows.every(r => !r[i] || isNum(r[i]))); }

/* ---------- renderers ---------- */
const R = {
  title(sl, s) { fill(sl, s); },
  divider(sl, s) { fill(sl, s); },
  pause(sl, s) {
    fill(sl, s);
  },
  points(sl, s) {
    const n = s.points.length, gap = 0.25;
    if (n <= 3) { // rows: head above text, full width
      const rh = (AH - gap * (n - 1)) / n;
      const pt = fit(s.points.map(p => p[1]).reduce((a, b) => a.length > b.length ? a : b), CW - 1.4, rh - 0.55, 24, 17);
      s.points.forEach((p, i) => {
        const y = TOP + i * (rh + gap);
        card(sl, M, y, CW, rh);
        circle(sl, M + 0.25, y + 0.25, 0.6, i + 1);
        box(sl, [{ text: head(p[0]), options: { bold: true, color: C.text2, fontSize: pt + 2, breakLine: true } }, ...runs(p[1])],
          { x: M + 1.1, y: y + 0.15, w: CW - 1.3, h: rh - 0.3, valign: 'middle', fontSize: pt });
      });
    } else { // grid of cards: 2 × 2, or 3 + 2
      const cols = n === 4 ? 2 : 3, rowsN = Math.ceil(n / cols);
      const cw = (CW - gap * (cols - 1)) / cols, rh = (AH - gap * (rowsN - 1)) / rowsN;
      const pt = fit(s.points.map(p => p[1]).reduce((a, b) => a.length > b.length ? a : b), cw - 0.5, rh - 1.05, 22, 15);
      s.points.forEach((p, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const inRow = r === rowsN - 1 ? n - r * cols : cols;
        const x0 = M + (CW - (inRow * cw + (inRow - 1) * gap)) / 2;
        const x = x0 + c * (cw + gap), y = TOP + r * (rh + gap);
        card(sl, x, y, cw, rh);
        circle(sl, x + 0.22, y + 0.2, 0.55, i + 1);
        box(sl, head(p[0]), { x: x + 0.9, y: y + 0.12, w: cw - 1.05, h: 0.75, valign: 'middle', fontSize: 19, bold: true, color: C.text2 });
        box(sl, p[1], { x: x + 0.25, y: y + 0.95, w: cw - 0.5, h: rh - 1.05, fontSize: pt });
      });
    }
  },
  steps(sl, s) {
    const n = s.steps.length, gap = 0.25;
    if (n <= 4) {
      const cw = (CW - gap * (n - 1)) / n;
      const pt = fit(s.steps.map(p => p[1]).reduce((a, b) => a.length > b.length ? a : b), cw - 0.4, AH - 1.9, 24, 16);
      s.steps.forEach((p, i) => {
        const x = M + i * (cw + gap);
        card(sl, x, TOP, cw, AH);
        circle(sl, x + 0.25, TOP + 0.25, 0.65, i + 1);
        box(sl, head(p[0]), { x: x + 0.2, y: TOP + 1.05, w: cw - 0.4, h: 0.85, fontSize: 20, bold: true, color: C.text2, valign: 'top' });
        box(sl, p[1], { x: x + 0.2, y: TOP + 1.9, w: cw - 0.4, h: AH - 2.0, fontSize: pt });
      });
    } else { // 5–6 steps: two columns of rows
      const cols = 2, per = Math.ceil(n / cols), cw = (CW - gap) / cols, rh = (AH - gap * (per - 1)) / per;
      const pt = fit(s.steps.map(p => p[0] + ' ' + p[1]).reduce((a, b) => a.length > b.length ? a : b), cw - 1.2, rh - 0.1, 22, 16);
      s.steps.forEach((p, i) => {
        const c = Math.floor(i / per), r = i % per, x = M + c * (cw + gap), y = TOP + r * (rh + gap);
        card(sl, x, y, cw, rh);
        circle(sl, x + 0.2, y + (rh - 0.55) / 2, 0.55, i + 1);
        box(sl, [{ text: head(p[0]), options: { bold: true, color: C.text2, breakLine: true } }, ...runs(p[1])],
          { x: x + 0.95, y, w: cw - 1.1, h: rh, valign: 'middle', fontSize: pt });
      });
    }
  },
  compare(sl, s) {
    const gap = 0.35, cw = (CW - gap) / 2;
    const pt = fit(s.left.items.join('').length > s.right.items.join('').length ? s.left.items : s.right.items, cw - 0.8, AH - 1.15, 24, 16, 8 / 72);
    [s.left, s.right].forEach((side, k) => {
      const x = M + k * (cw + gap);
      card(sl, x, TOP, cw, AH);
      sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: TOP, w: cw, h: 0.8, rectRadius: 0.08, fill: { color: k ? C.accent2 : C.accent1 }, line: { color: k ? C.accent2 : C.accent1 }, objectName: nm('entête') });
      box(sl, side.h, { x: x + 0.25, y: TOP, w: cw - 0.5, h: 0.8, valign: 'middle', fontSize: 21, bold: true, color: C.background1 });
      const items = [];
      side.items.forEach((t, i) => runs(t).forEach((r, j, a) => items.push({ text: r.text, options: Object.assign({}, r.options, j === 0 ? { bullet: true } : {}, j === a.length - 1 && i < side.items.length - 1 ? { breakLine: true } : {}) })));
      box(sl, items, { x: x + 0.25, y: TOP + 1.0, w: cw - 0.5, h: AH - 1.1, fontSize: pt, paraSpaceAfter: 8 });
    });
  },
  formula(sl, s) {
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: TOP, w: CW, h: 1.05, rectRadius: 0.08, fill: { color: C.text2 }, line: { color: C.text2 }, objectName: nm('formule') });
    box(sl, s.formula, { x: M + 0.3, y: TOP, w: CW - 0.6, h: 1.05, valign: 'middle', align: 'center', fontSize: fit(s.formula, CW - 0.6, 1.0, 30, 20), bold: true, color: C.background1 });
    let y = TOP + 1.3;
    const exH = s.example ? 1.05 : 0;
    const lh = BOT - y - (exH ? exH + 0.25 : 0);
    if (s.lines && s.lines.length) {
      const n = s.lines.length, rh = lh / n;
      const pt = fit(s.lines.map(l => l[1]).reduce((a, b) => a.length > b.length ? a : b), CW - 3.4, rh, 22, 16);
      s.lines.forEach((l, i) => {
        box(sl, l[0], { x: M, y: y + i * rh, w: 3.0, h: rh, valign: 'middle', fontSize: Math.min(pt + 1, 22), bold: true, color: C.accent1 });
        box(sl, l[1], { x: M + 3.2, y: y + i * rh, w: CW - 3.2, h: rh, valign: 'middle', fontSize: pt });
      });
    }
    if (s.example) {
      const ey = BOT - exH;
      card(sl, M, ey, CW, exH);
      box(sl, [{ text: 'Exemple · ', options: { bold: true, color: C.accent1 } }, ...runs(s.example)], { x: M + 0.25, y: ey, w: CW - 0.5, h: exH, valign: 'middle', fontSize: fit('Exemple · ' + s.example, CW - 0.5, exH, 22, 16) });
    }
  },
  table(sl, s) {
    const noteH = s.note ? 0.8 : 0;
    const h = table(sl, s.head, s.rows, M, TOP, CW, AH - noteH - 0.15, { numCols: numCols(s.head, s.rows) });
    if (s.note) box(sl, s.note, { x: M, y: Math.min(TOP + h + 0.2, BOT - noteH), w: CW, h: noteH, fontSize: fit(s.note, CW, noteH, 18, 14), italic: true, color: C.accent5 });
  },
  entries(sl, s) {
    const noteH = s.note ? 0.8 : 0;
    const rows = s.rows.map(r => [r[0], r[1], r[2], r[3] || '']);
    const h = table(sl, ['Débit', 'Crédit', 'Montant', 'Libellé'], rows, M, TOP, CW, AH - noteH - 0.15, { numCols: rows.every(r => isNum(r[2])) ? [2] : [] });
    if (s.note) box(sl, s.note, { x: M, y: Math.min(TOP + h + 0.2, BOT - noteH), w: CW, h: noteH, fontSize: fit(s.note, CW, noteH, 18, 14), italic: true, color: C.accent5 });
  },
  stats(sl, s) {
    const n = s.stats.length, gap = 0.3, cw = (CW - gap * (n - 1)) / n, h = 3.4, y = TOP + 0.4;
    s.stats.forEach((p, i) => {
      const x = M + i * (cw + gap);
      card(sl, x, y, cw, h);
      box(sl, p[0], { x: x + 0.2, y: y + 0.3, w: cw - 0.4, h: 1.3, align: 'center', valign: 'middle', fontSize: fit(p[0], cw - 0.4, 1.3, 60, 32), bold: true, color: C.accent1 });
      box(sl, p[1], { x: x + 0.25, y: y + 1.75, w: cw - 0.5, h: h - 1.9, align: 'center', fontSize: fit(p[1], cw - 0.5, h - 1.9, 24, 16) });
    });
  },
  exercise(sl, s) {
    let y = TOP - 0.1;
    if (s.intro) {
      const ih = lines(s.intro, CW, 17) * 17 * 1.2 / 72 + 0.1;
      box(sl, s.intro, { x: M, y, w: CW, h: ih, fontSize: 17 });
      y += ih + 0.12;
    }
    const bandH = 0.5, bot = BOT + 0.1 - bandH - 0.12, gap = 0.3;
    const lw = CW * 0.53, rw = CW - lw - gap, H = bot - y;
    if (s.data) table(sl, s.data.head, s.data.rows, M, y, lw, H, { numCols: numCols(s.data.head, s.data.rows), max: 19, min: 13 });
    else {
      card(sl, M, y, lw, H, C.background1);
      const pt = fit(s.facts, lw - 0.75, H - 0.3, 19, 12, 4 / 72);
      const items = [];
      s.facts.forEach((t, i) => runs(t).forEach((r, j, a) => items.push({ text: r.text, options: Object.assign({}, r.options, j === 0 ? { bullet: true } : {}, j === a.length - 1 && i < s.facts.length - 1 ? { breakLine: true } : {}) })));
      box(sl, items, { x: M + 0.15, y: y + 0.12, w: lw - 0.3, h: H - 0.2, fontSize: pt, paraSpaceAfter: 4 });
    }
    const rx = M + lw + gap;
    card(sl, rx, y, rw, H, C.background1);
    box(sl, 'À calculer', { x: rx + 0.2, y: y + 0.08, w: rw - 0.4, h: 0.4, fontSize: 18, bold: true, color: C.accent4 });
    const pt = fit(s.tasks.map(t => '00. ' + t), rw - 0.45, H - 0.6, 19, 12, 4 / 72);
    const items = [];
    s.tasks.map((t, i) => /^\s*\d/.test(t) ? t : `${i + 1}. ${t}`).forEach((t, i) => runs(t).forEach((r, j, a) => items.push({ text: r.text, options: Object.assign({}, r.options, j === a.length - 1 && i < s.tasks.length - 1 ? { breakLine: true } : {}) })));
    box(sl, items, { x: rx + 0.2, y: y + 0.5, w: rw - 0.4, h: H - 0.55, fontSize: pt, paraSpaceAfter: 4 });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: bot + 0.12, w: CW, h: bandH, rectRadius: 0.08, fill: { color: C.accent4 }, line: { color: C.accent4 }, objectName: nm('consigne') });
    box(sl, '⏸  ' + PAUSE_LINE, { x: M + 0.2, y: bot + 0.12, w: CW - 0.4, h: bandH, valign: 'middle', fontSize: 18, bold: true, color: C.background1 });
  }
};
function fill(sl, s) {
  sl.addText(plain(s.sec || ''), { placeholder: 'sec' });
  sl.addText(plain(s.title), { placeholder: 'title', fontSize: fit(s.title, CW, s.type === 'divider' ? 1.8 : 2.3, s.type === 'divider' ? 48 : 44, 32) });
  if (s.sub) sl.addText(plain(s.sub), { placeholder: 'sub' });
}

/* ---------- build ---------- */
let lastSect = null;
SLIDES.forEach((s, i) => {
  if (s.sect !== lastSect) { pres.addSection({ title: s.sect }); lastSect = s.sect; }
  const master = s.type === 'title' || s.type === 'pause' ? 'S11 Titre' : s.type === 'divider' ? 'S11 Partie' : s.type === 'exercise' ? 'S11 Exercice' : 'S11 Contenu';
  const sl = pres.addSlide({ masterName: master, sectionTitle: s.sect });
  if (R[s.type] && !['title', 'divider', 'pause'].includes(s.type)) {
    sl.addText(plain(s.sec || ''), { placeholder: 'sec' });
    sl.addText(plain(s.title), { placeholder: 'title', fontSize: fit(s.title, CW, 0.95, 28, 22) });
  }
  R[s.type](sl, s);
  let notes = s.say.trim();
  if (s.cue) notes += '\n\n[Repère, à ne pas lire] ' + s.cue;
  sl.addNotes(notes);
  s.n = i + 1;
});

/* ---------- transcript ---------- */
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = t => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const words = t => t.split(/\s+/).filter(Boolean).length;
function htab(head, rows) {
  return `<table><tr>${head.map(h => `<th>${md(h)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${md(c || '')}</td>`).join('')}</tr>`).join('')}</table>`;
}
function onScreen(s) {
  switch (s.type) {
    case 'table': return htab(s.head, s.rows) + (s.note ? `<p class="nt">${md(s.note)}</p>` : '');
    case 'entries': return htab(['Débit', 'Crédit', 'Montant', 'Libellé'], s.rows.map(r => [r[0], r[1], r[2], r[3] || ''])) + (s.note ? `<p class="nt">${md(s.note)}</p>` : '');
    case 'formula': return `<p class="fx">${md(s.formula)}</p>` + (s.example ? `<p class="nt">Exemple : ${md(s.example)}</p>` : '');
    case 'exercise': return (s.data ? htab(s.data.head, s.data.rows) : `<ul>${s.facts.map(f => `<li>${md(f)}</li>`).join('')}</ul>`) + `<ol class="tk">${s.tasks.map(t => `<li>${md(t)}</li>`).join('')}</ol>`;
    default: return '';
  }
}
let totW = 0; const partW = {};
SLIDES.forEach(s => { const w = words(s.say); totW += w; partW[s.sect] = (partW[s.sect] || 0) + w; });
let html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>FL III · Séance 11 · Transcript</title>
<style>
@page{size:A4;margin:16mm 16mm 18mm}
body{font:12.5pt/1.55 Calibri,"Segoe UI",Helvetica,Arial,sans-serif;color:#1E2A30;max-width:780px;margin:24px auto;padding:0 16px}
h1{color:#0B4F58;font-size:22pt;margin:0 0 4px}h2{color:#007A87;font-size:16pt;margin:28px 0 6px;break-after:avoid}
.lead{color:#5B6770}
table{border-collapse:collapse;margin:8px 0;font-size:10.5pt;width:100%}td,th{border:1px solid #C1D8DB;padding:3px 6px;text-align:left;vertical-align:top}th{background:#E7F1F2}
.sl{margin:18px 0 0;padding-top:10px;border-top:1px solid #C1D8DB}
.hd{font-size:10.5pt;color:#007A87;font-weight:700;text-transform:uppercase;letter-spacing:.03em}
.ti{font-weight:700;font-size:14pt;color:#0B4F58;margin:2px 0 6px;break-after:avoid}
.scr{background:#F4F8F8;border:1px solid #DCE8E9;border-radius:6px;padding:6px 10px;margin:6px 0;font-size:10.5pt}
.scr .lb{font-size:9pt;color:#5B6770;font-weight:700}
.fx{font-weight:700}.nt{color:#5B6770;font-size:10pt;margin:4px 0}
.cue{background:#FDF1E4;border-left:0;border-radius:6px;padding:6px 10px;font-size:10.5pt;color:#7A4A12;margin:6px 0}
.say p{margin:0 0 9px}
.toc td{border:0;border-bottom:1px solid #E7F1F2}
.br{background:#E7F1F2;border-radius:6px;padding:8px 12px;margin:10px 0;font-weight:700;color:#0B4F58}
</style></head><body>
<h1>Financial Leadership III · Séance 11 · Résumé du cours</h1>
<p class="lead">Transcript à lire pour l’enregistrement · ${SLIDES.length} diapositives · ${totW.toLocaleString('fr-CH')} mots ≈ ${Math.round(totW / 135)} minutes de parole à 135 mots par minute. Le même texte est dans les notes de chaque diapositive du fichier PowerPoint (mode Présentateur ou « Enregistrer » → notes).</p>
<table class="toc"><tr><th>Partie</th><th>Diapositives</th><th>Mots</th><th>Parole</th></tr>
${PARTS.filter(p => partW[p[1]]).map(([f, sect]) => { const ss = SLIDES.filter(s => s.sect === sect); return `<tr><td>${esc(sect)}</td><td>${ss[0].n}–${ss[ss.length - 1].n}</td><td>${partW[sect]}</td><td>≈ ${Math.round(partW[sect] / 135)} min</td></tr>`; }).join('')}
</table>
<p class="lead">Les exercices et les pauses ne sont pas comptés : les étudiants arrêtent la vidéo à ces diapositives. À l’enregistrement, il suffit de dire la consigne et de passer à la correction.</p>`;
let cur = null;
SLIDES.forEach(s => {
  if (s.sect !== cur) { html += `<h2>${esc(s.sect)}</h2>`; cur = s.sect; }
  const scr = onScreen(s);
  html += `<div class="sl"><div class="hd">Diapositive ${s.n} · ${esc(plain(s.sec || ''))}</div><div class="ti">${md(s.title)}</div>`;
  if (scr) html += `<div class="scr"><div class="lb">À l’écran</div>${scr}</div>`;
  html += `<div class="say">${s.say.trim().split(/\n\s*\n/).map(p => `<p>${md(p.trim())}</p>`).join('')}</div>`;
  if (s.cue) html += `<div class="cue">Repère : ${md(s.cue)}</div>`;
  if (s.type === 'exercise') html += `<div class="br">Ici les étudiants arrêtent la vidéo. Vous passez directement à la correction.</div>`;
  html += `</div>`;
});
html += `</body></html>`;
fs.writeFileSync(path.join(OUT, 'seance11-transcript.html'), html);

pres.writeFile({ fileName: path.join(OUT, 'FL3-seance11.pptx') }).then(async f => {
  // the pptx skill's apply_theme.js writes THEME's colours into the deck's theme part;
  // without it PowerPoint shows its stock palette for the scheme colours
  if (process.env.SKILL) { const { applyTheme } = require(process.env.SKILL + '/scripts/apply_theme.js'); await applyTheme(f, THEME); }
  else console.warn('SKILL not set: theme colours not applied');
  console.log(`${SLIDES.length} slides, ${totW} words ≈ ${Math.round(totW / 135)} min → ${f}`);
});
