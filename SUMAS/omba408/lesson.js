/* =====================================================================
   OMBA408 — the engine of every week page. The page sets window.WEEK
   BEFORE this file:
     WEEK = { n, module, title, sections:[{id,num,name,tag,badge}],
              quiz:[{q,opts,a,why}], quizMsgs:[high, mid, low],
              guess:{key, slider, disp, lock, reveal, recall, unit, text(v)} }
   It provides: screens + progress, reading ticks, the checkpoint quiz,
   and three reusable widgets a page calls:
     Lesson.classify(boxId, capId, CATS, ITEMS)   one button per category
     Lesson.numq(root)   every .numq[data-ans][data-tol] inside root
     Lesson.fmt(n, d)    1,250 / 4,340.5   Lesson.num('4,320') = 4320
   ===================================================================== */
(function(){
  'use strict';
  var W=window.WEEK, P='omba408_'+W.module, KEY=P+'_progress_v1', progress;
  try{progress=JSON.parse(localStorage.getItem(KEY))||{done:{}};}catch(e){progress={done:{}};}
  if(!progress.done)progress.done={};
  function save(){try{localStorage.setItem(KEY,JSON.stringify(progress));}catch(e){}}
  function $(id){return document.getElementById(id);}

  function fmt(n,d){
    if(n==null||isNaN(n))return '…';
    var neg=n<0;n=Math.abs(n);var s=n.toFixed(d||0).split('.');
    s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");
    return (neg?'−':'')+s.join('.');
  }
  function num(v){v=String(v||'').replace(/['’\s]/g,'').replace(/,(?=\d{3}(\D|$))/g,'').replace(',','.').replace('−','-');return v===''?NaN:parseFloat(v);}

  function renderList(){
    var list=$('sectionList');if(!list)return;list.innerHTML='';
    W.sections.forEach(function(s){
      var done=!!progress.done[s.id],c=document.createElement('div');
      c.className='section-card'+(done?' done':'');
      c.innerHTML='<div class="num">'+s.num+'</div><div class="info"><div class="name">'+s.name+'</div><div class="tag">'+s.tag+'</div><span class="badge">'+s.badge+'</span></div><div class="status">'+(done?'✓':'▸')+'</div>';
      c.onclick=function(){show(s.id);};list.appendChild(c);
    });
  }
  function updateBar(){
    var t=W.sections.length,d=W.sections.filter(function(s){return progress.done[s.id];}).length,p=Math.round(d/t*100);
    $('progFill').style.width=p+'%';$('progPct').textContent=p+'%';
  }
  function show(id){
    var t=$(id);if(!t)return;
    document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('active');});
    t.classList.add('active');
    if(id!=='home'){progress.done[id]=true;save();updateBar();if(window.StatsTrack)StatsTrack.complete(id);}
    renderList();recall();
    window.scrollTo(0,0);
    document.dispatchEvent(new CustomEvent('lesson:show',{detail:id}));
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-next],[data-prev],[data-home]');if(!b)return;
    if(b.tagName==='A')e.preventDefault();
    if(b.hasAttribute('data-home'))return show('home');
    show(b.getAttribute('data-prev')||b.getAttribute('data-next'));
  });

  /* reading ticks */
  (function(){
    var RK=P+'_reads',st={};try{st=JSON.parse(localStorage.getItem(RK))||{};}catch(e){}
    document.querySelectorAll('.mi[data-read]').forEach(function(mi){
      var k=mi.dataset.read;if(st[k])mi.classList.add('on');
      mi.addEventListener('click',function(e){
        if(e.target.closest('a'))return;
        st[k]=!st[k];mi.classList.toggle('on',!!st[k]);
        try{localStorage.setItem(RK,JSON.stringify(st));}catch(er){}
      });
    });
  })();

  /* the opening estimate: a slider, locked once, recalled in the last section */
  var G=W.guess;
  function recall(){
    if(!G)return;var box=$(G.recall),g=localStorage.getItem(G.key);
    if(box&&g)box.innerHTML=G.text(parseFloat(g));
  }
  if(G&&$(G.slider)){(function(){
    var sl=$(G.slider),disp=$(G.disp),btn=$(G.lock),rev=$(G.reveal),saved=localStorage.getItem(G.key);
    if(saved){sl.value=saved;}
    function upd(){disp.textContent=fmt(parseFloat(sl.value));}
    sl.addEventListener('input',upd);upd();
    function locked(){rev.classList.add('show');btn.textContent='Locked at '+fmt(parseFloat(sl.value))+(G.unit||'');btn.disabled=true;sl.disabled=true;}
    if(saved)locked();
    btn.addEventListener('click',function(){localStorage.setItem(G.key,sl.value);locked();});
  })();}

  /* classify rows */
  function classify(boxId,capId,CATS,ITEMS){
    var box=$(boxId),cap=$(capId),done=0;if(!box)return;
    var name={};CATS.forEach(function(c){name[c[0]]=c[1];});
    ITEMS.forEach(function(it){
      var row=document.createElement('div');row.className='cl-row';
      row.innerHTML='<div class="st">'+it.t+'</div><div class="cl-btns">'+CATS.map(function(c){return '<button data-v="'+c[0]+'">'+c[1]+'</button>';}).join('')+'</div><div class="cl-why"></div>';
      row.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
        if(row.dataset.done)return;row.dataset.done='1';
        row.querySelectorAll('button').forEach(function(x){x.disabled=true;if(x.dataset.v===it.a)x.classList.add('ok');else if(x===b)x.classList.add('no');});
        var w=row.querySelector('.cl-why');
        w.innerHTML=(b.dataset.v===it.a?'<b>Correct.</b> ':'<b>Not quite. The answer is: '+name[it.a]+'.</b> ')+it.why;w.classList.add('show');
        done++;if(cap)cap.textContent='You have classified '+done+' of '+ITEMS.length+'.';
      });});
      box.appendChild(row);
    });
    if(cap)cap.textContent='You have classified 0 of '+ITEMS.length+'.';
  }

  /* numeric questions written in the page:
     <div class="numq" data-ans="4320" data-tol="0.5" data-unit="CHF thousand" data-sol="…"><div class="qq">…</div></div> */
  function numq(root){
    (root||document).querySelectorAll('.numq[data-ans]').forEach(function(q){
      if(q.dataset.built)return;q.dataset.built='1';
      var ans=parseFloat(q.dataset.ans),tol=parseFloat(q.dataset.tol||'0.5'),tries=0;
      var row=document.createElement('div');row.className='row';
      row.innerHTML='<input type="text" inputmode="decimal" aria-label="Your answer"><span class="unit">'+(q.dataset.unit||'')+'</span><button class="btn small">Check</button>';
      var fb=document.createElement('div');fb.className='fbk';
      q.appendChild(row);q.appendChild(fb);
      var inp=row.querySelector('input');
      function check(){
        var v=num(inp.value);
        if(isNaN(v)){fb.innerHTML='Type a number first, then press Check.';fb.classList.add('show');return;}
        tries++;var ok=Math.abs(v-ans)<=tol;
        inp.classList.toggle('ok',ok);inp.classList.toggle('no',!ok);
        fb.innerHTML=ok?'<b>Correct.</b> '+(q.dataset.sol||''):(tries<2?'<b>Not yet.</b> '+(q.dataset.hint||'Check your arithmetic and try once more.'):'<b>Not yet.</b> The worked answer: '+(q.dataset.sol||''));
        fb.classList.add('show');
      }
      row.querySelector('button').addEventListener('click',check);
      inp.addEventListener('keydown',function(e){if(e.key==='Enter')check();});
    });
  }

  /* checkpoint quiz */
  (function(){
    var QUIZ=W.quiz,box=$('quizBox');if(!box||!QUIZ)return;
    var chip=$('scoreChip'),res=$('quizResult'),scoreEl=$('quizScore'),msgEl=$('quizMsg'),answered=0,correct=0;
    chip.textContent='0 / '+QUIZ.length+' answered';
    QUIZ.forEach(function(item,i){
      var q=document.createElement('div');q.className='q';
      q.innerHTML='<div class="qt"><span class="qn">'+(i+1)+'.</span>'+item.q+'</div>'+item.opts.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+o+'</button>';}).join('')+'<div class="why"></div>';
      q.querySelectorAll('.opt').forEach(function(b){b.addEventListener('click',function(){
        if(q.dataset.done)return;q.dataset.done='1';
        var j=parseInt(b.dataset.j,10),ok=j===item.a;
        q.querySelectorAll('.opt').forEach(function(x){x.disabled=true;var xj=parseInt(x.dataset.j,10);if(xj===item.a)x.classList.add('correct');else if(x===b)x.classList.add('wrong');});
        var w=q.querySelector('.why');w.innerHTML=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+item.why;w.classList.add('show');
        answered++;if(ok)correct++;chip.textContent=answered+' / '+QUIZ.length+' answered';
        if(window.StatsTrack&&StatsTrack.quizAnswer)StatsTrack.quizAnswer(i,j,ok);
        if(answered===QUIZ.length){
          scoreEl.textContent=correct+' / '+QUIZ.length;
          var r=correct/QUIZ.length;msgEl.textContent=W.quizMsgs[r>=0.8?0:r>=0.6?1:2];
          res.classList.add('show');if(window.StatsTrack)StatsTrack.setScore(correct,QUIZ.length);
        }
      });});
      box.appendChild(q);
    });
  })();

  var rl=$('resetLink');
  if(rl)rl.addEventListener('click',function(e){
    e.preventDefault();
    if(!confirm('Reset your Week '+W.n+' progress on this device?'))return;
    try{localStorage.removeItem(KEY);localStorage.removeItem(P+'_reads');if(G)localStorage.removeItem(G.key);}catch(er){}
    location.reload();
  });

  window.Lesson={show:show,classify:classify,numq:numq,fmt:fmt,num:num};
  window.show=show;window.SECTIONS=W.sections;
  renderList();updateBar();numq(document);recall();
  window.addEventListener('DOMContentLoaded',function(){
    if(window.StatsTrack)StatsTrack.init({module:W.module,title:W.title,total:W.sections.length});
    if(/^#s\d$/.test(location.hash))show(location.hash.slice(1));
  });
})();
