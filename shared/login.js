/* =====================================================================
   SHARED · student identity that follows you between devices.

   The old model was a name box: progress lived in one browser's
   localStorage, so a student who did Week 1 on a laptop and Week 2 on a
   phone looked like two half-finished students. A name and a personal
   password let students pick up where they left off on another device.
   GBS students choose a four-digit code for new accounts. Existing
   accounts keep the password or code already in the roster.

     <body data-course="omba401">
     <script src="/shared/config.js"   defer></script>
     <script src="/shared/login.js"    defer></script>
     <script src="/shared/progress.js" defer></script>

   Storage — deliberately the same shape E1410's join.html already used,
   so that course's existing roster keeps working untouched:

     localStorage <key>_auth   {sid, name, pass}   (+ a 1-year cookie)
     <ns>/_roster/<sid>        {name, pass, ts}
     <ns>/<sid>/…              the student's progress

   On sign-in it PULLS remote progress and merges it into localStorage
   (union of completed sections, max of time spent), then hands identity
   to StatsTrack, which pushes the merged result back. Nothing is lost in
   either direction, and it does not matter which device is "ahead".

   Opt out of the automatic prompt on a page with:
     <script>window.COURSE_LOGIN_AUTO=false;</script>

   SUBGROUPS. A course whose config.js entry carries `groups` is one
   cohort taught twice a week in two rooms. A student registering for the
   first time must pick their group; it is written to

     <ns>/<sid>/grp        authoritative — the instructor can change it
     <ns>/_roster/<sid>.grp  a copy, taken at registration

   and cached in the auth blob. The node is authoritative because the
   roster is create-once in the database rules: nobody, instructor
   included, can rewrite _roster/<sid>, so a student who picks the wrong
   group could never be moved. `mergeDown` re-reads `grp` on every load,
   so a move made in the dashboard reaches the student silently.

   A missing `grp` is the FIRST group in the list, not "unknown" — that is
   what makes the whole cohort that registered before the split land in
   group 1 with no migration.
   ===================================================================== */
