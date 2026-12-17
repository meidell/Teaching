/* =====================================================================
   ENTERPRISE SECURITY · SESSION 10 · THE BOARD'S CYBER YEAR (18 Dec 2026)
   The model of the game (BR). Runs on the instructor's screen
   (boardroom-tv.html) and, for the forecast, on the team page
   (week10.html); also loaded by Node for the calibration tests.

   Every team is the board of a rival commodity trader like Arvane: a
   head office in Geneva, an oil terminal in Constanța (Romania, EU) and a
   fuel depot in Switzerland. One round = one quarter, eight rounds,
   Q1 2027 to Q4 2028. Each quarter a team sets its trading margin, splits
   its security budget over six controls (NIS2 Article 21), takes the
   governance decisions (the board approves the plan and is trained,
   NIS2 Article 20; to whom the CISO reports; an internal audit; cyber
   insurance) and, when an incident hit it at the start of the quarter,
   decides to whom it reports it, whether it tells the customers and
   whether it pays a ransom.

   Hidden from the teams: the true level of each control (the CISO gives
   an estimate; a CISO who reports to the CIO is too optimistic; the
   internal audit shows the truth), the threat of each quarter, and
   whether the authority finds out about an incident that was not
   reported. The results of each quarter say what the law required.

   Score = profit added up since Q1 2027 (EUR million).
   Every company, figure, probability and formula is invented. The legal
   duties (who must be told, how fast) are those of NIS2, the Swiss
   Information Security Act and the Swiss data protection law, simplified.
   ===================================================================== */
