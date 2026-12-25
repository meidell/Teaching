/* GENERATED from Kalaidos/fl3/twalk.js by _build/from_fl3.py — do not edit */
/* twalk.js — « Pas à pas » : the accounts of a consolidation step, one click
   per entry (15 Dec 2026). Jan Erik on séance 10.1: "this is too complicated.
   can you build a widget for each of the steps that shows (step by step -
   click by click) how these accounts start, change and end".
   Same day, second round: "it is too unclear who is mother and who is
   daughter and in the accounts which are consolidation and which are
   individual for mother and or daughter". So every widget opens on a
   « Qui est qui » strip, and every account and every entry says whose it is.

   buildTWalk(boxId, cfg) draws T-accounts (flc.css .tacc) and a
   ‹ Précédent · Suivant › control:
     cfg = {title, who:{m, f, flow}, acc:[{k, l, side, own, o, from, note, delta}],
            start:{t, x}, steps:[{t, x, e:[entry], hi:[k]}], end:{t, x}}
   - own = 'm' (the mother's own books), 'f' (the daughter's own books) or
     'c' (the consolidation: the Cumul column, then the consolidation entries).
     Accounts are drawn in two groups: the companies' own books, then the
     consolidation. Each carries a coloured badge saying whose it is.
   - o = opening balance on the account's own side (A, C debit; P, R credit);
     for 'c' it is the Cumul and `from` says « mère x + fille y ».
   - delta:true = show only the change (a balance the example does not give).
   - entry = {d, c, a, ot, lab, who, cum, txt}:
       who 'm'|'f' = what that company booked in its own books (no profit effect
         counted in the meter);
       cum:true = the Cumul arriving in a consolidation account at year end
         (txt = « mère x + fille y »); not counted either;
       otherwise a consolidation entry, numbered, counted in the meter
         (debit to a charge/produit lowers the group profit, credit raises it).
     An entry may have one side only (d or c); ot names the other side.
   buildSheetWalk(boxId, cfg) replays the whole consolidation sheet:
     cfg = {who, rows:[{k, l, side, m, t}], steps:[{t, x, d, c, a}], checks(V,p)}.
   Nothing is saved and nothing counts in the progress bar. */
