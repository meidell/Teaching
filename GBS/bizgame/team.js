/* =====================================================================
   GBS BUSINESS GAME ENGINE · the team's page (17 Dec 2026).
   One engine for the Cesim-style games of the GBS courses. A game =
   a model file (its rounds, its news, its computation) + a team page
   that draws its own decision and results dashboards with the helpers
   below + a screen page on /GBS/bizgame/screen.js.
   Games: The acquirers (finmod, Session 8), The retention desk (bi, Session 7). The brand game of
   creator (Session 7) predates the engine and still runs on its own copy.

   The database (per game, <gid> = the game's id, <g> = one play of it):
     <ns>/_release/<gid>/state = {g, phase:'lobby'|'round'|'results'|'end',
        r, rounds, deadline, ts, resTs}               instructor writes
     <ns>/_release/<gid>/res   = {g, teams:{sid:{n,m}}, sim, rounds:{rN:
        {market, rep:{sid:report}}}, ts}              instructor writes
     <ns>/<sid>/game/<g>/team  = {n, m, ts}           the team's laptop
     <ns>/<sid>/game/<g>/r<n>  = decisions + ts       the team's laptop
   A teammate on another device FOLLOWS a registered team (localStorage)
   and sees everything except the forms.

   BizTeam.start(cfg):
     cfg.ns, cfg.key (localStorage prefix of the course), cfg.gid,
     cfg.rounds, cfg.noun ('company'), cfg.namePh, cfg.tvHref,
     cfg.score(report) → number, cfg.norm(sim) (restores what Firebase
     drops), cfg.boxes {reg, round, rep, end, bar:{phase,team,time}},
     cfg.paintRound(B), cfg.paintResults(B), cfg.paintEnd(B),
     cfg.onTeam() (when this device has a team), cfg.join(ST) → may a
     team still register in this state (default: lobby, or round 1).
   ===================================================================== */
(function(root){
'use strict';
var B={ST:null,RES:null,cfg:null};
var DB=(root.CourseConfig&&root.CourseConfig.DB)||'https://teaching-70f1c-default-rtdb.europe-west1.firebasedatabase.app';
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function F(n,d){n=+n||0;return n.toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}).replace(/,/g,'’');}
B.$=$;B.esc=esc;B.F=F;
/* 19 Dec 2026: visible strings go through tx(); cfg.tr {english: translation} localises a game. */
function tx(s,o){var t=(B.cfg&&B.cfg.tr&&B.cfg.tr[s]!=null)?B.cfg.tr[s]:s;if(o)t=t.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m;});return t;}
B.tx=tx;

/* ---------- identity, storage, writing ---------- */
B.auth=function(){try{var a=JSON.parse(localStorage.getItem(B.cfg.key+'_auth')||'null');return a&&a.sid&&(a.sid.charAt(0)!=='_'||a.sid==='_jem')?a:null;}catch(e){return null;}};
B.isInstr=function(){try{return !!localStorage.getItem('jem_fb_session')&&localStorage.getItem('jem_view')!=='student';}catch(e){return false;}};
B.LS={get:function(k,d){try{var v=JSON.parse(localStorage.getItem(B.cfg.key+'_'+B.cfg.gid+'_'+k)||'null');return v==null?d:v;}catch(e){return d;}},
      set:function(k,v){try{localStorage.setItem(B.cfg.key+'_'+B.cfg.gid+'_'+k,JSON.stringify(v));}catch(e){}}};
