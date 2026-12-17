/* =====================================================================
   GBS · Finance Modelling (MIM specialization) — the course-progress
   ("mama") bar.  Ported from GBS/business-intelligence/courseprogress.js,
   which came from GBS/creator-economy; two modes:
     • full    — bar + per-session cards + caption, on index.html
     • compact — segmented bar only, in the top banner of a session page
   Overall % = mean of chapter fractions over the LIVE chapters that count.
   Reads local progress instantly (finmod_done_<mod>, written by
   /shared/progress.js), then refines from Firebase finmod/<sid>/mod when
   the student is signed in through /shared/login.js (finmod_auth).

   ⚠ THE MODULE IDS ARE THE SCHOOL'S WEEK NUMBERS, NOT 1…11 — the same
   decision the two sibling GBS courses took, and for the same reason: the
   timetable, the room and this site should all say one number. This
   course starts in the school's WEEK 02, so the ids run w2…w11 and then
   wp for presentation week. There is deliberately NO w1: GBS Fall 2026
   week 01 (Mon 12 Oct) is before this course's first Thursday, which is
   22 October. Do not "fix" the numbering by renaming w2 to w1 — every
   student's saved progress is keyed on these ids, and the card in the hub
   says "Week 02 · Session 1" so both numbers are always on screen.

   ⚠ Adding a REQUIRED chapter mid-term lowers every enrolled student's
   displayed percentage — the trap every course in this repo documents.
   All eleven sessions are therefore listed ALREADY, hatched; shipping a
   page flips live:true and never changes the denominator, because pctOf()
   averages over the live chapters only.

   `total` is the number of trackable steps on each session page. They are
   provisional until the page is written — set the real number when the
   page ships, in the same commit, or the bar reports a fraction of a
   denominator that does not exist. Each session is a two-hour build
   workshop whose page is a run sheet plus the capture widgets (the
   prediction, the model link, the check-row screenshot), NOT a slide
   deck, so the counts are small by design.
   ===================================================================== */