(function(){
  var SIDE={A:'actif',P:'passif',C:'charge',R:'produit'};
  var NM={m:'Alpibois SA',f:'Charpente Muller SA'};
  function f(n){var d=Math.abs(n-Math.round(n))>0.001?1:0;return fmt(n,d);}
  function e2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function isCons(en){return !en.who&&!en.cum;}
  function fxOf(en,side){
    if(!isCons(en))return 0;var v=0;
    if(en.d&&(side[en.d]==='C'||side[en.d]==='R'))v-=en.a;
    if(en.c&&(side[en.c]==='C'||side[en.c]==='R'))v+=en.a;
    return v;
  }
  function sgn(v){return v>0.0005?'+'+f(v):v<-0.0005?f(v):'0';}
  function badge(o,long){
    if(o==='m')return '<span class="tw-own m">Mère'+(long?' · '+NM.m+' · ses propres comptes':'')+'</span>';
    if(o==='f')return '<span class="tw-own f">Fille'+(long?' · '+NM.f+' · ses propres comptes':'')+'</span>';
    return '<span class="tw-own c">Consolidation'+(long?' · le groupe (cumul mère + fille, puis corrections)':'')+'</span>';
  }
  function whoStrip(w){
    w=w||{};
    return '<div class="tw-who"><div class="tw-wl">Qui est qui</div>'+
      '<div class="tw-wr">'+badge('m')+'<span><b>'+NM.m+'</b> est la <b>mère</b> : elle détient '+(w.pct||'80 %')+' de la fille.'+(w.m?' '+w.m:'')+'</span></div>'+
      '<div class="tw-wr">'+badge('f')+'<span><b>'+NM.f+'</b> est la <b>fille</b> (la filiale)'+(w.minor===false?'.':' : les 20 % restants appartiennent à des actionnaires minoritaires.')+(w.f?' '+w.f:'')+'</span></div>'+
      (w.flow?'<div class="tw-flow">'+w.flow+'</div>':'')+
      (w.c===false?'':'<div class="tw-wr">'+badge('c')+'<span>'+(w.c||'La consolidation additionne les comptes des deux sociétés (la colonne <b>Cumul</b>), puis passe des <b>écritures de consolidation</b>. Ces écritures ne sont inscrites ni chez la mère ni chez la fille.')+'</span></div>')+
      '</div>';
  }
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
  function jline(en,L){
    var d=en.d?L[en.d]:null,c=en.c?L[en.c]:null,cls,lab;
    if(en.who){cls=' own-'+en.who;lab=en.who==='m'?'Inscrit par la mère, dans ses propres comptes':'Inscrit par la fille, dans ses propres comptes';}
    else if(en.cum){cls=' cum';lab='Cumul de fin d’année : mère + fille';}
    else{cls='';lab='Écriture de consolidation '+en.n;}
    if(en.cum)return '<div class="tw-j'+cls+'"><span class="tw-jn">'+lab+'</span><span><b>'+e2((d||c).l)+'</b> = '+e2(en.txt||'')+'</span><span class="tw-ja">'+f(en.a)+'</span></div>';
    return '<div class="tw-j'+cls+'"><span class="tw-jn">'+lab+'</span>'+
      '<span><b>Débit</b> '+e2(d?d.l:en.ot)+'</span><span><b>Crédit</b> '+e2(c?c.l:en.ot)+'</span><span class="tw-ja">'+f(en.a)+'</span></div>';
  }

  window.buildTWalk=function(boxId,cfg){
    var box=document.getElementById(boxId);if(!box)return;
    var L={},side={},hasCum={};cfg.acc.forEach(function(a){a.own=a.own||'c';L[a.k]=a;side[a.k]=a.side;});
    var N=cfg.steps.length+1,cur=0;box.className='tw';box.tabIndex=-1;
    var no=0;cfg.steps.forEach(function(s){(s.e||[]).forEach(function(en){
      if(en.cum)hasCum[en.d||en.c]=1;
      if(isCons(en))en.n=++no;});});
    function bal(upto,onlyPre){
      var B={};cfg.acc.forEach(function(a){B[a.k]={o:a.o||0,D:[],C:[]};});
      for(var i=0;i<upto&&i<cfg.steps.length;i++)(cfg.steps[i].e||[]).forEach(function(en){
        if(onlyPre&&isCons(en))return;
        var tag={a:en.a,n:en.n,who:en.who,cum:en.cum,step:i+1,lab:en.lab};
        if(en.d)B[en.d].D.push(tag);if(en.c)B[en.c].C.push(tag);
      });
      return B;
    }
    function val(a,b){var deb=a.side==='A'||a.side==='C',d=b.D.reduce(function(s,x){return s+x.a;},0),c=b.C.reduce(function(s,x){return s+x.a;},0);return b.o+(deb?d-c:c-d);}
    function tacc(a,B,touched){
      var b=B[a.k],deb=a.side==='A'||a.side==='C',D=[],C=[];
      if((b.o||a.own==='c')&&!a.delta&&!hasCum[a.k])(deb?D:C).push({start:1,a:b.o});
      b.D.forEach(function(x){D.push(x);});b.C.forEach(function(x){C.push(x);});
      function cell(x){
        if(!x)return '<td></td><td></td>';
        if(x.start)return '<td class="tl">'+(a.own==='c'?'Cumul':'Départ')+'</td><td class="ta">'+f(x.a)+'</td>';
        var lab=x.who?(x.lab||(x.who==='m'?'mère':'fille')):x.cum?'Cumul':'Consolidation '+x.n;
        var nw=x.step===cur?' tw-new':'';
        return '<td class="tl'+nw+(x.n?' tw-cl':'')+'">'+lab+'</td><td class="ta'+nw+'">'+f(x.a)+'</td>';
      }
      var n=Math.max(D.length,C.length,1),body='';for(var i=0;i<n;i++)body+='<tr>'+cell(D[i])+cell(C[i])+'</tr>';
      var v=val(a,b),empty=hasCum[a.k]&&!b.D.length&&!b.C.length;
      var s=empty?'vide jusqu’au cumul de fin d’année':a.delta?'changement <b>'+sgn(v-(a.o||0))+'</b>':Math.abs(v)<0.0005?'<b>0</b>, le compte est soldé':'<b>'+f(Math.abs(v))+'</b> '+((v>0)===deb?'au débit':'au crédit');
      return '<div class="tacc own-'+a.own+(touched[a.k]?' mv tw-hot':'')+'">'+badge(a.own)+'<div class="tn">'+e2(a.l)+'<span>'+SIDE[a.side]+'</span></div>'+
        (a.from?'<div class="tw-note">'+a.from+'</div>':'')+(a.note?'<div class="tw-note">'+a.note+'</div>':'')+
        '<table><tr><th colspan="2">Débit</th><th colspan="2">Crédit</th></tr>'+body+'</table><div class="tsf">'+(empty?'':a.delta?'Ce compte : ':'Solde : ')+s+'</div></div>';
    }
    function draw(){
      var posted=cur===N?cfg.steps.length:cur,B=bal(posted),st=cur>0&&cur<N?cfg.steps[cur-1]:null;
      var touched={};if(st){(st.e||[]).forEach(function(en){if(en.d)touched[en.d]=1;if(en.c)touched[en.c]=1;});(st.hi||[]).forEach(function(k){touched[k]=1;});}
      var fxNow=0,fxAll=0;
      for(var i=0;i<posted;i++)(cfg.steps[i].e||[]).forEach(function(en){var v=fxOf(en,side);fxAll+=v;if(i===posted-1&&st)fxNow+=v;});
      var head=cur===0?cfg.start:cur===N?cfg.end:st;
      var html='<div class="tw-top"><span class="label play">Pas à pas</span><div class="tw-title">'+cfg.title+'</div></div>'+whoStrip(cfg.who)+ctrl(cur,N)+
        '<div class="tw-say"><div class="tw-st">'+head.t+'</div><p>'+head.x+'</p>';
      if(st&&st.e&&st.e.length)html+=st.e.map(function(en){return jline(en,L);}).join('');
      if(st&&(st.e||[]).some(isCons))html+='<div class="tw-fx">Effet de cette écriture sur le bénéfice du groupe : <b>'+sgn(fxNow)+'</b> · depuis le départ : <b>'+sgn(fxAll)+'</b></div>';
      else if(st&&(st.e||[]).some(function(en){return en.who;}))html+='<div class="tw-fx">Ceci se passe dans les comptes d’une société : ce n’est pas une écriture de consolidation.</div>';
      if(cur===N){
        var P=bal(cfg.steps.length,true);
        html+='<div class="tblwrap"><table class="fx tw-sum"><tr><th>Compte</th><th>De qui</th><th>Au départ</th><th>À la fin</th><th>Changement</th></tr>'+
          cfg.acc.map(function(a){var o=a.own==='c'?val(a,P[a.k]):a.o||0,v=val(a,B[a.k]);return '<tr><td>'+e2(a.l)+'</td><td>'+badge(a.own)+'</td><td>'+(a.delta?'—':f(o))+'</td><td><b>'+(a.delta?'—':f(v))+'</b></td><td>'+sgn(v-o)+'</td></tr>';}).join('')+
          '</table></div><div class="tw-fx">Pour un compte de la consolidation, « au départ » est le cumul (mère + fille) et le changement vient des écritures de consolidation. Effet total sur le bénéfice du groupe : <b>'+sgn(fxAll)+'</b></div>';
      }
      html+='</div>';
      var own=cfg.acc.filter(function(a){return a.own!=='c';}),con=cfg.acc.filter(function(a){return a.own==='c';});
      if(own.length)html+='<div class="tw-grp own"><div class="tw-gh">Dans les propres comptes de chaque société — ce que la mère et la fille ont inscrit elles-mêmes</div><div class="tacc-g">'+own.map(function(a){return tacc(a,B,touched);}).join('')+'</div></div>';
      html+='<div class="tw-grp con"><div class="tw-gh">Dans la consolidation — le cumul (mère + fille), puis les écritures de consolidation</div><div class="tacc-g">'+con.map(function(a){return tacc(a,B,touched);}).join('')+'</div></div>';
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
      var html='<div class="tw-top"><span class="label play">Pas à pas</span><div class="tw-title">'+cfg.title+'</div></div>'+whoStrip(cfg.who)+ctrl(cur,N)+
        '<div class="tw-say"><div class="tw-st">'+head.t+'</div><p>'+head.x+'</p>';
      if(st)html+='<div class="tw-j"><span class="tw-jn">Écriture de consolidation '+cur+'</span><span><b>Débit</b> '+e2(R[st.d].l)+'</span><span><b>Crédit</b> '+e2(R[st.c].l)+'</span><span class="tw-ja">'+f(st.a)+'</span></div>';
      html+='<div class="tw-fx">Bénéfice du groupe (produits − charges, part des minoritaires déduite) : <b>'+f(p)+'</b>'+(posted?' · '+sgn(p-p0)+' depuis le cumul':'')+'</div>';
      if(cur===N&&cfg.checks)html+=cfg.checks(S.V,p);
      html+='</div><div class="tblwrap"><table class="fx tw-sheet"><tr><th>Compte</th>'+
        '<th class="tw-mt own-m">Mère<br><small>'+NM.m+'</small></th><th class="tw-mt own-f">Fille<br><small>'+NM.f+'</small></th>'+
        '<th class="own-c">Cumul<br><small>mère + fille</small></th><th class="own-c">Écritures de consolidation</th><th class="own-c">Consolidé<br><small>le groupe</small></th></tr>';
      var grp='';
      cfg.rows.forEach(function(r){
        var g=r.side==='A'?'Actif':r.side==='P'?'Passif':r.side==='R'?'Produits':'Charges';
        if(g!==grp){grp=g;html+='<tr class="tw-g"><td colspan="6">'+g+'</td></tr>';}
        var hot=st&&(st.d===r.k||st.c===r.k);
        var ent=S.E[r.k].map(function(x){return '<span class="tw-e'+(x.n===cur?' tw-new':'')+'">'+(x.v>0?'+':'−')+f(Math.abs(x.v))+' <i>('+x.n+')</i></span>';}).join(' ');
        html+='<tr'+(hot?' class="tw-hotrow"':'')+'><td>'+e2(r.l)+'</td><td class="n tw-mt own-m">'+f(r.m)+'</td><td class="n tw-mt own-f">'+f(r.t)+'</td><td class="n">'+f(r.m+r.t)+'</td><td class="tw-es">'+ent+'</td><td class="n"><b>'+f(S.V[r.k])+'</b></td></tr>';
      });
      html+='</table></div>';
      box.innerHTML=html;
    }
    wire(box,function(i){cur=Math.max(0,Math.min(N,i));draw();});
    draw();
  };
})();
