/* =====================================================================
   GBS BUSINESS GAME ENGINE · the room's screen (17 Dec 2026).
   Instructor device only (instructor account). Writes
   <ns>/_release/<gid>/state and /res with the ID token, reads each
   team's <ns>/<sid>/game/<g>.json (sids from a shallow read; "_" keys
   skipped except the hidden test student _jem).
   18 Dec 2026, Jan Erik: "do not show the link on the TV start page before round 1" —
   the lobby names Step 1 of the session page but prints no address; the address
   appears, small, while a round still accepts new teams (round 1, cfg.lateRounds).
   Flow: New game → teams register (lobby) → Start round 1 (news, clock)
   → Close round 1 (the game's model runs HERE, results published) →
   Start round 2 … → Show the winner. Teams may still register during
   round 1. Before a round is computed, res is kept in localStorage
   (<ns>_bz_<gid>_snap_<g>_<r>) so "Reopen the last round" can undo it.

   BizScreen.start(cfg):
     cfg.ns, cfg.gid, cfg.course, cfg.title, cfg.url (the team page, as
     shown in the lobby), cfg.rounds, cfg.noun / cfg.nounPl,
     cfg.init(sids) → sim, cfg.addTeam(sim, sid, r),
     cfg.round(sim, decs, r, last) → {sim, rep, market},
     cfg.news(r) → {k, t, txt}, cfg.minutes(r),
     cfg.score(report), cfg.scoreFmt(v), cfg.scoreLabel, cfg.scoreStart,
     cfg.cols [[heading, fn(report, sid)]], cfg.resultsTop(R, r, api) → html,
     cfg.roundTop(r, api) → html (under the news card while a round runs),
     cfg.norm(RES), cfg.endNote(api) → html
   ===================================================================== */
(function(root){
'use strict';
var C,DB,S=null,RES=null,GAME={},SIDS=null,POLL=null,TOKEN='';
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','"':'&quot;','>':'&gt;'}[c];});}
function base(){return DB+'/'+C.ns+'/_release/'+C.gid+'/';}
/* 19 Dec 2026: every visible string goes through tx(); cfg.tr {english: translation} localises a game (MPM 503's Scrum game is French). Without cfg.tr nothing changes. */
function tx(s,o){var t=(C&&C.tr&&C.tr[s]!=null)?C.tr[s]:s;if(o)t=t.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m;});return t;}
async function tok(){try{TOKEN=await FBAuth.token();}catch(e){TOKEN='';}return TOKEN?'?auth='+encodeURIComponent(TOKEN):'';}
async function putNode(path,body){
  var a=await tok();if(!a){$('msg').textContent=tx('⚠ sign in with the instructor account');return false;}
  var r=await fetch(base()+path+'.json'+a,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).catch(function(){return {ok:false,status:0};});
  if(!r.ok){$('msg').textContent=tx('⚠ the database refused the write ({s})',{s:r.status});return false;}
  $('msg').textContent='';return true;
}
var SK=function(k){return C.ns+'_bz_'+C.gid+'_'+k;};
async function writeRes(){RES.ts=Date.now();if(!await putNode('res',RES))return false;try{localStorage.setItem(SK('res'),JSON.stringify(RES));}catch(e){}return true;}
async function writeState(st){st.g=st.g||S.g;st.ts=Date.now();st.resTs=RES&&RES.ts||0;st.rounds=st.rounds||(S&&S.rounds)||C.rounds;if(!await putNode('state',st))return false;S=st;return true;}
async function sids(){var a=await tok();var r=await fetch(DB+'/'+C.ns+'.json'+(a?a+'&':'?')+'shallow=true');if(!r.ok){needAuth();return null;}
  SIDS=Object.keys((await r.json())||{}).filter(function(k){return k.charAt(0)!=='_'||k==='_jem';});return SIDS;}
