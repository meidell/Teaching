/* Lightweight, cookieless-ish pageview logger -> teaching-70f1c Realtime DB.
   Logs: path, time, referrer, language, timezone, a random visitor id (localStorage),
   and COARSE geo (country/city only — raw IP is never stored). Best-effort, fails silently. */
(function(){
  try{
    var DB="https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app";
    var vid; try{ vid=localStorage.getItem('site-vid'); if(!vid){ vid='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); localStorage.setItem('site-vid',vid); } }catch(e){ vid='anon'; }
    var now=new Date(), day=now.toISOString().slice(0,10);
    var rec={ p:(location.pathname+location.search).slice(0,300), t:now.getTime(),
              ref:(document.referrer||'').slice(0,300), lang:(navigator.language||''), tz:'', vid:vid };
    try{ rec.tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''; }catch(e){}
    var done=false;
    function put(){ var id=String(rec.t)+'_'+Math.random().toString(36).slice(2,8);
      try{ fetch(DB+'/analytics/'+day+'/'+id+'.json',{method:'PUT',body:JSON.stringify(rec),keepalive:true}); }catch(e){} }
    function fin(g){ if(done) return; done=true; if(g){ rec.country=g.country||''; rec.cc=g.country_code||''; rec.city=g.city||''; } put(); }
    var to=setTimeout(function(){ fin(null); },2500);
    try{
      fetch('https://ipwho.is/?fields=success,country,country_code,city',{cache:'no-store'})
        .then(function(r){ return r.json(); })
        .then(function(g){ clearTimeout(to); fin(g && g.success!==false ? g : null); })
        .catch(function(){ clearTimeout(to); fin(null); });
    }catch(e){ clearTimeout(to); fin(null); }
  }catch(e){}
})();

/* The school logo, top left, opens the school's landing page (22 Oct 2026,
   Jan Erik: "when you click on a logo (top, left), it should open that
   school's landing page"). Lives here because track.js is the one script
   every course page loads. Only schools with a landing page are linked
   (Kalaidos since 25 Oct 2026, HEG since 26 Oct 2026). A logo already inside a link is
   left alone, and the landing page itself is not linked to itself. */
(function(){
  try{
    var LAND={GBS:1,SUMAS:1,UMEF:1,Kalaidos:1,HEG:1};
    var seg=(location.pathname.split('/')[1]||'');
    if(!LAND[seg])return;
    var home='/'+seg+'/';
    if(location.pathname===home||location.pathname===home+'index.html')return;
    function go(){
      var sel=['.topbar picture','.topbar img.brand','.topbar img.logo','nav.nav picture','nav.nav > img','header picture','header img.logo','header img.brand','img.brand','img.logo'];
      var el=null;
      for(var i=0;i<sel.length&&!el;i++){
        var c=document.querySelector(sel[i]);
        if(c&&c.getBoundingClientRect().top<140)el=c;
      }
      /* hubs that put the logo at the top of the hero rather than in a bar */
      if(!el){var imgs=document.querySelectorAll('img[src*="logo"]');for(var j=0;j<imgs.length&&!el;j++){if(imgs[j].getBoundingClientRect().top<220)el=imgs[j];}}
      if(!el)return;
      if(el.tagName==='IMG'&&el.parentNode&&el.parentNode.tagName==='PICTURE')el=el.parentNode;
      if(el.closest&&el.closest('a'))return;
      var a=document.createElement('a');
      a.href=home;a.title=seg+' · all courses';a.setAttribute('aria-label',seg+' · all courses');
      a.style.cssText='display:inline-flex;align-items:center;line-height:0;';
      el.parentNode.insertBefore(a,el);a.appendChild(el);
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  }catch(e){}
})();

/* "Open in the app" (23 Oct 2026, Jan Erik: "I'd like this qr code to open
   the app on the phone, for their account"). The classroom QR codes carry
   ?app=1. On an iPhone with the Insights app installed, iOS opens such a
   link straight in the app (the universal link claimed by
   /.well-known/apple-app-site-association, which claims ONLY links with
   app=1, so the rest of the site keeps opening in the browser). On Android
   the app's link verification is not published (no assetlinks.json: it
   would hand EVERY site link to the app), so the page offers the app
   instead: an intent link that opens the app if it is installed and stays
   here if not. Inside the app (react-native-webview defines
   window.ReactNativeWebView) nothing is shown. Either way the account is
   the same: the app shows the same page, and the student signs in with
   the same name and password, so progress and answers follow. The marker
   is taken out of the address bar so a copied link does not carry it. */
(function(){
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('app')!=='1')return;
    q.delete('app');
    var clean=location.pathname+(q.toString()?'?'+q.toString():'')+location.hash;
    try{history.replaceState(null,'',clean);}catch(e){}
    if(window.ReactNativeWebView)return;
    if(!/Android/i.test(navigator.userAgent||''))return;
    var here=location.origin+clean;
    var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
    var intent='intent://open?url='+encodeURIComponent(here)+'#Intent;scheme=jemcourses;package=ch.lexigo.courses;S.browser_fallback_url='+encodeURIComponent(here)+';end';
    function show(){
      var d=document.createElement('div');
      d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;background:#0F2A3A;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.35);font:14px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;display:flex;gap:10px;align-items:center;';
      d.innerHTML='<div style="flex:1">'+(fr?'<b>Vous avez l’app Insights ?</b> Ouvrez ce cours dedans — même compte, même progression.':'<b>Have the Insights app?</b> Open this course in it — same account, same progress.')+'</div>'+
        '<a href="'+intent+'" style="background:#F39229;color:#0F2A3A;font-weight:800;border-radius:20px;padding:8px 12px;text-decoration:none;white-space:nowrap;">'+(fr?'Ouvrir l’app':'Open the app')+'</a>'+
        '<button type="button" aria-label="'+(fr?'Fermer':'Close')+'" style="background:none;border:none;color:#fff;font-size:20px;line-height:1;cursor:pointer;">×</button>';
      d.querySelector('button').addEventListener('click',function(){d.remove();});
      document.body.appendChild(d);
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
  }catch(e){}
})();

/* ⚙ Admin — the instructor's one door, on every page (23 Oct 2026, Jan
   Erik: "only one central login (for me)"). The course pages no longer
   carry an "instructor" link; a device signed in to the instructor
   account (`jem_fb_session`, written by /shared/fb-auth.js) gets this
   button instead, and nobody else ever sees it. It joins the 👁/🎓 bar
   login.js draws on course pages, or sits in the same place on its own.
   Not on /admin/ or /shared/ (already there), not inside the app. */
(function(){
  try{
    var s=JSON.parse(localStorage.getItem('jem_fb_session')||'null');
    if(!s||!s.rt)return;
    var p=location.pathname||'';
    if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0)return;
    var tries=0;
    function place(){
      if(window.CourseLogin&&CourseLogin.inApp&&CourseLogin.inApp())return;
      var old=document.getElementById('jem-admin'); if(old)old.remove();
      var a=document.createElement('a'); a.id='jem-admin'; a.textContent='⚙ Admin';
      /* 8 Dec 2026: from a course page the console opens on THAT school only
         (Jan Erik: "when going from a course to admin - show the admin console
         only for courses from that school"). The folder is the first path
         segment; /admin/ turns it into the school and sets its picker. */
      var seg=(location.pathname.split('/')[1]||''); a.href='/admin/'+(/^(GBS|SUMAS|UMEF|HEG|Kalaidos|ESM)$/.test(seg)?'?school='+seg:'');
      /* 10 Dec 2026, Jan Erik: on a course page the button opens THAT course's
         dashboard, not the console of the whole school. */
      var cid=(document.body&&document.body.getAttribute('data-course'))||'';
      if(cid){a.href='/shared/admin2.html?course='+encodeURIComponent(cid);a.title='Dashboard of this course (opens in a new tab)';a.target='_blank';a.rel='noopener';}
      if(!cid)a.title='The admin console: every course, messages, presence, rosters';
      /* a school page (no course): the console of that school, also in a new tab */
      if(!cid&&/school=/.test(a.href)){a.title='The admin console of this school (opens in a new tab)';a.target='_blank';a.rel='noopener';}
      var bar=document.getElementById('jem-hat');
      if(bar){
        a.style.cssText='border-right:1px solid rgba(255,255,255,.18);border-radius:30px 0 0 30px;padding:7px 11px;font:inherit;color:#fff;text-decoration:none;display:flex;align-items:center;';
        bar.insertBefore(a,bar.firstChild);
      }else{
        a.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:320;background:rgba(15,25,35,.82);color:#fff;'+
          'border-radius:30px;padding:8px 13px;font:700 11.5px/1 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25);';
        document.body.appendChild(a);
        /* login.js may draw its bar a moment later: move in when it does */
        if(++tries<6)setTimeout(place,1000);
      }
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(place,400);});
    else setTimeout(place,400);
  }catch(e){}
})();

