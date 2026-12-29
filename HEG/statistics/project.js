/* =====================================================================
   HEG · Applied Statistics — the individual project (the pizzeria file).

   One file for two places:
     StatsProject.card(el)   the card on the course home page: how many of
                             the project boxes this student has filled,
                             whether the project is handed in, and the
                             steps to finish it.
     StatsProject.page(el)   project.html: every box of the ten weeks on
                             one page, editable, with the hand-in button.

   The boxes are the workshop fields of the week pages (data-work). Which
   boxes belong to the project is read from /courses.json → project, the
   same list the dashboard reads, so the two cannot drift.

   Storage, all under the student's own node (the `$sid` rule, no new
   rules block):
     <ns>/<sid>/work/<field>      {v, label, mod, ts}   as the week pages write it
     <ns>/<sid>/handin/project    {ts, n, filled, of, v:{<field>: text}}
                                  the COPY that is marked; handing in again
                                  replaces it, until the due date.
   On each device an answer is also kept in localStorage `stats_work_<id>`
   (the week pages' key) and `stats_workts_<id>` (when this file last
   changed it), so the newer of device and database wins.
   ===================================================================== */
window.StatsProject = (function () {
  var COURSE = 'statistics', K = 'stats', NS = 'statistics';
  var DB = (window.CourseConfig && CourseConfig.DB) || 'https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app';
  var PROJ = null, REMOTE = null, HANDIN = null, LOADED = false;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function auth() { try { var a = JSON.parse(ls(K + '_auth') || 'null'); return a && a.sid ? a : null; } catch (e) { return null; } }
  function trial() { try { return !!(window.CourseConfig && CourseConfig.trial && CourseConfig.trial()); } catch (e) { return false; } }
  function instructor() {
    try { return !!JSON.parse(ls('jem_fb_session') || 'null') && ls('jem_view') !== 'student'; } catch (e) { return false; }
  }
  function url(path) { return DB + '/' + NS + '/' + path + '.json'; }
  function val(id) { var v = ls(K + '_work_' + id); return v == null ? '' : v; }
  function filled(id) { return val(id).replace(/\s+/g, '') !== ''; }
  function fields() { var out = []; (PROJ ? PROJ.sections : []).forEach(function (s) { (s.fields || []).forEach(function (f) { out.push({ id: f.id, label: f.label, sec: s }); }); }); return out; }
  function counts() {
    var per = (PROJ ? PROJ.sections : []).map(function (s) {
      var n = 0; (s.fields || []).forEach(function (f) { if (filled(f.id)) n++; });
      return { sec: s, filled: n, total: (s.fields || []).length };
    });
    var f = 0, t = 0; per.forEach(function (c) { f += c.filled; t += c.total; });
    return { per: per, filled: f, total: t };
  }
  function due() { var d = PROJ && PROJ.handin && PROJ.handin.due; if (!d) return null; var t = Date.parse(d); return isNaN(t) ? null : t; }
  function fmt(ts) {
    try {
      return new Date(ts).toLocaleString('en-GB', { timeZone: 'Europe/Zurich', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date(ts).toString(); }
  }
  function closed() { var d = due(); return d != null && Date.now() > d; }

  /* ---- read the registry, then this student's answers and hand-in ---- */
  function loadDef() {
    if (PROJ) return Promise.resolve(PROJ);
    return fetch('/courses.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) {
      (j.courses || []).forEach(function (c) { if (c.id === COURSE) PROJ = c.project || null; });
      return PROJ;
    });
  }
  function loadMine() {
    var a = auth(); if (!a) return Promise.resolve(false);
    return Promise.all([
      fetch(url(encodeURIComponent(a.sid) + '/work')).then(function (r) { return r.ok ? r.json() : null; }),
      fetch(url(encodeURIComponent(a.sid) + '/handin/project')).then(function (r) { return r.ok ? r.json() : null; })
    ]).then(function (x) {
      REMOTE = x[0] || {}; HANDIN = x[1] || null; LOADED = true;
      fields().forEach(function (f) {
        var it = REMOTE[f.id], lv = ls(K + '_work_' + f.id), lt = +(ls(K + '_workts_' + f.id) || 0);
        if (it && it.v != null && String(it.v) !== '') {
          /* the database wins unless this device changed the box later */
          if (lv == null || lv === '' || (lv !== String(it.v) && (it.ts || 0) >= lt)) lset(K + '_work_' + f.id, String(it.v));
        } else if (lv != null && lv.replace(/\s+/g, '') !== '') {
          /* written on this device before sign-in: send it now */
          save(f, lv);
        }
      });
      return true;
    }).catch(function () { return false; });
  }
  function modOf(f) { return 'w' + f.sec.id; }
  function save(f, v) {
    var a = auth(); if (!a) return Promise.resolve(false);
    var ts = Date.now(); lset(K + '_workts_' + f.id, String(ts));
    return fetch(url(encodeURIComponent(a.sid) + '/work/' + f.id), {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ v: v, label: f.label, mod: modOf(f), ts: ts })
    }).then(function (r) {
      if (r.ok) fetch(url(encodeURIComponent(a.sid) + '/updatedAt'), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: String(ts) }).catch(function () {});
      return r.ok;
    }).catch(function () { return false; });
  }

  /* ---- hand in: send a copy of every box, then read it back ---- */
  function submit() {
    var a = auth(); if (!a) return Promise.resolve('nosign');
    var c = counts();
    if (!window.confirm('Submit your project now?\n\n' + c.filled + ' of ' + c.total + ' boxes are filled. A copy of your answers is sent to your instructor.' +
      (HANDIN ? '\n\nIt replaces the copy you submitted before.' : ''))) return Promise.resolve('cancel');
    var copy = {}; fields().forEach(function (x) { copy[x.id] = val(x.id); });
    var rec = { ts: Date.now(), n: a.name || a.sid, filled: c.filled, of: c.total, v: copy };
    return fetch(url(encodeURIComponent(a.sid) + '/handin/project'), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec) })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return fetch(url(encodeURIComponent(a.sid) + '/handin/project/ts')); })
      .then(function (r) { return r.json(); })
      .then(function (ts) { if (ts !== rec.ts) throw new Error('not stored'); HANDIN = rec; return 'ok'; })
      .catch(function () { return 'fail'; });
  }
  var MSG_OK = 'Your project is submitted. You do not need to send anything else.';
  var MSG_FAIL = '<b style="color:var(--accent,#C00)">The project did not reach the server. It is NOT submitted.</b> Check your connection and press the button again.';
  function goLabel() { return HANDIN ? 'Submit again' : 'Submit my project'; }

  /* ---- shared pieces of the two views ---- */
  function dueLine() {
    var d = due();
    if (!d) return 'Submit it before the final exam in Week 16.';
    return closed() ? 'The submission closed on ' + esc(fmt(d)) + ' (Geneva time).' : 'Submit it by <b>' + esc(fmt(d)) + '</b> (Geneva time).';
  }
  function statusHTML() {
    if (HANDIN && HANDIN.ts) {
      var ch = changedSince();
      return '<div class="pj-st ok"><b>Submitted</b> on ' + esc(fmt(HANDIN.ts)) + ', with ' + (HANDIN.filled || 0) + ' of ' + (HANDIN.of || 0) + ' boxes filled.' +
        (ch ? ' You changed ' + ch + (ch === 1 ? ' box' : ' boxes') + ' after that. Your instructor marks the submitted copy, so submit again to replace it.' : '') + '</div>';
    }
    return '<div class="pj-st no"><b>Not submitted yet.</b> ' + dueLine() + '</div>';
  }
  function changedSince() {
    if (!HANDIN || !HANDIN.v) return 0; var n = 0;
    fields().forEach(function (f) { if (String(HANDIN.v[f.id] == null ? '' : HANDIN.v[f.id]).trim() !== val(f.id).trim()) n++; });
    return n;
  }
  var CSS =
    '.pj{background:var(--card,#fff);border:2px solid var(--navy,#1F3A5F);border-radius:6px;padding:22px 24px 20px;margin:0 0 22px;}' +
    '.pj .pj-eb{font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:800;color:var(--navy,#1F3A5F);}' +
    '.pj h2{font-size:24px;line-height:1.25;margin:4px 0 6px;}' +
    '.pj p{font-size:14.5px;color:var(--ink-soft,#444);line-height:1.6;margin:0 0 10px;max-width:78ch;}' +
    '.pj .pj-top{display:flex;gap:18px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;}' +
    '.pj .pj-num{font-size:34px;font-weight:800;color:var(--navy,#1F3A5F);font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;}' +
    '.pj .pj-num small{font-size:13px;font-weight:700;color:var(--grey,#666);margin-left:6px;}' +
    '.pj .pj-bar{height:14px;background:var(--wash,#E5E9EF);border-radius:3px;overflow:hidden;margin:12px 0 10px;}' +
    '.pj .pj-bar i{display:block;height:100%;background:var(--navy,#1F3A5F);}' +
    '.pj .pj-wk{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin:0 0 14px;}' +
    '.pj .pj-wk a{display:block;text-align:center;text-decoration:none;border:1px solid var(--line,#D9DEE5);border-radius:4px;padding:6px 2px;font-size:11.5px;font-weight:700;color:var(--ink,#24272A);}' +
    '.pj .pj-wk a b{display:block;font-size:13.5px;}' +
    '.pj .pj-wk a.full{background:var(--navy,#1F3A5F);border-color:var(--navy,#1F3A5F);color:#fff;}' +
    '.pj .pj-wk a.none{border-style:dashed;color:var(--grey,#666);}' +
    '.pj .pj-st{font-size:14px;line-height:1.55;border-radius:4px;padding:10px 13px;margin:0 0 14px;border:1px solid var(--line,#D9DEE5);}' +
    '.pj .pj-st.ok{border-color:var(--ok,#1E7B4A);}' + '.pj .pj-st.ok b{color:var(--ok,#1E7B4A);}' +
    '.pj .pj-st.no{border-color:var(--accent,#C00);}' + '.pj .pj-st.no>b{color:var(--accent,#C00);}' +
    '.pj ol{margin:0 0 14px 20px;padding:0;}' +
    '.pj ol li{font-size:14.5px;line-height:1.6;color:var(--ink,#24272A);margin-bottom:5px;}' +
    '.pj .pj-go{display:inline-block;background:var(--navy,#1F3A5F);color:#fff;font-weight:800;font-size:15px;text-decoration:none;border:0;border-radius:4px;padding:12px 22px;cursor:pointer;font-family:inherit;}' +
    '.pj .pj-go[disabled]{opacity:.45;cursor:not-allowed;}' +
    '.pj .pj-go.ghost{background:transparent;color:var(--navy,#1F3A5F);border:2px solid var(--navy,#1F3A5F);padding:10px 20px;margin-right:10px;}' +
    '.pj .pj-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;}' +
    '.pj .pj-sm{font-size:12.5px;color:var(--grey,#666);margin:10px 0 0;}' +
    '@media(max-width:640px){.pj{padding:18px 16px;}.pj h2{font-size:20px;}.pj .pj-wk{grid-template-columns:repeat(5,1fr);}}' +
    /* project.html */
    '.pj-sec{background:var(--card,#fff);border:1px solid var(--line,#D9DEE5);border-radius:6px;padding:18px 20px;margin:0 0 16px;}' +
    '.pj-sec h3{font-size:17px;margin:0 0 2px;display:flex;justify-content:space-between;gap:12px;align-items:baseline;flex-wrap:wrap;}' +
    '.pj-sec h3 span{font-size:12.5px;font-weight:700;color:var(--grey,#666);white-space:nowrap;}' +
    '.pj-sec .pj-lk{font-size:12.5px;margin:0 0 12px;}' + '.pj-sec .pj-lk a{color:var(--navy,#1F3A5F);font-weight:700;}' +
    '.pj-f{margin:0 0 14px;}' + '.pj-f:last-child{margin-bottom:0;}' +
    '.pj-f label{display:block;font-size:14px;font-weight:700;color:var(--ink,#24272A);margin:0 0 5px;line-height:1.45;}' +
    '.pj-f label em{font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;margin-left:8px;color:var(--accent,#C00);}' +
    '.pj-f.has label em{display:none;}' +
    '.pj-f textarea{width:100%;min-height:92px;font:inherit;font-size:14.5px;line-height:1.55;color:var(--ink,#24272A);background:var(--field,#fff);border:1px solid var(--line,#D9DEE5);border-radius:4px;padding:10px 12px;resize:vertical;}' +
    '.pj-f:not(.has) textarea{border-color:var(--accent,#C00);border-style:dashed;}' +
    '.pj-f .pj-sv{font-size:11.5px;color:var(--grey,#666);min-height:16px;margin-top:3px;}' +
    '.pj-f .pj-sv.bad{color:var(--accent,#C00);font-weight:700;}' +
    '.pj-ro .pj-f textarea{background:var(--wash,#F1F3F6);}';
  function css() { if (document.getElementById('pjCss')) return; var s = document.createElement('style'); s.id = 'pjCss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ================= the card on the course home page ================= */
  function card(el) {
    if (!el) return; css();
    loadDef().then(function (P) {
      if (!P || !P.handin || !P.handin.on) return;
      var msg = '';
      function draw() {
        var a = auth(), c = counts(), pct = c.total ? Math.round(c.filled / c.total * 100) : 0;
        var h = '<div class="pj" id="project">' +
          '<div class="pj-top"><div><div class="pj-eb">Individual project · 20 % of your grade</div>' +
          '<h2>Finish your pizzeria file and submit it on this site</h2></div>' +
          (a ? '<div class="pj-num">' + c.filled + ' of ' + c.total + '<small>boxes filled</small></div>' : '') + '</div>' +
          '<p>The project is the pizzeria file: the ' + c.total + ' answer boxes at the end of Weeks 1 to 10, where you apply each week’s method to your own pizzeria. You submit it here, with the Submit button. You do not send a PDF or an email.</p>';
        if (a) {
          h += '<div class="pj-bar" role="img" aria-label="' + pct + ' % of the boxes are filled"><i style="width:' + pct + '%"></i></div><div class="pj-wk">';
          c.per.forEach(function (x) {
            h += '<a class="' + (x.filled >= x.total ? 'full' : x.filled ? '' : 'none') + '" href="project.html#sec' + esc(x.sec.id) + '" title="Week ' + esc(x.sec.id) + ': ' + x.filled + ' of ' + x.total + ' boxes filled">Week ' + esc(x.sec.id) + '<b>' + x.filled + ' / ' + x.total + '</b></a>';
          });
          h += '</div>' + statusHTML();
        } else {
          h += '<div class="pj-st no"><b>' + (trial() ? 'You are visiting without an account.' : 'Sign in to see your progress.') + '</b> ' +
            (trial() ? 'A project can only be submitted by a registered student.' : 'Use the sign-in box of this page with your name and your password. The card then shows how many boxes you have filled.') + '</div>';
        }
        h += '<ol><li>Open <b>My project</b>. It shows all ' + c.total + ' boxes on one page, with what you already wrote in the weeks.</li>' +
          '<li>Fill every box that is marked <b>empty</b>. You can also write in the box on the week’s own page: it is the same box.</li>' +
          '<li>Read each answer again. A complete answer gives your own numbers, shows the calculation, and ends with a conclusion in one sentence.</li>' +
          '<li>Press <b>Submit my project</b>, here or at the bottom of that page. ' + dueLine() + ' You may submit again until then; the last copy is the one that is marked.</li></ol>' +
          '<div class="pj-row"><a class="pj-go ghost" href="project.html">Open my project →</a>' +
          (a && !closed() ? '<button class="pj-go" id="pjCardGo"' + (c.filled && LOADED ? '' : ' disabled') + '>' + goLabel() + '</button>' : '') + '</div>' +
          (a && !closed() && c.total - c.filled ? '<p class="pj-sm"><b>' + (c.total - c.filled) + (c.total - c.filled === 1 ? ' box is' : ' boxes are') + ' still empty.</b> You can submit now, but an empty box earns no points.</p>' : '') +
          (msg ? '<p class="pj-sm">' + msg + '</p>' : '') +
          '<p class="pj-sm">The project is individual and graded to the half point. You may use AI tools to check and improve your work.</p></div>';
        el.innerHTML = h;
        var b = document.getElementById('pjCardGo');
        if (b) b.onclick = function () {
          b.disabled = true;
          /* read the server once more first, so the copy holds what was written on another device */
          loadMine().then(function (ok) {
            if (!ok) { msg = MSG_FAIL; draw(); return; }
            submit().then(function (r) { msg = r === 'ok' ? MSG_OK : r === 'fail' ? MSG_FAIL : ''; draw(); });
          });
        };
      }
      draw();
      loadMine().then(function (ok) { if (ok) draw(); });
      /* a student who signs in on this page: draw again */
      var was = !!auth(), n = 0, t = setInterval(function () {
        if (!was && auth()) { was = true; loadMine().then(draw); }
        if (++n > 300) clearInterval(t);
      }, 2000);
    }).catch(function () {});
  }

  /* ========================= project.html ========================= */
  function page(el) {
    if (!el) return; css();
    loadDef().then(function (P) {
      if (!P) { el.innerHTML = '<p>The project could not be loaded. Reload the page.</p>'; return; }
      var a = auth();
      if (!a) {
        el.innerHTML = '<div class="pj"><div class="pj-eb">Individual project</div><h2>Sign in to open your project</h2>' +
          '<p>' + (trial() ? 'You are visiting without an account, so there is no project to submit.' : 'Sign in with your name and your password in the box on this page. Your answers from the week pages then appear here.') + '</p></div>';
        var t = setInterval(function () { if (auth()) { clearInterval(t); page(el); } }, 1500);
        return;
      }
      el.innerHTML = '<p style="color:var(--grey)">Loading your answers…</p>';
      loadMine().then(function (ok) { render(el, a, ok); });
    }).catch(function () { el.innerHTML = '<p>The project could not be loaded. Reload the page.</p>'; });
  }
  function render(el, a, online) {
    var ro = closed(), c = counts();
    var h = '<div class="pj" id="pjHead"></div>' + (ro ? '<div class="pj-ro">' : '<div>');
    PROJ.sections.forEach(function (s) {
      h += '<div class="pj-sec" id="sec' + esc(s.id) + '"><h3>' + esc(s.label) + '<span data-cnt="' + esc(s.id) + '"></span></h3>' +
        '<p class="pj-lk"><a href="week' + esc(s.id) + '.html">Open the Week ' + esc(s.id) + ' page</a> to read the lesson again.</p>';
      (s.fields || []).forEach(function (f) {
        h += '<div class="pj-f" data-f="' + esc(f.id) + '"><label for="pj_' + esc(f.id) + '">' + esc(f.label) + '<em>empty</em></label>' +
          '<textarea id="pj_' + esc(f.id) + '"' + (ro ? ' readonly' : '') + '>' + esc(val(f.id)) + '</textarea><div class="pj-sv"></div></div>';
      });
      h += '</div>';
    });
    h += '</div><div class="pj" id="pjFoot"></div>';
    el.innerHTML = h;

    function head() {
      c = counts(); var pct = c.total ? Math.round(c.filled / c.total * 100) : 0;
      document.getElementById('pjHead').innerHTML =
        '<div class="pj-top"><div><div class="pj-eb">Individual project · 20 % of your grade</div><h2>My project: the pizzeria file</h2></div>' +
        '<div class="pj-num">' + c.filled + ' of ' + c.total + '<small>boxes filled</small></div></div>' +
        '<div class="pj-bar"><i style="width:' + pct + '%"></i></div>' +
        '<p>This page shows every box of the project, week by week. ' + (ro ? 'The submission is closed, so the boxes can no longer be changed.' : 'What you type is saved by itself, here and on the week’s page. A box with a red dashed border is still empty.') + '</p>' +
        (online ? '' : '<div class="pj-st no"><b>Your saved answers could not be read from the server.</b> You see what this device holds. Check your connection and reload the page before you submit.</div>') +
        statusHTML();
      PROJ.sections.forEach(function (s, i) {
        var n = el.querySelector('[data-cnt="' + s.id + '"]'); if (n) n.textContent = c.per[i].filled + ' of ' + c.per[i].total + ' filled';
      });
      foot();
    }
    function foot() {
      var empty = c.total - c.filled, f = document.getElementById('pjFoot'), msg = f.getAttribute('data-msg') || '';
      f.innerHTML = '<div class="pj-eb">The last step</div><h2>Submit my project</h2>' +
        '<p>Submitting sends a copy of all your boxes, as they are now, to your instructor. That copy is what is marked. ' + dueLine() + (ro ? '' : ' You may submit again until then; the newest copy replaces the older one.') + '</p>' +
        (empty && !ro ? '<div class="pj-st no"><b>' + empty + (empty === 1 ? ' box is' : ' boxes are') + ' still empty.</b> You can submit now, but an empty box earns no points.</div>' : '') +
        (ro ? '' : '<button class="pj-go" id="pjGo"' + (c.filled ? '' : ' disabled') + '>' + goLabel() + '</button>') +
        '<p class="pj-sm" id="pjMsg">' + msg + '</p>';
      var b = document.getElementById('pjGo'); if (b) b.onclick = handIn;
    }
    function handIn() {
      var b = document.getElementById('pjGo'), f = document.getElementById('pjFoot');
      b.disabled = true;
      submit().then(function (r) {
        f.setAttribute('data-msg', r === 'ok' ? MSG_OK : r === 'fail' ? MSG_FAIL : '');
        if (r === 'ok') { head(); document.getElementById('pjHead').scrollIntoView({ behavior: 'smooth' }); } else foot();
      });
    }
    /* typing: keep on the device at once, send after a pause */
    Array.prototype.forEach.call(el.querySelectorAll('.pj-f'), function (box) {
      var id = box.getAttribute('data-f'), ta = box.querySelector('textarea'), sv = box.querySelector('.pj-sv'), t;
      var f = null; fields().forEach(function (x) { if (x.id === id) f = x; });
      function mark() { box.classList.toggle('has', ta.value.replace(/\s+/g, '') !== ''); }
      mark(); if (ro) return;
      ta.addEventListener('input', function () {
        lset(K + '_work_' + id, ta.value); lset(K + '_workts_' + id, String(Date.now()));
        mark(); sv.className = 'pj-sv'; sv.textContent = 'Saving…';
        clearTimeout(t);
        t = setTimeout(function () {
          save(f, ta.value).then(function (ok) {
            sv.className = 'pj-sv' + (ok ? '' : ' bad');
            sv.textContent = ok ? 'Saved.' : 'Not saved on the server. It is kept on this device; check your connection.';
            head();
          });
        }, 700);
      });
    });
    head();
    if (location.hash) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) tgt.scrollIntoView(); }
  }

  return { card: card, page: page, _counts: counts };
})();
