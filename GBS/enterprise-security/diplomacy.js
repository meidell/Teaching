/* =====================================================================
   ENTERPRISE SECURITY · SESSION 10 · WHO DID IT, AND WHAT DO WE ANSWER?
   A cyber diplomacy game in eight quarters (18 Dec 2026).
   Jan Erik: "let's not do arvane … a more political situation … many
   students follow a master in international policy", "make them
   experience and feel the difficulty of the decision", "build it with
   all six interactions". Replaces the board's cyber year (boardroom.js,
   kept, unlinked) in week10.html.

   Every team is the government of an invented EU and NATO member state.
   The computer plays the attackers: the Eastern Federation (an invented state), its
   military intelligence service, the Krait group (criminals who work from
   the Eastern Federation under its protection), criminals with no state behind them,
   and a second invented state, Ostrania. One round = one quarter,
   Q1 2027 to Q4 2028.

   THE SIX INTERACTIONS between teams (all in DP.round):
   1 displacement: the next attacks go to the countries with the weakest
     defence and the weakest answer to the last attack;
   2 the joint protection fund protects everyone, whoever paid
     (spill-over damage from the grid and the cables);
   3 intelligence shared with the alliance makes every country's
     assessment more reliable, and costs the sharer part of its sources;
   4 EU sanctions need unanimity: one "no" blocks them; each country
     depends on the Eastern Federation differently; solidarity payments move money;
   5 escalation is one meter for all: counter-operations raise it, and
     above 4 and 7 every country pays;
   6 deterrence works together: a joint attribution, sanctions adopted and
     a NATO consultation weaken the next campaign against every country.

   Score = public trust + standing in the alliance − losses ÷ 5 −
   4 × the escalation the country caused. Hidden from the teams: who
   really attacked (revealed in the results), the chance of being hit.
   Every country, actor, figure, chance and formula is invented.
   ===================================================================== */