/* ---- readable text on the site's look (18 Dec 2026) -------------------
   On a page that loads /shared/strict.css, /shared/contrast.js turns any
   text under 3 : 1 against its background white or ink (Jan Erik: "Never
   black on dark blue background"). */
(function(){
  if(!document.querySelector('link[href="/shared/strict.css"]'))return;
  var s=document.createElement('script');s.src='/shared/contrast.js';s.defer=true;document.head.appendChild(s);
})();

/* ---- progress feedback (10 Nov 2026) ----------------------------------
   On a page with a session bar (#progPct), a course bar (#coursePct) or
   a homework counter (#scoreChip),
   /shared/progressfx.js makes the bar answer each click ("+4 % · cette
   séance"), counts the "Avant la séance — cochez" ticks, and puts a small
   mark on every field that counts. Loaded after the page's own scripts. */
(function(){
  function go(){
    if(!document.getElementById('progPct')&&!document.getElementById('coursePct')&&!document.getElementById('scoreChip'))return;
    var s=document.createElement('script');s.src='/shared/progressfx.js';s.defer=true;document.head.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,300);});
  else setTimeout(go,300);
})();

/* ---- "Who did this page", instructor only (12 Nov 2026) ---------------
   Jan Erik: "better tools for the instructor … to see what is happening on
   that actual page (clicking to get a view of who participated — and the
   buttons only being available for the instructor/admin)". On a course
   page (<body data-course data-module>) of a device holding the instructor
   session, in instructor view, /shared/pagewatch.js draws a button and a
   count on each step. Students' devices never load it. */
