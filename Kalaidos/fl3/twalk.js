/* twalk.js — « Pas à pas » : the accounts of a consolidation step, one click
   per entry (15 Dec 2026). Jan Erik on séance 10.1: "this is too complicated.
   can you build a widget for each of the steps that shows (step by step -
   click by click) how these accounts start, change and end".

   buildTWalk(boxId, cfg) draws T-accounts (fl3.css .tacc, the same look as
   the journal exercises) and a ‹ Précédent · Suivant › control:
     cfg = {title, acc:[{k, l, side:'A'|'P'|'C'|'R', o, memo, note, delta}],
            start:{t, x}, steps:[{t, x, e:[{d, c, a, memo, ot, lab}], hi:[k]}],
            end:{t, x}}
   - o = opening balance, on the account's own side (A, C debit; P, R credit).
   - delta:true = show only the change (an account whose balance the
     example does not give).
   - memo:true on an account = a line of one company's own books (grey);
     memo:true on an entry = what a company booked itself, not a
     consolidation entry, so it does not count in the profit meter.
   - an entry may have one side only (d or c); ot names the other side.
   - the meter adds every consolidation entry that touches a charge (C) or a
     produit (R): debit lowers the group profit, credit raises it.
   buildSheetWalk(boxId, cfg) replays the whole consolidation sheet:
     cfg = {rows:[{k, l, side, m, t}], steps:[{t, x, d, c, a}], checks(fin)}.
   Nothing is saved and nothing counts in the progress bar. */
