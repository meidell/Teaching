/* =====================================================================
   OMBA408 — homework engine (the OMBA401 engine, one file for every week).
   The page sets, BEFORE this file:  const MODULE='w1-hw', TITLE='…', PROBLEMS=[…];
   A problem: {id, type:'num'|'choice', pts, q, fields:[{label,ans,tol,unit}] | options+correct, hint, sol}
   A heading: {part, head, sub, isHead:true}
   Solutions open only after a first check.
   ===================================================================== */
const TOTAL=PROBLEMS.filter(p=>!p.isHead).length;
const solved={};
/* what this browser already recorded as solved. Restored below so a returning
   student never has to work out which problems they had already done. */
let PRIOR={};
try{PRIOR=JSON.parse(localStorage.getItem('omba408_done_'+MODULE)||'{}')||{};}catch(e){}
const root=document.getElementById('problems');
let pcount=0;

PROBLEMS.forEach(p=>{
  if(p.isHead){
    const h=document.createElement('div');
    h.innerHTML=`<div class="part-head">Part ${p.part} · ${p.head}</div><div class="part-sub">${p.sub}</div>`;
    root.appendChild(h);return;
  }
  pcount++;
  const card=document.createElement('div');card.className='prob';card.id='p-'+p.id;
  let body=`<div class="pnum">Problem ${pcount}<span class="pts">${p.pts} pt${p.pts>1?'s':''}</span></div><div class="q">${p.q}</div>`;
  if(p.type==='num'){
    body+='<div class="fields">'+p.fields.map((f,i)=>
      `<div class="field"><label>${f.label}</label><div class="inwrap"><input type="text" inputmode="decimal" data-f="${i}">${f.unit?`<span class="unit">${f.unit}</span>`:''}<span class="mark" data-m="${i}"></span></div></div>`
    ).join('')+'</div>';
  }else{
    body+='<div class="opts">'+p.options.map((o,i)=>`<button class="opt" data-o="${i}">${o}</button>`).join('')+'</div>';
  }
  body+=`<div class="btns"><button class="btn" data-act="check">Check</button><button class="btn ghost" data-act="hint">Hint</button><button class="btn dim locked" data-act="sol">Show solution</button></div>`;
  body+=`<div class="fb" data-fb></div>`;
  card.innerHTML=body;
  root.appendChild(card);
  wire(card,p);
  if(PRIOR[p.id]){
    solved[p.id]=true;card.classList.add('solved');
    show(card.querySelector('[data-fb]'),'good','\u2705 <b>Solved on an earlier visit.</b> Nothing to redo here \u2014 open the solution if you want the reasoning again.');
  }
});

function wire(card,p){
  const fb=card.querySelector('[data-fb]');
  const solBtn=card.querySelector('[data-act="sol"]');
  let chosen=null, attempted=!!PRIOR[p.id];
  if(attempted)solBtn.classList.remove('locked');
  if(p.type==='choice'){
    card.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
      card.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));
      b.classList.add('sel');chosen=parseInt(b.dataset.o,10);
    }));
  }
  card.querySelectorAll('[data-act]').forEach(btn=>btn.addEventListener('click',()=>{
    const act=btn.dataset.act;
    if(act==='hint'){show(fb,'hint','💡 <b>Hint.</b> '+p.hint);return;}
    if(act==='sol'){
      if(!attempted){show(fb,'hint','🔒 The solution unlocks after your first check — give the problem an honest try first.');return;}
      show(fb,'sol','📘 <b>Solution.</b> '+p.sol);return;
    }
    // check — but only if there IS an answer to check
    if(p.type==='num'){
      const empty=p.fields.every((f,i)=>!(card.querySelector(`input[data-f="${i}"]`).value||'').trim());
      if(empty){show(fb,'hint','✍️ Type your answer first — then check it.');return;}
      attempted=true;solBtn.classList.remove('locked');
      let allok=true;
      p.fields.forEach((f,i)=>{
        const inp=card.querySelector(`input[data-f="${i}"]`);
        const mk=card.querySelector(`[data-m="${i}"]`);
        const v=parseFloat((inp.value||'').replace(/['’\s]/g,'').replace(/,(?=\d{3}(\D|$))/g,'').replace(',','.'));
        const ok=!isNaN(v)&&Math.abs(v-f.ans)<=f.tol;
        inp.classList.toggle('ok',ok);inp.classList.toggle('no',!ok);
        mk.textContent=ok?'✓':'✗';mk.style.color=ok?'var(--ok)':'var(--no)';
        if(!ok)allok=false;
      });
      finishCheck(allok,fb,card,p);
    }else{
      if(chosen===null){show(fb,'hint','✍️ Select an option first — then check it.');return;}
      attempted=true;solBtn.classList.remove('locked');
      card.querySelectorAll('.opt').forEach((b,i)=>{
        b.classList.remove('ok','no');
        if(i===p.correct)b.classList.add('ok');
        if(i===chosen&&chosen!==p.correct)b.classList.add('no');
      });
      finishCheck(chosen===p.correct,fb,card,p);
    }
  }));
}
function finishCheck(ok,fb,card,p){
  if(ok){
    show(fb,'good','✅ <b>Correct.</b> Well done — the full solution is now open if you want the reasoning.');
    if(!solved[p.id]){solved[p.id]=true;card.classList.add('solved');updateScore();if(window.StatsTrack)StatsTrack.complete(p.id);}
  }else{
    show(fb,'bad','❌ Not yet. Re-check your reasoning or arithmetic, take a hint — or open the solution and study it.');
  }
}
function show(fb,cls,html){fb.className='fb show '+cls;fb.innerHTML=html;}
function updateScore(){
  const n=Object.keys(solved).length;
  document.getElementById('scoreChip').textContent=n+' / '+TOTAL+' solved';
}
updateScore();

(function(){
  const btn=document.getElementById('hideSolved');
  if(!Object.keys(solved).length)return;          /* nothing solved yet — no need for it */
  btn.hidden=false;
  btn.addEventListener('click',function(){
    const on=document.body.classList.toggle('hide-solved');
    btn.textContent=on?'Show all':'Hide solved';
  });
})();

document.getElementById('finishBtn').addEventListener('click',()=>{
  const n=Object.keys(solved).length;
  const pct=Math.round(n/TOTAL*100);
  if(window.StatsTrack){StatsTrack.setScore(n,TOTAL);StatsTrack.complete('submitted');}
  /* only claim it reached the professor if it actually did — an unnamed student
     is saved locally and syncs the moment they fill the name box in */
  const named=window.StatsTrack&&StatsTrack.identified();
  document.getElementById('finalRes').textContent=`You solved ${n} of ${TOTAL} problems (${pct}%). `+(named
    ? `Score recorded for your professor under ${StatsTrack.name()}.`
    : `Your score is saved in this browser. Add your name in the box that has just opened — or the button at the bottom right — and this score, plus everything else you have already done on this device, is sent to your professor.`);
});

window.addEventListener('DOMContentLoaded',function(){
  if(window.StatsTrack)StatsTrack.init({module:MODULE,title:TITLE,total:TOTAL});
});