(function(){
  function go(){
    try{
      var b=document.body; if(!b||!b.getAttribute('data-course')||!b.getAttribute('data-module'))return;
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0)return;
      if(localStorage.getItem('jem_view')==='student')return;
      var s=JSON.parse(localStorage.getItem('jem_fb_session')||'null'); if(!s||!s.rt)return;
      if(window.CourseLogin&&CourseLogin.inApp&&CourseLogin.inApp())return;
      var x=document.createElement('script');x.src='/shared/pagewatch.js';x.defer=true;document.head.appendChild(x);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,600);});
  else setTimeout(go,600);
})();

/* ---- "← Previous section" on long scrolling session pages (14 Nov 2026) --
   Jan Erik: "a 'back' button on sections for all courses to go to previous
   section". Screen-based pages already have one; /shared/prevsection.js is
   loaded only where a page is a scroll of .step[id] / section.sec[data-step]
   blocks or of <h2><span class="step"> headings, and never on a page with
   .screen elements. */
(function(){
  function go(){
    try{
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0)return;
      if(document.querySelector('.screen'))return;
      var n=document.querySelectorAll('.step[id], section.sec[data-step]').length;
      var h=Array.prototype.filter.call(document.querySelectorAll('h2'),function(x){return x.querySelector('span.step');}).length;
      if(n<2&&h<2)return;
      var s=document.createElement('script');s.src='/shared/prevsection.js';s.defer=true;document.head.appendChild(s);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,400);});
  else setTimeout(go,400);
})();

/* ---- "Join the class online" (15 Nov 2026) ----------------------------
   Jan Erik asked for an online meeting link on his GBS cyberwar course.
   /shared/meet.js draws a strip at the top of every page of a course whose
   courses.json entry has `meeting.url`: coloured "the class is on now"
   during a session (Geneva time), otherwise the next session's date. */
(function(){
  function go(){
    try{
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0||p.indexOf('/lms/')===0)return;
      if(!document.body||!document.body.getAttribute('data-course'))return;
      var s=document.createElement('script');s.src='/shared/meet.js';s.defer=true;document.head.appendChild(s);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,300);});
  else setTimeout(go,300);
})();

/* ---- The top banner of a course page (11 Dec 2026) ----------------------
   Jan Erik: "remove slide or outil or any other buttons that has to do with
   the parcours or course from the top banner. add the progress bar in the
   top banner and show the labelled status of the student as well."
   (1) Here, at once (track.js is deferred, so the page is parsed): the
   transcript and tool buttons MOVE from the banner. A link to a slide deck
   (…slides….html or .pdf) is HIDDEN: Jan Erik, same day, "put slides buttons
   inside the respective session cards on the landing pages - not elsewhere",
   then "just keep them in the cards of the actual landing page" — topbar.js
   draws them there. A .lect-btn (the deck that opens inside the page) stays
   (.topbar, else nav.nav) into a row just under it, #jemTools. The same
   elements, so ids and handlers keep working. Kept in the banner: the logo,
   back links (← ✕), language switches, the 👁 button, any other <button>,
   and what the shared scripts add later (online class, course menu).
   (2) /shared/topbar.js adds the course progress bar; (3) /shared/workstyle.js
   the status label and, on the course home page, the bar that announces it;
   (4) /shared/results.js an exam result published from /shared/results.html,
   shown once in a box; (5) /shared/applink.js "Open on my phone": a QR code that
   signs the Insights app in as the student of this page (15 Dec 2026). */