window.CourseLogin = (function () {
  "use strict";

  var CFG = window.CourseConfig;
  if (!CFG) { console.warn("login.js: /shared/config.js must load first"); return null; }
  var C = CFG.current();
  if (!C) return null;
  /* on the new platform /shared/lms.js signs students in (by email code) */
  if (C.lms) { CFG.lmsBoot(); return window.CourseLogin; }

  var DB = CFG.DB, NS = C.ns, K = C.key, T = C.theme;
  var personalCode = C.school === 'GBS';

  var STR = {
    en: {
      sib:"Signed in as {name} — the same name and code as in {course}.", sibDiff:"You are {name} in {course}, but someone named {name} is already registered in this course with a different code. Enter the code you were given for this course.",
      pill:"Sign in to save your progress",
      synced:" · synced",
      h:"Your course account",
      lead:"Sign in so your progress follows you between your laptop and your phone, and so your professor can see it.",
      tabNew:"First time", tabBack:"I have a password",
      nameL:"Full name", nameP:"First and last name",
      codeL:"Your password", codeP:"your password",
      pwL:"Choose a password", pwP:"anything you will remember",
      needPw:"Choose a password.",
      go:"Continue", back:"Sign in",
      later:"not now",
      madeH:"You're all set",
      madeP:"This is your password. You only need it to sign in on another device.",
      dupe:"That name is already registered. If it's you, use “I have a password”. A different student with the same name? Add your middle name.",
      nofind:"No account under that name. Check the spelling — use exactly the name you registered with — or start under “First time”.",
      bad:"That password doesn't match. Forgotten? Your instructor can look it up.",
      needName:"Please enter your first and last name.",
      grpL:"Which group are you in?",
      grpN:"Group",
      grpHelp:"Pick the session you actually attend — your presence is recorded in that room. Tell your instructor if you need to change it later.",
      needGrp:"Please choose your group.",
      needBoth:"Enter your name and your password.",
      net:"Network problem — try again in a moment.",
      refused:"The course database refused this — nothing was saved. Tell your instructor (the course's database rules may not be published yet).",
      merged:"Signed in. Bringing your progress across…",
      trialPill:"Trial: your work is not saved. Register to keep it",
      emailL:"Your email address", emailP:"name@example.com",
      needEmail:"Type your email address. Your instructor needs it to reach you.",
      askGo:"Ask to join this course",
      closedLead:"Registration for this course is not open. Your instructor accepts each request. Fill in the form below. You get access when your request is accepted.",
      waitH:"Your request is sent",
      waitP:"Your instructor has not answered yet. This course opens for you on this device when the request is accepted. You do not need to send it again.",
      pillWait:"Waiting for your instructor to accept your request",
      accepted:"Your request was accepted. You are signed in as {name}.",
      refusedReq:"Your request to join this course was refused. Write to your instructor if you think this is a mistake.",
      reqDupe:"A request under this name is already waiting for an answer. If another student has the same name as you, add your middle name."
    },
    fr: {
      sib:"Connecté·e en tant que {name} — même nom et même code que dans {course}.", sibDiff:"Vous êtes {name} dans {course}, mais quelqu'un nommé {name} est déjà inscrit dans ce cours avec un autre code. Entrez le code reçu pour ce cours.",
      pill:"Connectez-vous pour enregistrer votre progression",
      synced:" · synchronisé",
      h:"Votre compte de cours",
      lead:"Connectez-vous pour que votre progression vous suive entre votre ordinateur et votre téléphone, et que votre professeur puisse la voir.",
      tabNew:"Première fois", tabBack:"J'ai un mot de passe",
      nameL:"Nom complet", nameP:"Prénom et nom",
      codeL:"Votre mot de passe", codeP:"votre mot de passe",
      pwL:"Choisissez un mot de passe", pwP:"ce que vous voulez, facile à retenir",
      needPw:"Choisissez un mot de passe.",
      go:"Continuer", back:"Se connecter",
      later:"plus tard",
      madeH:"C'est fait",
      madeP:"Voici votre mot de passe. Il ne sert qu'à vous connecter sur un autre appareil.",
      dupe:"Ce nom est déjà enregistré. Si c'est vous, utilisez « J'ai un mot de passe ». Un autre étudiant du même nom ? Ajoutez votre deuxième prénom.",
      nofind:"Aucun compte à ce nom. Vérifiez l'orthographe — utilisez exactement le nom d'inscription — ou passez par « Première fois ».",
      bad:"Ce mot de passe ne correspond pas. Oublié ? Votre professeur peut le retrouver.",
      needName:"Veuillez entrer votre prénom et votre nom.",
      grpL:"Dans quel groupe êtes-vous ?",
      grpN:"Groupe",
      grpHelp:"Choisissez la séance à laquelle vous assistez — votre présence est enregistrée dans cette salle. Prévenez votre enseignant si elle doit changer.",
      needGrp:"Veuillez choisir votre groupe.",
      needBoth:"Entrez votre nom et votre mot de passe.",
      net:"Problème de réseau — réessayez dans un instant.",
      refused:"La base de données du cours a refusé l'enregistrement — rien n'a été sauvegardé. Prévenez votre enseignant (les règles de la base ne sont peut-être pas publiées).",
      merged:"Connecté. Récupération de votre progression…",
      trialPill:"Essai : votre travail n'est pas enregistré. Inscrivez-vous pour le garder",
      emailL:"Votre adresse e-mail", emailP:"nom@exemple.com",
      needEmail:"Écrivez votre adresse e-mail. Votre enseignant en a besoin pour vous joindre.",
      askGo:"Demander à rejoindre ce cours",
      closedLead:"Les inscriptions à ce cours ne sont pas ouvertes. Votre enseignant accepte chaque demande. Remplissez le formulaire ci-dessous. Vous aurez accès au cours quand votre demande sera acceptée.",
      waitH:"Votre demande est envoyée",
      waitP:"Votre enseignant n'a pas encore répondu. Ce cours s'ouvrira pour vous sur cet appareil quand la demande sera acceptée. Vous n'avez pas besoin de l'envoyer une deuxième fois.",
      pillWait:"En attente : votre enseignant doit accepter votre demande",
      accepted:"Votre demande a été acceptée. Vous êtes connecté·e en tant que {name}.",
      refusedReq:"Votre demande pour rejoindre ce cours a été refusée. Écrivez à votre enseignant si vous pensez que c'est une erreur.",
      reqDupe:"Une demande à ce nom attend déjà une réponse. Si un autre étudiant porte le même nom que vous, ajoutez votre deuxième prénom."
    }
  };
  function L(){
    var l=document.documentElement.getAttribute('data-lang');
    return STR[(l==='fr'||l==='en')?l:(C.lang==='fr'?'fr':'en')];
  }

  /* ---- subgroups ------------------------------------------------------
     GROUPS is [] for every course that has none, and every branch below
     short-circuits on that, so this file behaves exactly as it did for
     omba401, e1410 and the rest. */
  var GROUPS = (C.groups && C.groups.length) ? C.groups : [];
  function hasGroups(){ return GROUPS.length > 1; }
  function defGroup(){ return GROUPS.length ? GROUPS[0].id : ''; }
  function groupOf(id){
    for(var i=0;i<GROUPS.length;i++) if(GROUPS[i].id===id) return GROUPS[i];
    return GROUPS.length?GROUPS[0]:null;                 /* unknown = the default */
  }
  function groupLabel(id){ var g=groupOf(id); return g?(g.label||g.id):''; }

  function san(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function setCookie(k,v){
    var secure=personalCode&&location.protocol==='https:'?';secure':'';
    try{document.cookie=k+'='+encodeURIComponent(v)+';path=/;max-age=31536000;samesite=lax'+secure;}catch(e){}
  }
  function getCookie(k){try{var m=document.cookie.match('(?:^|; )'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'=([^;]*)');return m?decodeURIComponent(m[1]):'';}catch(e){return '';}}

  function get(path){return fetch(DB+'/'+NS+'/'+path+'.json').then(function(r){return r.json();});}
  function put(path,val){return fetch(DB+'/'+NS+'/'+path+'.json',{method:'PUT',body:JSON.stringify(val)});}

  /* ---- registration open or on request, and the email (20 Dec 2026) ----
     Jan Erik: "either I in admin 'open' the course for registrations, or if
     closed then it sends a notification to the app to admin with accept
     yes/no w. student name and course. we need their email when registering
     from now on."
       _site/reg/<ns> = false     registration is on request (absent = open);
                                  the switch is on /admin/, and the rules
                                  refuse a new _roster record while it is false
       <ns>/_regreq/<sid>         {name, pass, ts, grp?}  the request, written
                                  once by the student; the instructor adds
                                  st:'ok' (and writes the roster record) or
                                  st:'no'
       <ns>/_email/<sid>          {e, ts}  the address; only the instructor
                                  can read it, so it is NOT in _roster, which
                                  anyone who guesses a sid can read
     The device keeps the request as <key>_pending and looks at every page
     load whether the roster now holds it. */
  var REG=null;
  function regClosed(){
    if(!REG)REG=fetch(DB+'/_site/reg/'+NS+'.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(v){return v===false;}).catch(function(){return false;});
    return REG;
  }
  function pending(){ var p=null; try{p=JSON.parse(localStorage.getItem(K+'_pending')||'null');}catch(e){} return (p&&p.sid&&p.pass)?p:null; }
  function setPending(p){ try{ if(p)localStorage.setItem(K+'_pending',JSON.stringify(p)); else localStorage.removeItem(K+'_pending'); }catch(e){} }
  function validEmail(e){ return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e||''); }
  /* the address is kept on the device until the database has taken it */
  function saveEmail(sid,email){
    if(!email)return;
    function todo(){ try{localStorage.setItem(K+'_email_todo',JSON.stringify({sid:sid,e:email}));}catch(e){} }
    put('_email/'+sid,{e:email,ts:Date.now()}).then(function(r){
      if(r.ok){ try{localStorage.removeItem(K+'_email_todo');}catch(e){} } else todo();
    }).catch(todo);
  }
  function healEmail(){
    var v=null; try{v=JSON.parse(localStorage.getItem(K+'_email_todo')||'null');}catch(e){}
    if(v&&v.sid&&v.e)saveEmail(v.sid,v.e);
  }
  /* tell the instructor's phone: the sender reads the request back itself */
  function pingAdmin(sid){
    fetch(DB+'/_site/push.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(cfg){
      if(!cfg||!cfg.on||!cfg.url)return;
      fetch(String(cfg.url).replace(/\/+$/,'')+'/regreq',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ns:NS,sid:sid}),keepalive:true}).catch(function(){});
    }).catch(function(){});
  }

  /* ---- the instructor's two hats (23 Oct 2026) ----------------------------
     Jan Erik: "a single … login as instructor for all courses … let me be
     admin only … let that user have access to all courses as 'student'".
     The instructor's DEVICE is marked by /shared/admin-gate.js (`jem_instructor`)
     or carries the instructor account's session (`jem_fb_session`). On a
     course page it wears one of two hats, switched from the small bar this
     file draws at the bottom of the page:
       instructor view — as before: never prompted, nothing recorded;
       student view    — signed in as the HIDDEN student `_jem` in every
                         course: progress, answers, quizzes and presence are
                         recorded like a student's, so the page behaves
                         exactly as it does for the class.
     `_jem` is hidden by its leading underscore: the dashboards, insights,
     chat.html and board.html skip every key that starts with "_", the
     presence "held" rule ignores its marks, chat.js keeps it out of the
     class directory, and the GBS walls and team boards do not post it.
     Its roster password is in this public file, like everything here: it
     guards nothing but a test record. In the Insights app the instructor's
     course pages are handed this same identity (?jemauth=). */
  var JEM={sid:'_jem',name:'Jan Erik Meidell',pass:'jem-instructor'};
  function instructorDevice(){
    try{ if(localStorage.getItem('jem_instructor'))return true; }catch(e){}
    try{ var v=JSON.parse(localStorage.getItem('jem_fb_session')||'null'); if(v&&v.rt)return true; }catch(e){}
    return !!getCookie('jem_instructor');
  }
  function hat(){
    if(!instructorDevice())return '';
    var v=''; try{ v=localStorage.getItem('jem_view')||''; }catch(e){}
    return v==='student'?'student':'instructor';
  }
  function setHat(v){
    try{ if(v==='student')localStorage.setItem('jem_view','student'); else localStorage.removeItem('jem_view'); }catch(e){}
    location.reload();
  }
  function auth(){
    var a=null;
    try{a=JSON.parse(localStorage.getItem(K+'_auth')||'null');}catch(e){}
    if(!a){var c=getCookie(K+'_auth'); if(c){try{a=JSON.parse(c);}catch(e){}}}
    if(a&&a.sid===JEM.sid&&hat()==='instructor')return null;   /* the hidden student only exists in student view */
    return (a&&a.sid)?a:null;
  }
  /* The instructor's device in instructor view: never prompted, the pill
     just says who it is. A real student identity saved on this device
     still wins, for testing. */
  function instructor(){
    return hat()==='instructor'?'Jan Erik Meidell':'';
  }
  function saveAuth(a){
    if(hasGroups()&&!a.grp)a.grp=defGroup();
    a.ts=Date.now();
    try{localStorage.removeItem(K+'_trial');}catch(e){}   /* a trial visitor who registers keeps the work */
    persistAuth(a);
  }
  function persistAuth(a){
    var j=JSON.stringify(a);
    try{localStorage.setItem(K+'_auth',j);localStorage.setItem(K+'_name',a.name);localStorage.setItem(K+'_sid',a.sid);}catch(e){}
    setCookie(K+'_auth',j);setCookie(K+'_name',a.name);setCookie(K+'_sid',a.sid);
  }
  /* The group recorded on the server wins over the one cached here, so an
     instructor moving a student between rooms takes effect on their next
     load without them doing anything. */
  function setGroup(g){
    var a=auth(); if(!a||!g||a.grp===g)return;
    a.grp=g; saveAuth(a);
    try{ document.dispatchEvent(new CustomEvent('course-group',{detail:{grp:g}})); }catch(e){}
  }
  function logout(){
    try{localStorage.removeItem(K+'_auth');}catch(e){}
    setCookie(K+'_auth','');
    location.reload();
  }

  /* ---- pull the other devices' work down and merge it in ----
     Union for completed sections, max for time spent, remote fills gaps for
     scores and workbook text. Local is never overwritten by an older remote
     value, so whichever device is ahead wins per field. Returns whether
     anything actually changed. */
  function mergeDown(sid){
    return get(sid).then(function(node){
      if(!node)return false;
      var changed=false;
      if(hasGroups()&&node.grp)setGroup(node.grp);
      var mods=node.mod||{};
      Object.keys(mods).forEach(function(mod){
        var m=mods[mod]||{};
        var kd=K+'_done_'+mod, local={};
        try{local=JSON.parse(localStorage.getItem(kd)||'{}')||{};}catch(e){}
        var touched=false;
        Object.keys(m.done||{}).forEach(function(id){
          if(m.done[id]&&!local[id]){local[id]=true;touched=true;}
        });
        if(touched){try{localStorage.setItem(kd,JSON.stringify(local));}catch(e){}changed=true;}

        var ks=K+'_secs_'+mod;
        var ls=parseInt(localStorage.getItem(ks)||'0',10)||0;
        if((m.secs||0)>ls){try{localStorage.setItem(ks,String(m.secs));}catch(e){}changed=true;}

        var kc=K+'_score_'+mod;
        if(m.score&&!localStorage.getItem(kc)){try{localStorage.setItem(kc,m.score);}catch(e){}changed=true;}

        var km=K+'_meta_'+mod;
        if(!localStorage.getItem(km)&&(m.title||m.total)){
          try{localStorage.setItem(km,JSON.stringify({title:m.title,total:m.total}));}catch(e){}
        }
      });
      var work=node.work||{};
      Object.keys(work).forEach(function(id){
        var kw=K+'_work_'+id, it=work[id]||{};
        if(it.v!=null&&localStorage.getItem(kw)==null){
          try{localStorage.setItem(kw,it.v);}catch(e){}changed=true;
        }
      });
      return changed;
    }).catch(function(){return false;});
  }

  /* Hand identity to the progress engine, which pushes the merged local
     state back up. Reload once if the merge actually brought work across,
     so the page redraws with it. */
  function adopt(a,wasMerged){
    if(window.StatsTrack&&window.StatsTrack.setIdentity)window.StatsTrack.setIdentity(a.name,a.sid);
    renderPill();
    if(wasMerged){
      var flag=K+'_merged_once';
      var already=false; try{already=sessionStorage.getItem(flag)==='1';}catch(e){}
      if(!already){ try{sessionStorage.setItem(flag,'1');}catch(e){} location.reload(); }
    }
  }

  /* ---- UI ---- */
  function css(){
    if(document.getElementById('cl-css'))return;
    var s=document.createElement('style'); s.id='cl-css';
    /* 18 Dec 2026 (Jan Erik: "make also the popup (connection to account) the site style rather than the
       school"): the pill, the sign-in box and the password card use the site's strict palette (shared/strict.css,
       the instructor pages' look) in every course, never the course theme. Dark follows data-theme="dark". */
    s.textContent=
    '#cl-pill,#cl-modal{--cl-acc:#1F3A5F;--cl-acc2:#2C4F80;--cl-ink:#14171A;--cl-ink2:#3B4148;--cl-grey:#666C74;--cl-card:#FFFFFF;'+
    '--cl-wash:#F5F5F6;--cl-line:#DADCE0;--cl-line2:#B9BDC3;--cl-bad:#A32323;}'+
    ':root[data-theme="dark"] #cl-pill,:root[data-theme="dark"] #cl-modal,html[data-atheme="dark"] #cl-pill,html[data-atheme="dark"] #cl-modal{'+
    '--cl-acc:#4F86D1;--cl-acc2:#6497DC;--cl-ink:#E6E8EB;--cl-ink2:#C2C7CE;--cl-grey:#979EA7;--cl-card:#191D22;--cl-wash:#21262C;'+
    '--cl-line:#2E343B;--cl-line2:#4A525B;--cl-bad:#EE7B7B;}'+
    '#cl-pill{position:fixed;right:14px;bottom:14px;z-index:300;background:var(--cl-card);border:1px solid var(--cl-line2);'+
    'color:var(--cl-ink);font:600 12px/1.25 "Helvetica Neue",Helvetica,Arial,sans-serif;border-radius:4px;padding:9px 13px;'+
    'cursor:pointer;box-shadow:none;max-width:250px;}'+
    '#cl-pill:hover{border-color:var(--cl-acc);}'+
    '#cl-pill.unset{border-color:var(--cl-acc);animation:clp 2s infinite;}'+
    '#cl-pill.inst{border-color:transparent;background:transparent;box-shadow:none;font-weight:600;font-size:11px;opacity:.45;padding:6px 10px;animation:none;}'+
    '#cl-pill.inst:hover{opacity:.9;}'+
    '@keyframes clp{0%,100%{box-shadow:0 0 0 0 rgba(31,58,95,.35);}50%{box-shadow:0 0 0 5px rgba(31,58,95,0);}}'+
    '@media (prefers-reduced-motion:reduce){#cl-pill.unset{animation:none;}}'+
    '#cl-modal{position:fixed;inset:0;z-index:401;background:rgba(20,23,26,.45);display:none;align-items:center;justify-content:center;padding:18px;}'+
    '#cl-modal.on{display:flex;}'+
    '#cl-box{background:var(--cl-card);border:1px solid var(--cl-line);border-radius:4px;padding:24px 22px;max-width:380px;width:100%;text-align:left;'+
    'color:var(--cl-ink);font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;box-shadow:none;}'+
    '#cl-box h3{font:700 18px/1.3 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:0;margin:0 0 6px;color:var(--cl-ink);}'+
    '#cl-box .lead{font-size:13px;color:var(--cl-grey);margin-bottom:16px;line-height:1.5;}'+
    '.cl-tabs{display:flex;gap:0;margin-bottom:16px;border:1px solid var(--cl-line);border-radius:4px;overflow:hidden;}'+
    '.cl-tab{flex:1;background:var(--cl-card);border:none;border-right:1px solid var(--cl-line);color:var(--cl-ink2);border-radius:0;'+
    'padding:8px;font:600 12.5px "Helvetica Neue",Arial,sans-serif;cursor:pointer;}'+
    '.cl-tab:last-child{border-right:none;}'+
    '.cl-tab.on{background:var(--cl-acc);color:#fff;}'+
    '#cl-box label{display:block;text-align:left;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;'+
    'font-weight:700;color:var(--cl-grey);margin:0 0 4px;}'+
    '#cl-box input{width:100%;box-sizing:border-box;background:var(--cl-card);border:1px solid var(--cl-line);border-radius:4px;'+
    'color:var(--cl-ink);font:15px "Helvetica Neue",Arial,sans-serif;padding:10px 12px;margin-bottom:12px;}'+
    '#cl-box input:focus{outline:none;border-color:var(--cl-acc);}'+
    '#cl-code{text-align:center;letter-spacing:2px;font-size:17px;}'+
    '.cl-grps{display:flex;gap:8px;margin:0 0 6px;}'+
    '.cl-grp{flex:1;background:var(--cl-card);border:1px solid var(--cl-line);border-radius:4px;padding:11px 8px;'+
    'cursor:pointer;text-align:center;color:var(--cl-ink);font:700 14px "Helvetica Neue",Arial,sans-serif;}'+
    '.cl-grp .n{display:block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--cl-grey);font-weight:700;margin-bottom:2px;}'+
    '.cl-grp.on{background:var(--cl-acc);border-color:var(--cl-acc);color:#fff;}'+
    '.cl-grp.on .n{color:#fff;opacity:.85;}'+
    '.cl-ghelp{font-size:11.5px;color:var(--cl-grey);line-height:1.45;text-align:left;margin:0 0 12px;}'+
    '#cl-go{width:100%;background:var(--cl-acc);color:#fff;border:1px solid var(--cl-acc);border-radius:4px;padding:11px;'+
    'font:600 13px "Helvetica Neue",Arial,sans-serif;cursor:pointer;}'+
    '#cl-go:hover{background:var(--cl-acc2);border-color:var(--cl-acc2);}'+
    '#cl-later{display:block;margin:12px auto 0;color:var(--cl-grey);font-size:12px;cursor:pointer;background:none;border:none;}'+
    '#cl-err{color:var(--cl-bad);font-size:12.5px;margin-top:10px;min-height:16px;line-height:1.45;}'+
    '.cl-pass{background:var(--cl-wash);border:1px solid var(--cl-line);border-radius:4px;color:var(--cl-ink);padding:20px 18px;margin-top:6px;text-align:center;}'+
    '.cl-pass .t{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--cl-grey);}'+
    '.cl-pass .v{font-size:30px;font-weight:700;letter-spacing:2px;margin:8px 0 6px;word-break:break-all;color:var(--cl-acc);}'+
    '.cl-pass p{font-size:12.5px;color:var(--cl-ink2);margin:0;}';
    document.head.appendChild(s);
  }

  /* ---- the app (18 Oct 2026) ----
     The "Insights" app shows these same pages in a WebView and identifies
     itself with "JEMCourses" in the user agent. It signs a page in without
     asking by appending ?jemauth=... — see readHandoff(). There is no link
     from the web back into the app: the same name and password work on
     both sides, and that is the whole story for a student. */
  function inApp(){ return /JEMCourses/.test(navigator.userAgent||''); }
  function handoffUrl(a,url){
    try{ var u=new URL(url||location.href); u.searchParams.delete('jemauth');
         u.searchParams.set('jemauth',JSON.stringify({sid:a.sid,name:a.name,pass:a.pass})); return u.toString(); }
    catch(e){ return url||location.href; }
  }

  function renderPill(){
    if(document.getElementById('topWho'))return;   /* page has its own chip */
    css();
    var a=auth(), t=L();
    var p=document.getElementById('cl-pill');
    if(!p){p=document.createElement('div');p.id='cl-pill';document.body.appendChild(p);p.addEventListener('click',function(){ if(hat())return; open(); });}
    if(a&&a.sid===JEM.sid){p.className='';p.textContent='🎓 '+a.name+' · student view, hidden';p.title='Recorded under the hidden account _jem; switch with the bar below';}
    else if(a){p.className='';
          p.textContent='👤 '+a.name+(hasGroups()?' · '+groupLabel(a.grp):'')+t.synced;}
    else if(instructor()){p.className='inst';p.textContent=instructor();p.title='Instructor';}
    else{p.className='unset';p.textContent=pending()?t.pillWait:(CFG.trial&&CFG.trial()?t.trialPill:t.pill);}
  }

  var mode='new', CLOSED=false;
  function open(){
    css();
    var t=L();
    var m=document.getElementById('cl-modal');
    if(!m){
      m=document.createElement('div');m.id='cl-modal';
      m.innerHTML='<div id="cl-box">'+
        '<h3 id="cl-h"></h3><div class="lead" id="cl-lead"></div>'+
        '<div class="cl-tabs"><button class="cl-tab on" id="cl-tnew"></button><button class="cl-tab" id="cl-tback"></button></div>'+
        '<div id="cl-form">'+
          '<label for="cl-name" id="cl-nameL"></label><input id="cl-name" autocomplete="name">'+
          '<div id="cl-emailwrap"><label for="cl-email" id="cl-emailL"></label><input id="cl-email" type="email" inputmode="email" autocomplete="email" autocapitalize="none"></div>'+
          '<div id="cl-grpwrap"><label id="cl-grpL"></label><div class="cl-grps" id="cl-grps"></div>'+
            '<div class="cl-ghelp" id="cl-ghelp"></div></div>'+
          '<div id="cl-pwwrap"><label for="cl-pw" id="cl-pwL"></label><input id="cl-pw" autocomplete="new-password" autocapitalize="none"></div>'+
          '<div id="cl-codewrap"><label for="cl-code" id="cl-codeL"></label><input id="cl-code" autocomplete="current-password" autocapitalize="none"></div>'+
          '<button id="cl-go"></button><div id="cl-err"></div>'+
          '<button id="cl-later"></button>'+
        '</div>'+
        '<div id="cl-done" style="display:none"></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click',function(e){if(e.target===m)m.classList.remove('on');});
      document.getElementById('cl-tnew').addEventListener('click',function(){setMode('new');});
      document.getElementById('cl-tback').addEventListener('click',function(){setMode('back');});
      document.getElementById('cl-go').addEventListener('click',submit);
      document.getElementById('cl-later').addEventListener('click',function(){m.classList.remove('on');});
      document.getElementById('cl-name').addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
      document.getElementById('cl-code').addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
      document.getElementById('cl-pw').addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
    }
    document.getElementById('cl-h').textContent=t.h;
    document.getElementById('cl-lead').textContent=t.lead;
    document.getElementById('cl-tnew').textContent=t.tabNew;
    document.getElementById('cl-tback').textContent=t.tabBack;
    document.getElementById('cl-nameL').textContent=t.nameL;
    document.getElementById('cl-codeL').textContent=t.codeL;
    document.getElementById('cl-name').placeholder=t.nameP;
    document.getElementById('cl-code').placeholder=t.codeP;
    document.getElementById('cl-pwL').textContent=t.pwL;
    document.getElementById('cl-pw').placeholder=t.pwP;
    document.getElementById('cl-later').textContent=t.later;
    document.getElementById('cl-emailL').textContent=t.emailL;
    document.getElementById('cl-email').placeholder=t.emailP;
    document.getElementById('cl-form').style.display='';
    document.getElementById('cl-done').style.display='none';
    if(!auth()&&pending()){ showWait(); m.classList.add('on'); return; }
    regClosed().then(function(c){ CLOSED=c; if(c){ var keep=document.getElementById('cl-err').textContent; document.getElementById('cl-lead').textContent=t.closedLead; setMode(mode); if(keep)err(keep); } });
    if(hasGroups()){
      document.getElementById('cl-grpL').textContent=t.grpL;
      document.getElementById('cl-ghelp').textContent=t.grpHelp;
      var box=document.getElementById('cl-grps');
      if(!box.childNodes.length){
        box.innerHTML=GROUPS.map(function(g){
          return '<button type="button" class="cl-grp" data-grp="'+esc(g.id)+'">'+
                 '<span class="n">'+esc(g.n?(t.grpN+' '+g.n):'')+'</span>'+esc(g.label||g.id)+'</button>';
        }).join('');
        Array.prototype.forEach.call(box.querySelectorAll('[data-grp]'),function(b){
          b.addEventListener('click',function(){ pickGroup(b.getAttribute('data-grp')); });
        });
      }
      paintGroup();
    }
    if(PREFILL){
      document.getElementById('cl-name').value=PREFILL.name||'';
      setMode(PREFILL.mode||mode);
      if(PREFILL.hint)err(PREFILL.hint);
      var pf=PREFILL; PREFILL=null;
      m.classList.add('on');
      setTimeout(function(){document.getElementById(pf.mode==='back'?'cl-code':'cl-name').focus();},50);
      return;
    }
    setMode(mode);
    m.classList.add('on');
    setTimeout(function(){document.getElementById('cl-name').focus();},50);
  }

  function setMode(x){
    mode=x; var t=L();
    document.getElementById('cl-tnew').classList.toggle('on',x==='new');
    document.getElementById('cl-tback').classList.toggle('on',x==='back');
    document.getElementById('cl-codewrap').style.display=(x==='back')?'block':'none';
    document.getElementById('cl-pwwrap').style.display=(x==='new')?'block':'none';
    document.getElementById('cl-emailwrap').style.display=(x==='new')?'block':'none';
    /* Only a NEW student chooses. Coming back with a code, the group is
       whatever the register says — asking again would let a student move
       themselves out of the room they are marked absent in. */
    document.getElementById('cl-grpwrap').style.display=(hasGroups()&&x==='new')?'block':'none';
    document.getElementById('cl-go').textContent=(x==='back')?t.back:(CLOSED?t.askGo:t.go);
    document.getElementById('cl-err').textContent='';
  }
  function err(m){document.getElementById('cl-err').textContent=m;}

  /* Nothing is pre-selected: a default here would quietly put half the
     Wednesday room in the Monday register. */
  var pickedGrp=null;
  function pickGroup(g){ pickedGrp=g; paintGroup(); err(''); }
  function paintGroup(){
    var box=document.getElementById('cl-grps'); if(!box)return;
    Array.prototype.forEach.call(box.querySelectorAll('[data-grp]'),function(b){
      b.classList.toggle('on',b.getAttribute('data-grp')===pickedGrp);
    });
  }

  function submit(){
    var t=L();
    var name=(document.getElementById('cl-name').value||'').trim();
    var sid=san(name);
    if(mode==='back'){
      var code=(document.getElementById('cl-code').value||'').trim();
      if(!name||!code){err(t.needBoth);return;}
      err('…');
      get('_roster/'+sid).then(function(rec){
        if(rec&&rec.error){err(t.refused);return;}
        if(!rec||!rec.pass){err(t.nofind);return;}
        if(String(rec.pass)!==code){err(t.bad);return;}
        var a={sid:sid,name:rec.name||name,pass:code};
        if(hasGroups())a.grp=rec.grp||defGroup();   /* mergeDown may correct it from the node */
        saveAuth(a);
        err(t.merged);
        mergeDown(sid).then(function(ch){
          document.getElementById('cl-modal').classList.remove('on');
          adopt(a,ch);
        });
      }).catch(function(){err(t.net);});
      return;
    }
    if(!name||name.indexOf(' ')<0||sid.length<3){err(t.needName);return;}
    if(hasGroups()&&!pickedGrp){err(t.needGrp);return;}
    var pw=(document.getElementById('cl-pw').value||'').trim();
    var validPassword=!!pw;   /* any password, in every course (20 Dec 2026) */
    if(!validPassword){err(t.needPw);return;}
    var email=(document.getElementById('cl-email').value||'').trim();
    if(!validEmail(email)){err(t.needEmail);return;}
    err('…');
    Promise.all([get('_roster/'+sid),regClosed()]).then(function(both){
      var existing=both[0];
      if(existing&&existing.error){ err(t.refused); return; }
      if(existing&&existing.pass){ setMode('back'); err(t.dupe); return; }
      /* Keep pass as a string so leading zeroes survive and the existing
         roster, app hand-off and sibling sign-in can use the same record. */
      var pass=pw, ts=Date.now();
      var grp=hasGroups()?pickedGrp:null;
      var rec={name:name,pass:pass,ts:ts};
      if(grp)rec.grp=grp;
      if(both[1])return askToJoin({sid:sid,name:name,pass:pass,grp:grp,email:email,ts:ts});
      var writes=[
        put('_roster/'+sid,rec),
        put(sid+'/name',name), put(sid+'/sid',sid),
        put(sid+'/createdAt',ts), put(sid+'/updatedAt',ts)
      ];
      /* The node, not the roster, is where the group is read from: the
         roster is create-once in the rules, so this copy can never be
         corrected, and the node can. */
      if(grp)writes.push(put(sid+'/grp',grp));
      /* ⚠ fetch() does not reject on 401. Until Sept 2026 a refused write
         (a namespace whose rules were never published — mba401) came back
         here as success: the student was shown a code, their device saved
         it, and nothing reached the database, so they never appeared on the
         dashboard. Check every response. */
      return Promise.all(writes).then(function(rs){
        if(rs.some(function(r){return !r.ok;})){ err(t.refused); return; }
        var a={sid:sid,name:name,pass:pass};
        if(grp)a.grp=grp;
        saveAuth(a);
        saveEmail(sid,email);
        showCode(a);
        if(window.StatsTrack&&window.StatsTrack.setIdentity)window.StatsTrack.setIdentity(name,sid);
        renderPill();
      });
    }).catch(function(){err(t.net);});
  }

  /* registration on request: write the request, never the roster */
  function askToJoin(p){
    var t=L();
    return get('_regreq/'+p.sid).then(function(q){
      if(q&&q.error){ err(t.refused); return; }
      if(q&&q.name){
        if(q.st==='no'){ err(t.refusedReq); return; }
        if(String(q.pass)!==p.pass){ err(t.reqDupe); return; }
        setPending(p); showWait(); renderPill(); return;        /* the same person asking again */
      }
      var rec={name:p.name,pass:p.pass,ts:p.ts}; if(p.grp)rec.grp=p.grp;
      return put('_regreq/'+p.sid,rec).then(function(r){
        if(!r.ok){ err(t.refused); return; }
        saveEmail(p.sid,p.email);
        setPending(p); pingAdmin(p.sid);
        showWait(); renderPill();
      });
    });
  }
  function showWait(){
    var t=L();
    document.getElementById('cl-form').style.display='none';
    var d=document.getElementById('cl-done');
    d.style.display='block';
    d.innerHTML='<div class="cl-pass"><div class="t">'+esc(t.waitH)+'</div><p>'+esc(t.waitP)+'</p></div>'+
                '<button id="cl-close" style="margin-top:14px;width:100%;background:var(--cl-acc);color:#fff;border:none;'+
                'border-radius:4px;padding:11px;font:600 13px \'Helvetica Neue\',Arial,sans-serif;cursor:pointer">OK</button>';
    document.getElementById('cl-close').addEventListener('click',function(){
      document.getElementById('cl-modal').classList.remove('on');
    });
  }
  /* a request is waiting on this device: 'in' = accepted and signed in,
     'wait' = no answer yet, 'no' = refused (the prompt says so) */
  function checkPending(){
    var p=pending(), t=L(); if(!p)return Promise.resolve('');
    return get('_roster/'+p.sid).then(function(rec){
      if(rec&&rec.pass&&String(rec.pass)===String(p.pass)){
        setPending(null);
        var a={sid:p.sid,name:rec.name||p.name,pass:String(p.pass)}, ts=Date.now();
        if(hasGroups())a.grp=rec.grp||p.grp||defGroup();
        saveAuth(a); renderPill();
        put(p.sid+'/name',a.name); put(p.sid+'/sid',p.sid); put(p.sid+'/updatedAt',ts);
        if(a.grp)put(p.sid+'/grp',a.grp);
        toast(fmt(t.accepted,{name:a.name,course:''}));
        return mergeDown(p.sid).then(function(ch){ adopt(a,ch); return 'in'; });
      }
      return get('_regreq/'+p.sid+'/st').then(function(st){
        if(st==='no'){ setPending(null); PREFILL={name:p.name,hint:t.refusedReq}; return 'no'; }
        return 'wait';
      });
    }).catch(function(){return 'wait';});
  }

  function showCode(a){
    var t=L();
    document.getElementById('cl-form').style.display='none';
    var d=document.getElementById('cl-done');
    d.style.display='block';
    d.innerHTML='<div class="cl-pass"><div class="t">'+esc(t.madeH)+'</div><div class="v">'+esc(a.pass)+'</div>'+
                '<p>'+esc(t.madeP)+'</p>'+
                (hasGroups()&&a.grp?'<p style="margin-top:9px;opacity:.9">'+esc(t.grpL)+' <b>'+esc(groupLabel(a.grp))+'</b></p>':'')+
                '</div>'+
                '<button id="cl-close" style="margin-top:14px;width:100%;background:var(--cl-acc);color:#fff;border:none;'+
                'border-radius:4px;padding:11px;font:600 13px \'Helvetica Neue\',Arial,sans-serif;cursor:pointer">OK</button>';
    document.getElementById('cl-close').addEventListener('click',function(){
      document.getElementById('cl-modal').classList.remove('on');
    });
  }

  /* A device can hold a code the database never received — see the ⚠ in
     submit(). If the roster answers with a plain null (readable, absent),
     write the record now: `_roster/$sid` is create-once, so this can only
     ever fill a gap, never overwrite anyone. A refused read ({error}) is
     left alone. Without this, the code on the student's screen would never
     work on a second device. */
  function healRoster(a){
    if(!a||!a.sid||!a.pass)return;
    Promise.all([get('_roster/'+a.sid),regClosed()]).then(function(v){
      if(v[0]!==null||v[1])return;
      var r={name:a.name||a.sid,pass:String(a.pass),ts:Date.now()};
      if(a.grp)r.grp=a.grp;
      put('_roster/'+a.sid,r);
    }).catch(function(){});
  }

  /* ---- one school, one sign-in (8 Oct 2026) ----
     A student known to another course in the SAME SCHOOL FOLDER (HEG,
     SUMAS, UMEF, GBS — `school` in config.js, the first segment of `dir`)
     is not asked to register again. On a page with no identity of its own,
     look at the sibling courses' saved identities (<key>_auth, newest
     first), and carry the SAME sid, name and six-digit code into this
     course: register them here silently if the roster has no such sid,
     sign them in silently if it has it with the same code. One name, one
     code, every course of the school. Two cases fall back to the prompt:
     a course with subgroups (the student must choose a room — nothing may
     choose for them), and a roster that already holds this sid with a
     DIFFERENT code (a namesake, or a student who registered twice) — then
     the "I have a code" tab opens with the name filled in and says why.
     A refused read (rules not deployed) does nothing special. */
  var PREFILL=null;
  function fmt(t,v){return String(t).replace(/\{name\}/g,v.name).replace(/\{course\}/g,v.course);}
  function toast(msg){
    css();
    var d=document.createElement('div'); d.id='cl-toast';
    d.style.cssText='position:fixed;left:12px;bottom:70px;max-width:min(92vw,420px);z-index:9998;background:#1f2937;color:#fff;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;padding:10px 14px;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.25);';
    d.textContent=msg; document.body.appendChild(d);
    setTimeout(function(){ if(d.parentNode)d.parentNode.removeChild(d); },7000);
  }
  function siblingAuth(){
    var sibs=(CFG.siblings&&CFG.siblings(C.id))||[], best=null;
    sibs.forEach(function(sb){
      var a=null;
      try{a=JSON.parse(localStorage.getItem(sb.key+'_auth')||'null');}catch(e){}
      if(!a){var c=getCookie(sb.key+'_auth'); if(c){try{a=JSON.parse(c);}catch(e){}}}
      if(a&&a.sid&&a.pass&&(!best||(a.ts||0)>(best.a.ts||0)))best={a:a,from:sb};
    });
    return best;
  }
  function adoptFromSibling(){
    var hit=siblingAuth(); if(!hit)return Promise.resolve(false);
    var src=hit.a, from=hit.from, t=L(), sid=src.sid, name=src.name||sid, pass=String(src.pass);
    if(hasGroups()){ PREFILL={name:name}; return Promise.resolve(false); }   /* the room is theirs to choose */
    return Promise.all([get('_roster/'+sid),regClosed()]).then(function(v){
      var rec=v[0];
      if(rec&&rec.error)return false;
      if(!(rec&&rec.pass)&&v[1]){ PREFILL={name:name}; return false; }   /* registration on request: they ask */
      if(rec&&rec.pass){
        if(String(rec.pass)!==pass){ PREFILL={name:name,mode:'back',hint:fmt(t.sibDiff,{name:name,course:from.label})}; return false; }
        var a={sid:sid,name:rec.name||name,pass:pass};
        saveAuth(a); renderPill();
        return mergeDown(sid).then(function(ch){ toast(fmt(t.sib,{name:a.name,course:from.label})); adopt(a,ch); return true; });
      }
      /* not known here yet: register with the same name and code */
      var ts=Date.now(), recNew={name:name,pass:pass,ts:ts};
      var writes=[ put('_roster/'+sid,recNew), put(sid+'/name',name), put(sid+'/sid',sid), put(sid+'/createdAt',ts), put(sid+'/updatedAt',ts) ];
      return Promise.all(writes).then(function(rs){
        if(rs.some(function(r){return !r.ok;}))return false;      /* refused: the prompt will say so */
        var a={sid:sid,name:name,pass:pass};
        saveAuth(a); renderPill();
        if(window.StatsTrack&&window.StatsTrack.setIdentity)window.StatsTrack.setIdentity(name,sid);
        toast(fmt(t.sib,{name:name,course:from.label}));
        return true;
      });
    }).catch(function(){return false;});
  }

  /* ---- hand-off from the app or the browser: ?jemauth=<JSON {sid,name,pass}> ----
     Verified against the roster exactly like a sibling identity: same
     password → signed in and merged; unknown here → registered silently;
     a different password → the prompt opens on the password tab. The
     parameter is removed from the address bar before anything else runs. */
  function readHandoff(){
    var m=/[?&]jemauth=([^&#]+)/.exec(location.search||''); if(!m)return null;
    var src=null; try{ src=JSON.parse(decodeURIComponent(m[1])); }catch(e){}
    try{ var u=new URL(location.href); u.searchParams.delete('jemauth'); history.replaceState(null,'',u.pathname+u.search+u.hash); }catch(e){}
    return (src&&src.sid&&src.pass)?src:null;
  }
  function adoptHandoff(src){
    var t=L(), sid=san(src.sid)||String(src.sid), name=src.name||sid, pass=String(src.pass);
    var cur=auth(); if(cur&&cur.sid===sid)return Promise.resolve(false);   /* already this person: the normal boot merges */
    return Promise.all([get('_roster/'+sid),regClosed()]).then(function(v){
      var rec=v[0];
      if(rec&&rec.error)return false;
      if(!(rec&&rec.pass)&&v[1]){ PREFILL={name:name}; return false; }   /* registration on request: they ask */
      if(rec&&rec.pass){
        if(String(rec.pass)!==pass){ PREFILL={name:name,mode:'back',hint:t.bad}; return false; }
        var a={sid:sid,name:rec.name||name,pass:pass};
        if(hasGroups())a.grp=rec.grp||defGroup();
        saveAuth(a); renderPill();
        return mergeDown(sid).then(function(ch){ adopt(a,ch); return true; });
      }
      if(hasGroups()){ PREFILL={name:name}; return false; }          /* the room is theirs to choose */
      var ts=Date.now(), recNew={name:name,pass:pass,ts:ts};
      var writes=[ put('_roster/'+sid,recNew), put(sid+'/name',name), put(sid+'/sid',sid), put(sid+'/createdAt',ts), put(sid+'/updatedAt',ts) ];
      return Promise.all(writes).then(function(rs){
        if(rs.some(function(r){return !r.ok;}))return false;
        var a={sid:sid,name:name,pass:pass};
        saveAuth(a); renderPill();
        if(window.StatsTrack&&window.StatsTrack.setIdentity)window.StatsTrack.setIdentity(name,sid);
        return true;
      });
    }).catch(function(){return false;});
  }

  /* ---- student view: the hidden student, in every course ---- */
  function enterStudentView(){
    var a={sid:JEM.sid,name:JEM.name,pass:JEM.pass};
    if(hasGroups())a.grp=defGroup();
    saveAuth(a); renderPill();
    get('_roster/'+JEM.sid).then(function(rec){
      if(rec&&rec.error)return null;
      if(rec&&rec.pass)return true;
      var ts=Date.now(), r={name:JEM.name,pass:JEM.pass,ts:ts};
      if(a.grp)r.grp=a.grp;
      return Promise.all([ put('_roster/'+JEM.sid,r), put(JEM.sid+'/name',JEM.name), put(JEM.sid+'/sid',JEM.sid),
                           put(JEM.sid+'/createdAt',ts), put(JEM.sid+'/updatedAt',ts) ])
        .then(function(rs){ return !rs.some(function(x){return !x.ok;}); });
    }).catch(function(){return null;}).then(function(ok){
      if(ok===false)toast('Student view: the course database refused the hidden account — nothing will be saved here.');
      return mergeDown(JEM.sid);
    }).then(function(ch){ adopt(a,ch); });
  }
  /* the switch between the two hats: a small bar at the bottom of every course page */
  function hatBar(){
    var h=hat(); if(!h||inApp())return;
    if(document.getElementById('jem-hat'))return;
    var b=document.createElement('div'); b.id='jem-hat';
    b.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:320;display:flex;gap:2px;'+
      'background:rgba(15,25,35,.82);border-radius:4px;padding:3px;font:700 11.5px/1 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25);';
    function btn(v,label){var x=document.createElement('button');x.type='button';x.textContent=label;
      x.style.cssText='border:none;border-radius:3px;padding:7px 11px;cursor:pointer;font:inherit;'+(h===v?'background:#fff;color:#0f1923;':'background:transparent;color:#cfd8e3;');
      x.title=v==='student'?'See and do everything as a student, recorded under a hidden account':'Instructor view: release buttons, quiz launch, nothing recorded';
      x.addEventListener('click',function(){ if(h!==v)setHat(v); });return x;}
    b.appendChild(btn('instructor','👁 Instructor'));b.appendChild(btn('student','🎓 Student (hidden)'));
    var r=document.createElement('button');r.type='button';r.textContent='↺ Reset';
    r.title='Forget everything clicked or typed in this course on this device (and the hidden student\'s record), then reload';
    r.style.cssText='border:none;border-left:1px solid rgba(255,255,255,.18);border-radius:0 3px 3px 0;padding:7px 11px;cursor:pointer;font:inherit;background:transparent;color:#f3c98b;';
    r.addEventListener('click',resetCourse);b.appendChild(r);
    document.body.appendChild(b);
  }
  /* ↺ Reset (instructor devices only): wipes this course's answers on this
     device — every localStorage key under the course prefix except the
     sign-in and the instructor's own records (the reflection draws) — and,
     because a reload would otherwise pull it back, the hidden student's
     mod/ work/ team in the database, with the instructor account's token.
     Walls are left alone: they never carry the hidden student. */
  function resetCourse(){
    if(!confirm('Reset this course on this device?\n\nEvery answer, pick, tick and progress you made here (in either view) is forgotten, and the hidden student\'s record is cleared. Students are not affected.'))return;
    var gone=0;
    try{
      var keys=[];for(var i=0;i<localStorage.length;i++)keys.push(localStorage.key(i));
      keys.forEach(function(k){
        if(!k||k.indexOf(K+'_')!==0)return;
        if(k===K+'_auth'||k===K+'_lang'||/_refl_draw/.test(k))return;
        localStorage.removeItem(k);gone++;
      });
    }catch(e){}
    function token(){
      if(window.__fbUser)return window.__fbUser.getIdToken();
      return new Promise(function(res,rej){var sc=document.createElement('script');sc.src='/shared/fb-auth.js';
        sc.onload=function(){window.__fbUser?window.__fbUser.getIdToken().then(res,rej):rej(new Error('signed-out'));};
        sc.onerror=function(){rej(new Error('load'));};document.head.appendChild(sc);});
    }
    var done=function(msg){toast(msg);setTimeout(function(){location.reload();},1300);};
    token().then(function(t){
      return Promise.all(['mod','work','team'].map(function(n){
        return fetch(DB+'/'+NS+'/'+JEM.sid+'/'+n+'.json?auth='+encodeURIComponent(t),{method:'DELETE'}).then(function(x){return x.ok;});
      }));
    }).then(function(rs){
      done(rs.every(Boolean)?'Reset ✓ '+gone+' saved items forgotten; the hidden student starts again.':
        'Reset on this device ✓ — the database refused to clear the hidden student (publish the rules file).');
    }).catch(function(){ done('Reset on this device ✓ ('+gone+' items). Sign in on a dashboard to clear the hidden student too.'); });
  }

  /* ---- boot ---- */
  function boot(){
    hatBar();
    if(hat()==='student'){ var h0=readHandoff(); enterStudentView(); return; }
    var h=readHandoff();
    if(h){ adoptHandoff(h).then(function(done){ if(!done)boot2(); }); return; }
    boot2();
  }
  function boot2(){
    var a=auth();
    if(a){
      if(personalCode)persistAuth(a);
      renderPill();
      mergeDown(a.sid).then(function(ch){ adopt(a,ch); });
      healRoster(a); healEmail();
    }else{
      renderPill();
      if(instructor())return;
      if(CFG.trial&&CFG.trial())return;        /* the trial course: nobody is asked, the pill opens the form */
      checkPending().then(function(st){
        if(st==='in'||st==='wait')return true;
        return adoptFromSibling();
      }).then(function(done){
        if(done)return;
        if(window.COURSE_LOGIN_AUTO!==false&&window.COURSE_ACCESS!==false&&window.E1410_ACCESS!==false){
          setTimeout(function(){ if(!auth())open(); },PREFILL?200:1500);
        }
      });
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

  return { open:open, logout:logout, current:auth, sync:mergeDown, handoffUrl:function(url){var a=auth();return a?handoffUrl(a,url):(url||location.href);}, inApp:inApp,
           groups:function(){return GROUPS.slice();},
           group:function(){var a=auth();return hasGroups()?((a&&a.grp)||defGroup()):'';},
           groupLabel:groupLabel };
})();