(function(root){
'use strict';
var BR={ID:'boardroom',ROUNDS:8};

var K=BR.K={
  vol:2.0,        /* million tonnes a quarter per company in a normal quarter */
  m0:8,           /* the usual trading margin, EUR per tonne */
  mSens:0.22,     /* attraction exp(−0.22 × (margin − 8)) */
  poolSens:0.04,  /* the whole market shrinks 4 % per EUR of the average margin above 8 */
  repEl:2,        /* attraction × (reputation ÷ 70)^2 */
  fixed:10,       /* EUR m a quarter: staff, offices, storage */
  rep0:70,
  decay:0.6,      /* a control keeps 60 % of what was spent on it, quarter to quarter */
  half:0.6,       /* level = stock ÷ (stock + 0.6) */
  stock0:0.6,     /* every control starts at level 0.5 */
  spend0:150,     /* EUR thousand per control and quarter at the start */
  maxSpend:1000,
  approveCost:0.05,trainCost:0.1,auditCost:0.2,
  cisoCost:{cio:0,ceo:0.05,board:0.1},
  late:{cio:0.45,ceo:0.15,board:0.05},      /* chance the board hears too late to report within 24 hours */
  bias:{cio:0.18,ceo:0.05,board:0},         /* how much the CISO's estimate is too high */
  prem:0.3,       /* insurance premium base, EUR m a quarter */
  cover:0.6,      /* the insurer pays 60 % of the damage (not fines, not a ransom) */
  ransom:1.5,     /* EUR m */
  disc:0.5,       /* chance that an unreported incident that had to be reported is found out */
  adminCost:0.02  /* EUR m per report sent */
};
BR.CTRL=['backup','access','patch','supply','people','detect'];
BR.CN={backup:'Backups and recovery',access:'Access control and multi-factor sign-in',patch:'Patching and vulnerability handling',supply:'Supplier security',people:'Staff training and phishing exercises',detect:'Monitoring and incident handling (24/7)'};
BR.CD={backup:'Copies of the systems that the attackers cannot reach, and a tested plan to restore them (NIS2 Article 21(2)(c)).',
  access:'Who may sign in to what, and a second factor for every sign-in from outside (Article 21(2)(i) and (j)).',
  patch:'Installing the software makers\' security fixes quickly, starting with the systems open to the internet (Article 21(2)(e)).',
  supply:'Security clauses and checks for the suppliers that connect to your systems, such as the crane and tank vendor (Article 21(2)(d)).',
  people:'Training and test e-mails so that staff recognise a fake invoice or a fake sign-in page (Article 21(2)(g)).',
  detect:'A team that watches the systems day and night and acts in minutes when something is wrong (Article 21(2)(b)).'};

/* recipients of a report */
BR.RCP=['eu','ch','fdpic','police','cust'];
BR.RN={eu:'The national authority in Romania (CSIRT), under NIS2',ch:'The Swiss Federal Office for Cyber Security (BACS)',fdpic:'The Swiss data protection commissioner (FDPIC)',police:'The police (a criminal complaint)',cust:'The customers affected'};
BR.RS={eu:'Romania CSIRT (NIS2)',ch:'BACS (Swiss law)',fdpic:'FDPIC (data protection)',police:'Police',cust:'Customers'};

/* the incident types. need = who the law requires to be told (cust =
   customers affected: not a legal duty in the game, but hiding it costs
   reputation if it comes out). p = base chance a quarter. */
BR.INC={
  ddos:{n:'The website was flooded with traffic for three hours',where:'Geneva head office',
    txt:'On Monday morning the company\'s public website was unreachable for three hours because of a flood of fake traffic (a DDoS attack). The trading systems, the terminal and the depot kept working. No customer missed a delivery and no data was taken.',
    need:[],pub:true,p:0},
  ransom:{n:'Ransomware stopped the terminal in Constanța',where:'Constanța terminal (EU)',
    txt:'Criminals encrypted the terminal\'s systems: tank levels, gate passes and ship loading. Ships wait at anchor and customers\' cargoes are late. A note asks for EUR 1.5 million in bitcoin for the key.',
    need:['eu','cust'],pub:true,p:0.10},
  supplier:{n:'A poisoned software update from the crane and tank vendor',where:'Constanța terminal (EU)',
    txt:'The vendor that runs the terminal\'s crane and tank software sent an update that contained the attackers\' code. The vendor announced it publicly; your terminal\'s systems had to be switched off and checked.',
    need:['eu','cust'],pub:true,p:0.06},
  depot:{n:'An attack on the control system of the Swiss fuel depot',where:'Swiss fuel depot (critical infrastructure)',
    txt:'Someone took control of the pumps\' control screen at the Swiss depot from the internet. The staff stopped the pumps by hand. Deliveries of heating oil and diesel to Swiss customers stop until the system is checked.',
    need:['ch','cust'],pub:true,p:0.05},
  leak:{n:'The personal data of customers\' and staff contacts were stolen',where:'Geneva head office',
    txt:'An attacker signed in with a stolen password and copied the contact list: names, e-mail addresses, phone numbers and passport copies of 4,000 people at customers and in the company. Nothing stopped; the data is offered for sale.',
    need:['fdpic','cust'],pub:false,p:0.07},
  fraud:{n:'A fake invoice was paid',where:'Geneva head office',
    txt:'An e-mail that looked like it came from a shipping agent gave new bank details. The finance team paid EUR 1.2 million to the criminals\' account. No system was broken into and no data was taken; it is a fraud.',
    need:[],pub:false,p:0.08}
};
BR.IKEYS=['ransom','supplier','depot','leak','fraud'];
/* which controls make each incident less likely: chance × ((1 − level) ÷ 0.5)^weight for each control;
   at level 0.5 a control changes nothing, at 0.75 it halves the chance (weight 1), at 0.25 it doubles it */
BR.EXPO={ransom:{patch:1.4,access:1.1,people:0.5},supplier:{supply:2},depot:{patch:1.1,detect:1.1},leak:{access:1.6,people:0.6},fraud:{people:2}};
BR.FINE={eu:3.0,ch:0.09,fdpic:0.3};   /* EUR m if found out: NIS2 fine (game size); Swiss fine of up to CHF 100,000; FDPIC = an investigation, not a fine */

/* the eight quarters. th = threat factor per incident type (hidden), vol =
   market factor, prem = insurance price factor, disc = chance of being
   found out, bank = DORA bank outage (volume) */
BR.SCEN={
 1:{q:'Q1 2027',t:'The board meets: NIS2 makes it answerable for cyber security',
    txt:'Romania\'s authority writes to every operator of a port facility: under NIS2 the management body must approve the cyber security measures, oversee them and follow training, and its members can be held liable. Your company has just had its first incident: the website was down for three hours (tab 2). Decide whether it must be reported.',th:{},vol:1},
 2:{q:'Q2 2027',t:'A ransomware group attacks ports on the Black Sea',
    txt:'Two terminals in Bulgaria and Georgia were stopped by the same criminal group this quarter. The group gets in through systems that were not patched and through stolen passwords.',th:{ransom:2.2},vol:1},
 3:{q:'Q3 2027',t:'The crane and tank vendor that every company uses was breached',
    txt:'The software vendor that every company in the market uses for its terminal says that attackers were inside its network for weeks. Nobody yet knows which customers received a poisoned update.',th:{supplier:4},vol:1},
 4:{q:'Q4 2027',t:'Insurers raise their prices and ask questions',
    txt:'After a year of port attacks, cyber insurers raise premiums by half. They ask every company two questions before they renew: do you use multi-factor sign-in everywhere, and have you tested restoring your backups?',th:{},vol:1,prem:1.5},
 5:{q:'Q1 2028',t:'A rival in Italy is fined EUR 4 million for a late report',
    txt:'The Italian authority fined a terminal operator EUR 4 million: it reported a ransomware attack eleven days after it happened. Authorities in the EU now compare press reports with the reports they received. An incident that is not reported is more likely to be found out (from 50 % to 75 %).',th:{},vol:1,disc:0.75},
 6:{q:'Q2 2028',t:'A wave of fake invoices written with AI',
    txt:'Criminals now write fake e-mails in perfect language, in the name of real shipping agents, with the right invoice numbers. Banks warn that payment fraud has tripled.',th:{fraud:3,leak:1.5},vol:1},
 7:{q:'Q3 2028',t:'Your trade-finance bank has an IT outage',
    txt:'The bank that issues the letters of credit for every company in the market was down for four days. Under DORA, the EU law on the digital resilience of banks, it had to report the incident to its supervisor within hours. Cargoes waited for payment: every company trades 10 % less this quarter.',th:{},vol:0.9},
 8:{q:'Q4 2028',t:'A state-linked campaign against energy depots in Europe',
    txt:'Security agencies in Germany, Poland and Switzerland warn that a group linked to a state is probing the control systems of fuel depots. This is the last quarter: after it, the game adds up each company\'s profit.',th:{depot:4,ransom:1.5},vol:1}
};

/* ---------------- random numbers, seeded ---------------- */
function hash(s){var h=2166136261>>>0;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function rng(seed){var a=hash(String(seed));return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
BR.rng=rng;
function r2(v){return Math.round(v*100)/100;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}

/* ---------------- a team ---------------- */
function team(){var st={stock:{},cum:0,rep:K.rep0,margin:K.m0,gov:{approve:false,train:false,ciso:'cio'},inc:null,hist:{profit:[],rep:[]},nInc:0,okRep:0};
  BR.CTRL.forEach(function(c){st.stock[c]=K.stock0;});
  st.inc={k:'ddos',r:1,late:false};   /* everyone starts with the same small incident */
  return st;}
BR.init=function(sids){var sim={};sids.forEach(function(s){sim[s]=team();});return sim;};
BR.addTeam=function(sim,sid){sim[sid]=team();};
BR.level=function(stock){return stock/(stock+K.half);};
BR.levels=function(st){var o={};BR.CTRL.forEach(function(c){o[c]=BR.level(st.stock[c]);});return o;};
/* the CISO's estimate: too high when the CISO reports to the CIO (first and second line in one person) */
BR.estimate=function(st,ciso,seed){var R=rng(seed),o={},L=BR.levels(st),b=K.bias[ciso||'cio'];BR.CTRL.forEach(function(c){o[c]=clamp(L[c]+b+(R()-0.5)*0.08,0.02,0.98);});return o;};

BR.defaultDec=function(st){var sp={};BR.CTRL.forEach(function(c){sp[c]=K.spend0;});
  return {margin:st?st.margin:K.m0,spend:sp,gov:{approve:st?st.gov.approve:false,train:st?st.gov.train:false,ciso:st?st.gov.ciso:'cio'},audit:false,insure:false,resp:{to:{},ransom:false}};};
BR.clean=function(d,st){d=d||{};var o=BR.defaultDec(st);
  if(isFinite(+d.margin))o.margin=clamp(Math.round(+d.margin*2)/2,4,14);
  BR.CTRL.forEach(function(c){var v=d.spend&&+d.spend[c];if(isFinite(v))o.spend[c]=clamp(Math.round(v),0,K.maxSpend);});
  if(d.gov){o.gov.approve=!!d.gov.approve;o.gov.train=!!d.gov.train;if(K.cisoCost[d.gov.ciso]!=null)o.gov.ciso=d.gov.ciso;}
  o.audit=!!d.audit;o.insure=!!d.insure;
  if(d.resp){var to={};BR.RCP.forEach(function(k){if(d.resp.to&&d.resp.to[k])to[k]=true;});o.resp={to:to,ransom:!!d.resp.ransom};}
  return o;};
BR.premium=function(L,sc){return r2(K.prem*(1.6-0.5*(L.backup+L.access))*((sc&&sc.prem)||1));};

/* ---------------- one quarter ----------------
   sim: {sid: state}; decs: {sid: decisions or null if the team sent nothing};
   r: round; last: {sid: the team's decisions of the last round}; opt.g seeds the draws; opt.blind = the team's
   forecast (no incident consequences drawn, no new incident). */
BR.round=function(sim,decs,r,last,opt){
  opt=opt||{};var sc=BR.SCEN[r]||BR.SCEN[1],g=opt.g||'',ids=Object.keys(sim),rep={};
  /* a team that sent nothing keeps its last margin, budget and governance, with no report, audit or insurance */
  var D={},SENT={};ids.forEach(function(s){var dd=decs&&decs[s];SENT[s]=!!dd;
    if(!dd&&last&&last[s]){dd=JSON.parse(JSON.stringify(last[s]));dd.resp={to:{},ransom:false};dd.audit=false;dd.insure=false;}
    D[s]=BR.clean(dd,sim[s]);});
  /* the market: share of the quarter's volume by margin and reputation */
  var avgM=0;ids.forEach(function(s){avgM+=D[s].margin;});avgM/=Math.max(1,ids.length);
  var pool=K.vol*ids.length*sc.vol*Math.exp(-K.poolSens*(avgM-K.m0)),att={},sa=0;
  ids.forEach(function(s){att[s]=Math.exp(-K.mSens*(D[s].margin-K.m0))*Math.pow(Math.max(5,sim[s].rep)/70,K.repEl);sa+=att[s];});
  ids.forEach(function(s){
    var st=sim[s],d=D[s],R=rng(g+'|'+r+'|'+s),x={r:r,dec:d,sent:SENT[s]};
    /* governance and security spending of the quarter */
    st.gov={approve:d.gov.approve||st.gov.approve,train:d.gov.train||st.gov.train,ciso:d.gov.ciso};
    var govCost=(d.gov.approve&&!st._ap?K.approveCost:0)+(d.gov.train&&!st._tr?K.trainCost:0)+K.cisoCost[d.gov.ciso]+(d.audit?K.auditCost:0);
    if(!opt.blind){if(d.gov.approve)st._ap=true;if(d.gov.train)st._tr=true;}
    var secK=0;BR.CTRL.forEach(function(c){secK+=d.spend[c];st.stock[c]=st.stock[c]*K.decay+d.spend[c]/1000;});
    var L=BR.levels(st);x.L=L;
    var prem=d.insure?BR.premium(L,sc):0;
    /* trading */
    x.share=att[s]/sa;x.vol=pool*x.share;x.margin=d.margin;x.gross=x.vol*d.margin;
    var daily=x.gross/90;
    /* the incident of this quarter (drawn at the end of the last quarter) and the board's response */
    var inc=st.inc,ix=null;
    if(inc){var I=BR.INC[inc.k],to=d.resp.to||{},need=I.need,dmg=0,ran=0,fine=0,repHit=0,notes=[],down=0,disc=sc.disc||K.disc;
      if(inc.k==='ransom'){down=30*(1-0.8*L.backup)*(1-0.4*L.detect);var paid=d.resp.ransom;
        if(paid){ran=K.ransom;var works=opt.blind?true:R()<0.75;if(works)down=Math.min(down,4);notes.push(works?'The key worked: the terminal ran again after '+Math.round(down)+' days.':'The key did not work: the company paid and still restored from its own backups.');
          if(opt.blind||R()<0.4){repHit+=4;notes.push('It became known that the company paid the criminals.');}}
        dmg=down/90*x.gross*0.8+1.0;repHit+=5;}
      else if(inc.k==='supplier'){down=16*(1-0.6*L.detect)*(1-0.6*L.backup);dmg=down/90*x.gross*0.8+0.8;repHit+=3;}
      else if(inc.k==='depot'){down=12*(1-0.6*L.detect)*(1-0.6*L.backup);dmg=down/90*x.gross*0.4+0.6;repHit+=3;}
      else if(inc.k==='leak'){dmg=1.5;if(to.cust)repHit+=4;}
      else if(inc.k==='fraud'){dmg=1.2;if(to.police){var back=opt.blind?false:R()<0.5;if(back){dmg=0.5;notes.push('The police and the banks froze part of the money: EUR 0.7 million came back.');}else notes.push('The police complaint was filed; the money was already gone.');}}
      else if(inc.k==='ddos'){dmg=0.05;}
      /* the policy bought LAST quarter covers this quarter's incident (no insurer covers a fire that is already burning) */
      var covered=st.cov?dmg*K.cover:0;
      /* the reports */
      var sent=BR.RCP.filter(function(k){return to[k];}),missing=need.filter(function(k){return !to[k];}),extra=sent.filter(function(k){return need.indexOf(k)<0&&k!=='police';});
      var admin=sent.filter(function(k){return k!=='cust';}).length*K.adminCost,found=false;
      var mult=(st.gov.approve?0.5:1)*(st.gov.train?0.8:1),ban=false;
      missing.forEach(function(k){if(k==='cust'){if(opt.blind)return;var f=I.pub?R()<0.7:R()<disc;if(f){repHit+=10;notes.push('The customers learned from the press that the company had not told them.');}return;}
        var f2=opt.blind?false:R()<disc;if(f2){found=true;var F=BR.FINE[k]*(k==='eu'?mult:1);fine+=F;repHit+=k==='eu'?6:4;
          notes.push(k==='eu'?'The authority in Romania found out that the incident was not reported: a fine of EUR '+F.toFixed(2)+' million.':k==='ch'?'The Federal Office for Cyber Security found out: a fine of CHF 100,000 (about EUR 0.09 million).':'The data protection commissioner opened an investigation: EUR 0.3 million in lawyers\' and advisers\' fees.');
          if(k==='eu'&&!st.gov.approve){ban=true;fine+=1;repHit+=4;notes.push('The board had never approved the security measures: the authority bars the CEO from management for a year (NIS2 Article 32). Replacing the CEO costs EUR 1 million.');}}});
      if(inc.late&&!opt.blind){need.forEach(function(k){if((k==='eu'||k==='ch')&&to[k]&&R()<0.5){var F=(k==='eu'?1.0*mult:0.05);fine+=F;notes.push('The report to '+BR.RS[k]+' came after the 24-hour deadline, because the board heard of the incident too late: a fine of EUR '+F.toFixed(2)+' million.');}});}
      if(to.cust&&need.indexOf('cust')>=0&&I.pub)repHit-=1; /* told the customers: they forgive a little */
      ix={k:inc.k,late:!!inc.late,down:r2(down),dmg:r2(dmg),covered:r2(covered),ransom:ran,fine:r2(fine),admin:r2(admin),rep:repHit,need:need.slice(),sent:sent,missing:missing,extra:extra,found:found,ban:ban,notes:notes,paid:!!d.resp.ransom};
      x.inc=ix;
      if(!opt.blind){st.nInc++;if(!missing.length)st.okRep++;}
    }
    /* money (EUR m) */
    x.sec=secK/1000;x.gov=govCost;x.prem=prem;x.fixed=K.fixed;
    x.incCost=ix?ix.dmg-ix.covered+ix.ransom+ix.fine+ix.admin:0;
    x.profit=x.gross-K.fixed-x.sec-govCost-prem-x.incCost;
    st.cum+=x.profit;x.cum=st.cum;
    /* reputation */
    var rep0=st.rep;st.rep=clamp(st.rep-(ix?ix.rep:0)+(st.rep<K.rep0?1:0),10,90);x.rep=st.rep;x.rep0=rep0;
    st.margin=d.margin;st.hist.profit[r-1]=x.profit;st.hist.rep[r-1]=st.rep;
    x.cov=!!st.cov;x.covNext=!!d.insure;if(!opt.blind)st.cov=!!d.insure;
    x.audit=d.audit?L:null;x.est=BR.estimate(st,d.gov.ciso,g+'|est|'+r+'|'+s);
    x.ciso=d.gov.ciso;x.approve=st.gov.approve;x.train=st.gov.train;x.insure=d.insure;
    /* the next quarter's incident (drawn now, shown at the start of the next quarter) */
    st.inc=null;
    if(!opt.blind&&r<BR.ROUNDS){var nx=BR.SCEN[r+1]||{},th=nx.th||{},R2=rng(g+'|inc|'+(r+1)+'|'+s),hit=null;
      var pr={};Object.keys(BR.EXPO).forEach(function(k){var f=1;Object.keys(BR.EXPO[k]).forEach(function(c){f*=Math.pow((1-L[c])/0.5,BR.EXPO[k][c]);});pr[k]=f;});
      var order=BR.IKEYS.slice().sort(function(a,b){return hash(g+r+s+a)-hash(g+r+s+b);});
      order.forEach(function(k){if(hit)return;var p=Math.min(0.9,BR.INC[k].p*(th[k]||1)*pr[k]);if(R2()<p)hit=k;});
      if(hit)st.inc={k:hit,r:r+1,late:R2()<K.late[d.gov.ciso]&&BR.INC[hit].need.some(function(k){return k==='eu'||k==='ch';})};
    }
    x.next=st.inc?{k:st.inc.k}:null;
    rep[s]=x;
  });
  return {sim:sim,rep:rep,market:{r:r,pool:r2(pool),avgM:r2(avgM)}};
};
BR.score=function(x){return x.cum;};
BR.norm=function(res){var sim=res&&res.sim;if(!sim)return res;Object.keys(sim).forEach(function(s){var st=sim[s];
  if(!st.stock){st.stock={};BR.CTRL.forEach(function(c){st.stock[c]=K.stock0;});}
  if(!st.gov)st.gov={approve:false,train:false,ciso:'cio'};
  if(!st.hist)st.hist={profit:[],rep:[]};if(!st.hist.profit)st.hist.profit=[];if(!st.hist.rep)st.hist.rep=[];
  if(st.inc===undefined)st.inc=null;});
  if(res.rounds)Object.keys(res.rounds).forEach(function(k){var rp=res.rounds[k].rep||{};Object.keys(rp).forEach(function(s){var x=rp[s];if(x.inc){x.inc.need=x.inc.need||[];x.inc.sent=x.inc.sent||[];x.inc.missing=x.inc.missing||[];x.inc.extra=x.inc.extra||[];x.inc.notes=x.inc.notes||[];}
    if(x.dec){x.dec.resp=x.dec.resp||{to:{}};x.dec.resp.to=x.dec.resp.to||{};}});});
  return res;};

if(typeof module!=='undefined'&&module.exports)module.exports=BR;else root.BR=BR;
})(this);