(function(){
  function go(){
    try{
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0||p.indexOf('/lms/')===0)return;
      if(!document.body||!document.body.getAttribute('data-course'))return;
      var B=document.querySelector('.topbar')||document.querySelector('nav.nav');
      if(B&&!document.getElementById('jemTools')){
        var mv=[];
        Array.prototype.forEach.call(B.querySelectorAll('a'),function(el){
          if(el.closest('[class^="jem"],[class^="jcm"],[class^="jm-"],[id^="jem"]'))return;
          if(el.tagName==='A'){
            if(el.querySelector('img,picture'))return;
            var c=' '+(el.className||'')+' ',t=(el.textContent||'').replace(/\s+/g,' ').trim(),h=el.getAttribute('href')||'';
            if(/ (eye-btn|lang-btn|up|exit|pop|who) /.test(c))return;
            if(/^(backLink|exitLink|tbWeek)$/.test(el.id||''))return;
            if(/^[←✕↑]/.test(t)||/^(EN|FR|VI|DE)$/.test(t))return;
            if(/ lect-btn /.test(c))return;                       /* the deck that opens INSIDE the page: no card can hold it */
            if(/slides[^\/]*\.(html|pdf)([#?]|$)/i.test(h)){el.style.display='none';el.setAttribute('data-jem-deck','1');return;}   /* a deck: on the home page's session card only */
            if(/(^|\/)index(-en)?\.html([#?]|$)/.test(h)||/^\/[A-Za-z]+\/?$/.test(h))return;
          }
          mv.push(el);
        });
        if(mv.length){
          var st=document.createElement('style');
          st.textContent='#jemTools{display:flex;flex-wrap:wrap;align-items:center;padding:0 18px;max-width:1180px;margin:0 auto;box-sizing:border-box;}'+
            '#jemTools>a,#jemTools>button{margin:9px 8px 3px 0!important;font:700 13px/1.2 "Helvetica Neue",Helvetica,Arial,sans-serif!important;padding:6px 13px!important;border-radius:99px!important;'+
            'border:1.5px solid currentColor!important;background:transparent!important;color:inherit!important;text-decoration:none!important;white-space:nowrap;cursor:pointer;opacity:.85;box-shadow:none!important;letter-spacing:0!important;text-transform:none!important;}'+
            '#jemTools>a:hover,#jemTools>button:hover{opacity:1;}@media print{#jemTools{display:none;}}';
          document.head.appendChild(st);
          var row=document.createElement('div');row.id='jemTools';
          mv.forEach(function(el){row.appendChild(el);});
          B.parentNode.insertBefore(row,B.nextSibling);
        }
      }
      if(!window.CourseConfig)return;
      setTimeout(function(){
        ['/shared/topbar.js','/shared/workstyle.js','/shared/results.js','/shared/applink.js'].forEach(function(u){var s=document.createElement('script');s.src=u;s.async=false;document.head.appendChild(s);});
      },700);
    }catch(e){}
  }
  go();
})();

/* ---- The course tutor (15 Nov 2026) --------------------------------------
   /shared/tutor.js adds "Ask the course tutor" and "Get feedback on this
   answer" to every page of a course whose courses.json entry has
   tutor.on; it exits at once for every other course. */
(function(){
  function go(){
    try{
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0||p.indexOf('/lms/')===0)return;
      if(!document.body||!document.body.getAttribute('data-course'))return;
      var s=document.createElement('script');s.src='/shared/tutor.js';s.defer=true;document.head.appendChild(s);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,500);});
  else setTimeout(go,500);
})();

/* ---- The course menu on the left (16 Nov 2026) ------------------------
   /shared/coursemenu.js draws it on every page of a course whose
   courses.json entry has menu.on; it exits at once for other courses. */
(function(){
  function go(){
    try{
      var p=location.pathname||''; if(p.indexOf('/admin/')===0||p.indexOf('/shared/')===0||p.indexOf('/lms/')===0)return;
      if(!document.body||!document.body.getAttribute('data-course'))return;
      var s=document.createElement('script');s.src='/shared/coursemenu.js';s.defer=true;document.head.appendChild(s);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,100);});
  else setTimeout(go,100);
})();
