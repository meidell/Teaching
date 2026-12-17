/* =====================================================================
   BUSINESS INTELLIGENCE · SESSION 7 · THE RETENTION DESK (17 Dec 2026)
   The model of the game (RD). Runs on the instructor's screen
   (retention-tv.html) and, for the forecast, on the team page
   (week8.html); also loaded by Node for the calibration tests.

   Every team runs a rival e-bike subscription operator in the same city
   (an invented market like ÒRBITA's). One round = one month, ten rounds,
   January to October 2027. Each month a team sets its price and its
   marketing, switches retention offers on or off for three groups of
   subscribers, and may TEST an offer on a sample first. Each offer has a
   TRUE effect on churn that no team sees; a test shows that effect plus
   chance, and a small sample shows more chance. The season (the news)
   moves churn for every operator, so a team that switches an offer on
   and sees churn fall cannot tell, without a control group, whether the
   offer did it.

   The three groups (segments) of subscribers:
     L = new (first three months) and riding little (0–2 rides in their
         first 14 days: Session 5's actionable group)
     H = new and riding
     S = settled (four months or more)

   Score = value created since the start (EUR thousand)
         = cumulative operating profit + 200 EUR × (subscribers now −
           subscribers at the start). 200 EUR is the value the game puts
           on one subscriber (about a year of margin, after churn).
   Every operator, figure, offer and formula is invented.
   ===================================================================== */
