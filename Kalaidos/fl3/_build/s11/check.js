/* Validates the parts of the séance 11 deck against SPEC.md.
   node check.js [partA] … (default: every part file present) */
const fs = require('fs'), path = require('path');
const FORB = JSON.parse(fs.readFileSync(path.join(__dirname, 'forbidden.json'), 'utf8'));
const ALL = ['part0', 'partA', 'partB', 'partC', 'part4'];
const want = process.argv.slice(2).length ? process.argv.slice(2) : ALL.filter(p => fs.existsSync(path.join(__dirname, p + '.js')));
const LIM = {
  points: s => arr(s.points, 2, 5) && s.points.every(p => len(p[0], 40) && len(p[1], 170)),
  steps: s => arr(s.steps, 3, 6) && s.steps.every(p => len(p[0], 30) && len(p[1], 110)),
  compare: s => ['left', 'right'].every(k => s[k] && s[k].h && arr(s[k].items, 2, 5) && s[k].items.every(t => len(t, 110))),
  formula: s => len(s.formula, 70) && arr(s.lines || [], 0, 5) && len(s.example || '', 200),
  table: s => tab(s) && len(s.note || '', 200),
  entries: s => arr(s.rows, 1, 8) && s.rows.every(r => r.length >= 3 && len(r[0], 32) && len(r[1], 32) && len(r[3] || '', 60)) && len(s.note || '', 200),
  stats: s => arr(s.stats, 2, 4) && s.stats.every(p => len(p[0], 10) && len(p[1], 60)),
  exercise: s => len(s.intro || '', 220) && (s.data ? tab(s.data) : arr(s.facts, 1, 6) && s.facts.every(f => len(f, 110))) && arr(s.tasks, 3, 6) && s.tasks.every(t => len(t, 120)),
  title: () => true, divider: () => true, pause: () => true
};
let errs = [], why = [];
function len(t, n) { if (String(t).replace(/\*\*/g, '').length > n) { why.push(`"${String(t).slice(0, 50)}…" > ${n}`); return false; } return true; }
function arr(a, lo, hi) { if (!Array.isArray(a) || a.length < lo || a.length > hi) { why.push(`array of ${a ? a.length : 'none'} not in ${lo}–${hi}`); return false; } return true; }
function tab(t) { return t.head && t.head.length <= 5 && arr(t.rows, 1, 8) && t.rows.every(r => r.length === t.head.length && r.every(c => len(c, 45))); }
let total = 0, slides = 0;
for (const p of want) {
  const S = require(path.join(__dirname, p + '.js'));
  let w = 0;
  S.forEach((s, i) => {
    why = [];
    const at = `${p} #${i + 1} (${s.type}: ${String(s.title || '').slice(0, 40)})`;
    if (!LIM[s.type]) errs.push(at + ': unknown type');
    else if (!LIM[s.type](s)) errs.push(at + ': ' + why.join('; '));
    if (!s.title || s.title.length > 90) errs.push(at + ': title missing or > 90');
    if (/\.\s*$/.test(s.title || '')) errs.push(at + ': title ends with a period');
    if (!s.say || s.say.length < 40) errs.push(at + ': say missing');
    const blob = JSON.stringify(s);
    FORB.forEach(f => { if (blob.includes(f)) errs.push(at + ': forbidden name ' + f); });
    if (/\b\d+\s*min(utes)?\b/.test(JSON.stringify([s.title, s.sub, s.points, s.steps, s.tasks, s.intro, s.facts]).replace(/120\s*min(utes)?/g, ""))) errs.push(at + ': a minute count on the slide');
    w += (s.say || '').split(/\s+/).filter(Boolean).length;
  });
  total += w; slides += S.length;
  console.log(`${p}: ${S.length} slides, ${w} words, ≈ ${(w / 135).toFixed(0)} min`);
}
console.log(`TOTAL ${slides} slides, ${total} words, ≈ ${(total / 135).toFixed(0)} min of speech`);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); } else console.log('OK');