/* cfg.lateRounds (optional): rounds in which a team that missed the start may still register (17 Dec 2026, BI) */
function joinOpen(){return S&&(S.phase==='lobby'||(S.phase==='round'&&(S.r===1||(C.lateRounds||[]).indexOf(S.r)>=0)));}
async function readGame(){
  if(!S||!S.g)return;await sids();if(!SIDS)return;var a=await tok();
  var rows=await Promise.all(SIDS.map(function(sid){return fetch(DB+'/'+C.ns+'/'+encodeURIComponent(sid)+'/game/'+encodeURIComponent(S.g)+'.json'+a).then(function(x){return x.ok?x.json():null;}).catch(function(){return null;}).then(function(o){return [sid,o];});}));
  GAME={};rows.forEach(function(r){if(r[1]&&r[1].team)GAME[r[0]]=r[1];});
  if(joinOpen()){var t={},ch=false;Object.keys(GAME).forEach(function(s){t[s]={n:GAME[s].team.n,m:GAME[s].team.m||''};if(GAME[s].team.r)t[s].r=GAME[s].team.r;if(!RES.teams||!RES.teams[s]||RES.teams[s].n!==t[s].n)ch=true;});
    if(ch||Object.keys(t).length!==Object.keys(RES.teams||{}).length){RES.teams=t;
      if(S.phase==='round'){Object.keys(t).forEach(function(s){if(!RES.sim[s])C.addTeam(RES.sim,s,S.r);});}
      if(await writeRes())await writeState(Object.assign({},S));}}
}
function teamName(s){return RES&&RES.teams&&RES.teams[s]?RES.teams[s].n:s;}
function lastRound(){var n=0;Object.keys(RES&&RES.rounds||{}).forEach(function(k){n=Math.max(n,+k.slice(1));});return n;}
function league(n){var R=RES.rounds&&RES.rounds['r'+n];if(!R||!R.rep)return [];return Object.keys(R.rep).map(function(s){return {s:s,x:R.rep[s]};}).sort(function(a,b){return C.score(b.x)-C.score(a.x);});}

