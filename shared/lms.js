/* =====================================================================
   SHARED · the new platform's adapter (3 Nov 2026).
   A course with `lms:true` in config.js records here instead of Firebase.
   Nothing on the page changes: progress.js and login.js step aside
   (config.js → lmsBoot) and this file provides the same two objects —

     StatsTrack  init · complete · setScore · quizAnswer · attach · askName
                 identified · name · sid · course
     CourseLogin open · logout · current · group …

   — talking to the Teaching API (Render, Frankfurt) with a Bearer token.

   Sign-in is an email and a 6-digit code (no password). One sign-in serves
   every course on the platform: the session is `jem_lms` = {t, user}.

   localStorage stays the source of truth, under the SAME keys progress.js
   uses (<key>_done_<mod>, _secs_, _score_, _q<i>_, _work_<field>), so a
   course that moves to the platform keeps what each device already holds,
   and everything done before signing in is sent the moment the student
   signs in (backfill), as before.

   Course-local scripts (walls, teams, presence) still read <key>_auth for
   {sid, name}; it is written here with `lms:1` and no password.

   On first sign-in in a course this file, in order: finds the student's
   edition (/courses/<id>/current); if there is none, claims the device's
   old Firebase identity (/claim — the old sid and password, checked by
   the API, once); if that fails too, asks for the course's join code.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.CourseConfig;
  var C = CFG && CFG.current();
  if (!C) return;

  var API = CFG.lmsApi(), K = C.key, T = C.theme, FR = C.lang === 'fr';
  var SKEY = 'jem_lms';

  var STR = {
    en: {
      pill: 'Sign in to save your progress', synced: ' · synced', offline: ' · saved on this device',
      h: 'Your course account', lead: 'Sign in with your email. Your progress then follows you between devices, and your professor can see it.',
      emailL: 'Email', emailP: 'you@example.com', nameL: 'Full name', nameP: 'First and last name (first time only)',
      send: 'Email me a code', sent: 'We sent a 6-digit code to {e}. It is valid for 10 minutes.',
      codeL: 'Code', go: 'Sign in', other: 'use another address', later: 'not now',
      joinH: 'One more step', joinP: 'You are signed in, but not yet enrolled in this course. Type the course code your teacher gave you.',
      joinL: 'Course code', join: 'Join the course',
      out: 'Sign out', signedAs: 'Signed in as {e}', home: 'My courses: progress, sessions, grades', phone: 'Open this course on my phone (QR code)',
      net: 'The server could not be reached. Your work is kept on this device; try again in a moment.',
      expired: 'Your session has ended. Sign in again — nothing on this device is lost.',
      pwLink: 'I already have a password for this course', pwH: 'Sign in with your password',
      pwP: 'Type the name and the password you chose when you first signed in on this course site.',
      pwL: 'Password', pwGo: 'Sign in', mailLink: 'sign in with my email instead',
      addH: 'Add your email address', addP: 'You sign in with a name and a password. Add your email address so that you can sign in on any device with a code, recover your account if you forget the password, and receive your grades by email.',
      addGo: 'Email me a code', addDone: 'Done. From now on you sign in with {e}.', later2: 'Later', addBtn: 'Add my email address',
      noMail: 'Signed in as {e} · no email address yet'
    },
    fr: {
      pill: 'Connectez-vous pour enregistrer votre progression', synced: ' · synchronisé', offline: ' · enregistré sur cet appareil',
      h: 'Votre compte de cours', lead: 'Connectez-vous avec votre e-mail. Votre progression vous suit alors d’un appareil à l’autre, et votre professeur peut la voir.',
      emailL: 'E-mail', emailP: 'vous@exemple.com', nameL: 'Nom complet', nameP: 'Prénom et nom (la première fois seulement)',
      send: 'Recevoir un code par e-mail', sent: 'Un code à 6 chiffres a été envoyé à {e}. Il est valable 10 minutes.',
      codeL: 'Code', go: 'Se connecter', other: 'utiliser une autre adresse', later: 'plus tard',
      joinH: 'Encore une étape', joinP: 'Vous êtes connecté, mais pas encore inscrit à ce cours. Tapez le code du cours donné par votre professeur.',
      joinL: 'Code du cours', join: 'Rejoindre le cours',
      out: 'Se déconnecter', signedAs: 'Connecté en tant que {e}', home: 'Mes cours : progression, séances, notes', phone: 'Ouvrir ce cours sur mon téléphone (code QR)',
      net: 'Le serveur est injoignable. Votre travail reste sur cet appareil ; réessayez dans un instant.',
      expired: 'Votre session a expiré. Reconnectez-vous — rien n’est perdu sur cet appareil.',
      pwLink: 'J’ai déjà un mot de passe pour ce cours', pwH: 'Se connecter avec son mot de passe',
      pwP: 'Tapez le nom et le mot de passe que vous avez choisis la première fois que vous vous êtes connecté·e sur ce site de cours.',
      pwL: 'Mot de passe', pwGo: 'Se connecter', mailLink: 'me connecter plutôt avec mon e-mail',
      addH: 'Ajoutez votre adresse e-mail', addP: 'Vous vous connectez avec un nom et un mot de passe. Ajoutez votre adresse e-mail : vous pourrez alors vous connecter sur n’importe quel appareil avec un code, retrouver votre compte si vous oubliez le mot de passe, et recevoir vos notes par e-mail.',
      addGo: 'Recevoir un code par e-mail', addDone: 'C’est fait. Désormais, vous vous connectez avec {e}.', later2: 'Plus tard', addBtn: 'Ajouter mon adresse e-mail',
      noMail: 'Connecté·e en tant que {e} · pas encore d’adresse e-mail'
    }
  };
  function L() { var l = document.documentElement.getAttribute('data-lang'); return STR[l === 'fr' || l === 'en' ? l : (FR ? 'fr' : 'en')]; }

  var S = { mod: null, title: '', total: 0, secs: 0, done: {}, ed: null, grp: '', role: '', ok: false };

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function jget(k, d) { try { return JSON.parse(lsGet(k) || 'null') || d; } catch (e) { return d; } }
  function lk(k, mod) { return K + '_' + k + '_' + (mod || S.mod); }
  function san(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---- session + the course's edition ---- */
  function sess() { return jget(SKEY, null); }
  function edKey() { return K + '_lms_ed'; }
  function edition() { var e = jget(edKey(), null), s = sess(); return e && s && e.uid === s.user.id ? e : null; }

  function call(method, path, body, keepalive) {
    var s = sess(), h = body ? { 'content-type': 'application/json' } : {};
    if (s && s.t) h.authorization = 'Bearer ' + s.t;
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, keepalive: !!keepalive })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401 && s) { signedOut(true); }
          if (!r.ok) { var e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; throw e; }
          return j;
        });
      });
  }

  /* ---- the identity course-local scripts read ---- */
  function writeAuth(user) {
    /* keep the sid this device already had, so walls and teams still know the student */
    var old = jget(K + '_auth', null);
    /* 8 Dec 2026: the platform gives each enrolment its id (unique in the
       edition, the old Firebase id for a student who linked their history) */
    var sid = (S.ed && S.ed.sid) || (old && old.sid) || san(user.name || String(user.email || '').split('@')[0]);
    lsSet(K + '_auth', JSON.stringify({ sid: sid, name: user.name || (old && old.name) || '', lms: 1, grp: S.grp || undefined, ts: Date.now() }));
  }
  function auth() { var a = jget(K + '_auth', null); return a && a.lms && sess() ? a : null; }

  /* ---- sending: one debounced PUT per module, work and quiz batched ---- */
  var dirty = {}, workQ = {}, quizQ = {}, timer = null;
  function canSend() { return S.ok && S.ed && S.role === 'student'; }
  function modBody(mod) {
    var meta = jget(lk('meta', mod), {}), done = jget(lk('done', mod), {}), sc = lsGet(lk('score', mod)), m = /^\s*([\d.]+)\s*\/\s*([\d.]+)/.exec(sc || '');
    return { module: mod, total: meta.total || 0, sections: Object.keys(done).filter(function (k) { return done[k]; }),
             secs: parseInt(lsGet(lk('secs', mod)) || '0', 10) || 0, score: m ? Number(m[1]) : undefined, scoreMax: m ? Number(m[2]) : undefined };
  }
  function schedule(now) { clearTimeout(timer); timer = setTimeout(send, now ? 0 : 1200); }
  function send(keep) {
    if (!canSend()) return;
    var id = S.ed.id;
    Object.keys(dirty).forEach(function (mod) { delete dirty[mod]; call('PUT', '/editions/' + id + '/progress', modBody(mod), keep).then(synced, failed); logDay(mod, keep); });
    var wk = Object.keys(workQ);
    while (wk.length) {
      var chunk = {}, part = wk.splice(0, 100);
      part.forEach(function (k) { chunk[k] = workQ[k]; delete workQ[k]; });
      call('PUT', '/editions/' + id + '/work', { fields: chunk }, keep).then(synced, failed);
    }
    Object.keys(quizQ).forEach(function (mod) { var a = quizQ[mod]; delete quizQ[mod]; pushQuizMeta(); call('PUT', '/editions/' + id + '/quiz', { module: mod, answers: a }, keep).then(synced, failed); });
  }
  /* a record per day, as progress.js writes it on Firebase (11 Dec 2026):
     days/<YYYY-MM-DD, Geneva>/<module> = {s: active seconds on the module that
     day on this device, d: sections done, t}. Read by admin2's "Over time".
     Goes to the platform's record of the student (API SPEC §12). */
  var DAYW = {};
  function gday() { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function logDay(mod, keep) {
    var sid = S.ed && S.ed.sid; if (!sid || !mod) return;
    var day = gday(), secs = parseInt(lsGet(lk('secs', mod)) || '0', 10) || 0, b = jget(lk('dbase', mod), null);
    if (!b || b.day !== day || b.b > secs) { b = { day: day, b: secs }; lsSet(lk('dbase', mod), JSON.stringify(b)); }
    var done = jget(lk('done', mod), {}), d = 0, k;
    for (k in done) if (done[k]) d++;
    var v = { s: Math.max(0, secs - b.b), d: d };
    if (!v.s && !v.d) return;
    var j = day + JSON.stringify(v); if (DAYW[mod] === j) return; DAYW[mod] = j; v.t = Date.now();
    call('PUT', '/courses/' + encodeURIComponent(C.id) + '/node/' + encodeURIComponent(sid) + '/days/' + day + '/' + encodeURIComponent(mod), v, keep).catch(function () { DAYW[mod] = ''; });
  }
  /* the quiz's question text, once per module and edition (progress.js wrote
     _quizmeta to Firebase): the dashboard's per-question statistics need it */
  function pushQuizMeta() {
    var Q = window.COURSE_QUIZ || window.E1410_QUIZ;
    if (!canSend() || !S.mod || !Q || !Q.length) return;
    var stamp = S.mod + '|' + Q.length + '|' + String((Q[0] && Q[0].q) || '').length, key = K + '_lmsqmeta_' + S.mod + '_' + S.ed.id;
    if (lsGet(key) === stamp) return;
    call('PUT', '/editions/' + S.ed.id + '/quizmeta', { module: S.mod, title: S.title, qs: Q.map(function (it) { return { q: it.q, opts: it.opts || [], a: it.a == null ? -1 : it.a }; }) })
      .then(function () { lsSet(key, stamp); }, function () {});
  }
  function synced() { setPill('ok'); }
  function failed(e) { if (e && e.status === 401) return; setPill('off'); }

  /* everything this device holds for the course, sent once after sign-in */
  function backfill() {
    var re = new RegExp('^' + K + '_(?:done|secs|score|meta)_(.+)$'), rw = new RegExp('^' + K + '_work_(.+)$'), i, k, m;
    try {
      for (i = 0; i < localStorage.length; i++) {
        k = localStorage.key(i);
        if ((m = k && k.match(re))) dirty[m[1]] = true;
        else if ((m = k && k.match(rw))) { var el = document.querySelector('[data-work="' + m[1] + '"]'); workQ[m[1]] = { v: lsGet(k), label: (el && el.getAttribute('data-worklabel')) || m[1], mod: (el && S.mod) || '' }; }
      }
    } catch (e) {}
    schedule(true);
  }

  /* what the server holds that this device does not: sections are a union,
     time the max, an empty score / field / quiz answer is filled — the
     login.js merge rule, so neither device's work is lost */
  function mergeDown() {
    if (!S.ed) return Promise.resolve();
    return call('GET', '/editions/' + S.ed.id + '/mine').then(function (r) {
      var byMod = {};
      (r.done || []).forEach(function (d) { (byMod[d.module_id] = byMod[d.module_id] || {})[d.section_id] = true; });
      Object.keys(byMod).forEach(function (mod) {
        var cur = jget(lk('done', mod), {}), ch = false;
        Object.keys(byMod[mod]).forEach(function (s) { if (!cur[s]) { cur[s] = true; ch = true; } });
        if (ch) lsSet(lk('done', mod), JSON.stringify(cur));
        if (mod === S.mod) S.done = cur;
      });
      (r.stats || []).forEach(function (st) {
        var have = parseInt(lsGet(lk('secs', st.module_id)) || '0', 10) || 0;
        if (st.secs > have) { lsSet(lk('secs', st.module_id), String(st.secs)); if (st.module_id === S.mod && st.secs > S.secs) S.secs = st.secs; }
        if (st.score != null && !lsGet(lk('score', st.module_id))) lsSet(lk('score', st.module_id), Number(st.score) + '/' + Number(st.score_max));
      });
      (r.work || []).forEach(function (w) {
        if (lsGet(K + '_work_' + w.field_id)) return;
        lsSet(K + '_work_' + w.field_id, w.value);
        var el = document.querySelector('[data-work="' + w.field_id + '"]'); if (el && !el.value) el.value = w.value;
      });
      (r.quiz || []).forEach(function (a) {
        var key = lk(String(a.q), a.module_id);
        if (!lsGet(key) && a.picked != null) lsSet(key, (a.correct ? 1 : 0) + ':' + a.picked);
      });
      try { window.dispatchEvent(new CustomEvent('statstrack:synced')); } catch (e) {}
    }).catch(function () {});
  }

  /* ---- finding (or earning) a place in this course ---- */
  function enter() {
    var s = sess(); if (!s) return Promise.resolve(false);
    return call('GET', '/courses/' + encodeURIComponent(C.id) + '/current').then(found, function (e) {
      if (e.status !== 404) throw e;
      var old = jget(K + '_auth', null);
      if (old && old.sid && old.pass && !old.lms) {
        return call('POST', '/claim', { ns: C.ns, sid: old.sid, pass: old.pass })
          .then(function () { old.claimed = 1; lsSet(K + '_auth', JSON.stringify(old)); return call('GET', '/courses/' + encodeURIComponent(C.id) + '/current').then(found); },
                function () { return needJoin(); });
      }
      return needJoin();
    });
  }
  function found(r) {
    var s = sess();
    S.ed = { id: r.edition.id, label: r.edition.label, uid: s.user.id, sid: r.edition.sid || undefined };
    S.role = r.edition.as_role === 'student' ? 'student' : 'staff';
    lsSet(edKey(), JSON.stringify(S.ed));
    return call('GET', '/me').then(function (me) {
      (me.studying || []).forEach(function (e) { if (e.id === S.ed.id) S.grp = e.group_label || ''; });
      s.user = me.user; lsSet(SKEY, JSON.stringify(s));
    }).catch(function () {}).then(function () {
      S.ok = true; writeAuth(s.user); setPill('ok');
      return mergeDown().then(function () { if (S.role === 'student') backfill(); return true; });
    });
  }
  function needJoin() { S.ok = false; openModal('join'); return false; }

  function signedOut(expired) {
    lsDel(SKEY); lsDel(edKey()); S.ok = false; S.ed = null;
    var a = jget(K + '_auth', null); if (a && a.lms) lsDel(K + '_auth');
    setPill(); if (expired) openModal('email', L().expired);
  }

  /* ---- UI: one pill, one modal, themed from config ---- */
  function css() {
    if (document.getElementById('lms-css')) return;
    var c = document.createElement('style'); c.id = 'lms-css';
    c.textContent =
      '#lms-pill{position:fixed;right:14px;bottom:14px;z-index:300;background:rgba(255,255,255,.95);border:1.5px solid ' + T.main + ';color:' + T.deep + ';font:700 12px/1.2 "Helvetica Neue",Helvetica,Arial,sans-serif;border-radius:30px;padding:9px 14px;cursor:pointer;box-shadow:0 10px 26px -12px rgba(0,0,0,.4);max-width:260px;}' +
      '#lms-pill.unset{animation:lmspulse 2s infinite;}#lms-pill.inst{border-color:transparent;background:transparent;box-shadow:none;font-weight:600;font-size:11px;opacity:.45;}' +
      '@keyframes lmspulse{0%,100%{box-shadow:0 0 0 0 ' + T.main + '73;}50%{box-shadow:0 0 0 7px ' + T.main + '00;}}' +
      '#lms-modal{position:fixed;inset:0;z-index:301;background:rgba(20,25,20,.55);display:none;align-items:center;justify-content:center;padding:18px;}#lms-modal.on{display:flex;}' +
      '#lms-box{background:#fff;border-radius:20px;padding:26px 24px;max-width:380px;width:100%;color:' + T.ink + ';font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;box-shadow:0 18px 50px -20px rgba(0,0,0,.5);}' +
      '#lms-box h3{font-family:Georgia,serif;font-size:20px;margin:0 0 8px;color:' + T.deep + ';}#lms-box p{font-size:13px;color:' + T.grey + ';margin:0 0 14px;line-height:1.5;}' +
      '#lms-box label{display:block;font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:700;color:' + T.grey + ';margin:0 0 4px;}' +
      '#lms-box input{box-sizing:border-box;width:100%;background:' + T.surface + ';border:1px solid ' + T.main + '4d;border-radius:10px;color:' + T.ink + ';font:15px "Helvetica Neue",Arial,sans-serif;padding:11px 13px;margin:0 0 12px;}' +
      '#lms-box input.code{letter-spacing:6px;font-size:20px;text-align:center;}#lms-box input:focus{outline:none;border-color:' + T.main + ';}' +
      '#lms-box button.go{width:100%;background:' + T.main + ';color:#fff;border:none;border-radius:30px;padding:12px 22px;font:bold 13px "Helvetica Neue",Arial,sans-serif;cursor:pointer;}#lms-box button.go:disabled{opacity:.5;}' +
      '#lms-box .ln{display:block;margin:12px auto 0;color:' + T.grey + ';font-size:12px;cursor:pointer;background:none;border:none;text-decoration:underline;}' +
      '#lms-box .err{color:#b3261e;font-size:12.5px;margin:-4px 0 10px;min-height:1em;}#lms-box .note{background:' + T.pale + ';color:' + T.deep + ';border-radius:10px;padding:9px 11px;}';
    document.head.appendChild(c);
  }
  function isInstructor() {
    if (lsGet('jem_instructor')) return true;
    var f = jget('jem_fb_session', null); if (f && f.rt) return true;
    return /(?:^|; )jem_instructor=1/.test(document.cookie || '');
  }
  function setPill(state) {
    var w = document.getElementById('topWho'), a = auth(), t = L();
    if (w) { if (a) { w.textContent = '👤 ' + a.name; w.classList.add('on'); } return; }
    var p = document.getElementById('lms-pill');
    if (!p) { p = document.createElement('div'); p.id = 'lms-pill'; document.body.appendChild(p); p.addEventListener('click', function () { openModal(auth() ? 'me' : 'email'); }); }
    if (a) { p.className = ''; p.textContent = '👤 ' + (a.name || sess().user.email || '') + (state === 'off' ? t.offline : t.synced); }
    else if (sess() && !S.ok) { p.className = 'unset'; p.textContent = t.joinH; }
    else if (isInstructor()) { p.className = 'inst'; p.textContent = 'Jan Erik Meidell'; }
    else { p.className = 'unset'; p.textContent = t.pill; }
  }

  var M = { email: '' };
  /* A code is read in the mail app. On a phone, and in the Insights app,
     coming back often reloads the page: the address that asked for a code
     is kept for ten minutes, so the page reopens on the code box instead of
     asking for the address, and a second code, again (8 Dec 2026). */
  var PKEY = 'jem_lms_pending';
  function pending() { var p = jget(PKEY, null); return p && p.email && Date.now() - (p.ts || 0) < 600000 ? p : null; }
  function openModal(step, note) {
    css();
    var m = document.getElementById('lms-modal');
    if (!m) { m = document.createElement('div'); m.id = 'lms-modal'; m.innerHTML = '<div id="lms-box"></div>'; document.body.appendChild(m);
      m.addEventListener('click', function (e) { if (e.target === m) close(); }); }
    var b = document.getElementById('lms-box'), t = L(), s = sess();
    if (!step) step = s ? (S.ok ? 'me' : 'join') : 'email';
    var noteH = note ? '<p class="note">' + esc(note) + '</p>' : '';
    if (step === 'email') {
      b.innerHTML = '<h3>' + esc(t.h) + '</h3><p>' + esc(t.lead) + '</p>' + noteH +
        '<label>' + esc(t.emailL) + '</label><input id="lms-e" type="email" autocomplete="email" placeholder="' + esc(t.emailP) + '" value="' + esc(M.email) + '">' +
        '<label>' + esc(t.nameL) + '</label><input id="lms-n" autocomplete="name" placeholder="' + esc(t.nameP) + '" value="' + esc(M.name || ((jget(K + '_auth', null) || {}).name) || '') + '">' +
        '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.send) + '</button>' +
        (C.ns ? '<button class="ln" id="lms-p">' + esc(t.pwLink) + '</button>' : '') + '<button class="ln" id="lms-l">' + esc(t.later) + '</button>';
      if (document.getElementById('lms-p')) document.getElementById('lms-p').onclick = function () { openModal('pass'); };
      on('lms-b', function () {
        var e = val('lms-e'); M.email = e; M.name = val('lms-n');
        busy(true); call('POST', '/auth/start', { email: e }).then(function () { lsSet(PKEY, JSON.stringify({ email: e, name: M.name, ts: Date.now() })); openModal('code'); }, err).then(function () { busy(false); });
      });
    } else if (step === 'code') {
      b.innerHTML = '<h3>' + esc(t.h) + '</h3><p>' + esc(t.sent.replace('{e}', M.email)) + '</p>' +
        '<label>' + esc(t.codeL) + '</label><input id="lms-c" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••">' +
        '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.go) + '</button><button class="ln" id="lms-l">' + esc(t.other) + '</button>';
      on('lms-b', function () {
        busy(true);
        call('POST', '/auth/verify', { email: M.email, code: val('lms-c'), name: M.name || '' }).then(function (r) {
          lsSet(SKEY, JSON.stringify({ t: r.token, user: r.user })); lsDel(PKEY);
          return enter().then(function (ok) { if (ok) close(); });
        }).catch(err).then(function () { busy(false); });
      });
      document.getElementById('lms-l').onclick = function () { lsDel(PKEY); openModal('email'); };
    } else if (step === 'pass') {
      var oa = jget(K + '_auth', null) || {};
      b.innerHTML = '<h3>' + esc(t.pwH) + '</h3><p>' + esc(t.pwP) + '</p>' + noteH +
        '<label>' + esc(t.nameL) + '</label><input id="lms-n" autocomplete="username" value="' + esc(oa.name || M.name || '') + '">' +
        '<label>' + esc(t.pwL) + '</label><input id="lms-w" type="password" autocomplete="current-password">' +
        '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.pwGo) + '</button><button class="ln" id="lms-m">' + esc(t.mailLink) + '</button>';
      document.getElementById('lms-m').onclick = function () { openModal('email'); };
      on('lms-b', function () {
        var nm = val('lms-n'), pw = document.getElementById('lms-w').value;
        /* the old id of this device when the name is the same one, else the slug of the name */
        var body = { course: C.id, pass: pw };
        if (oa.sid && !oa.lms && oa.name && san(oa.name) === san(nm)) body.sid = oa.sid; else body.name = nm;
        busy(true); passIn(body).then(function (ok) { if (ok) close(); }).catch(err).then(function () { busy(false); });
      });
    } else if (step === 'addmail' || step === 'addcode') {
      if (step === 'addmail') {
        b.innerHTML = '<h3>' + esc(t.addH) + '</h3><p>' + esc(t.addP) + '</p>' + noteH +
          '<label>' + esc(t.emailL) + '</label><input id="lms-e" type="email" autocomplete="email" placeholder="' + esc(t.emailP) + '" value="' + esc(M.email) + '">' +
          '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.addGo) + '</button><button class="ln" id="lms-l">' + esc(t.later2) + '</button>';
        on('lms-b', function () {
          var e = val('lms-e'); M.email = e;
          busy(true); call('POST', '/auth/start', { email: e }).then(function () { openModal('addcode'); }, err).then(function () { busy(false); });
        });
      } else {
        b.innerHTML = '<h3>' + esc(t.addH) + '</h3><p>' + esc(t.sent.replace('{e}', M.email)) + '</p>' +
          '<label>' + esc(t.codeL) + '</label><input id="lms-c" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••">' +
          '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.go) + '</button><button class="ln" id="lms-k">' + esc(t.other) + '</button><button class="ln" id="lms-l">' + esc(t.later2) + '</button>';
        document.getElementById('lms-k').onclick = function () { openModal('addmail'); };
        on('lms-b', function () {
          busy(true);
          call('POST', '/me/email', { email: M.email, code: val('lms-c') }).then(function (r) {
            /* the address had an account already: the two are one now, under a new session */
            var s2 = sess();
            if (r.token) lsSet(SKEY, JSON.stringify({ t: r.token, user: r.user }));
            else if (s2) { s2.user = r.user; lsSet(SKEY, JSON.stringify(s2)); }
            var box = document.getElementById('lms-box');
            box.innerHTML = '<h3>' + esc(t.addH) + '</h3><p>' + esc(t.addDone.replace('{e}', r.user.email)) + '</p><button class="go" id="lms-l">OK</button>';
            document.getElementById('lms-l').onclick = close;
            return r.token ? enter() : null;
          }).catch(err).then(function () { busy(false); });
        });
      }
    } else if (step === 'join') {
      b.innerHTML = '<h3>' + esc(t.joinH) + '</h3><p>' + esc(t.joinP) + '</p>' + noteH +
        '<label>' + esc(t.joinL) + '</label><input id="lms-j" class="code" maxlength="12" autocapitalize="characters">' +
        '<div class="err" id="lms-x"></div><button class="go" id="lms-b">' + esc(t.join) + '</button><button class="ln" id="lms-o">' + esc(t.out) + '</button>';
      on('lms-b', function () {
        busy(true); call('POST', '/join', { code: val('lms-j').toUpperCase() }).then(function () { return enter(); }).then(function (ok) { if (ok) close(); }).catch(err).then(function () { busy(false); });
      });
      document.getElementById('lms-o').onclick = logout;
    } else {
      var noMail = !s.user.email;
      b.innerHTML = '<h3>' + esc(t.h) + '</h3><p>' + esc((noMail ? t.noMail : t.signedAs).replace('{e}', s.user.email || s.user.name || '')) + (S.ed ? ' · ' + esc(S.ed.label) : '') + '</p>' +
        (noMail ? '<button class="go" id="lms-a" style="margin-bottom:10px">' + esc(t.addBtn) + '</button>' : '') +
        '<a class="go" href="/lms/me.html?lang=' + (FR ? 'fr' : 'en') + '" style="display:block;box-sizing:border-box;text-align:center;text-decoration:none;margin-bottom:10px;">' + esc(t.home) + '</a>' +
        (window.JemAppLink ? '<button class="go" id="lms-ph" style="margin-bottom:10px">' + esc(t.phone) + '</button>' : '') +
        '<button class="ln" id="lms-o">' + esc(t.out) + '</button><button class="ln" id="lms-l">OK</button>';
      document.getElementById('lms-o').onclick = logout;
      if (document.getElementById('lms-ph')) document.getElementById('lms-ph').onclick = function () { close(); JemAppLink.open(); };
      if (document.getElementById('lms-a')) document.getElementById('lms-a').onclick = function () { openModal('addmail'); };
    }
    var l = document.getElementById('lms-l'); if (l && !l.onclick) l.onclick = close;
    m.classList.add('on');
    var f = b.querySelector('input'); if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function on(id, fn) {
    var b = document.getElementById(id); b.onclick = fn;
    Array.prototype.forEach.call(document.querySelectorAll('#lms-box input'), function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') fn(); }); });
  }
  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function busy(b) { var e = document.getElementById('lms-b'); if (e) e.disabled = b; }
  function err(e) { var x = document.getElementById('lms-x'); if (x) x.textContent = (e && e.status) ? e.message : L().net; }
  function close() { var m = document.getElementById('lms-modal'); if (m) m.classList.remove('on'); }
  /* SPEC §3b · the old site's name and password (accounts with no email) */
  function passIn(body) {
    return call('POST', '/auth/password', body).then(function (r) {
      lsSet(SKEY, JSON.stringify({ t: r.token, user: r.user })); lsDel(PKEY);
      return enter().then(function (ok) { if (ok) askMail(); return ok; });
    });
  }
  /* an account with no email is asked to add one: at most once a week on this device, always closable */
  function askMail() {
    var s = sess(); if (!s || !s.user || s.user.email || isInstructor()) return;
    var k = 'jem_lms_askmail', last = Number(lsGet(k) || 0);
    if (Date.now() - last < 7 * 864e5) return;
    lsSet(k, String(Date.now()));
    setTimeout(function () { var m = document.getElementById('lms-modal'); if (!(m && m.classList.contains('on'))) openModal('addmail'); }, 2500);
  }
  function logout() {
    var s = sess(); if (s) call('POST', '/auth/logout').catch(function () {});
    signedOut(false); close();
  }

  /* ---- the page's own work: timer, workbook fields ---- */
  function startTimer() {
    setInterval(function () { if (document.visibilityState !== 'hidden') { S.secs++; if (S.secs % 5 === 0) lsSet(lk('secs'), String(S.secs)); } }, 1000);
    setInterval(function () { if (S.mod) { lsSet(lk('secs'), String(S.secs)); dirty[S.mod] = true; send(); } }, 30000);
    function bye() { if (!S.mod) return; lsSet(lk('secs'), String(S.secs)); dirty[S.mod] = true; send(true); }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') bye(); });
    window.addEventListener('pagehide', bye);
  }
  function wireWorkbook() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-work]'), function (el) {
      var id = el.getAttribute('data-work'); if (!id || el.__lms) return; el.__lms = 1;
      var label = el.getAttribute('data-worklabel') || id, sv = lsGet(K + '_work_' + id), t;
      if (sv != null) el.value = sv;
      el.addEventListener('input', function () {
        lsSet(K + '_work_' + id, el.value);
        var st = document.getElementById('wbSave'), str = CFG.strings(FR ? 'fr' : 'en'); if (st) st.textContent = str.saving;
        clearTimeout(t);
        t = setTimeout(function () { workQ[id] = { v: el.value, label: label, mod: S.mod || '' }; send(); if (st) st.textContent = str.saved; }, 700);
      });
    });
  }

  /* ---- public API: the same as progress.js and login.js ---- */
  window.StatsTrack = {
    init: function (o) {
      if (window.COURSE_ACCESS === false || window.E1410_ACCESS === false) return;
      o = o || {};
      S.mod = o.module || (document.body && document.body.getAttribute('data-module')) || null;
      S.title = o.title || S.mod; S.total = o.total || 0;
      if (S.mod) {
        S.secs = parseInt(lsGet(lk('secs')) || '0', 10) || 0; S.done = jget(lk('done'), {});
        lsSet(lk('meta'), JSON.stringify({ title: S.title, total: S.total })); dirty[S.mod] = true;
        startTimer(); schedule();
      }
      boot();
    },
    attach: function () { boot(); },
    complete: function (id) {
      if (!id || !S.mod || S.done[id]) return;
      S.done[id] = true; lsSet(lk('done'), JSON.stringify(S.done)); dirty[S.mod] = true; schedule();
    },
    setScore: function (done, total) {
      if (S.mod) { lsSet(lk('score'), done + '/' + total); dirty[S.mod] = true; schedule(true); }
      if (!auth()) openModal();
    },
    quizAnswer: function (i, picked, ok) {
      if (!S.mod) return;
      var key = lk('q' + i); if (lsGet(key) == null) lsSet(key, (ok ? 1 : 0) + ':' + picked);
      (quizQ[S.mod] = quizQ[S.mod] || {})['q' + i] = { p: picked, c: ok ? 1 : 0 }; schedule();
    },
    askName: function () { openModal(); },
    setIdentity: function () { openModal(); },     /* names come from the account now */
    identified: function () { return !!auth(); },
    name: function () { var a = auth(); return a ? a.name : ''; },
    sid: function () { var a = auth(); return a ? a.sid : ''; },
    course: function () { return C; }
  };
  window.CourseLogin = {
    open: function () { openModal(); }, logout: logout, current: auth, sync: mergeDown,
    handoffUrl: function (u) { return u || location.href; }, inApp: function () { return false; },
    groups: function () { return S.grp ? [{ id: S.grp, label: S.grp }] : []; }, group: function () { return S.grp; },
    groupLabel: function (g) { return g; }
  };

  /* The hand-off from the Insights app (and from login.js's handoffUrl):
     ?jemauth=<JSON {sid,name,pass}>. The app still registers a student the
     old way (a name and a password, written to the Firebase roster). On a
     course that records on the platform, that identity is kept on the
     device as the OLD sign-in; after the email code, enter() links it
     (/claim checks the password against the live roster) and the student
     is enrolled without typing the course code. Removed from the address
     bar first. The hidden instructor student `_jem` is never taken. */
  function readHandoff() {
    var m = /[?&]jemauth=([^&#]+)/.exec(location.search || ''); if (!m) return;
    try { var u = new URL(location.href); u.searchParams.delete('jemauth'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) {}
    var a = null; try { a = JSON.parse(decodeURIComponent(m[1])); } catch (e) { return; }
    if (!a || typeof a.sid !== 'string' || !a.pass || a.sid.charAt(0) === '_' || !/^[a-z0-9][a-z0-9-]{0,80}$/.test(a.sid)) return;
    var cur = jget(K + '_auth', null);
    if (cur && cur.lms) return;                       /* this device is already on the platform */
    lsSet(K + '_auth', JSON.stringify({ sid: a.sid, name: String(a.name || '').slice(0, 80), pass: String(a.pass), ts: Date.now() }));
  }
  readHandoff();

  var booted = false;
  function boot() {
    css(); wireWorkbook();
    if (booted) return; booted = true;
    var e = edition();
    if (e) { S.ed = e; S.role = 'student'; S.ok = true; }
    setPill();
    var old = jget(K + '_auth', null);
    if (sess()) {
      enter().then(function (ok) { if (!ok) setPill(); else askMail(); }, function () { setPill('off'); if (S.ed) { backfill(); } });
    } else if (!isInstructor() && C.ns && old && old.sid && old.pass != null && !old.lms && old.sid.charAt(0) !== '_') {
      /* 13 Dec 2026 · this device still holds the old site's sign-in: it opens the
         platform account made from it, with no question. A refusal falls back to the box. */
      passIn({ course: C.id, sid: old.sid, pass: old.pass }).then(function (ok) { if (!ok) setPill(); }, function (e) {
        setPill();
        if (e && (e.status === 409 || e.status === 404)) openModal('email', e.status === 409 ? e.message : ''); else if (e && e.status) openModal('pass', e.message); else setPill('off');
      });
    } else if (!isInstructor()) {
      var pd = pending();
      if (pd) { M.email = pd.email; M.name = pd.name || ''; }
      setTimeout(function () { if (!sess()) openModal(pd ? 'code' : 'email'); }, pd ? 300 : 1500);
    }
  }

  /* replay what the page asked for while this file was loading */
  var q = window.__lmsQ || []; window.__lmsQ = [];
  q.forEach(function (c) { try { window[c[0]][c[1]].apply(null, c[2]); } catch (e) {} });
  if (!q.length && document.body) boot();
})();