(function(root){
'use strict';
var RD={ID:'retention',ROUNDS:10};

var K=RD.K={
  p0:29,           /* starting price, EUR a month */
  varCost:14,      /* EUR per subscriber and month: vehicle, maintenance, insurance */
  fixed:60,        /* EUR thousand a month */
  mkt0:30,         /* starting marketing, EUR thousand a month */
  n0:{L:1500,H:1500,S:7000},
  base:{L:0.15,H:0.04,S:0.02},  /* monthly churn before the season and the price */
  priceChurn:0.03, /* +3 % relative churn per EUR above 29 */
  priceSens:0.04,  /* share of sign-ups: attraction exp(−0.04 × (price − 29)) */
  poolPrice:0.03,  /* the whole market shrinks 3 % per EUR of the average price above 29 */
  mktEl:0.3,       /* attraction × (marketing ÷ 30)^0.3 */
  poolMkt:0.25,    /* the whole market grows with the average marketing, ^0.25 */
  pool:480,        /* sign-ups per operator and month in a normal month */
  reentry:0.35,    /* share of last month's churners who sign up again somewhere */
  newL:0.45,       /* share of new subscribers who ride little */
  grad:1/3,        /* share of the new groups who become settled each month */
  subVal:0.2,      /* EUR thousand: the value of one subscriber in the score */
  testFix:2,       /* EUR thousand per test (data team, measurement) */
  maxTests:2,
  sizes:[250,500,1000,2000,3000]
};
RD.SEGS=['L','H','S'];
RD.SEGN={L:'New, riding little',H:'New, riding',S:'Settled'};
RD.SEGD={L:'Subscribers in their first three months who rode 0–2 times in their first 14 days',
         H:'Subscribers in their first three months who rode 3 times or more in their first 14 days',
         S:'Subscribers for four months or more'};

/* the five offers: cost per customer treated and month (EUR); TRUE relative
   reduction of churn per group — never shown to the teams before the end */
RD.OFFERS={
  coach:{n:'Onboarding coach',d:'Three push messages and one phone call in the first weeks that show the subscriber the nearest parking spots and a first route to work.',cost:1.5,e:{L:0.35,H:0.05,S:0}},
  half:{n:'Half-price month',d:'The subscriber pays half the price for one month when the app predicts they are about to leave.',cost:14.5,e:{L:0.20,H:0.12,S:0.10}},
  points:{n:'Loyalty points',d:'A points programme sold by an outside vendor: points for every ride, exchanged for coffee and cinema tickets.',cost:2,e:{L:0,H:0,S:0}},
  lock:{n:'12-month price lock',d:'The subscriber promises to stay twelve months and gets EUR 2 off each month.',cost:2,e:{L:0.05,H:0.15,S:0.25}},
  home:{n:'Battery swap at home',d:'A technician changes the battery at the subscriber\'s door once a month instead of at a station.',cost:4,e:{L:0.15,H:0.15,S:0.10}}
};
RD.OKEYS=['coach','half','points','lock','home'];

/* the ten months: c = the season's churn factor (NOT shown to teams before
   the round's results), a = the market's sign-ups factor (shown), ps =
   extra price sensitivity, out = the telematics outage */
RD.SCEN={
 1:{m:'January 2027',t:'The retention desk opens, in the coldest month of the year',
    txt:'Winter keeps riders at home and more subscribers cancel than usual. Fewer people sign up. A vendor of loyalty points visits every operator with a chart that shows churn "cut by a quarter" at another operator (the chart is in the market outlook). Your board wants churn down, and it wants proof before it pays for any offer.',c:1.15,a:0.8},
 2:{m:'February 2027',t:'Rain for three weeks',
    txt:'February is wet. Riders take the metro. The weather does not say by how much churn moves this month: only a comparison with a group that got no offer can separate the weather from an offer.',c:1.1,a:0.85},
 3:{m:'March 2027',t:'The city campaign for cycling to work',
    txt:'The city pays for posters and a free week of public bike lanes. More people than usual look for a subscription this month (sign-ups in the whole market +20 %).',c:1.0,a:1.2},
 4:{m:'April 2027',t:'Spring arrives',
    txt:'The weather turns warm and dry. Operators report full streets of bikes. Nobody knows yet what spring does to cancellations.',c:0.82,a:1.1},
 5:{m:'May 2027',t:'Every operator\'s marketing team wants to publish a success story',
    txt:'Churn fell in April at every operator. The marketing teams want to report that their offers did it, with a chart like the vendor\'s (in the market outlook). Your board asks one question before anything is published: is the difference real, and was it caused by the offer?',c:0.85,a:1.0},
 6:{m:'June 2027',t:'Outage: the telematics system loses two weeks of rides',
    txt:'The telematics system that counts rides was down for two weeks. Nobody can tell this month which new subscribers ride little and which ride a lot, so a test on the two "new" groups this month mixes them with settled subscribers: its result is blurred. Tests on settled subscribers are not affected.',c:0.95,a:1.0,out:true},
 7:{m:'July 2027',t:'Summer: residents leave the city',
    txt:'Many residents leave for the holidays and pause or cancel. Tourists rent per ride and do not subscribe (sign-ups −20 %).',c:1.2,a:0.8},
 8:{m:'August 2027',t:'A low-cost rival enters at EUR 19 a month',
    txt:'A new operator with older bikes advertises EUR 19 a month. Subscribers compare prices more than before: from this month a higher price costs you twice as many sign-ups and cancellations as before. Fewer people sign up with the established operators (−20 %).',c:1.25,a:0.8,ps:2},
 9:{m:'September 2027',t:'Students arrive',
    txt:'Universities start. Many young people sign up (sign-ups +60 %), and many of them ride little in their first weeks. The low-cost rival is still there.',c:0.95,a:1.6,ps:2},
 10:{m:'October 2027',t:'Cancelling in one click becomes the law',
    txt:'A new consumer law obliges every operator to offer cancellation in one click in the app. More subscribers cancel. This is the last month: after it, the game counts the value each operator created.',c:1.1,a:1.0,ps:2}
};

/* ---------------- random numbers, seeded ---------------- */
function hash(s){var h=2166136261>>>0;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function rng(seed){var a=hash(String(seed));return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
RD.rng=rng;
function binom(n,p,R){var x=0;for(var i=0;i<n;i++)if(R()<p)x++;return x;}
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var t=1/(1+0.3275911*x);var y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y;}
function pNorm(z){return 0.5*(1+erf(z/Math.SQRT2));}
RD.pNorm=pNorm;
function r1(v,d){var k=Math.pow(10,d==null?1:d);return Math.round(v*k)/k;}

/* the statistics of one test: control x1 of n, treated x2 of n */
RD.stats=function(n1,x1,n2,x2){
  var p1=x1/n1,p2=x2/n2,d=p2-p1,se=Math.sqrt(p1*(1-p1)/n1+p2*(1-p2)/n2),pp=(x1+x2)/(n1+n2),se0=Math.sqrt(pp*(1-pp)*(1/n1+1/n2));
  var z=se0>0?d/se0:0,pv=2*(1-pNorm(Math.abs(z)));
  return {pc:p1*100,pt:p2*100,diff:d*100,lo:(d-1.96*se)*100,hi:(d+1.96*se)*100,z:r1(z,2),p:pv,rel:p1>0?(p2/p1-1)*100:0};
};

/* ---------------- the state of a team ---------------- */
function blankRoll(){var o={};RD.OKEYS.forEach(function(k){o[k]={L:false,H:false,S:false};});return o;}
RD.blankRoll=blankRoll;
function team(){return {seg:{L:K.n0.L,H:K.n0.H,S:K.n0.S},cum:0,price:K.p0,mkt:K.mkt0,roll:blankRoll(),hist:{L:[],H:[],S:[]},lastChurn:0};}
RD.init=function(sids){var sim={};sids.forEach(function(s){sim[s]=team();});return sim;};
RD.addTeam=function(sim,sid){sim[sid]=team();};
RD.total=function(st){return st.seg.L+st.seg.H+st.seg.S;};
RD.N0=K.n0.L+K.n0.H+K.n0.S;

RD.defaultDec=function(st){return {price:st?st.price:K.p0,mkt:st?st.mkt:K.mkt0,roll:JSON.parse(JSON.stringify(st&&st.roll||blankRoll())),tests:[]};};
/* a decision as received: numbers clamped, tests checked */
RD.clean=function(d,st){
  d=d||{};var o={price:Math.max(15,Math.min(45,+d.price||K.p0)),mkt:Math.max(0,Math.min(120,d.mkt==null?K.mkt0:+d.mkt)),roll:blankRoll(),tests:[]};
  RD.OKEYS.forEach(function(k){RD.SEGS.forEach(function(g){o.roll[k][g]=!!(d.roll&&d.roll[k]&&d.roll[k][g]);});});
  (Array.isArray(d.tests)?d.tests:d.tests?Object.keys(d.tests).map(function(k){return d.tests[k];}):[]).slice(0,K.maxTests).forEach(function(t){
    if(!t||!RD.OFFERS[t.o]||RD.SEGS.indexOf(t.g)<0)return;var n=+t.n;if(K.sizes.indexOf(n)<0)return;
    if(st&&n*2>st.seg[t.g])n=K.sizes.filter(function(z){return z*2<=st.seg[t.g];}).pop()||0;if(!n)return;
    if(o.roll[t.o][t.g])return;               /* the offer is already given to the whole group */
    o.tests.push({o:t.o,g:t.g,n:n});});
  return o;
};
RD.testCost=function(t){return K.testFix+RD.OFFERS[t.o].cost*t.n/1000;};
RD.rollCost=function(roll,seg){var c=0;RD.OKEYS.forEach(function(k){RD.SEGS.forEach(function(g){if(roll[k][g])c+=RD.OFFERS[k].cost*seg[g]/1000;});});return c;};
/* churn of a group this month, before chance */
function churnRate(g,price,roll,e,blind){
  var ps=e.ps||1,c=K.base[g]*(blind?1:e.c)*Math.max(0.5,1+K.priceChurn*ps*(price-K.p0));
  if(!blind)RD.OKEYS.forEach(function(k){if(roll[k][g])c*=1-RD.OFFERS[k].e[g];});return Math.min(0.9,c);
}
RD.churnRate=churnRate;

/* ---------------- one month ----------------
   decs[sid] = the team's decision (null = repeat last month's, no test)
   opt.noise === false → expected values; opt.blind → the team page's
   forecast: no chance, no season, and the offers assumed to do nothing
   (the forecast must not reveal an offer's true effect) */
RD.round=function(sim,decs,r,last,opt){
  opt=opt||{};var e=RD.SCEN[r],ids=Object.keys(sim).sort(),bl=!!opt.blind,noise=opt.noise!==false&&!bl,g0=opt.g||'';
  var D={};ids.forEach(function(s){var st=sim[s],d=decs[s];
    if(!d){var l=last&&last[s];d=l?{price:l.price,mkt:l.mkt,roll:l.roll,tests:[]}:RD.defaultDec(st);D[s]=RD.clean(d,st);D[s].sent=false;}
    else{D[s]=RD.clean(d,st);D[s].sent=true;}});
  /* the market: sign-ups this month */
  var n=ids.length||1,avgP=0,avgM=0,prevCh=0;ids.forEach(function(s){avgP+=D[s].price/n;avgM+=D[s].mkt/n;prevCh+=sim[s].lastChurn||0;});
  var ps=e.ps||1;
  var pool=K.pool*n*e.a*Math.exp(-K.poolPrice*ps*(avgP-K.p0))*Math.pow(Math.max(1,avgM)/K.mkt0,K.poolMkt)+K.reentry*prevCh;
  var att={},sa=0;ids.forEach(function(s){att[s]=Math.exp(-K.priceSens*ps*(D[s].price-K.p0))*Math.pow(Math.max(1,D[s].mkt)/K.mkt0,K.mktEl);sa+=att[s];});
  var rep={},out={};
  ids.forEach(function(s){
    var st=JSON.parse(JSON.stringify(sim[s])),d=D[s],R=rng(g0+'|'+r+'|'+s),seg={},ch={},tot0=RD.total(st);
    /* churn per group (the roll-out decided this month applies this month) */
    var chT=0;RD.SEGS.forEach(function(g){var c=churnRate(g,d.price,d.roll,e,bl),N=st.seg[g],x;
      if(noise){var sd=Math.sqrt(N*c*(1-c)),z=Math.sqrt(-2*Math.log(R()||1e-9))*Math.cos(2*Math.PI*R());x=Math.max(0,Math.round(N*c+sd*z));}else x=N*c;
      ch[g]={n:N,x:x,rate:N?x/N*100:0,exp:c*100};chT+=x;});
    var share=att[s]/sa,neu=pool*share;
    /* tests: treated and control drawn from the group's own month */
    var tests=d.tests.map(function(t,i){var cBase=churnRate(t.g,d.price,d.roll,e,bl),eff=bl?0:RD.OFFERS[t.o].e[t.g],blur=e.out&&t.g!=='S';
      if(blur){var cS=churnRate('S',d.price,d.roll,e,bl);cBase=0.5*cBase+0.5*cS;eff=bl?0:0.5*eff+0.5*RD.OFFERS[t.o].e.S;}
      var TR=rng(g0+'|'+r+'|'+s+'|t'+i),x1,x2;
      if(noise){x1=binom(t.n,cBase,TR);x2=binom(t.n,cBase*(1-eff),TR);}else{x1=t.n*cBase;x2=t.n*cBase*(1-eff);}
      var S0=RD.stats(t.n,x1,t.n,x2);return Object.assign({o:t.o,g:t.g,n:t.n,xc:noise?x1:r1(x1,1),xt:noise?x2:r1(x2,1),blur:!!blur,cost:RD.testCost(t)},S0);});
    /* the groups move: churners leave, new subscribers join, a third of the new groups settle */
    var L=st.seg.L-ch.L.x,H=st.seg.H-ch.H.x,S=st.seg.S-ch.S.x,gL=L*K.grad,gH=H*K.grad;
    seg.L=L-gL+neu*K.newL;seg.H=H-gH+neu*(1-K.newL);seg.S=S+gL+gH;
    if(noise){seg.L=Math.round(seg.L);seg.H=Math.round(seg.H);seg.S=Math.round(seg.S);}
    /* money (EUR thousand): subscribers at the start of the month pay */
    var rev=tot0*d.price/1000,vc=tot0*K.varCost/1000,offer=RD.rollCost(d.roll,st.seg),tcost=tests.reduce(function(a,t){return a+t.cost;},0);
    var profit=rev-vc-K.fixed-d.mkt-offer-tcost;
    st.seg=seg;st.cum+=profit;st.price=d.price;st.mkt=d.mkt;st.roll=d.roll;st.lastChurn=chT;
    RD.SEGS.forEach(function(g){st.hist[g].push(r1(ch[g].rate,2));});
    var tot1=RD.total(st),value=st.cum+K.subVal*(tot1-RD.N0);
    out[s]=st;
    rep[s]={r:r,dec:d,sent:d.sent,price:d.price,mkt:d.mkt,n0:tot0,n1:r1(tot1,0),neu:r1(neu,0),share:r1(share*100,1),churn:ch,chT:r1(chT,0),
      churnPct:tot0?r1(chT/tot0*100,2):0,rev:r1(rev,1),vc:r1(vc,1),fixed:K.fixed,offer:r1(offer,1),tcost:r1(tcost,1),profit:r1(profit,1),cum:r1(st.cum,1),
      value:r1(value,1),seg:{L:r1(seg.L,0),H:r1(seg.H,0),S:r1(seg.S,0)},tests:tests,roll:d.roll};
  });
  return {sim:out,rep:rep,market:{r:r,pool:r1(pool,0),avgP:r1(avgP,2),avgM:r1(avgM,1),c:e.c,a:e.a}};
};
RD.score=function(x){return x?x.value:0;};
RD.norm=function(RES){
  var sim=RES.sim||{};Object.keys(sim).forEach(function(s){var st=sim[s];st.seg=st.seg||{L:0,H:0,S:0};RD.SEGS.forEach(function(g){st.seg[g]=st.seg[g]||0;});
    var rl=blankRoll();RD.OKEYS.forEach(function(k){RD.SEGS.forEach(function(g){rl[k][g]=!!(st.roll&&st.roll[k]&&st.roll[k][g]);});});st.roll=rl;
    st.hist=st.hist||{};RD.SEGS.forEach(function(g){var h=st.hist[g];st.hist[g]=Array.isArray(h)?h:h?Object.keys(h).sort(function(a,b){return a-b;}).map(function(k){return h[k];}):[];});
    st.cum=st.cum||0;st.lastChurn=st.lastChurn||0;});
  var rs=RES.rounds||{};Object.keys(rs).forEach(function(k){var R=rs[k];R.rep=R.rep||{};Object.keys(R.rep).forEach(function(s){var x=R.rep[s];
    x.tests=Array.isArray(x.tests)?x.tests:x.tests?Object.keys(x.tests).sort().map(function(i){return x.tests[i];}):[];
    var rl=blankRoll();RD.OKEYS.forEach(function(o){RD.SEGS.forEach(function(g){rl[o][g]=!!(x.roll&&x.roll[o]&&x.roll[o][g]);});});x.roll=rl;
    if(x.dec){var dr=blankRoll();RD.OKEYS.forEach(function(o){RD.SEGS.forEach(function(g){dr[o][g]=!!(x.dec.roll&&x.dec.roll[o]&&x.dec.roll[o][g]);});});x.dec.roll=dr;
      x.dec.tests=Array.isArray(x.dec.tests)?x.dec.tests:x.dec.tests?Object.keys(x.dec.tests).map(function(i){return x.dec.tests[i];}):[];}
    x.churn=x.churn||{};RD.SEGS.forEach(function(g){x.churn[g]=x.churn[g]||{n:0,x:0,rate:0};});});});
  return RES;
};
/* every test a team ran up to round n, and the pooled result per offer × group */
RD.myTests=function(RES,sid,upTo){var all=[];for(var i=1;i<=upTo;i++){var R=RES.rounds&&RES.rounds['r'+i],x=R&&R.rep&&R.rep[sid];if(x)x.tests.forEach(function(t){all.push(Object.assign({r:i},t));});}return all;};
RD.pooled=function(list){var m={};list.forEach(function(t){if(t.blur)return;var k=t.o+'|'+t.g;m[k]=m[k]||{o:t.o,g:t.g,n:0,xc:0,xt:0,k:0};m[k].n+=t.n;m[k].xc+=t.xc;m[k].xt+=t.xt;m[k].k++;});
  return Object.keys(m).map(function(k){var o=m[k];return Object.assign(o,RD.stats(o.n,o.xc,o.n,o.xt));});};
/* what one offer on one group is worth a month, from its TRUE effect (shown at the end only) */
RD.worth=function(o,g,N,price){var O=RD.OFFERS[o],c=K.base[g]*Math.max(0.5,1+K.priceChurn*((price||K.p0)-K.p0)),saved=N*c*O.e[g];
  return {saved:r1(saved,1),gain:r1(saved*(K.subVal+(K.p0-K.varCost)*4/1000),1),cost:r1(O.cost*N/1000,1)};};

if(typeof module!=='undefined'&&module.exports)module.exports=RD;else root.RD=RD;
})(this);