window.CourseProgress=(function(){
  var DB="https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app";
  var NS="finmod", K="finmod";
  var CHAPTERS=[
    {mod:'w2',  short:'W2', name:'Session 1 · The model nobody can audit',      total:7, live:true, href:'week2.html'},
    {mod:'w3',  short:'W3', name:'Session 2 · Can the board sign off the plan?',  total:7, live:true, href:'week3.html'},
    {mod:'w4',  short:'W4', name:'Session 3 · The three statements, linked',    total:7, live:true, href:'week4.html'},
    {mod:'w5',  short:'W5', name:'Session 4 · Forecast, plug, circularity',     total:7, live:true, href:'week5.html'},
    {mod:'w6',  short:'W6', name:'Session 5 · Free cash flow, honestly',        total:6, live:true, href:'week6.html'},
    {mod:'w7',  short:'W7', name:'Session 6 · Test Meridia’s valuation',       total:7, live:true, href:'week7.html'},
    {mod:'w8',  short:'W8', name:'Session 7 · Case study: Frío Levante',      total:4, live:true, href:'week8.html'},
    {mod:'w9',  short:'W9', name:'Session 8 · The acquirers (business game)',   total:3, live:true, href:'week9.html'},
    {mod:'w10', short:'W10',name:'Session 9 · The LBO, on paper',               total:6, live:false},
    {mod:'w11', short:'W11',name:'Session 10 · Debt schedule, sweep, IRR',       total:6, live:false},
    {mod:'wp',  short:'PW', name:'Presentation week · Audit, decide, present',total:4, live:false}
  ];
  function localDone(mod){try{var o=JSON.parse(localStorage.getItem(K+'_done_'+mod)||'{}');var n=0;for(var k in o){if(o[k])n++;}return n;}catch(e){return 0;}}
  function auth(){var a=null;try{a=JSON.parse(localStorage.getItem(K+'_auth')||'null');}catch(e){}return (a&&a.sid)?a:null;}
  /* build the chapter data straight from a student's Firebase mod object —
     used by the instructor dashboard to draw each student's course bar */
  function dataFromMods(modObj){var data={};CHAPTERS.forEach(function(c){var n=0,node=modObj&&modObj[c.mod];if(node&&node.done){for(var k in node.done){if(node.done[k])n++;}}data[c.mod]={done:Math.min(c.total,n)};});return data;}
  function counted(){return CHAPTERS.filter(function(c){return !c.opt;});}
  function pctOf(data){var u=counted().filter(function(c){return c.live;}),s=0;if(!u.length)return 0;u.forEach(function(c){s+=c.total?Math.min(1,data[c.mod].done/c.total):0;});return Math.round(s/u.length*100);}
  function caption(data){
    var live=counted().filter(function(c){return c.live;});
    var done=live.filter(function(c){return data[c.mod].done>=c.total;}).length;
    var up=counted().filter(function(c){return !c.live;}).length;
    if(!live.length)return 'The term opens on Thursday 22 October. Each session page is published as soon as it is written, ahead of its date.';
    return (done===live.length
      ? '✓ You’re up to date — every session published so far is logged.'
      : 'You’ve completed '+done+' of '+live.length+' published sessions. The bar fills as you log the work you actually did in the room.')
      + (up?' '+up+' more to come as they are written — the hatched segments.':'');
  }
  function buildList(data,el){
    el.innerHTML='';
    CHAPTERS.forEach(function(c){
      var d=data[c.mod].done,st,cls;
      if(!c.live){st='Upcoming';cls='up';}
      else if(d>=c.total){st='Done ✓';cls='done';}
      else if(d>0){st=d+'/'+c.total;cls='prog';}
      else if(c.opt){st='Optional';cls='up';}
      else{st='Not started';cls='prog';}
      var ci=document.createElement('div');ci.className='ci'+(c.opt?' opt':'');
      ci.innerHTML='<span></span><span class="st '+cls+'"></span>';
      if(c.href&&c.live){
        var a=document.createElement('a');a.href=c.href;a.textContent=c.name;
        a.style.cssText='color:inherit;text-decoration:none;border-bottom:1px dotted currentColor;';
        ci.children[0].appendChild(a);
      } else ci.children[0].textContent=c.name;
      ci.children[1].textContent=st;
      el.appendChild(ci);
    });
  }
  function paint(data,opts){
    if(opts.bar){
      opts.bar.innerHTML='';
      counted().forEach(function(c){
        var frac=c.total?Math.min(1,data[c.mod].done/c.total):0;
        if(opts.compact){
          var seg=document.createElement('div');seg.className='cseg'+(!c.live?' locked':'');
          seg.title=c.name+' — '+(c.live?Math.round(frac*100)+'%':'upcoming');
          seg.innerHTML='<div class="cf" style="width:'+(frac*100)+'%"></div>';
          opts.bar.appendChild(seg);
        }else{
          var col=document.createElement('div');col.className='segcol';
          col.title=c.name+' — '+(c.live?Math.round(frac*100)+'%':'upcoming');
          col.innerHTML='<div class="seg'+(!c.live?' locked':'')+(frac>=1?' done':'')+'"><div class="fill" style="width:'+(frac*100)+'%"></div></div><span class="code"></span>';
          col.querySelector('.code').textContent=c.short;
          opts.bar.appendChild(col);
        }
      });
    }
    if(opts.pct)opts.pct.textContent=pctOf(data)+'%';
    if(opts.cap)opts.cap.textContent=caption(data);
    if(opts.list)buildList(data,opts.list);
    /* the bar is shown only once SOMETHING has been logged: an empty bar
       on a first visit says "you have done nothing" to a student who has
       not been asked to yet. Until then the hub's next-session card is
       the top of the page. (17 Oct 2026) */
    if(opts.reveal){var any=counted().some(function(c){return data[c.mod]&&data[c.mod].done>0;});opts.reveal.style.display=any?'block':'none';}
  }
  function render(opts){
    var data={};CHAPTERS.forEach(function(c){data[c.mod]={done:Math.min(c.total,localDone(c.mod))};});
    paint(data,opts);
    /* a step ticked after the page loaded: the bar follows without a reload (10 Dec 2026) */
    if(!opts._watch){opts._watch=setInterval(function(){var ch=false;CHAPTERS.forEach(function(c){var n=Math.min(c.total,localDone(c.mod));if(data[c.mod]&&n>data[c.mod].done){data[c.mod].done=n;ch=true;}});if(ch)paint(data,opts);},1500);}
    var a=auth();
    if(a){
      fetch(DB+'/'+NS+'/'+a.sid+'/mod.json').then(function(r){return r.json();}).then(function(m){
        if(!m)return;
        CHAPTERS.forEach(function(c){var node=m[c.mod];if(node&&node.done){var n=0;for(var k in node.done){if(node.done[k])n++;}n=Math.min(c.total,n);if(n>data[c.mod].done)data[c.mod].done=n;}});
        paint(data,opts);
      }).catch(function(){});
    }
  }
  return {CHAPTERS:CHAPTERS,render:render,pct:pctOf,paint:paint,dataFromMods:dataFromMods,auth:auth};
})();