/* ---------------- drawing ---------------- */
/* 18 Dec 2026: the site's light look; the same ten colours as the team page (team.js), readable on white */
var PAL=['#1F5FAD','#D4730B','#2E8B57','#B03A6E','#6A4FB3','#0E8C99','#A0522D','#5F6B7A','#C9A227','#3B7DD8'];
function colorOf(s){var ids=Object.keys(RES.teams||{}).sort();return PAL[Math.max(0,ids.indexOf(s))%PAL.length];}
function chart(n,f,fmt,title,start){
  var teams=Object.keys(RES.teams||{}).sort();if(n<1||!teams.length)return '';
  f=f||C.score;fmt=fmt||C.scoreFmt;start=start===undefined?C.scoreStart:start;
  var W=780,H=320,L=78,R=190,T=16,B=36,ser={},mn=Infinity,mx=-Infinity,from=start!=null?0:1;
  teams.forEach(function(s){ser[s]=[];if(start!=null)ser[s].push(start);for(var i=1;i<=n;i++){var x=RES.rounds['r'+i]&&RES.rounds['r'+i].rep&&RES.rounds['r'+i].rep[s];ser[s].push(x?f(x):(ser[s].length?ser[s][ser[s].length-1]:null));}ser[s].forEach(function(v){if(v!=null){mn=Math.min(mn,v);mx=Math.max(mx,v);}});});
  if(mn===Infinity)return '';if(mn>0&&start!=null)mn=Math.min(mn,0);if(mx===mn)mx=mn+1;var pad=(mx-mn)*0.06;mn-=pad;mx+=pad;
  var X=function(i){return L+(W-L-R)*(i-from)/Math.max(1,n-from);},Y=function(v){return T+(H-T-B)*(1-(v-mn)/(mx-mn));};
  var g='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:940px" role="img" aria-label="'+esc(title||C.scoreLabel)+'">';
  for(var k=0;k<=4;k++){var v=mn+(mx-mn)*k/4;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#E3E5E8"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" fill="#666C74" font-size="11" text-anchor="end">'+esc(fmt(v))+'</text>';}
  if(mn<0&&mx>0)g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(0)+'" y2="'+Y(0)+'" stroke="#8A9099"/>';
  for(var i=from;i<=n;i++)g+='<text x="'+X(i)+'" y="'+(H-12)+'" fill="#666C74" font-size="11" text-anchor="middle">'+(i?tx('R')+i:tx('start'))+'</text>';
  var ends=teams.map(function(s){return {s:s,y:Y(ser[s][ser[s].length-1])};}).sort(function(a,b){return a.y-b.y;});
  for(var e=1;e<ends.length;e++)if(ends[e].y-ends[e-1].y<14)ends[e].y=ends[e-1].y+14;
  teams.forEach(function(s){g+='<polyline fill="none" stroke="'+colorOf(s)+'" stroke-width="3" stroke-linejoin="round" points="'+ser[s].map(function(v,i){return v==null?'':X(i+from)+','+Y(v);}).join(' ')+'"/>';});
  ends.forEach(function(o){g+='<text x="'+(W-R+8)+'" y="'+(o.y+4)+'" fill="'+colorOf(o.s)+'" font-size="13" font-weight="700">'+esc(teamName(o.s)).slice(0,24)+'</text>';});
  return (title?'<div class="sub">'+esc(title)+'</div>':'')+g+'</svg>';
}
function leagueTable(n){
  return '<table class="lg rank"><tr><th>#</th><th>'+esc(C.noun.charAt(0).toUpperCase()+C.noun.slice(1))+'</th><th>'+esc(C.scoreLabel)+'</th>'+C.cols.map(function(c){return '<th>'+esc(c[0])+'</th>';}).join('')+'</tr>'+
    league(n).map(function(o,i){var x=o.x;return '<tr><td>'+(i+1)+'</td><td>'+esc(teamName(o.s))+(x.sent===false?' <span class="small">'+tx('(sent nothing)')+'</span>':'')+'</td><td>'+esc(C.scoreFmt(C.score(x)))+'</td>'+C.cols.map(function(c){return '<td>'+c[1](x,o.s)+'</td>';}).join('')+'</tr>';}).join('')+'</table>';
}
function clock(){if(!S||!S.deadline)return '';var left=Math.round((S.deadline-Date.now())/1000);return left<=0?'<span class="clock late">'+tx('time is up')+'</span>':'<span class="clock">'+Math.floor(left/60)+':'+('0'+left%60).slice(-2)+'</span>';}
function tickClock(){var el=$('clk');if(el)el.innerHTML=clock();}
function newsHtml(r){var N=C.news(r);return '<div class="news"><div class="k">'+esc(N.k||tx('Round {r}',{r:r}))+'</div><div class="t">'+esc(N.t)+'</div><div class="x">'+esc(N.txt)+'</div></div>';}
var API={esc:esc,teamName:teamName,league:league,chart:chart,leagueTable:leagueTable,colorOf:colorOf,get RES(){return RES;},get S(){return S;},get GAME(){return GAME;}};

var KEEP={};
function render(){
  ['xM'].forEach(function(id){var el=$(id);if(el)KEEP[id+':'+(S&&S.phase)+':'+(S&&S.r)]=el.value;});
  render0();
  ['xM'].forEach(function(id){var el=$(id),k=id+':'+(S&&S.phase)+':'+(S&&S.r);if(el){if(KEEP[k]!=null)el.value=KEEP[k];el.onchange=function(){KEEP[k]=el.value;};}});
}
function render0(){
  var main=$('main'),go=$('bGo'),ex=$('ctlExtra');ex.innerHTML='';$('bMore').style.display='none';$('bUndo').style.display=lastRound()&&S&&S.phase==='results'?'':'none';
  if(!S||!S.g){main.innerHTML='<div class="lobby"><p>'+tx('No game yet. Press <b>New game</b>, then tell the teams to open the session page.')+'</p></div>';go.textContent=tx('New game');go.onclick=newGame;return;}
  var teams=Object.keys(RES.teams||{});
  if(S.phase==='lobby'){
    main.innerHTML='<div class="lobby"><div class="meta" style="justify-content:center">'+esc(C.title)+' · '+esc(C.course)+'</div><p>'+tx('Register your {noun} in Step 1 of today\'s session page, on your team\'s laptop, signed in with your course name and password.',{noun:esc(C.noun)})+'</p><p>'+tx('One laptop per team. Teammates can follow the {noun} on their own device.',{noun:esc(C.noun)})+'</p></div><div class="sub">'+esc(C.nounPl.charAt(0).toUpperCase()+C.nounPl.slice(1))+tx(' registered: ')+teams.length+'</div><div class="chips">'+teams.map(function(s){return '<div class="chip ok">'+esc(RES.teams[s].n)+'<small>'+esc(RES.teams[s].m||'')+'</small></div>';}).join('')+'</div>';
    roundControls(1);return;
  }
  if(S.phase==='round'){
    var nn=teams.filter(function(s){return GAME[s]&&GAME[s]['r'+S.r];}).length;
    main.innerHTML='<div class="meta"><span>'+tx('Round {r} of {n}',{r:S.r,n:S.rounds})+'</span>'+(C.roundUnit?'<span>'+esc(C.roundUnit)+'</span>':'')+'</div>'+newsHtml(S.r)+(C.roundTop?C.roundTop(S.r,API):'')+'<div id="clk">'+clock()+'</div><div class="sub">'+tx('Decisions received from {a} of {b} {nouns}',{a:nn,b:teams.length,nouns:esc(C.nounPl)})+'</div><div class="chips">'+teams.map(function(s){var d=GAME[s]&&GAME[s]['r'+S.r];return '<div class="chip'+(d?' ok':'')+'">'+esc(teamName(s))+'<small>'+(d?tx('sent ')+new Date(d.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}):tx('not yet (keeps last round\'s)'))+'</small></div>';}).join('')+'</div>'+(joinOpen()?'<p class="small">'+tx('Teams can still register during this round, in Step 1 of the session page: ')+esc(C.url)+'</p>':'');
    $('bMore').style.display='';go.textContent=tx('Close round {r} and compute the results',{r:S.r});go.onclick=closeRound;return;
  }
  if(S.phase==='results'){
    var R=RES.rounds['r'+S.r];
    main.innerHTML='<div class="meta"><span>'+tx('Results of round {r} of {n}',{r:S.r,n:S.rounds})+'</span><span>'+esc(C.news(S.r).t)+'</span></div>'+(C.resultsTop?C.resultsTop(R,S.r,API):'')+'<div class="sub">'+tx('The ranking after round {r}',{r:S.r})+'</div>'+leagueTable(S.r)+chart(S.r,null,null,C.scoreLabel+tx(' after each round'));
    if(S.r<S.rounds)roundControls(S.r+1);else{go.textContent=tx('Show the winner');go.onclick=endGame;}
    return;
  }
  if(S.phase==='end'){
    var n2=lastRound(),rk=league(n2);
    main.innerHTML='<div class="meta"><span>'+tx('The game is over · {n} rounds',{n:n2})+'</span></div><div class="h">'+tx('The winner')+'</div><div class="podium">'+[1,0,2].map(function(i){var r=rk[i];return '<div class="p'+(i===0?' g':'')+'"><div class="m">'+['🥇','🥈','🥉'][i]+'</div><div class="nm">'+(r?esc(teamName(r.s)):'—')+'</div><div class="pt">'+(r?esc(C.scoreFmt(C.score(r.x))):'')+'</div></div>';}).join('')+'</div>'+leagueTable(n2)+chart(n2,null,null,C.scoreLabel+tx(' after each round'))+(C.endNote?C.endNote(API):'');
    go.textContent=tx('Finished');go.onclick=null;return;
  }
}
function roundControls(r){
  $('ctlExtra').innerHTML='<label>'+tx('Minutes for round {r}',{r:r})+' <input id="xM" type="number" min="1" max="40" value="'+(C.minutes?C.minutes(r):8)+'"></label>';
  var go=$('bGo');go.textContent=tx('Start round {r}',{r:r});go.onclick=function(){startRound(r);};
}