(function(){
  var SIDE={A:'actif',P:'passif',C:'charge',R:'produit'};
  function f(n){var d=Math.abs(n-Math.round(n))>0.001?1:0;return fmt(n,d);}
  function e2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function fxOf(en,side){
    if(en.memo)return 0;var v=0;
    if(en.d&&(side[en.d]==='C'||side[en.d]==='R'))v-=en.a;
    if(en.c&&(side[en.c]==='C'||side[en.c]==='R'))v+=en.a;
    return v;
  }
  function sgn(v){return v>0.0005?'+'+f(v):v<-0.0005?f(v):'0';}
  function ctrl(i,n){
    var dots='';for(var j=0;j<=n;j++)dots+='<button class="tw-dot'+(j===i?' on':'')+(j<i?' done':'')+'" data-go="'+j+'" aria-label="Étape '+j+'"></button>';
    return '<div class="tw-ctrl"><button class="btn ghost" data-go="'+(i-1)+'"'+(i===0?' disabled':'')+'>← Précédent</button>'+
      '<span class="tw-n">'+(i===0?'Au départ':i===n?'À la fin':'Clic '+i+' sur '+(n-1))+'</span>'+
      '<button class="btn" data-go="'+(i+1)+'"'+(i===n?' disabled':'')+'>'+(i===0?'Commencer →':i===n-1?'Voir la fin →':'Suivant →')+'</button>'+
      (i>0?'<button class="btn ghost tw-re" data-go="0">↺ Recommencer</button>':'')+'</div><div class="tw-dots">'+dots+'</div>';
  }
  function wire(box,go){
    box.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b||b.disabled||!box.contains(b))return;go(+b.getAttribute('data-go'));});
    box.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){var b=box.querySelector('.tw-ctrl .btn:not(.ghost)');if(b&&!b.disabled)b.click();}if(e.key==='ArrowLeft'){var p=box.querySelector('.tw-ctrl .btn.ghost');if(p&&!p.disabled)p.click();}});
  }
  function jline(en,L,n){
    var d=en.d?L[en.d]:null,c=en.c?L[en.c]:null;
    return '<div class="tw-j'+(en.memo?' memo':'')+'"><span class="tw-jn">'+(en.memo?'Comptes individuels':'Écriture '+n)+'</span>'+
      '<span><b>Débit</b> '+e2(d?d.l:en.ot)+'</span><span><b>Crédit</b> '+e2(c?c.l:en.ot)+'</span><span class="tw-ja">'+f(en.a)+'</span></div>';
  }

  window.buildTWalk=function(boxId,cfg){
    var box=document.getElementById(boxId);if(!box)return;
    var L={},side={};cfg.acc.forEach(function(a){L[a.k]=a;side[a.k]=a.side;});
    var N=cfg.steps.length+1,cur=0;box.className='tw';box.tabIndex=-1;
    /* number the consolidation entries in order */
    var no=0;cfg.steps.forEach(function(s){(s.e||[]).forEach(function(en){if(!en.memo)en.n=++no;});});
    function bal(upto){
      var B={};cfg.acc.forEach(function(a){B[a.k]={o:a.o||0,D:[],C:[]};});
      for(var i=0;i<upto&&i<cfg.steps.length;i++)(cfg.steps[i].e||[]).forEach(function(en){
        var tag={a:en.a,n:en.n,memo:en.memo,step:i+1,lab:en.lab};
        if(en.d)B[en.d].D.push(tag);if(en.c)B[en.c].C.push(tag);
      });
      return B;
    }
    function val(a,b){var deb=a.side==='A'||a.side==='C',d=b.D.reduce(function(s,x){return s+x.a;},0),c=b.C.reduce(function(s,x){return s+x.a;},0);return b.o+(deb?d-c:c-d);}
    function draw(){
      var posted=cur===N?cfg.steps.length:cur,B=bal(posted),st=cur>0&&cur<N?cfg.steps[cur-1]:null;
      var touched={};if(st){(st.e||[]).forEach(function(en){if(en.d)touched[en.d]=1;if(en.c)touched[en.c]=1;});(st.hi||[]).forEach(function(k){touched[k]=1;});}
      var fxNow=0,fxAll=0;
      for(var i=0;i<posted;i++)(cfg.steps[i].e||[]).forEach(function(en){var v=fxOf(en,side);fxAll+=v;if(i===posted-1&&st)fxNow+=v;});
      var head=cur===0?cfg.start:cur===N?cfg.end:st;
      var html='<div class="tw-top"><span class="label play">Pas à pas</span><div class="tw-title">'+cfg.title+'</div></div>'+ctrl(cur,N)+
        '<div class="tw-say"><div class="tw-st">'+head.t+'</div><p>'+head.x+'</p>';
      if(st&&st.e&&st.e.length)html+=st.e.map(function(en){return jline(en,L,en.n);}).join('');
      if(st&&(st.e||[]).some(function(en){return !en.memo;}))html+='<div class="tw-fx">Effet de cette écriture sur le bénéfice du groupe : <b>'+sgn(fxNow)+'</b> · depuis le départ : <b>'+sgn(fxAll)+'</b></div>';
      if(cur===N){
        html+='<div class="tblwrap"><table class="fx tw-sum"><tr><th>Compte</th><th>Au départ</th><th>À la fin</th><th>Changement</th></tr>'+
          cfg.acc.map(function(a){var o=a.o||0,v=val(a,B[a.k]);return '<tr'+(a.memo?' class="memo"':'')+'><td>'+e2(a.l)+'</td><td>'+f(o)+'</td><td><b>'+f(v)+'</b></td><td>'+sgn(v-o)+'</td></tr>';}).join('')+
          '</table></div><div class="tw-fx">Effet total sur le bénéfice du groupe : <b>'+sgn(fxAll)+'</b></div>';
      }
      html+='</div><div class="tacc-g">';
      html+=cfg.acc.map(function(a){
        var b=B[a.k],deb=a.side==='A'||a.side==='C',D=[],C=[];
        if((b.o||!a.memo)&&!a.delta)(deb?D:C).push({start:1,a:b.o});
        b.D.forEach(function(x){D.push(x);});b.C.forEach(function(x){C.push(x);});
        function cell(x){
          if(!x)return '<td></td><td></td>';
          if(x.start)return '<td class="tl">Départ</td><td class="ta">'+f(x.a)+'</td>';
          var lab=x.memo?(x.lab||'comptes individuels'):'Écriture '+x.n;
          return '<td class="tl'+(x.step===cur?' tw-new':'')+'">'+lab+'</td><td class="ta'+(x.step===cur?' tw-new':'')+'">'+f(x.a)+'</td>';
        }
        var n=Math.max(D.length,C.length,1),body='';for(var i=0;i<n;i++)body+='<tr>'+cell(D[i])+cell(C[i])+'</tr>';
        var v=val(a,b),s=a.delta?'changement <b>'+sgn(v-(a.o||0))+'</b>':Math.abs(v)<0.0005?'<b>0</b>, le compte est soldé':'<b>'+f(Math.abs(v))+'</b> '+((v>0)===deb?'au débit':'au crédit');
        return '<div class="tacc'+(touched[a.k]?' mv tw-hot':'')+(a.memo?' tw-memo':'')+'"><div class="tn">'+e2(a.l)+'<span>'+(a.memo?'comptes individuels':SIDE[a.side])+'</span></div>'+
          (a.note?'<div class="tw-note">'+a.note+'</div>':'')+
          '<table><tr><th colspan="2">Débit</th><th colspan="2">Crédit</th></tr>'+body+'</table><div class="tsf">'+(a.delta?'Ce compte : ':'Solde : ')+s+'</div></div>';
      }).join('')+'</div>';
      box.innerHTML=html;
    }
    wire(box,function(i){cur=Math.max(0,Math.min(N,i));draw();});
    draw();
  };

  window.buildSheetWalk=function(boxId,cfg){
    var box=document.getElementById(boxId);if(!box)return;
    var R={},N=cfg.steps.length+1,cur=0;cfg.rows.forEach(function(r){R[r.k]=r;});box.className='tw';box.tabIndex=-1;
    function state(upto){
      var V={},E={};cfg.rows.forEach(function(r){V[r.k]=r.m+r.t;E[r.k]=[];});
      for(var i=0;i<upto;i++){var s=cfg.steps[i];
        var dd=(R[s.d].side==='A'||R[s.d].side==='C')?s.a:-s.a,cc=(R[s.c].side==='A'||R[s.c].side==='C')?-s.a:s.a;
        V[s.d]+=dd;V[s.c]+=cc;E[s.d].push({v:dd,n:i+1});E[s.c].push({v:cc,n:i+1});}
      return {V:V,E:E};
    }
    function profit(V){var p=0;cfg.rows.forEach(function(r){if(r.side==='R')p+=V[r.k];if(r.side==='C')p-=V[r.k];});return p;}
    function draw(){
      var posted=Math.min(cur,cfg.steps.length),S=state(posted),st=cur>0&&cur<N?cfg.steps[cur-1]:null;
      var p0=profit(state(0).V),p=profit(S.V);
      var head=cur===0?cfg.start:cur===N?cfg.end:st;
      var html='<div class="tw-top"><span class="label play">Pas à pas</span><div class="tw-title">'+cfg.title+'</div></div>'+ctrl(cur,N)+
        '<div class="tw-say"><div class="tw-st">'+head.t+'</div><p>'+head.x+'</p>';
      if(st)html+='<div class="tw-j"><span class="tw-jn">Écriture '+cur+'</span><span><b>Débit</b> '+e2(R[st.d].l)+'</span><span><b>Crédit</b> '+e2(R[st.c].l)+'</span><span class="tw-ja">'+f(st.a)+'</span></div>';
      html+='<div class="tw-fx">Bénéfice du groupe (produits − charges, part des minoritaires déduite) : <b>'+f(p)+'</b>'+(posted?' · '+sgn(p-p0)+' depuis le cumul':'')+'</div>';
      if(cur===N&&cfg.checks)html+=cfg.checks(S.V,p);
      html+='</div><div class="tblwrap"><table class="fx tw-sheet"><tr><th>Compte</th><th class="tw-mt">M</th><th class="tw-mt">T</th><th>Cumul</th><th>Écritures</th><th>Consolidé</th></tr>';
      var grp='';
      cfg.rows.forEach(function(r){
        var g=r.side==='A'?'Actif':r.side==='P'?'Passif':r.side==='R'?'Produits':'Charges';
        if(g!==grp){grp=g;html+='<tr class="tw-g"><td colspan="6">'+g+'</td></tr>';}
        var hot=st&&(st.d===r.k||st.c===r.k);
        var ent=S.E[r.k].map(function(x){return '<span class="tw-e'+(x.n===cur?' tw-new':'')+'">'+(x.v>0?'+':'−')+f(Math.abs(x.v))+' <i>('+x.n+')</i></span>';}).join(' ');
        html+='<tr'+(hot?' class="tw-hotrow"':'')+'><td>'+e2(r.l)+'</td><td class="n tw-mt">'+f(r.m)+'</td><td class="n tw-mt">'+f(r.t)+'</td><td class="n">'+f(r.m+r.t)+'</td><td class="tw-es">'+ent+'</td><td class="n"><b>'+f(S.V[r.k])+'</b></td></tr>';
      });
      html+='</table></div>';
      box.innerHTML=html;
    }
    wire(box,function(i){cur=Math.max(0,Math.min(N,i));draw();});
    draw();
  };
})();