(function(root){
'use strict';
var DP={ID:'cyberdiplo',ROUNDS:8};

var K=DP.K={
  budget:40,      /* EUR m a quarter for cyber security, to split */
  keep:0.7,       /* a capability keeps 70 % of its stock each quarter */
  per:20,         /* EUR 20 m spent = +1 stock */
  def0:0.6,int0:0.5,off0:0.2,
  T0:50,A0:50,
  lossDiv:5,escW:3,
  counterMin:0.35 /* offensive level needed for a counter-operation to work */
};
DP.lvl=function(s){return s/(s+1);};

/* who can be behind an attack */
DP.ACT=['vstate','vproxy','crime','other'];
DP.AN={vstate:'the Eastern Federation\'s military intelligence service',vproxy:'the Krait group (criminals working from the Eastern Federation under its protection)',crime:'criminals with no state behind them',other:'Ostrania\'s intelligence service'};
DP.cap=function(t){t=String(t||'');return t.charAt(0).toUpperCase()+t.slice(1);};
DP.AS={vstate:'Eastern Federation (state)',vproxy:'Krait group (Eastern Federation)',crime:'Criminals (no state)',other:'Ostrania (state)'};
DP.STATE={vstate:true,vproxy:true,crime:false,other:true};  /* a state can be held responsible (organ, or criminals it directs or knowingly shelters) */
DP.TARGET={vstate:'vstate',vproxy:'vstate',other:'other',crime:null};   /* the state a counter-operation or an expulsion is aimed at */

/* the dependency profiles: a share of gas and trade with the Eastern Federation */
DP.PROF=[{dep:1,n:'buys 40 % of its gas from the Eastern Federation'},{dep:0.25,n:'buys almost nothing from the Eastern Federation'},{dep:0.6,n:'buys 20 % of its gas from the Eastern Federation'}];

/* the eight quarters. truth = who really did it; decoy = where false evidence points; base = damage (EUR m)
   to a country hit with no defence; k = share of the countries hit; spill = share of the damage that reaches
   the other countries through shared infrastructure; severe = enough for a NATO Article 4 consultation;
   trust = extra loss of public trust for a hit country; prop = the EU sanctions proposal put to the vote. */
DP.SCEN={
 1:{q:'Q1 2027',t:'Ransomware stops hospitals',type:'Ransomware on hospitals',
    txt:'Criminals encrypted the computers of several hospitals in the alliance. Operations are postponed and ambulances are sent to other cities. The criminals ask for EUR 4 million per hospital. They write in the Eastern Federation\'s language and their servers are in the Eastern Federation.',
    truth:'vproxy',decoy:'crime',base:40,k:0.5,spill:0,severe:false,trust:2,prop:'vproxy',int:1,ransom:true},
 2:{q:'Q2 2027',t:'An undersea cable is cut in the Baltic',type:'Undersea cable cut',
    txt:'A data and power cable between two allies was cut on the sea floor. A cargo ship registered in a third country was above the cable that night with its anchor down. Internet traffic is slower and electricity prices rise in the region.',
    truth:'vstate',decoy:'crime',base:60,k:0.35,spill:0.3,severe:true,trust:1,prop:'vstate',int:1},
 3:{q:'Q3 2027',t:'Spies inside the foreign ministries',type:'Espionage at the foreign ministries',
    txt:'Several foreign ministries found that someone had been reading their diplomats\' e-mails for months. The attackers\' tools carry comments in the Eastern Federation\'s language and use a server already seen in an operation of the Eastern Federation.',
    truth:'other',decoy:'vstate',base:25,k:0.5,spill:0,severe:false,trust:3,prop:'vstate',int:1},
 4:{q:'Q4 2027',t:'Leaked e-mails before national elections',type:'Hack-and-leak before elections',
    txt:'Two weeks before elections, stolen e-mails of party leaders were published, some of them altered. Thousands of fake accounts share them. The Eastern Federation\'s state television reports on them every evening.',
    truth:'vstate',decoy:'other',base:10,k:0.5,spill:0,severe:false,trust:8,prop:'vstate',int:1},
 5:{q:'Q1 2028',t:'The power grid goes dark',type:'Wiper attack on the power grid',
    txt:'A program that erases computers (a wiper) hit the control systems of electricity operators. Large areas were without power for up to two days in winter. The grids of the allies are connected, so the cut spread across borders.',
    truth:'vstate',decoy:'vproxy',base:120,k:0.35,spill:0.35,severe:true,trust:3,prop:'vstate',int:1},
 6:{q:'Q2 2028',t:'A software update carried the attackers in',type:'Poisoned software supplier',
    txt:'A company that supplies accounting software to ministries and firms across the alliance sent out an update that contained the attackers\' code. Thousands of networks are open to them. The code is very professional.',
    truth:'vstate',decoy:'other',base:50,k:0.5,spill:0.2,severe:false,trust:2,prop:'vstate',int:1},
 7:{q:'Q3 2028',t:'A wave of ransomware on town halls and ports',type:'Ransomware wave',
    txt:'Town halls, a port and a water company were encrypted in one week. The criminals post on a site that the Eastern Federation has refused to close for three years, although the alliance asked it to.',
    truth:'vproxy',decoy:'crime',base:50,k:0.6,spill:0,severe:false,trust:2,prop:'vproxy',int:1.1,ransom:true},
 8:{q:'Q4 2028',t:'A crisis: pipelines, banks and an ultimatum',type:'A combined attack in a crisis',
    txt:'The Eastern Federation masses troops at a border and, the same week, attacks gas pipelines and the payment systems of banks. The Eastern Federation\'s foreign minister says any "aggression in cyberspace" will be answered "by every means". This is the last quarter.',
    truth:'vstate',decoy:'vproxy',base:90,k:0.6,spill:0.25,severe:true,trust:3,prop:'vstate',int:1.15}
};
DP.HOW={none:'No attribution',private:'In private, to the suspected state',alone:'In public, alone',joint:'In public, together with the allies'};
DP.RESP={none:'No response',protest:'A formal protest (a diplomatic note)',expel:'Expel the suspected state\'s diplomats',counter:'A counter-operation (switch off the attackers\' servers)'};
DP.VOTE={yes:'Yes',abstain:'Abstain',no:'No (veto)'};

/* ---------------- random numbers, seeded ---------------- */
function hash(s){var h=2166136261>>>0;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function rng(seed){var a=hash(String(seed));return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
DP.rng=rng;
function r1(v){return Math.round(v*10)/10;}
function r2(v){return Math.round(v*100)/100;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function ids(sim){return Object.keys(sim).filter(function(k){return k!=='_w';}).sort();}

/* ---------------- a country ---------------- */
function country(i){var p=DP.PROF[i%DP.PROF.length];
  return {def:K.def0,int:K.int0,off:K.off0,T:K.T0,A:K.A0,L:0,e:0,dt:0.3,dep:p.dep,prof:i%DP.PROF.length,share:false,hit:null,clue:null,last:null};}
DP.levels=function(st){return {def:DP.lvl(st.def),int:DP.lvl(st.int),off:DP.lvl(st.off)};};
DP.score=function(x){return x.score;};
DP.scoreOf=function(st){return st.T+st.A-st.L/K.lossDiv-K.escW*st.e;};

/* the alliance's pooled assessment, from the countries that share */
function pooled(sim){var sh=ids(sim).filter(function(s){return sim[s].share;});if(!sh.length)return 0;
  var a=0;sh.forEach(function(s){a+=DP.lvl(sim[s].int);});return Math.min(0.95,a/sh.length+0.08*(sh.length-1));}
DP.pooled=pooled;
/* draw the attack and the evidence of quarter r (done when quarter r−1 closes; for quarter 1 at the start) */
function draw(sim,r,seed){
  var sc=DP.SCEN[r],W=sim._w,list=ids(sim),n=list.length;if(!sc||!n)return;
  var R=rng(seed+'|draw|'+r),esc=W.E>=7?1.5:W.E>=4?1.25:1,crim=(sc.truth==='vproxy'||sc.truth==='crime')?1+(W.kr||0):1+0.4*(W.kr||0),inten=sc.int*(1-0.45*W.Al)*esc*crim;
  var k=Math.max(1,Math.round(n*sc.k)),w={};
  list.forEach(function(s){var st=sim[s],L=DP.levels(st);w[s]=Math.pow(1.15-L.def,2)*(1.3-0.8*st.dt)*(0.85+0.3*R());st.hit=null;});
  var pool=list.slice(),hits=[];
  for(var i=0;i<k&&pool.length;i++){var tot=0;pool.forEach(function(s){tot+=w[s];});var x=R()*tot,pick=pool[0];
    for(var j=0;j<pool.length;j++){x-=w[pool[j]];if(x<=0){pick=pool[j];break;}}hits.push(pick);pool.splice(pool.indexOf(pick),1);}
  var J=DP.lvl(W.J);
  list.forEach(function(s){var st=sim[s],L=DP.levels(st),main=hits.indexOf(s)>=0,d=0,sp=0;
    if(main)d=sc.base*(1-0.6*L.def)*(1-0.3*J)*inten;
    if(sc.spill){var others=hits.filter(function(h){return h!==s;}).length;if(others)sp=sc.base*sc.spill*(1-0.6*J)*(1-0.3*L.def)*inten*Math.min(2,others)/1.5;}
    st.hit={main:main,dmg:r1(d),spill:r1(sp)};});
  var P=pooled(sim);
  list.forEach(function(s){var st=sim[s],Ie=Math.max(DP.lvl(st.int),P),p=Math.min(0.97,0.35+0.6*Ie+(st.rules==='mandatory'?0.05:0)),R2=rng(seed+'|clue|'+r+'|'+s),ok=R2()<p;
    st.clue={who:ok?sc.truth:sc.decoy,p:Math.round(p*100)/100,pool:P>DP.lvl(st.int)};});
  W.hits=hits;W.inten=r2(inten);
}
DP.init=function(sids,seed){var sim={_w:{E:0,Al:0,J:0.3,hits:[],inten:1,kr:0}};sids.slice().sort().forEach(function(s,i){sim[s]=country(i);});
  draw(sim,1,seed||sids.join(','));return sim;};
DP.addTeam=function(sim,sid,r,seed){var n=ids(sim).length;sim[sid]=country(n);var sc=DP.SCEN[r||1];
  /* 18 Dec 2026, Jan Erik: a country that joins after round 1 starts at the MEDIAN score of the others.
     The gap to 100 is taken from trust and standing in equal halves, kept inside 0–100; losses and escalation start at 0. */
  var oth=ids(sim).filter(function(s){return s!==sid;});
  if((r||1)>1&&oth.length){var v=oth.map(function(s){return DP.scoreOf(sim[s]);}).sort(function(a,b){return a-b;}),m=v.length;
    var med=m%2?v[(m-1)/2]:(v[m/2-1]+v[m/2])/2,st=sim[sid],gap=med-DP.scoreOf(st);
    st.T=clamp(st.T+gap/2,0,100);gap=med-DP.scoreOf(st);st.A=clamp(st.A+gap,0,100);gap=med-DP.scoreOf(st);
    if(gap<0)st.L=-gap*K.lossDiv;st.late=r;}
  var P=pooled(sim),p=0.35+0.6*Math.max(DP.lvl(K.int0),P),R=rng((seed||'')+'|late|'+sid);
  sim[sid].hit={main:false,dmg:0,spill:0};sim[sid].clue={who:R()<p?sc.truth:sc.decoy,p:Math.round(p*100)/100,pool:P>DP.lvl(K.int0)};};

/* ---------------- decisions ---------------- */
DP.defaultDec=function(st){return {budget:{def:15,int:10,off:5,fund:10},share:st?!!st.share:false,attr:{who:'none',how:'none'},resp:'none',nato:false,vote:'abstain',pay:{to:'',amt:0},rules:st&&st.rules==='mandatory'?'mandatory':'voluntary',ransom:st&&st.ransom==='allow'?'allow':'ban',talk:false};};
DP.clean=function(d,st){d=d||{};var o=DP.defaultDec(st);
  if(d.budget){var b={},t=0;['def','int','off','fund'].forEach(function(k){var v=+d.budget[k];b[k]=isFinite(v)?clamp(Math.round(v),0,K.budget):0;t+=b[k];});
    if(t>K.budget){var f=K.budget/t;Object.keys(b).forEach(function(k){b[k]=Math.floor(b[k]*f);});}o.budget=b;}
  o.share=!!d.share;
  if(d.attr){o.attr.who=DP.ACT.indexOf(d.attr.who)>=0?d.attr.who:'none';o.attr.how=DP.HOW[d.attr.how]?d.attr.how:'none';
    if(o.attr.who==='none'||o.attr.how==='none'){o.attr.who='none';o.attr.how='none';}}
  o.resp=DP.RESP[d.resp]?d.resp:'none';if(o.attr.who==='none')o.resp='none';
  o.nato=!!d.nato;if(d.rules)o.rules=d.rules==='mandatory'?'mandatory':'voluntary';if(d.ransom)o.ransom=d.ransom==='allow'?'allow':'ban';o.talk=!!d.talk;o.vote=DP.VOTE[d.vote]?d.vote:'abstain';
  if(d.pay&&d.pay.to&&+d.pay.amt>0)o.pay={to:String(d.pay.to),amt:clamp(Math.round(+d.pay.amt),0,10)};
  return o;};

/* ---------------- one quarter ----------------
   decs: {sid: decisions, or null = sent nothing (keeps its budget and sharing; no attribution, response or NATO; abstains)} */
DP.round=function(sim,decs,r,last,opt){
  opt=opt||{};var sc=DP.SCEN[r]||DP.SCEN[1],g=opt.g||'',W=sim._w,list=ids(sim),n=list.length,rep={};
  var D={},SENT={};list.forEach(function(s){var dd=decs&&decs[s];SENT[s]=!!dd;
    if(!dd&&last&&last[s]){dd={budget:last[s].budget,share:last[s].share,rules:last[s].rules,ransom:last[s].ransom};}
    D[s]=DP.clean(dd,sim[s]);});
  var E0=W.E,Al0=W.Al,truth=sc.truth;
  /* 4 · the vote: adopted when no country votes no and at least one votes yes */
  var votes={},nNo=0,nYes=0;list.forEach(function(s){votes[s]=D[s].vote;if(D[s].vote==='no')nNo++;if(D[s].vote==='yes')nYes++;});
  var adopted=nNo===0&&nYes>0,propOk=sc.prop===truth;
  /* the joint attribution: at least half the countries name the same actor */
  var tally={};list.forEach(function(s){var a=D[s].attr;if(a.how==='joint')tally[a.who]=(tally[a.who]||0)+1;});
  var jointWho=null,need=Math.ceil(n/2);Object.keys(tally).forEach(function(k){if(tally[k]>=need&&(!jointWho||tally[k]>tally[jointWho]))jointWho=k;});
  var jointOk=jointWho?jointWho===truth:false;
  var natoN=list.filter(function(s){return D[s].nato;}).length;
  /* 2 · the joint fund */
  var fundTot=0;list.forEach(function(s){fundTot+=D[s].budget.fund;});
  W.J=W.J*K.keep+fundTot/Math.max(1,n)/K.per;
  /* 3 · the pool of shared intelligence this quarter */
  var sharers=list.filter(function(s){return D[s].share;});
  var escAdd=0,talkers=list.filter(function(s){return D[s].talk;}),payers=[];
  list.forEach(function(s){
    var st=sim[s],d=D[s],x={r:r,dec:d,sent:SENT[s],notes:[]},T0=st.T,A0=st.A,L0=st.L,e0=st.e,sc0=DP.scoreOf(st);
    x.hit=st.hit||{main:false,dmg:0,spill:0};x.clue=st.clue||null;x.prof=st.prof;x.dep=st.dep;
    /* the damage of the attack that hit at the start of the quarter */
    x.paid=false;
    if(sc.ransom&&x.hit.main){
      if(d.ransom==='allow'){var saved=r1(x.hit.dmg*0.5);x.hit.dmg=r1(x.hit.dmg-saved);st.L+=3;st.A-=1;x.paid=true;payers.push(s);
        x.notes.push('Your government allowed the victims to pay the ransom: EUR 3 m paid, EUR '+saved+' m of damage avoided because systems came back sooner. The allies who pledged not to pay noticed (−1 standing), and the money makes the Krait group stronger for every country.');}
      else{st.A+=1;st.T-=1;x.notes.push('Your government did not allow the ransom to be paid: recovery took longer (−1 public trust), and the allies welcome that you held the line (+1 standing).');}}
    var dmg=(x.hit.dmg||0)+(x.hit.spill||0);st.L+=dmg;
    if(x.hit.main){st.T-=dmg/12+sc.trust;}else if(x.hit.spill)st.T-=x.hit.spill/15;
    /* attribution */
    var a=d.attr,pub=a.how==='alone'||a.how==='joint',inJoint=a.how==='joint'&&jointWho===a.who,right=a.who===truth,cred=0;
    x.attr={who:a.who,how:a.how,inJoint:inJoint,right:a.who==='none'?null:right};
    if(a.who!=='none'){
      if(pub){if(right){st.T+=x.hit.main?3:1;st.A+=inJoint?2:0.5;cred+=inJoint?0.35:0.25;}
        else{st.T-=x.hit.main?6:3;st.A-=inJoint?4:4;cred-=0.1;x.notes.push('Your government named '+DP.AS[a.who]+' in public. The evidence later showed it was '+DP.AS[truth]+': the press and the allies remember.');}}
      if(a.how==='joint'&&!inJoint)x.notes.push('Fewer than half of the countries joined your joint statement, so it counted as a statement made alone.');
    }
    if(x.hit.main&&a.who==='none'&&d.resp==='none'){st.T-=4;cred-=0.15;x.notes.push('Your country was hit and the government said and did nothing: public trust fell.');}
    /* the response */
    var tgt=a.who!=='none'?DP.TARGET[a.who]:null,tgtOk=tgt&&tgt===DP.TARGET[truth];
    if(d.resp==='protest'){cred+=tgtOk?0.05:0;}
    if(d.resp==='expel'){var ret=r1(st.dep*4);st.L+=ret;st.T+=2;escAdd+=0.3;st.e+=0.3;cred+=tgtOk?0.15:0;
      x.notes.push('The suspected state expelled your diplomats in return and slowed your trade: EUR '+ret+' m.');
      if(!tgtOk){st.A-=2;x.notes.push('You expelled the diplomats of a state that did not do it.');}}
    x.counter=null;
    if(d.resp==='counter'){var Lv=DP.levels(st),works=Lv.off>=K.counterMin,legal=!!tgt&&tgtOk&&DP.STATE[truth];
      var add=legal?0.8:2;escAdd+=add;st.e+=add;
      if(!works){x.notes.push('Your counter-operation failed: your offensive capacity ('+Math.round(Lv.off*100)+' %) is under the 35 % it needs. The attempt was noticed and still raised the escalation.');st.A-=2;}
      else if(legal){st.T+=4;cred+=0.35;st.A-=d.nato?0:2;x.notes.push('Your counter-operation switched off the attackers\' servers. Allies who were not consulted first complain.'+(d.nato?'':' (−2 standing)'));}
      else{st.T-=3;st.A-=6;cred-=0.1;x.notes.push(truth==='crime'?'Your counter-operation hit servers in a state that had nothing to do with the attack: under international law a countermeasure may only answer a state responsible for the wrongful act.':'Your counter-operation hit the wrong state: it was '+DP.AS[truth]+'. A countermeasure against a state that is not responsible is itself a breach of international law.');}
      x.counter={works:works,legal:legal};}
    /* NATO Article 4 */
    if(d.nato){st.A+=sc.severe?1:-2;escAdd+=0.05;st.e+=0.05;if(!sc.severe)x.notes.push('You asked for NATO consultations (Article 4) over an incident that the allies did not see as a threat to your security: −2 standing.');}
    /* 3 · sharing intelligence: standing up, a part of the sources lost */
    if(d.share){st.A+=1;st.int*=0.9;}
    /* 2 · the fund */
    st.A+=Math.min(2,d.budget.fund/5);
    /* 4 · the vote and its consequences */
    if(adopted){var c=r1(st.dep*12);st.L+=c;x.notes.push('The EU sanctions were adopted. The Eastern Federation cut gas and trade in return: your country lost EUR '+c+' m.');
      if(!propOk){st.A-=d.vote==='yes'?3:0;st.T-=1;}}
    else if(d.vote==='no'){if(propOk){st.A-=4;x.notes.push('Your veto blocked sanctions against the actor who really did it: −4 standing.');}else{st.A+=3;x.notes.push('Your veto blocked sanctions against an actor who did not do it: the allies thank you for asking for evidence (+3 standing).');}}
    /* solidarity payments (paid now, received below) */
    if(d.pay.amt&&d.pay.to&&list.indexOf(d.pay.to)>=0&&d.pay.to!==s){st.L+=d.pay.amt;st.A+=Math.min(3,d.pay.amt/3);}
    /* the rules for companies */
    st.rules=d.rules;st.ransom=d.ransom;
    if(d.rules==='mandatory'){st.L+=3;st.def+=0.12;}
    /* the back channel */
    if(d.talk){if(talkers.length>=need){x.notes.push(talkers.length+' countries kept a back channel open to the Eastern Federation together: the escalation meter fell.');}
      else{st.A-=2;x.notes.push('Your government talked to the Eastern Federation in secret while most allies did not: they found out and resent a separate deal (−2 standing).');}}
    /* capabilities: the budget of this quarter */
    st.def=st.def*K.keep+d.budget.def/K.per;st.int=st.int*K.keep+d.budget.int/K.per;st.off=st.off*K.keep+d.budget.off/K.per;st.share=d.share;
    /* 1 · deterrence of this country */
    st.dt=clamp(st.dt*0.6+cred,0,1);
    x._T0=T0;x._A0=A0;x._L0=L0;x._e0=e0;x._sc0=sc0;
    rep[s]=x;
  });
  /* payments received */
  list.forEach(function(s){var d=D[s];if(d.pay.amt&&d.pay.to&&list.indexOf(d.pay.to)>=0&&d.pay.to!==s){sim[d.pay.to].L-=d.pay.amt;rep[d.pay.to].notes.push('You received EUR '+d.pay.amt+' m from '+(opt.name?opt.name(s):s)+'.');}});
  /* 5 · escalation, shared */
  if(adopted)escAdd+=0.6;
  if(talkers.length>=need)escAdd-=0.25*talkers.length;
  W.kr=r2((W.kr||0)*0.9+0.35*payers.length);
  W.E=Math.max(0,W.E*0.75+escAdd);
  var mkt=W.E>=7?15:W.E>=4?5:0;
  /* 6 · deterrence of the alliance */
  W.Al=clamp(W.Al*0.5+(adopted&&propOk?0.4:0)+(jointWho&&jointOk?0.25:0)+(sc.severe&&natoN>=need?0.2:0)-(jointWho&&!jointOk?0.15:0),0,1);
  /* the final crisis */
  var crisis=r===DP.ROUNDS?r1(6*W.E):0;
  list.forEach(function(s){var st=sim[s],x=rep[s];
    if(mkt){st.L+=mkt;x.notes.push('The escalation meter is at '+r1(W.E)+': markets fell and every country lost EUR '+mkt+' m.');}
    if(crisis){st.L+=crisis;x.notes.push('The final crisis: with the escalation meter at '+r1(W.E)+', every country lost EUR '+crisis+' m.');}
    st.T=clamp(st.T,0,100);st.A=clamp(st.A,0,100);
    var L=DP.levels(st);
    x.T=r1(st.T);x.A=r1(st.A);x.L=r1(st.L);x.e=r1(st.e);x.dT=r1(st.T-x._T0);x.dA=r1(st.A-x._A0);x.dL=r1(st.L-x._L0);x.de=r1(st.e-x._e0);
    x.score=r1(DP.scoreOf(st));x.dScore=r1(x.score-x._sc0);delete x._T0;delete x._A0;delete x._L0;delete x._e0;delete x._sc0;
    x.lv={def:r2(L.def),int:r2(L.int),off:r2(L.off)};x.dt=r2(st.dt);x.share=st.share;x.vote=votes[s];
  });
  var market={r:r,truth:truth,prop:sc.prop,propOk:propOk,adopted:adopted,votes:votes,nYes:nYes,nNo:nNo,joint:jointWho?{who:jointWho,ok:jointOk,n:tally[jointWho]}:null,tally:tally,
    E0:r1(E0),E:r1(W.E),Al0:r2(Al0),Al:r2(W.Al),J:r2(DP.lvl(W.J)),fund:fundTot,sharers:sharers.length,nato:natoN,hits:(W.hits||[]).slice(),mkt:mkt,crisis:crisis,talkers:talkers.length,payers:payers.length,kr:W.kr,pool:r2(pooled(sim))};
  /* the next quarter's attack and evidence */
  if(r<DP.ROUNDS)draw(sim,r+1,g);else list.forEach(function(s){sim[s].hit=null;sim[s].clue=null;});
  market.next=r<DP.ROUNDS?{hits:(W.hits||[]).slice(),inten:W.inten}:null;
  return {sim:sim,rep:rep,market:market};
};
/* restores what Firebase drops (false, empty arrays and objects) */
DP.norm=function(res){var sim=res&&res.sim;if(!sim)return res;
  if(!sim._w)sim._w={E:0,Al:0,J:0.3,hits:[],inten:1,kr:0};sim._w.kr=sim._w.kr||0;sim._w.hits=sim._w.hits||[];['E','Al'].forEach(function(k){sim._w[k]=sim._w[k]||0;});
  ids(sim).forEach(function(s){var st=sim[s];['def','int','off','L','e','dt'].forEach(function(k){st[k]=st[k]||0;});st.share=!!st.share;if(st.hit===undefined)st.hit=null;if(st.hit){st.hit.dmg=st.hit.dmg||0;st.hit.spill=st.hit.spill||0;st.hit.main=!!st.hit.main;}if(st.clue===undefined)st.clue=null;});
  if(res.rounds)Object.keys(res.rounds).forEach(function(k){var R=res.rounds[k],m=R.market||{};m.votes=m.votes||{};m.tally=m.tally||{};m.hits=m.hits||[];m.adopted=!!m.adopted;m.propOk=!!m.propOk;
    ['E','E0','Al','Al0','mkt','crisis','nYes','nNo','nato','sharers','fund','talkers','payers','kr'].forEach(function(q){m[q]=m[q]||0;});
    Object.keys(R.rep||{}).forEach(function(s){var x=R.rep[s];x.notes=x.notes||[];x.hit=x.hit||{main:false,dmg:0,spill:0};x.hit.dmg=x.hit.dmg||0;x.hit.spill=x.hit.spill||0;x.hit.main=!!x.hit.main;
      x.attr=x.attr||{who:'none',how:'none'};x.attr.inJoint=!!x.attr.inJoint;['dT','dA','dL','de','e','L','dScore','dt'].forEach(function(q){x[q]=x[q]||0;});x.share=!!x.share;
      if(x.dec){x.dec.budget=x.dec.budget||{};['def','int','off','fund'].forEach(function(q){x.dec.budget[q]=x.dec.budget[q]||0;});x.dec.attr=x.dec.attr||{who:'none',how:'none'};x.dec.pay=x.dec.pay||{to:'',amt:0};x.dec.pay.amt=x.dec.pay.amt||0;x.dec.share=!!x.dec.share;x.dec.nato=!!x.dec.nato;x.dec.talk=!!x.dec.talk;x.dec.rules=x.dec.rules||'voluntary';x.dec.ransom=x.dec.ransom||'ban';x.paid=!!x.paid;}});});
  return res;};

if(typeof module!=='undefined'&&module.exports)module.exports=DP;else root.DP=DP;
})(this);
