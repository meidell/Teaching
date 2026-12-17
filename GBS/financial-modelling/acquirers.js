/* =====================================================================
   THE ACQUIRERS — Finance Modelling, Session 8 (Thu 17 Dec 2026).
   A Cesim-style game on the GBS game engine (/GBS/bizgame/core.js).
   Teams run listed cold-chain companies. Ten rounds = ten years.
   Odd rounds: a company is for sale (sealed bids; valued with the
   substance value, the capitalised earnings value, the DCF and the
   multiples). Even rounds: operate (dividend, buyback, debt, interest
   rate, integration, investment). Score = total shareholder return.
   Everything is invented; amounts in EUR million (EUR m).
   Shared by the team page (week9.html), the screen and the Node tests.
   ===================================================================== */
(function(root){
'use strict';
var AQ={};
AQ.ID='acquirers';AQ.ROUNDS=10;

/* the start: every company is the same */
AQ.START={own:60,cash:40,debt:150,shares:20};
AQ.K={da:0.30,minCash:5,spread:1.5,levSpread:0.4,breachPen:2,mrp:5.5,premMkt:5.0,
  capexRet:0.12,maxCapex:60,synBase:0.3,growthAdj:4,levFree:1.5,levDisc:0.06,breachDisc:0.9,fixAdd:0.4,prem:3.0};

/* the ten years: the news card and the market of each round */
AQ.SCEN=[null,
 {r:1,deal:'frio',  rf:3.0,mult:8.0, tax:20,cov:4.0,g:0.03, t:'A calm market',
  txt:'Interest rates are stable at 3 %. Listed cold-chain companies are valued at about 8 times their EBITDA (earnings before interest, tax, depreciation and amortisation). A family company is for sale: Frío Norte.'},
 {r:2,deal:null,    rf:4.0,mult:7.5, tax:20,cov:4.0,g:0.02, t:'The central bank raises its rate by 1 point',
  txt:'The risk-free rate goes from 3 % to 4 %. Interest on floating-rate debt rises at once. Investors ask for a higher return, so every company is valued at 7.5 times its EBITDA instead of 8. A company whose debt is at a fixed rate keeps its rate.'},
 {r:3,deal:'pharma',rf:4.0,mult:10.0,tax:20,cov:4.0,g:0.03, t:'Stock markets rally',
  txt:'Share prices rise everywhere: cold-chain companies are now valued at 10 times their EBITDA. A high share price makes it cheap to pay for a company with new shares. A fast-growing company is for sale: PharmaCool, which transports medicines.'},
 {r:4,deal:null,    rf:4.0,mult:9.0, tax:20,cov:4.0,g:0.02,energy:true, t:'Electricity prices jump',
  txt:'Cold stores run on electricity. The EBITDA of every company falls by 6 %, and by 10 % for the companies bought in this game that use much energy (marked "energy-intensive" in their data room). The multiple falls to 9.'},
 {r:5,deal:'nordfrost',rf:3.5,mult:6.5,tax:20,cov:3.5,g:-0.05, t:'Recession; the banks lower the debt limit',
  txt:'Demand falls: every EBITDA falls by 5 %. Investors pay only 6.5 times EBITDA. The banks lower the debt limit (the covenant) from 4.0 to 3.5 times EBITDA: a bid that would take your net debt above 3.5 times EBITDA is refused. A distressed company is for sale: Nordfrost.'},
 {r:6,deal:null,    rf:3.5,mult:7.0, tax:18,cov:3.5,g:0.02, t:'Corporate tax falls from 20 % to 18 %',
  txt:'Profits after tax rise. The deferred taxes in a substance valuation and the cash flows of a DCF change. The synergies of a company that was bought without an integration budget start to fall short of the plan.'},
 {r:7,deal:'ibercold',rf:3.5,mult:8.0,tax:18,cov:3.5,g:0.03,pe:1.06, t:'A private equity fund joins the bidding',
  txt:'The largest company of the game is for sale: IberCold. A private equity fund (an investment fund that buys companies with much debt) also bids, at about 6 % above what the company is worth today. To win, a team must outbid the fund.'},
 {r:8,deal:null,    rf:3.5,mult:7.5, tax:18,cov:3.5,g:0.02,spreads:true, t:'Lenders become nervous',
  txt:'The banks look at the debt of the whole sector: the more the companies of the class have borrowed (net debt ÷ EBITDA on average above 1.8), the higher the interest rate of every floating-rate loan this year.'},
 {r:9,deal:'alpen', rf:2.5,mult:8.5, tax:18,cov:3.5,g:0.03, t:'Rates fall again',
  txt:'The risk-free rate falls to 2.5 %, and the multiple recovers to 8.5. The last company for sale: Alpen Logistik. Read its data room to the last line.'},
 {r:10,deal:null,   rf:2.5,mult:8.5, tax:18,cov:3.5,g:0.02, t:'Investors value every company',
  txt:'The last year. After this round the share price of every company is final, and the total return to shareholders decides the ranking.'}
];

/* the five companies for sale: the data room, and the truth the game uses
   (truth = what the company really delivers after the deal; hidden until the deal closes) */
AQ.TARGETS={
 frio:{id:'frio',name:'Frío Norte',r:1,
  desc:'A family-owned cold store operator in Bilbao, founded in 1971: four warehouses it owns, a stable customer base of food producers. The founder, aged 68, wants to retire.',
  nd:8,ebitda:10,np:5.2,energy:false,syn:1.5,
  bs:{equity:30,items:[
   {k:'bld',label:'Warehouses and land (book 20; valued by a surveyor at 38)',book:20,real:38},
   {k:'stock',label:'Stock of packaging and spare parts (book 10; replacement cost 13)',book:10,real:13},
   {k:'mach',label:'Refrigeration machines (book 15; resale value 12, they are old)',book:15,real:12}]},
  hist:[4.1,4.5,7.9,4.6,5.2],
  oneOff:{y:2,amt:3.5,txt:'Year 3 includes a one-off gain of 3.5 before tax from selling a plot of land.'},
  owner:{amt:0.25,txt:'The founder pays himself 0.15 a year; a manager at market price would cost 0.40 (0.25 more before tax).'},
  fc:{e:[10.2,10.4,10.6,10.8,11.0],g:2.0,capex:0.32,beta:0.9,wD:0.25},
  peers:[{n:'Listed cold store A',ev:7.5,pe:13},{n:'Listed cold store B',ev:8.2,pe:15},{n:'Listed food logistics C',ev:8.8,pe:16}],
  truth:{path:[10.2,10.4,10.6,10.8,11.0],g:0.02,adj:0,why:'The seller\'s forecast was honest: Frío Norte delivers its plan, so the DCF came closest. The substance value counts only what the company owns, and the capitalised earnings value divides last years\' profit by a high rate for a small private company: both are far below what the cash flows are worth to a listed buyer.'}},
 pharma:{id:'pharma',name:'PharmaCool',r:3,
  desc:'A fast-growing company in Madrid that transports medicines and vaccines at controlled temperatures. It rents its warehouses. The founders and a venture fund sell; the seller\'s bank wrote the forecast.',
  nd:5,ebitda:12,np:6.6,energy:false,syn:2.5,
  bs:{equity:22,items:[
   {k:'vans',label:'Refrigerated vans (book 14; resale value 15)',book:14,real:15},
   {k:'soft',label:'Tracking software developed in-house (book 0; not sold separately, value to a buyer unclear: 2)',book:0,real:2}]},
  hist:[2.1,3.0,4.2,5.3,6.6],
  oneOff:null,
  owner:null,
  fc:{e:[14.4,17.3,20.7,24.0,26.4],g:3.0,capex:0.40,beta:1.0,wD:0.30},
  peers:[{n:'Listed pharma logistics A',ev:10,pe:20},{n:'Listed pharma logistics B',ev:11,pe:22},{n:'Listed cold store B',ev:8.2,pe:15}],
  truth:{path:[12.8,13.7,14.7,15.6,16.5],g:0.03,adj:0,why:'The seller\'s forecast (+20 % a year) was too optimistic: PharmaCool grows about 7 % a year. A DCF on the seller\'s plan overstated the value; the substance value says almost nothing about a company that owns few assets.'}},
 nordfrost:{id:'nordfrost',name:'Nordfrost',r:5,
  desc:'A frozen-food warehouse operator in Lyon. It lost its largest customer last year, so its EBITDA fell from about 9 to 4. Its owner, a German group, needs cash and wants to sell fast.',
  nd:20,ebitda:4,np:0.9,energy:true,syn:2.0,
  bs:{equity:58,items:[
   {k:'bld',label:'Two deep-freeze warehouses (book 50; replacement cost 62)',book:50,real:62},
   {k:'land',label:'Land next to the Lyon warehouse (book 4; valued at 9)',book:4,real:9},
   {k:'recv',label:'Receivables from the lost customer (book 6; 2 of it will not be paid)',book:6,real:4}]},
  hist:[4.8,5.1,5.3,4.9,0.9],
  oneOff:null,
  owner:null,
  fc:{e:[5.5,6.8,7.8,8.4,8.8],g:1.5,capex:0.30,beta:1.0,wD:0.35},
  peers:[{n:'Listed cold store A',ev:7.5,pe:13},{n:'Listed cold store B',ev:8.2,pe:15},{n:'Listed food logistics C',ev:8.8,pe:16}],
  truth:{path:[5.4,6.6,7.3,7.6,7.8],g:0.02,adj:0,why:'Nordfrost recovered: a new customer filled most of the lost space. Multiples applied to the depressed EBITDA of 4 undervalued it badly. The substance value was too high: its warehouses would cost more to rebuild than the profit they earn justifies (negative goodwill). The DCF and the capitalised earnings value were the closest.'}},
 ibercold:{id:'ibercold',name:'IberCold',r:7,
  desc:'The largest cold-chain network in Portugal and western Spain: eleven warehouses, a fleet, contracts with the three largest supermarket chains. Sold by its founding family through an auction run by an investment bank.',
  nd:60,ebitda:30,np:13.1,energy:true,syn:6.0,
  bs:{equity:120,items:[
   {k:'bld',label:'Warehouses (book 110; valued at 140)',book:110,real:140},
   {k:'fleet',label:'Truck fleet (book 35; resale value 30)',book:35,real:30}]},
  hist:[11.2,11.9,12.4,12.8,13.1],
  oneOff:null,
  owner:null,
  fc:{e:[31.0,32.0,33.0,34.0,35.0],g:2.0,capex:0.33,beta:1.0,wD:0.35},
  peers:[{n:'Listed cold store A',ev:7.5,pe:13},{n:'Listed cold store B',ev:8.2,pe:15},{n:'Listed food logistics C',ev:8.8,pe:16}],
  truth:{path:[30.5,31.3,32.0,32.8,33.6],g:0.02,adj:0,why:'IberCold is a good company with an honest forecast. But the fund bid about 6 % above its value, so the winner paid more than it is worth. Only the synergies, if the buyer funds the integration, can close the gap.'}},
 alpen:{id:'alpen',name:'Alpen Logistik',r:9,
  desc:'A cold-chain operator in Basel and Freiburg, serving dairies and cheese makers in Switzerland and Germany. Sold by a private equity fund after five years.',
  nd:30,ebitda:14,np:6.4,energy:false,syn:2.5,
  claim:{amt:12,txt:'Footnote 14: a customer sues for spoiled cheese; the lawyers expect to pay about 12, and no provision is booked.'},
  bs:{equity:55,items:[
   {k:'bld',label:'Warehouses (book 45; valued at 55)',book:45,real:55},
   {k:'law',label:'Footnote 14 of the annual report: a customer sues Alpen for spoiled cheese after a cooling failure; the lawyers expect to pay about 12. No provision is booked.',book:0,real:-12}]},
  hist:[5.9,6.1,6.0,6.3,6.4],
  oneOff:null,
  owner:null,
  fc:{e:[14.5,15.0,15.5,16.0,16.5],g:2.0,capex:0.32,beta:0.95,wD:0.40},
  peers:[{n:'Listed cold store A',ev:7.5,pe:13},{n:'Listed cold store B',ev:8.2,pe:15},{n:'Listed food logistics C',ev:8.8,pe:16}],
  truth:{path:[14.5,15.0,15.5,16.0,16.5],g:0.02,adj:-12,why:'The lawsuit in footnote 14 cost 12. Every method that did not subtract it overstated the value by 12; the substance value, read to the footnote, caught it.'}}
};

/* ---------------------------------------------------------------- *
 * The three methods (+ the practitioners' method) for one target.
 * inp: {vs:{k:true}, defTax, oneOff, owner, illiq, size, wacc, g,
 *       evm, pem, sub:{law:true}}   — every field optional
 * ---------------------------------------------------------------- */
AQ.defaultInp=function(T,env){
  var vs={};T.bs.items.forEach(function(it){vs[it.k]=false;});
  var med=function(a){a=a.slice().sort(function(x,y){return x-y;});return a[Math.floor(a.length/2)];};
  var f=env.mult/8;
  return {vs:vs,defTax:env.tax,oneOff:false,owner:false,illiq:2.0,size:1.5,wacc:null,g:T.fc.g,law:false,
    evm:Math.round(med(T.peers.map(function(p){return p.ev;}))*f*10)/10,pem:Math.round(med(T.peers.map(function(p){return p.pe;}))*f)};
};
/* every method used as the textbook says: every hidden reserve counted, earnings corrected, the claim deducted */
AQ.bestInp=function(T,env){var i=AQ.defaultInp(T,env);T.bs.items.forEach(function(it){i.vs[it.k]=true;});i.oneOff=!!T.oneOff;i.owner=!!T.owner;i.law=!!T.claim;return i;};
AQ.peersNow=function(T,env){var f=env.mult/8;return T.peers.map(function(p){return {n:p.n,ev:Math.round(p.ev*f*10)/10,pe:Math.round(p.pe*f*10)/10};});};
AQ.waccOf=function(T,env){
  var t=env.tax/100,ke=env.rf+T.fc.beta*AQ.K.mrp+AQ.K.prem,kd=env.rf+2.0;
  return {ke:ke,kd:kd,wacc:Math.round(((1-T.fc.wD)*ke+T.fc.wD*kd*(1-t))*100)/100};
};
AQ.methods=function(T,env,inp){
  inp=inp||AQ.defaultInp(T,env);var clm=inp.law&&T.claim?T.claim.amt:0;var t=env.tax/100,dt=(inp.defTax!=null?inp.defTax:env.tax)/100;
  /* substance value: book equity + hidden reserves − deferred tax on them */
  var res=0;T.bs.items.forEach(function(it){if(inp.vs&&inp.vs[it.k])res+=it.real-it.book;});
  var vs=T.bs.equity+res-res*dt;
  var vsLiq=T.bs.equity+T.bs.items.reduce(function(a,it){return a+(inp.vs&&inp.vs[it.k]?(it.real*0.8-it.book):-(it.book*0.2));},0)*(1-dt);
  /* capitalised earnings value: sustainable profit ÷ capitalisation rate */
  var avg=T.hist.reduce(function(a,b){return a+b;},0)/T.hist.length,np=avg;
  if(inp.oneOff&&T.oneOff)np-=T.oneOff.amt*(1-t)/T.hist.length;
  if(inp.owner&&T.owner)np-=T.owner.amt*(1-t);
  var cap=env.rf+AQ.K.premMkt+(+inp.illiq||0)+(+inp.size||0);
  var vr=np/(cap/100);
  var prac=(2*vr+vs)/3;
  /* DCF */
  var W=AQ.waccOf(T,env),w=(inp.wacc!=null&&inp.wacc!==''?+inp.wacc:W.wacc)/100,g=(inp.g!=null&&inp.g!==''?+inp.g:T.fc.g)/100;
  function dcf(w,g){var ev=0,fcf=0;T.fc.e.forEach(function(e,i){fcf=e*(1-AQ.K.da)*(1-t)+e*AQ.K.da-e*T.fc.capex;ev+=fcf/Math.pow(1+w,i+1);});
    if(w<=g+0.005)return NaN;ev+=fcf*(1+g)/(w-g)/Math.pow(1+w,T.fc.e.length);return ev-T.nd-clm;}
  var dc=dcf(w,g);
  /* multiples */
  var mEv=inp.evm*T.ebitda-T.nd-clm,mPe=inp.pem*T.np-clm;
  var P=AQ.peersNow(T,env),evs=P.map(function(p){return p.ev*T.ebitda-T.nd-clm;}),pes=P.map(function(p){return p.pe*T.np-clm;});
  var r1=function(x){return Math.round(x*10)/10;};
  return {vs:r1(vs),vsLo:r1(Math.min(vs,vsLiq)),res:r1(res),defTaxAmt:r1(res*dt),np:Math.round(np*100)/100,cap:Math.round(cap*100)/100,vr:r1(vr),vrLo:r1(np/((cap+1)/100)),vrHi:r1(np/((cap-1)/100)),
    prac:r1(prac),goodwill:r1(prac-vs),wacc:r1(w*100*10)/10,g:g*100,dcf:r1(dc),dcfLo:r1(dcf(w+0.01,g)),dcfHi:r1(dcf(Math.max(w-0.01,g+0.01),g)),
    mEv:r1(mEv),mPe:r1(mPe),mLo:r1(Math.min.apply(null,evs.concat(pes))),mHi:r1(Math.max.apply(null,evs.concat(pes)))};
};
/* what the target is really worth in this round (equity value):
   the DCF of the cash flows it really delivers (truth.path), at the right
   discount rate; maintenance investment = depreciation, as in the game */
AQ.truth=function(T,env){var tr=T.truth,t=env.tax/100,w=AQ.waccOf(T,env).wacc/100,ev=0,f=0;
  tr.path.forEach(function(e,i){f=e*(1-AQ.K.da)*(1-t);ev+=f/Math.pow(1+w,i+1);});
  ev+=f*(1+tr.g)/(w-tr.g)/Math.pow(1+w,tr.path.length);return Math.round((ev-T.nd+tr.adj)*10)/10;};
/* a bought company's EBITDA in round rr */
AQ.unitE=function(u,rr){var a=rr-u.r,P=u.path;return (a<P.length?P[a]:P[P.length-1]*Math.pow(1+u.g,a-P.length+1))*u.f;};
AQ.unitG=function(u,rr){var a=rr-u.r,P=u.path;return a<P.length-1?P[a+1]/P[a]-1:u.g;};

/* ---------------------------------------------------------------- */
AQ.blank=function(name){var S=AQ.START;return {own:S.own,cash:S.cash,debt:S.debt,shares:S.shares,units:[],fix:null,cumDps:0,capexDue:0,price:null,price0:null,lev:null};};
AQ.lev=function(st){var e=AQ.ebitdaRun(st);return e>0?(st.debt-st.cash)/e:99;};
/* EBITDA run rate: own + bought companies + realised synergies */
AQ.ebitdaRun=function(st){return st.own+(st.units||[]).reduce(function(a,u){return a+u.e+u.syn*u.real;},0);};
AQ.evMult=function(st){return (st.units||[]).reduce(function(a,u){return a+u.e*(1+AQ.K.growthAdj*((u.gn!=null?u.gn:u.g)-0.02));},0);};
AQ.valueOf=function(st,env){
  var core=st.own+AQ.evMult(st)+(st.units||[]).reduce(function(a,u){return a+u.syn*u.real;},0);
  var L=AQ.lev(st),m=env.mult;if(L>AQ.K.levFree)m*=Math.max(0.6,1-AQ.K.levDisc*(L-AQ.K.levFree));if(L>env.cov)m*=AQ.K.breachDisc;
  var eq=m*core-(st.debt-st.cash);return {ev:m*core,eq:eq,price:Math.max(0.5,eq/st.shares),mult:m};
};
/* the starting share price: the market of round 1 */
AQ.init=function(sids){var sim={};sids.forEach(function(s){var st=AQ.blank();var v=AQ.valueOf(st,AQ.SCEN[1]);st.price=st.price0=Math.round(v.price*100)/100;st.lev=Math.round(AQ.lev(st)*100)/100;sim[s]=st;});return sim;};

AQ.clean=function(d){d=d||{};var o={};
  var n=function(x,lo,hi,dflt){x=+x;if(!isFinite(x))x=dflt;return Math.max(lo,Math.min(hi,x));};
  o.bid=Math.round(n(d.bid,0,2000,0)*10)/10;
  o.fc=n(d.fc,0,100,40);o.fd=n(d.fd,0,100,60);o.fs=n(d.fs,0,100,0);var tot=o.fc+o.fd+o.fs;if(tot<=0){o.fc=0;o.fd=100;o.fs=0;}else{o.fc=o.fc/tot*100;o.fd=o.fd/tot*100;o.fs=o.fs/tot*100;}
  o.pay=[0,25,50,75,100].indexOf(+d.pay)>=0?+d.pay:25;
  o.buy=Math.round(n(d.buy,0,200,0)*10)/10;o.repay=Math.round(n(d.repay,0,500,0)*10)/10;
  o.capex=Math.round(n(d.capex,0,AQ.K.maxCapex,0)*10)/10;o.integ=Math.round(n(d.integ,0,50,0)*10)/10;
  o.fix=!!d.fix;o.val=null;if(d.val&&typeof d.val==='object'){o.val={};['vs','vr','prac','dcf','mev','mpe','own'].forEach(function(k){var x=+d.val[k];if(isFinite(x)&&x!==0)o.val[k]=Math.round(x*10)/10;});}
  return o;};
AQ.defaultDec=function(last){var d=last?JSON.parse(JSON.stringify(last)):{};d.bid=0;d.buy=0;d.repay=0;d.integ=0;d.val=null;return AQ.clean(d);};

function r2(x){return Math.round(x*100)/100;}
function r1(x){return Math.round(x*10)/10;}

/* ---- one round ----------------------------------------------------
   sim {sid:state}; decs {sid:raw decisions or null}; r = round;
   lastDecs {sid:decisions used last round}. Returns {sim, rep, market} */
AQ.round=function(sim,decs,r,lastDecs){
  var env=AQ.SCEN[r],K=AQ.K,t=env.tax/100,sids=Object.keys(sim).sort(),after={},rep={},D={},notes={};lastDecs=lastDecs||{};
  sids.forEach(function(s){var st=JSON.parse(JSON.stringify(sim[s]));st.units=st.units||[];after[s]=st;notes[s]=[];
    var raw=decs[s];D[s]=raw?AQ.clean(raw):AQ.defaultDec(lastDecs[s]);D[s].sent=!!raw;D[s].ts=raw&&raw.ts||9e15;});
  /* 1. the year's market moves every business */
  sids.forEach(function(s){var st=after[s];
    st.own=st.own*(1+env.g)+(st.capexDue||0)*K.capexRet;st.capexDue=0;
    if(env.energy)st.own*=0.94;
    st.units.forEach(function(u){if(u.r<r){if(env.g<0)u.f*=1+env.g;if(env.energy)u.f*=u.energy?0.90:0.94;u.e=AQ.unitE(u,r);u.gn=AQ.unitG(u,r);}});
    st.lev0=AQ.lev(st);st.priceOpen=st.price;});
  /* 2. the deal */
  var deal=null;
  if(env.deal){var T=AQ.TARGETS[env.deal],truth=AQ.truth(T,env),bids=[];
    sids.forEach(function(s){var d=D[s],st=after[s];if(!(d.bid>0))return;
      /* the bank: net debt after the deal must stay within the covenant */
      var cashUse=Math.min(d.bid*d.fc/100,Math.max(0,st.cash-K.minCash)),debtNew=d.bid-cashUse-d.bid*d.fs/100;
      var ndAfter=st.debt+debtNew+T.nd-(st.cash-cashUse),eAfter=AQ.ebitdaRun(st)+T.ebitda;
      var ok=ndAfter/eAfter<=env.cov;
      bids.push({s:s,bid:d.bid,ts:d.ts,ok:ok,lev:r2(ndAfter/eAfter)});
      if(!ok)notes[s].push('The bank refused to finance your bid of '+d.bid+': net debt would have been '+r2(ndAfter/eAfter)+' times EBITDA, above the limit of '+env.cov+'.');});
    var pe=env.pe?r1(truth*env.pe):null;
    var valid=bids.filter(function(b){return b.ok;}).sort(function(a,b){return b.bid-a.bid||a.ts-b.ts;});
    var win=valid[0]&&(!pe||valid[0].bid>pe)?valid[0]:null;
    deal={target:T.id,truth:truth,pe:pe||0,bids:bids.map(function(b){return {s:b.s,bid:b.bid,ok:b.ok,lev:b.lev};}),winner:win?win.s:(pe?'_fund':''),price:win?win.bid:(pe||0)};
    if(win){var st=after[win.s],d=D[win.s],P=win.bid;
      var cashUse=Math.min(P*d.fc/100,Math.max(0,st.cash-K.minCash)),sh=P*d.fs/100,debtNew=P-cashUse-sh;
      var newSh=sh/st.priceOpen;
      st.cash-=cashUse;st.debt+=debtNew+T.nd;st.shares+=newSh;
      st.units.push({t:T.id,r:r,path:T.truth.path,f:1,e:T.truth.path[0],gn:T.truth.path[1]/T.truth.path[0]-1,g:T.truth.g,syn:T.syn,real:0,integ:0,need:T.syn,energy:T.energy,paid:P,truth:truth});
      if(T.truth.adj)st.debt-=T.truth.adj;/* the lawsuit is paid with debt */
      deal.fin={cash:r1(cashUse),debt:r1(debtNew),shares:r1(sh),newShares:r2(newSh),nd:T.nd};
      notes[win.s].push('You bought '+T.name+' for '+P+' (equity), paid with '+r1(cashUse)+' of cash, '+r1(debtNew)+' of new debt and '+r1(sh)+' of new shares ('+r2(newSh)+' million shares at '+r2(st.priceOpen)+'); you also took over its net debt of '+T.nd+'.'+(T.truth.adj?' The lawsuit of footnote 14 cost '+(-T.truth.adj)+', added to your debt.':''));
      if(win.bid>truth)notes[win.s].push('You paid '+r1(win.bid-truth)+' more than '+T.name+' is worth ('+truth+').');}
  }
  /* 3. operate: integration, investment, interest, tax, dividend, buyback, debt */
  var avgLev=sids.reduce(function(a,s){return a+Math.max(0,AQ.lev(after[s]));},0)/Math.max(1,sids.length);
  var spreadAdd=env.spreads?Math.max(0,0.6*(avgLev-1.8)):0;
  sids.forEach(function(s){var st=after[s],d=D[s];
    /* integration budget: spread over the companies bought earlier that still need it */
    var need=st.units.filter(function(u){return u.r<r&&u.integ<u.need;});var budget=d.integ,used=0;
    need.forEach(function(u){var x=Math.min(budget,u.need-u.integ);u.integ+=x;budget-=x;used+=x;});
    if(d.integ>0&&used<d.integ)notes[s].push('Only '+r1(used)+' of your integration budget was needed; the rest was not spent.');
    st.units.forEach(function(u){if(u.r<r)u.real=K.synBase+(1-K.synBase)*Math.min(1,u.integ/u.need);});
    var ebitda=AQ.ebitdaRun(st),da=ebitda*K.da,ebit=ebitda-da-used;
    var L=st.lev0,breach=L>env.cov;
    var fl=env.rf+K.spread+K.levSpread*Math.max(0,L-2)+spreadAdd+(breach?K.breachPen:0);
    if(d.fix&&st.fix==null){st.fix=r2(fl+K.fixAdd);notes[s].push('You fixed the interest rate of your debt at '+st.fix+' % for the rest of the game.');}
    var rate=st.fix!=null?st.fix+(breach?K.breachPen:0):fl;
    var interest=(sim[s].debt+st.debt)/2*rate/100,ebt=ebit-interest,tax=Math.max(0,ebt)*t,ni=ebt-tax;
    var div=breach?0:Math.max(0,ni)*d.pay/100;if(breach&&d.pay)notes[s].push('Your net debt was above the bank\'s limit, so no dividend could be paid, and the interest rate was 2 points higher.');
    var dps=div/st.shares;
    st.cash+=ni-d.capex-div;st.capexDue=d.capex;
    var rep2=Math.min(d.repay,st.debt);st.debt-=rep2;st.cash-=rep2;
    var bb=0;if(d.buy>0){bb=d.buy;st.cash-=bb;st.shares-=bb/st.priceOpen;}
    var drawn=0;if(st.cash<K.minCash){drawn=K.minCash-st.cash;st.debt+=drawn;st.cash=K.minCash;notes[s].push('Your cash fell below the minimum of '+K.minCash+', so the bank lent you '+r1(drawn)+' more.');}
    st.cumDps+=dps;
    var v=AQ.valueOf(st,env);st.price=r2(v.price);st.lev=r2(AQ.lev(st));
    var epsPrev=sim[s].eps!=null?sim[s].eps:null;st.eps=r2(ni/st.shares);
    var tsr=(st.price+st.cumDps)/st.price0-1;
    rep[s]={sent:d.sent,dec:d,ebitda:r1(ebitda),da:r1(da),integ:r1(used),ebit:r1(ebit),rate:r2(rate),interest:r1(interest),tax:r1(tax),ni:r1(ni),eps:st.eps,epsPrev:epsPrev,div:r1(div),dps:r2(dps),buy:r1(bb),repay:r1(rep2),capex:d.capex,drawn:r1(drawn),
      cash:r1(st.cash),debt:r1(st.debt),nd:r1(st.debt-st.cash),lev:st.lev,shares:r2(st.shares),price:st.price,mcap:r1(st.price*st.shares),evm:r2(v.mult),pe:st.eps>0?r1(st.price/st.eps):null,
      tsr:Math.round(tsr*1000)/10,cumDps:r2(st.cumDps),own:r1(st.own),units:st.units.map(function(u){var T=AQ.TARGETS[u.t],nop=(u.e+u.syn*u.real)*(1-K.da)*(1-t),cap=u.paid+T.nd,w=AQ.waccOf(T,env).wacc;return {t:u.t,r:u.r,e:r1(u.e),syn:r2(u.syn*u.real),real:r2(u.real),integ:r1(u.integ),need:u.need,paid:u.paid,truth:u.truth,nopat:r2(nop),cap:r1(cap),wacc:w,eva:r2(nop-w/100*cap)};}),notes:notes[s],breach:breach};
  });
  return {sim:after,rep:rep,market:{r:r,deal:deal,rf:env.rf,mult:env.mult,tax:env.tax,cov:env.cov,spreadAdd:r2(spreadAdd),avgLev:r2(avgLev)}};
};

/* the forecast on the team page: the deal at the team's own numbers (no truth) */
AQ.dealForecast=function(st,d,T,env,ownValue){
  var K=AQ.K,t=env.tax/100,P=d.bid;if(!(P>0))return null;
  var cashUse=Math.min(P*d.fc/100,Math.max(0,st.cash-K.minCash)),sh=P*d.fs/100,debtNew=P-cashUse-sh,newSh=sh/st.price;
  var e0=AQ.ebitdaRun(st),rate=env.rf+K.spread+K.levSpread*Math.max(0,AQ.lev(st)-2);
  var ni0=(e0*(1-K.da)-st.debt*rate/100)*(1-t),eps0=ni0/st.shares;
  var debt1=st.debt+debtNew+T.nd,e1=e0+T.ebitda,ni1=(e1*(1-K.da)-(st.debt+debt1)/2*rate/100)*(1-t),eps1=ni1/(st.shares+newSh);
  var lev1=(debt1-(st.cash-cashUse))/e1;
  return {cash:r1(cashUse),debt:r1(debtNew),shares:r1(sh),newSh:r2(newSh),eps0:r2(eps0),eps1:r2(eps1),acc:Math.round((eps1/eps0-1)*1000)/10,lev1:r2(lev1),ok:lev1<=env.cov,created:ownValue!=null?r1(ownValue-P):null};
};
AQ.score=function(x){return x.tsr;};
AQ.addTeam=function(sim,sid){sim[sid]=AQ.init([sid])[sid];};
/* Firebase drops empty arrays and objects: put them back */
AQ.norm=function(RES){var sim=RES.sim||{};Object.keys(sim).forEach(function(s){var st=sim[s];st.units=st.units||[];st.units.forEach(function(u){u.path=u.path||[];});});
  Object.keys(RES.rounds||{}).forEach(function(k){var R=RES.rounds[k];R.rep=R.rep||{};R.market=R.market||{};if(R.market.deal)R.market.deal.bids=R.market.deal.bids||[];
    Object.keys(R.rep).forEach(function(s){var x=R.rep[s];x.notes=x.notes||[];x.units=x.units||[];x.dec=x.dec||{};});});};

if(typeof module!=='undefined'&&module.exports)module.exports=AQ;else root.AQ=AQ;
})(this);