B.G=function(){return B.ST&&B.ST.g;};
function follow(){return B.G()?B.LS.get('follow_'+B.G(),''):'';}
/* the sid whose results this device shows: its own registered team, else the team it follows */
B.mySid=function(){var a=B.auth(),t=B.RES&&B.RES.teams||{};if(a&&t[a.sid])return a.sid;var f=follow();return f&&t[f]?f:(a?a.sid:'');};
B.amCaptain=function(){var a=B.auth();return !!(a&&B.RES&&B.RES.teams&&B.RES.teams[a.sid])||!!(a&&B.LS.get('team_'+B.G(),null));};
B.canSend=function(){var a=B.auth();return B.amCaptain()&&!!a&&a.sid===B.mySid();};
B.teamName=function(sid){var t=B.RES&&B.RES.teams&&B.RES.teams[sid];return t?t.n:sid;};
B.put=function(path,body){var a=B.auth();if(!a)return Promise.resolve({ok:false,status:0});
  return fetch(DB+'/'+B.cfg.ns+'/'+encodeURIComponent(a.sid)+'/game/'+encodeURIComponent(B.G())+'/'+path+'.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){return {ok:r.ok,status:r.status};}).catch(function(){return {ok:false,status:0};});};

/* ---------- rounds and ranking ---------- */
B.lastRound=function(){var rs=B.RES&&B.RES.rounds||{},n=0;Object.keys(rs).forEach(function(k){n=Math.max(n,+k.slice(1));});return n;};
B.league=function(n){var R=B.RES&&B.RES.rounds&&B.RES.rounds['r'+n];if(!R||!R.rep)return [];
  return Object.keys(R.rep).map(function(s){return {s:s,x:R.rep[s]};}).sort(function(a,b){return B.cfg.score(b.x)-B.cfg.score(a.x);});};
B.lastDec=function(sid){var rs=B.RES&&B.RES.rounds||{},best=null,bn=0;Object.keys(rs).forEach(function(k){var n=+k.slice(1);if(n>bn&&rs[k].rep&&rs[k].rep[sid]){bn=n;best=rs[k].rep[sid].dec;}});return best;};
B.series=function(f,last){var ids=Object.keys(B.RES&&B.RES.teams||{}).sort();return ids.map(function(id){var v=[];for(var i=1;i<=last;i++){var Ri=B.RES.rounds['r'+i];v.push(Ri&&Ri.rep&&Ri.rep[id]?f(Ri.rep[id]):null);}return {s:id,vals:v};});};

/* ---------- dashboard helpers (tabs, charts, tables) ---------- */
B.dashTabs=function(id,tabs,cur){return '<div class="dtabs" id="'+id+'">'+tabs.map(function(t){return '<button type="button" data-tab="'+t[0]+'" class="'+(t[0]===cur?'on':'')+'">'+t[1]+'</button>';}).join('')+'</div>';};
B.wireTabs=function(box,id,set){var bar=$(id);if(!bar)return;bar.querySelectorAll('button').forEach(function(b){b.onclick=function(){set(b.dataset.tab);bar.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});box.querySelectorAll('[data-pane]').forEach(function(p){if(p.closest('.dash')!==bar.closest('.dash'))return;p.style.display=p.dataset.pane===b.dataset.tab?'':'none';});};});};
B.pane=function(k,cur,html){return '<div class="pane" data-pane="'+k+'"'+(k===cur?'':' style="display:none"')+'>'+html+'</div>';};
B.PAL=['#1F5FAD','#D4730B','#2E8B57','#B03A6E','#6A4FB3','#0E8C99','#A0522D','#5F6B7A','#C9A227','#3B7DD8'];
B.color=function(s){var ids=Object.keys(B.RES&&B.RES.teams||{}).sort();var i=ids.indexOf(s);return B.PAL[(i<0?0:i)%B.PAL.length];};
B.sw=function(s){return '<span class="sw" style="background:'+B.color(s)+'"></span>';};
B.legend=function(ids){return '<div class="lg">'+ids.map(function(s){return '<span>'+B.sw(s)+esc(B.teamName(s))+(s===B.mySid()?' '+tx('(you)'):'')+'</span>';}).join('')+'</div>';};
/* line chart: series [{s, vals:[v for round 1..n]}]; opt.x0 = a value "at the start" drawn at round 0 */
B.lineChart=function(series,n,yfmt,title,opt){
  opt=opt||{};var W=720,H=250,L=70,R=14,T=26,B2=34,from=opt.start!=null?0:1,all=[];
  series.forEach(function(se){se.vals.forEach(function(v){if(v!=null)all.push(v);});});if(opt.start!=null)all.push(opt.start);
  if(!all.length||n<1)return '';var mn=Math.min.apply(null,all),mx=Math.max.apply(null,all);if(opt.zero!==false)mn=Math.min(0,mn);if(mx===mn)mx=mn+1;var pad=(mx-mn)*0.05;if(mn<0||opt.zero===false)mn-=pad;mx+=pad;
  var X=function(i){return L+(n-from===0?(W-L-R)/2:(i-from)*(W-L-R)/(n-from));},Y=function(v){return T+(H-T-B2)*(1-(v-mn)/(mx-mn));};
  var g='<svg viewBox="0 0 '+W+' '+H+'" class="ch" role="img" aria-label="'+esc(title)+'"><text x="'+L+'" y="15" class="ct">'+esc(title)+'</text>';
  for(var k=0;k<=4;k++){var v=mn+(mx-mn)*k/4,y=Y(v);g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" class="gl"/><text x="'+(L-6)+'" y="'+(y+4)+'" text-anchor="end" class="ax">'+yfmt(v)+'</text>';}
  if(mn<0&&mx>0)g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(0)+'" y2="'+Y(0)+'" class="zl"/>';
  if(opt.ref!=null)g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(opt.ref)+'" y2="'+Y(opt.ref)+'" stroke="#B00020" stroke-dasharray="5 4"/><text x="'+(W-R)+'" y="'+(Y(opt.ref)-4)+'" text-anchor="end" class="ax" fill="#B00020">'+esc(opt.refLabel||'')+'</text>';
  for(var i=from;i<=n;i++)g+='<text x="'+X(i)+'" y="'+(H-12)+'" text-anchor="middle" class="ax">'+(i===0?tx('start'):i)+'</text>';
  g+='<text x="'+((L+W-R)/2)+'" y="'+(H-1)+'" text-anchor="middle" class="ax">'+tx('round')+'</text>';
  series.forEach(function(se){var me=se.s===B.mySid(),pts=[];if(opt.start!=null)pts.push([X(0),Y(opt.start),opt.start,0]);se.vals.forEach(function(v,i){if(v!=null)pts.push([X(i+1),Y(v),v,i+1]);});
    g+='<polyline fill="none" stroke="'+B.color(se.s)+'" stroke-width="'+(me?4:2)+'" points="'+pts.map(function(p){return p[0]+','+p[1];}).join(' ')+'"/>';
    pts.forEach(function(p){g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(me?4.5:3)+'" fill="#fff" stroke="'+B.color(se.s)+'" stroke-width="2"><title>'+esc(B.teamName(se.s))+', '+(p[3]?tx('round')+' '+p[3]:tx('start'))+': '+yfmt(p[2])+'</title></circle>';});});
  return g+'</svg>'+B.legend(series.map(function(se){return se.s;}));
};
/* bars per team, one value each (optional reference line) */
B.barChart=function(rows,f,yfmt,title,opt){
  opt=opt||{};var W=720,H=240,L=70,R=10,T=26,B2=40,n=rows.length;if(!n)return '';
  var vs=rows.map(function(o){return f(o.x);}),mx=Math.max.apply(null,vs.concat([opt.ref||0,0])),mn=Math.min.apply(null,vs.concat([0]));if(mx===mn)mx=mn+1;
  var Y=function(v){return T+(H-T-B2)*(1-(v-mn)/(mx-mn));},gw=(W-L-R)/n,bw=Math.min(56,gw*0.6);
  var g='<svg viewBox="0 0 '+W+' '+H+'" class="ch" role="img" aria-label="'+esc(title)+'"><text x="'+L+'" y="15" class="ct">'+esc(title)+'</text>';
  for(var k=0;k<=4;k++){var v=mn+(mx-mn)*k/4,y=Y(v);g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" class="gl"/><text x="'+(L-6)+'" y="'+(y+4)+'" text-anchor="end" class="ax">'+yfmt(v)+'</text>';}
  rows.forEach(function(o,i){var cx=L+gw*i+gw/2,v=vs[i],y0=Y(0),y1=Y(v);
    g+='<rect x="'+(cx-bw/2)+'" y="'+Math.min(y0,y1)+'" width="'+bw+'" height="'+Math.abs(y0-y1)+'" fill="'+B.color(o.s)+'"><title>'+esc(B.teamName(o.s))+': '+yfmt(v)+'</title></rect>';
    g+='<text x="'+cx+'" y="'+(Math.min(y0,y1)-4)+'" text-anchor="middle" class="ax">'+yfmt(v)+'</text>';
    g+='<text x="'+cx+'" y="'+(H-22)+'" text-anchor="middle" class="ax'+(o.s===B.mySid()?' me':'')+'">'+esc(B.teamName(o.s).slice(0,16))+'</text>';});
  if(opt.ref!=null)g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(opt.ref)+'" y2="'+Y(opt.ref)+'" stroke="#B00020" stroke-dasharray="5 4"/><text x="'+(W-R)+'" y="'+(Y(opt.ref)-4)+'" text-anchor="end" class="ax" fill="#B00020">'+esc(opt.refLabel||'')+'</text>';
  return g+'</svg>';
};
B.teamCols=function(rows){return rows.map(function(o){return '<th class="r'+(o.s===B.mySid()?' meh':'')+'">'+B.sw(o.s)+esc(B.teamName(o.s))+'</th>';}).join('');};
B.rowOf=function(label,rows,f,bold){return '<tr'+(bold?' class="tot"':'')+'><td>'+label+'</td>'+rows.map(function(o){return '<td class="r'+(o.s===B.mySid()?' mec':'')+'">'+f(o.x,o.s)+'</td>';}).join('')+'</tr>';};

/* ---------- the blue bar ---------- */
function paintBar(){
  var c=B.cfg,bx=c.boxes.bar,ST=B.ST;
  if(!ST||!ST.g){$(bx.phase).textContent=tx('No game is running. Wait until the instructor starts it.');$(bx.time).textContent='';$(bx.team).textContent='';return;}
  var P=c.phases||{},t=P[ST.phase]||ST.phase;if(ST.phase==='round'||ST.phase==='results')t+=' '+tx('{r} of {n}',{r:ST.r,n:ST.rounds||c.rounds});
  if(c.barExtra)t+=c.barExtra(ST)||'';
  $(bx.phase).textContent=t;
  var s=B.mySid();$(bx.team).textContent=s&&B.RES&&B.RES.teams&&B.RES.teams[s]?tx('· Your {noun}: ',{noun:c.noun})+B.RES.teams[s].n:'';
  tick();
}
function tick(){var el=$(B.cfg.boxes.bar.time),ST=B.ST;if(!el)return;if(!ST||!ST.deadline||ST.phase!=='round'){el.textContent='';return;}
  var left=Math.round((ST.deadline-Date.now())/1000);
  if(left<=0){el.textContent=tx('time is up');el.classList.add('late');return;}
  el.classList.remove('late');el.textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);}

/* ---------- registration ---------- */
function joinOpen(){var ST=B.ST;if(B.cfg.join)return B.cfg.join(ST);return ST&&(ST.phase==='lobby'||(ST.phase==='round'&&ST.r===1));}
function paintReg(){
  var c=B.cfg,box=$(c.boxes.reg),a=B.auth(),ST=B.ST,N=c.noun;
  if(!ST||!ST.g){box.innerHTML='<div class="wait">'+tx('No game is running yet. When the instructor opens the game, the form to register your {noun} appears here.',{noun:N})+'</div>';return;}
  var teams=B.RES&&B.RES.teams||{},mine=a&&teams[a.sid],saved=B.LS.get('team_'+B.G(),null),f=follow();
  if(!a&&B.isInstr()){box.innerHTML='<div class="warn">'+tx('<b>This device is the instructor\'s, so it cannot play a {noun}.</b> The teams play on their own laptops, signed in with their course name and password. On this device, run the game from <a href="{tv}" target="_blank" rel="noopener">the game screen</a> and show that screen on the projector.<br><br><b>To try the game as a team yourself:</b> switch to 🎓 Student view at the bottom of the page (you then play as the hidden test student), or open this page in a private window and sign in as a test student.',{noun:N,tv:c.tvHref})+'</div>';return;}
  if(!a){box.innerHTML='<div class="warn">'+tx('<b>Sign in first</b> with the button at the bottom right (your name and password for this course). The game records your team under your name.')+'</div>';return;}
  if(mine||saved){var t=mine||saved;box.innerHTML='<div class="good">'+tx('✓ This laptop plays for the {noun}',{noun:N})+' <b>'+esc(t.n)+'</b>'+(t.m?' ('+esc(t.m)+')':'')+'. '+tx('Decisions for your {noun} are sent from this laptop only.',{noun:N})+(mine?'':' '+tx('The screen lists your {noun} within a few seconds.',{noun:N}))+'</div>';if(c.onTeam)c.onTeam();return;}
  if(f&&teams[f]){box.innerHTML='<div class="good">'+tx('✓ This device follows the {noun}',{noun:N})+' <b>'+esc(teams[f].n)+'</b>. '+tx('You see its news and results; its decisions are entered on its team laptop.')+' <button class="chip" id="bzUnf" type="button">'+tx('Stop following')+'</button></div>';
    $('bzUnf').onclick=function(){B.LS.set('follow_'+B.G(),'');paintAll();};if(c.onTeam)c.onTeam();return;}
  var list=Object.keys(teams),open=joinOpen();
  var h='';
  /* cfg.regForm() → html of the registration fields and cfg.regRead() → {n, m, r} or an error text replace the name + members fields (19 Dec 2026, MPM 503: a player picks a role) */
  if(open)h+=(c.regForm?c.regForm():'<p>'+tx('<b>On the team\'s laptop only:</b> one person types the name of your {noun} and the names of the members, then presses <b>Register</b>.',{noun:N})+'</p>'+
    '<div class="kv"><div><label for="bz_n">'+tx('The name of your {noun} (at most 30 characters)',{noun:N})+'</label><input id="bz_n" maxlength="30" autocomplete="off" placeholder="'+esc(c.namePh||'')+'"></div><div><label for="bz_m">'+tx('The first names of the members of your team')+'</label><input id="bz_m" maxlength="80" autocomplete="off" placeholder="'+tx('e.g. Lara, Kofi, Ines')+'"></div></div>')+
    '<div class="rowbtn"><button class="btn" id="bz_go" type="button">'+tx('Register our {noun}',{noun:N})+'</button><span class="savenote" id="bz_note"></span></div>';
  else h+='<div class="warn">'+tx('Registration is closed: the game has started. Follow your team\'s {noun} below to see its results.',{noun:N})+'</div>';
  h+=list.length?'<p style="margin-top:14px">'+tx('<b>On a teammate\'s device:</b> do not register a second {noun}. Choose your team\'s {noun} to follow it:',{noun:N})+' <select id="bz_f"><option value="">'+tx('— choose —')+'</option>'+list.map(function(s){return '<option value="'+esc(s)+'">'+esc(teams[s].n)+'</option>';}).join('')+'</select></p>':'<p style="font-size:12.5px;color:var(--grey)">'+tx('A teammate can follow your {noun} from here once it is registered.',{noun:N})+'</p>';
  box.innerHTML=h;
  var go=$('bz_go');if(go)go.onclick=function(){var t;
    if(c.regRead){var o=c.regRead();if(typeof o==='string'){alert(o);return;}t=Object.assign({},o,{ts:Date.now()});}
    else{var n=$('bz_n').value.trim(),m=$('bz_m').value.trim();if(n.length<2){alert(tx('Type a name for your {noun}.',{noun:N}));return;}t={n:n.slice(0,30),m:m.slice(0,80),ts:Date.now()};}
    $('bz_note').textContent=tx('Sending…');
    B.put('team',t).then(function(r){if(!r.ok){$('bz_note').textContent=tx('Not sent (answer {s}). Check that you are signed in, then press again.',{s:r.status});return;}B.LS.set('team_'+B.G(),t);$('bz_note').textContent=tx('Registered ✓');paintAll();});};
  var sel=$('bz_f');if(sel)sel.onchange=function(){if(!sel.value)return;B.LS.set('follow_'+B.G(),sel.value);paintAll();};
}

function paintAll(){paintBar();paintReg();B.cfg.paintRound(B);B.cfg.paintResults(B);B.cfg.paintEnd(B);}
B.paintAll=paintAll;

/* ---------- polling ---------- */
var lastKey='',lastResTs=0;
function base(){return DB+'/'+B.cfg.ns+'/_release/'+B.cfg.gid+'/';}
function poll(force){
  if(document.hidden&&!force)return;
  fetch(base()+'state.json').then(function(r){return r.ok?r.json():null;}).then(function(j){
    var key=j?[j.g,j.phase,j.r,j.ts,j.deadline].join('|'):'none',resTs=j&&j.resTs||0;
    if(key===lastKey&&resTs===lastResTs)return;
    var phaseChanged=!B.ST||!j||j.g!==B.ST.g||j.phase!==B.ST.phase||j.r!==B.ST.r;
    lastKey=key;lastResTs=resTs;B.ST=j;
    (j&&j.g?fetch(base()+'res.json').then(function(r){return r.ok?r.json():null;}).catch(function(){return null;}):Promise.resolve(null)).then(function(res){
      B.RES=res&&res.g===(j&&j.g)?res:null;
      if(B.RES){B.RES.teams=B.RES.teams||{};B.RES.rounds=B.RES.rounds||{};B.RES.sim=B.RES.sim||{};if(B.cfg.norm)B.cfg.norm(B.RES);}
      if(phaseChanged)paintAll();
      else{var has=!!(B.RES&&B.RES.sim&&B.RES.sim[B.mySid()]);paintBar();paintReg();if(!B.ST||B.ST.phase!=='round'||has!==B._hadSim)B.cfg.paintRound(B);B.cfg.paintResults(B);B.cfg.paintEnd(B);}
      B._hadSim=!!(B.RES&&B.RES.sim&&B.RES.sim[B.mySid()]);
    });
  }).catch(function(){});
}
B.start=function(cfg){
  B.cfg=cfg;
  poll(true);setInterval(poll,3000);setInterval(tick,1000);
  window.addEventListener('statstrack:named',function(){paintReg();});
};
root.BizTeam=B;
})(this);