/* ---------------- actions ---------------- */
async function newGame(){
  if(S&&S.g&&S.phase!=='end'&&!confirm(tx('Abandon the game in progress and open a new one?')))return;
  GAME={};RES={g:'g'+Date.now().toString(36),teams:{},rounds:{},sim:{}};
  if(!await writeRes())return;
  if(await writeState({g:RES.g,phase:'lobby',r:0,rounds:C.rounds}))render();
}
async function startRound(r){
  var min=Math.max(1,+($('xM')&&$('xM').value)||8);
  await readGame();
  if(r===1){if(!Object.keys(RES.teams||{}).length&&!confirm(tx('No team has registered yet. Start round 1 anyway? (Teams can still register during round 1.)')))return;
    RES.sim=C.init(Object.keys(RES.teams||{}));if(!await writeRes())return;}
  if(await writeState({phase:'round',r:r,rounds:S.rounds,deadline:Date.now()+min*60000})){await readGame();render();}
}
async function closeRound(){
  await readGame();var r=S.r,decs={},last={};
  Object.keys(RES.teams).forEach(function(s){if(!RES.sim[s])C.addTeam(RES.sim,s,r);decs[s]=GAME[s]&&GAME[s]['r'+r]||null;});
  var nsent=Object.keys(decs).filter(function(s){return decs[s];}).length;
  if(nsent<Object.keys(decs).length&&!confirm(tx('{n} team(s) sent nothing for this round; their decisions of the previous round are used (without a new bid). Close the round?',{n:Object.keys(decs).length-nsent})))return;
  try{localStorage.setItem(SK('snap_'+S.g+'_'+r),JSON.stringify({res:RES,state:S}));}catch(e){}
  var pr=RES.rounds&&RES.rounds['r'+(r-1)];if(pr&&pr.rep)Object.keys(pr.rep).forEach(function(s){last[s]=pr.rep[s].dec;});
  var out=C.round(RES.sim,decs,r,last);
  RES.rounds=RES.rounds||{};RES.rounds['r'+r]={market:out.market,rep:out.rep};RES.sim=out.sim;
  if(!await writeRes())return;
  if(await writeState({phase:'results',r:r,rounds:S.rounds}))render();
}
async function reopen(){
  var r=S.r,snap=null;try{snap=JSON.parse(localStorage.getItem(SK('snap_'+S.g+'_'+r))||'null');}catch(e){}
  if(!snap){alert(tx('This device holds no copy of the game before round {r} was computed, so the round cannot be reopened here.',{r:r}));return;}
  if(!confirm(tx('Undo the results of round {r} and open the round again for 3 minutes? The teams can change and send their decisions again.',{r:r})))return;
  RES=snap.res;if(!await writeRes())return;
  if(await writeState({phase:'round',r:r,rounds:snap.state.rounds,deadline:Date.now()+3*60000})){await readGame();render();}
}
async function endGame(){if(await writeState({phase:'end',r:S.r,rounds:S.rounds}))render();}

function needAuth(){$('bar').style.display='none';$('main').innerHTML='';$('gate').innerHTML='<div class="note"><h2>'+tx('Sign in to run {t}',{t:esc(C.title)})+'</h2><p style="margin-bottom:14px">'+tx('The screen writes the state of the game and reads every team\'s decisions, so it needs the instructor account.')+'</p><div id="auth"></div></div>';FBAuth.form($('auth'),function(){boot();},C.ns);}
function norm(){RES.teams=RES.teams||{};RES.rounds=RES.rounds||{};RES.sim=RES.sim||{};if(C.norm)C.norm(RES);}
async function boot(){
  $('gate').innerHTML='';$('bar').style.display='flex';
  var st=await fetch(base()+'state.json').then(function(x){return x.ok?x.json():null;}).catch(function(){return null;});
  var rs=await fetch(base()+'res.json').then(function(x){return x.ok?x.json():null;}).catch(function(){return null;});
  S=st&&st.g?st:null;RES=rs&&S&&rs.g===S.g?rs:{g:S&&S.g,teams:{},rounds:{},sim:{}};norm();
  if(S)await readGame();render();
  if(POLL)clearInterval(POLL);
  POLL=setInterval(async function(){if(document.hidden||!S||!S.g)return;if(['lobby','round'].indexOf(S.phase)>=0){await readGame();var a=document.activeElement;if(a&&(a.tagName==='SELECT'||a.tagName==='INPUT'))return;render();}},4000);
  setInterval(tickClock,1000);
}
function shell(){
  document.body.insertAdjacentHTML('afterbegin','<div class="bar" id="bar" style="display:none"><span class="crs">'+esc(C.course)+'</span><h1>'+esc(C.title)+'</h1><span class="sp"></span><span class="warn" id="msg"></span><span id="ctlExtra"></span><button class="ctl pri" id="bGo">…</button><button class="ctl" id="bMore" title="'+tx('Two more minutes')+'">'+tx('+2 min')+'</button><button class="ctl" id="bUndo" title="'+tx('Undo the last computed round and open it again')+'">'+tx('Reopen the last round')+'</button><button class="ctl" id="bNew">'+tx('New game')+'</button><button class="ctl" id="bTv" title="'+tx('Full screen')+'">TV</button></div><div class="main" id="main"></div><div id="gate"></div>');
  $('bMore').addEventListener('click',async function(){if(!S||!S.deadline)return;var st=Object.assign({},S);st.deadline=Math.max(Date.now(),S.deadline)+120000;if(await writeState(st))render();});
  $('bUndo').addEventListener('click',reopen);
  $('bNew').addEventListener('click',newGame);
  $('bTv').addEventListener('click',function(){if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){});});
}
root.BizScreen={start:function(cfg){C=cfg;DB=CourseConfig.DB;shell();$('gate').innerHTML='<div class="note"><p>'+tx('Loading…')+'</p></div>';FBAuth.restore(function(u){if(!u){needAuth();return;}boot();});},api:API};
})(this);
