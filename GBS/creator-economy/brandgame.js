/* =====================================================================
   CREATOR ECONOMY · THE BRAND GAME (Session 7, 17 Dec 2026).
   Jan Erik: "I manage a big brand and will hire 5 content [creators]
   game, that goes for two hours. they set up the content creators and
   start, then I decide 10 rounds, for each round there are macro news and
   they have to do decisions and compare also how the others are doing, at
   the end there is a winner. Very much following the philosophy of the
   games from cesim.com". Teams of 1–3, a skincare line, sealed bids.

   This file is shared by the team page (week7.html), the room's screen
   (brandgame-tv.html) and the test. It holds the creator pool, the news
   cards and the MODEL. Everything here is INVENTED for the game; the
   pages say so.

   ⚠ The model runs on the instructor's screen only: it reads every team's
   decisions with the instructor token, computes the round and publishes
   the result in creator/_release/brand/res (public read). A team page
   never computes a result, so all teams see the same numbers.
   ===================================================================== */
(function(root){
var BG={};

/* ---- the product ---------------------------------------------------- */
BG.PRODUCT={name:'a vitamin C face serum, 30 ml',cost:11,ref:49,priceMin:25,priceMax:95};
BG.MAXCR=5; BG.MAXBIDS=8; BG.MAXPOSTS=4; BG.ROUNDS=10;
BG.FORMATS=[
  {id:'short',  n:'Short video (Reel or TikTok, under 60 s)', v:1.00, e:1.00, c:1.00, fee:1.0},
  {id:'tut',    n:'Tutorial (a 5–10 minute routine on YouTube or Instagram)', v:0.55, e:1.45, c:1.30, fee:1.4},
  {id:'live',   n:'Live stream with a buy link',               v:0.35, e:1.80, c:1.60, fee:1.2},
  {id:'story',  n:'Stories (disappear after 24 h)',             v:0.80, e:0.70, c:0.90, fee:0.5}
];
BG.FMT={};BG.FORMATS.forEach(function(f){BG.FMT[f.id]=f;});

/* ---- the creator pool: 36 INVENTED content creators ------------------
   h handle · p platform · k kind of content · fol followers · mv median
   views of the last 10 posts · er share of viewers who like, comment,
   share or save (%) · ch share of the audience in Switzerland (%) · fit
   share of the audience that buys skincare (%) · risk of a public
   controversy (L/M/H) · fee asked per post (CHF) · best format.        */
BG.POOL=[
 ['derm.lea','IG','A dermatology nurse explaining skincare',38000,21000,5.8,72,88,'L',1100,'tut'],
 ['skin.by.sara','TT','Skincare routines',96000,64000,4.1,45,82,'L',1900,'short'],
 ['glow.geneve','IG','Beauty and make-up in Geneva',54000,26000,4.6,81,74,'L',1250,'short'],
 ['zurich.glow','IG','Beauty and fashion in Zurich',71000,30000,3.9,78,70,'M',1450,'story'],
 ['nina.daily','IG','Lifestyle: travel, food, fashion',410000,190000,2.1,38,34,'M',5200,'short'],
 ['the.real.marco','TT','Comedy sketches',620000,480000,3.3,31,12,'H',4800,'short'],
 ['clean.beauty.ch','IG','Natural cosmetics reviews',22000,12500,7.2,88,91,'L',650,'tut'],
 ['lausanne.lou','TT','Student life in Lausanne',33000,41000,6.4,84,41,'M',800,'short'],
 ['dr.skinfacts','YT','A dermatologist reads ingredient lists',145000,58000,5.1,22,93,'L',2300,'tut'],
 ['bernerbeauty','IG','Make-up tutorials in Swiss German',47000,19000,4.9,86,79,'L',1000,'tut'],
 ['fit.with.jo','IG','Fitness and healthy food',120000,52000,3.4,62,38,'L',1600,'short'],
 ['mia.unfiltered','TT','No-make-up and honest reviews',230000,150000,4.8,40,66,'H',3100,'short'],
 ['ticino.trends','IG','Fashion and beauty from Lugano',29000,14000,5.5,79,72,'L',700,'story'],
 ['groom.guy','YT','Men\'s grooming and skincare',64000,33000,4.4,48,85,'L',1300,'tut'],
 ['velvet.vlogs','YT','Weekly beauty vlog',180000,70000,3.6,28,80,'M',2400,'tut'],
 ['sparkle.sisters','TT','Two sisters reacting to products',350000,260000,3.9,35,58,'H',3900,'short'],
 ['matcha.mornings','IG','Morning routines and wellness',41000,18000,5.0,70,63,'L',850,'story'],
 ['alpine.athlete','IG','Ski racing and outdoor life',88000,40000,4.2,74,22,'M',1350,'short'],
 ['beauty.on.budget','TT','Cheap beauty finds',140000,98000,5.3,52,77,'M',2100,'short'],
 ['luxe.lena','IG','Luxury beauty and hotels',260000,85000,2.4,46,60,'M',3600,'story'],
 ['acne.diaries','TT','Living with acne, before and after',75000,90000,6.8,39,90,'M',1750,'short'],
 ['geneva.mum','IG','Family life in Geneva',36000,15000,4.0,89,48,'L',650,'story'],
 ['basel.barbara','IG','Over-50 style and beauty',19000,9000,6.6,91,83,'L',450,'tut'],
 ['live.with.leo','TT','Live shopping host',58000,22000,7.5,66,64,'M',1200,'live'],
 ['techy.tom','YT','Gadget reviews',310000,120000,2.9,25,9,'L',3300,'tut'],
 ['yoga.yasmin','IG','Yoga and slow living',67000,24000,4.7,58,57,'L',1050,'story'],
 ['the.serum.snob','TT','Rates serums out of 10',44000,52000,6.1,47,95,'H',1300,'short'],
 ['chef.chloe','IG','Easy recipes',150000,61000,3.1,71,30,'L',1750,'short'],
 ['k.beauty.ch','IG','Korean beauty routines',31000,17000,6.0,64,92,'L',800,'tut'],
 ['party.pauline','TT','Night life and festivals',190000,170000,3.5,57,35,'H',2400,'short'],
 ['zero.waste.zoe','IG','Sustainable living',27000,11000,5.9,76,61,'L',550,'story'],
 ['skin.science.sam','YT','Chemistry of cosmetics',92000,41000,4.9,34,89,'L',1650,'tut'],
 ['bride.to.be.ch','IG','Wedding preparation',24000,10000,5.7,93,70,'L',500,'story'],
 ['shop.live.sofia','TT','Live shopping, beauty',83000,27000,7.9,61,81,'M',1600,'live'],
 ['student.saver','TT','Discounts for students',57000,47000,4.5,87,33,'M',900,'short'],
 ['raw.ruby','TT','Provocative beauty opinions',280000,210000,4.6,33,71,'H',3400,'short'],
 /* 18 Dec 2026, Jan Erik: "almost not possible to catch up after round 3". Eight more creators
    join the market in round 4 (the 12th column), so a brand that lost the auction can hire
    good-value creators later. They are never in the auction. */
 ['nyon.nadia','IG','Skincare for sensitive skin',42000,24000,5.9,80,86,'L',1150,'tut',4],
 ['fribourg.fab','TT','Men\'s skincare in 60 seconds',61000,52000,5.2,74,80,'L',1500,'short',4],
 ['dr.ana.derma','YT','A dermatologist answers questions',88000,36000,5.4,63,92,'L',1700,'tut',4],
 ['lugano.luce','IG','Clean beauty from Ticino',26000,13000,6.3,85,84,'L',600,'story',4],
 ['vaud.vera','TT','Pharmacy finds under CHF 60',53000,47000,5.6,82,78,'M',1300,'short',4],
 ['sion.sophie','IG','Make-up artist in Valais',35000,16000,5.8,88,81,'L',800,'tut',4],
 ['live.lina.ch','TT','Live beauty shopping',47000,19000,7.6,77,83,'M',1100,'live',4],
 ['grey.and.glow','IG','Skincare after 40',31000,14000,6.2,90,87,'L',700,'tut',4]
].map(function(r,i){return {id:'c'+(i+1),h:'@'+r[0],p:r[1],k:r[2],fol:r[3],mv:r[4],er:r[5],ch:r[6],fit:r[7],risk:r[8],fee:r[9],best:r[10],from:r[11]||1};});
/* can creator c be hired in round r? (r unknown = yes) */
BG.available=function(c,r){c=typeof c==='string'?BG.CR[c]:c;return !!c&&(!r||r>=(c.from||1));};
BG.NEWCR_ROUND=4;
BG.CR={};BG.POOL.forEach(function(c){BG.CR[c.id]=c;});
/* how well a creator does each format: 1.15 for the best, 0.9 for the others */
BG.fmtFit=function(c,f){return f===c.best?1.15:0.9;};

/* ---- the news cards ---------------------------------------------------
   eff: dem demand × · b price sensitivity × · v[f] views × · e[f]
   engagement × · c[f] conversion × · eng engagement × for every creator
   post · seo × · cpm × · disc × (effect of a discount code) · u0 + the
   pull of buying no serum or another brand's · check (labels checked) ·
   scandal (one creator, chosen by the screen when the round opens).     */
BG.NEWS=[
 {id:'launch',t:'Launch month: your serum goes on sale in Switzerland',
  txt:'Every brand in the room starts selling the same kind of product this month: a vitamin C face serum of 30 ml. Shops and the online store are open. Nothing unusual happens in the market, so this round shows what your first choices bring on their own.',eff:{}},
 {id:'short',t:'Instagram and TikTok now show more short videos',
  txt:'Both platforms announce that their apps will push short videos (under 60 seconds) to more people who do not follow the account. For this round, a short video reaches about 35 % more people than usual, and a tutorial about 15 % fewer.',eff:{v:{short:1.35,tut:0.85}}},
 {id:'derm',t:'A dermatology study on vitamin C serums goes viral',
  txt:'A study saying that vitamin C serums only work when they are used correctly is shared across social media. People want explanations: tutorials get about 40 % more reactions this round, and about 10 % more people want to buy a serum.',eff:{dem:1.1,e:{tut:1.4}}},
 {id:'scandal',t:'A content creator posts a clip that offends many people',
  txt:'One of the content creators hired by a brand in the room has posted a clip that offends many people (named on the screen). People tag the brand that pays them. The brand that employs this creator decides now: keep posting, pause the creator (0 posts this month), or end the contract. Ending the contract costs nothing this time, because the conduct clause applies. Every other brand: nothing changes for you, except that the scandal gives you the chance to win their customers.',eff:{scandal:true}},
 {id:'recession',t:'Prices rise in Switzerland and households spend less',
  txt:'Inflation and higher rents make households careful. About 15 % fewer people buy a face serum this month, and buyers compare prices more: a price above the usual CHF 49 loses about 40 % more customers than before.',eff:{dem:0.85,b:1.4}},
 {id:'check',t:'The Swiss Fairness Commission checks paid posts this month',
  txt:'The Fairness Commission (the Swiss body that judges complaints about advertising) checks skincare posts. A brand whose creators post without the "Paid partnership" label this month pays a fine of CHF 8,000 and loses 15 points of reputation. Labelled posts are not affected.',eff:{check:true}},
 {id:'blackfriday',t:'Black Friday: the busiest shopping week of the year',
  txt:'About 50 % more people buy a serum this month. They hunt for deals: a discount code works twice as well as usual, and buyers compare prices about 20 % more.',eff:{dem:1.5,disc:2,b:1.2}},
 {id:'aianswers',t:'ChatGPT and Perplexity start quoting skincare reviews and brand pages',
  txt:'More people ask an AI assistant "which vitamin C serum should I buy?" instead of searching on Google. The assistants quote pages they can read: brand pages, reviews and tutorials. This round, every franc you have spent so far on your website and search (the "Website and search" decision) works about 80 % better.',eff:{seo:1.8}},
 {id:'liveshop',t:'TikTok Shop opens live shopping in Switzerland',
  txt:'Viewers can now buy during a live stream without leaving the app. This round, a live stream reaches about 30 % more people and turns about 60 % more viewers into buyers than before.',eff:{v:{live:1.3},c:{live:1.6}}},
 {id:'cpm',t:'Advertising on Instagram and TikTok becomes 50 % more expensive',
  txt:'Many brands buy ads before the holidays, so the price of 1,000 ad views (the CPM, cost per mille) rises from CHF 9 to about CHF 13.50. A paid boost buys about a third fewer views this round.',eff:{cpm:1.5}},
 {id:'copycat',t:'A supermarket chain launches its own vitamin C serum at CHF 19',
  txt:'The serum is sold next to the tills of every branch. Some buyers who would have bought one of your brands now take the cheap one. Every brand in the room loses customers to it this round; a brand people know and trust loses fewer.',eff:{u0:0.35}},
 {id:'christmas',t:'Christmas: people buy skincare as a gift',
  txt:'About 35 % more people buy a serum this month, and gift buyers look less at the price: a price above CHF 49 loses about 15 % fewer customers than usual.',eff:{dem:1.35,b:0.85}},
 {id:'trust',t:'A survey says people trust paid posts less',
  txt:'A survey published in the press says that 6 in 10 Swiss social media users no longer believe paid recommendations. This round, every creator post gets about 20 % fewer reactions, and search and website pages, which people find on their own, work about 20 % better.',eff:{eng:0.8,seo:1.2}},
 {id:'newyear',t:'New Year: people start new routines',
  txt:'January resolutions bring new buyers: about 20 % more people buy a serum, and routines (tutorials) get about 20 % more reactions.',eff:{dem:1.2,e:{tut:1.2}}},
 {id:'quiet',t:'A quiet month',
  txt:'Nothing happens in the market this month. The round shows the effect of your own decisions.',eff:{}}
];
BG.NEWSID={};BG.NEWS.forEach(function(n){BG.NEWSID[n.id]=n;});
BG.DEFAULT_SEQ=['launch','short','derm','scandal','recession','check','blackfriday','aianswers','liveshop','christmas'];

/* ---- the model's constants (all INVENTED, chosen so that no single
   simple strategy wins; the test in _build plays them against each other) */
BG.K={
  demPerTeam:1000,   /* bottles a month the market buys, per team in the game */
  u0:2.3,            /* the pull of "no serum, or another brand's" */
  aw:1.0, awScale:2500, carry:0.45,
  b:1.3,             /* price sensitivity */
  rep:0.025, repBase:65, repDrift:0.12,
  seo:0.45, seoScale:40000, seoKeep:0.85,
  disc:{0:0,10:0.22,20:0.38},
  cpm:9, boostTarget:0.35, boostEr:0.02, boostConv:0.6, boostSat:30000,
  hidden:1.15, fine:8000,
  cap:1200, capCost:24, /* the brand's own lab fills 1,200 bottles a month at CHF 11; above that an outside lab charges CHF 24 (18 Dec 2026) */
  fatigue:0.07, fatMin:0.55,
  hireMark:1.15,     /* a creator hired after the auction costs the asked fee × 1.15 */
  scoreRep:1000      /* the final score: profit + CHF 1,000 per reputation point above 65 */
};

BG.blank=function(){return {aw:0,seo:0,rep:70,cum:0,roster:[]};};

/* default decisions for a team that sent nothing: last round's, else these */
BG.defaultDec=function(st,last){
  var d=last?JSON.parse(JSON.stringify(last)):{price:49,disc:0,label:true,boost:0,seo:0,cr:{}};
  d.hires=[];d.drop={};var cr={};
  (st.roster||[]).forEach(function(r){var o=(d.cr||{})[r.c];cr[r.c]={p:o?o.p:1,f:o?o.f:BG.CR[r.c].best};});
  d.cr=cr;return d;
};

/* clean one team's decisions: numbers in range, only own creators */
BG.clean=function(d,st){
  var K=BG.K,o={};d=d||{};
  o.price=Math.max(BG.PRODUCT.priceMin,Math.min(BG.PRODUCT.priceMax,Math.round(+d.price||49)));
  o.disc=[0,10,20].indexOf(+d.disc)>=0?+d.disc:0;
  o.label=d.label!==false;
  o.boost=Math.max(0,Math.min(40000,Math.round(+d.boost||0)));
  o.seo=Math.max(0,Math.min(20000,Math.round(+d.seo||0)));
  o.cr={};(st.roster||[]).forEach(function(r){var x=(d.cr||{})[r.c]||{};var p=Math.max(0,Math.min(BG.MAXPOSTS,Math.round(+x.p||0)));o.cr[r.c]={p:x.p==null?1:p,f:BG.FMT[x.f]?x.f:BG.CR[r.c].best};});
  o.drop={};Object.keys(d.drop||{}).forEach(function(c){if(d.drop[c]&&o.cr[c])o.drop[c]=true;});
  o.hires=[];(d.hires||[]).forEach(function(h){if(!h||!BG.CR[h.c]||o.cr[h.c]||o.hires.some(function(x){return x.c===h.c;}))return;
    o.hires.push({c:h.c,p:h.p==null?1:Math.max(0,Math.min(BG.MAXPOSTS,Math.round(+h.p||0))),f:BG.FMT[h.f]?h.f:BG.CR[h.c].best});});
  o.hires=o.hires.slice(0,BG.MAXCR);
  return o;
};

/* ---- the auction --------------------------------------------------------
   bids: {sid:{list:[{c, fee}], ts}}. Every bid ≥ the creator's asked fee.
   The highest bid on each creator wins, as long as the team has fewer than
   five; bids are taken from the highest (relative to the asked fee) down,
   ties to the earlier submission. A team pays its own bid per post.     */
BG.auction=function(bids){
  var all=[];Object.keys(bids).forEach(function(sid){var b=bids[sid]||{};(b.list||[]).slice(0,BG.MAXBIDS).forEach(function(x){var c=BG.CR[x.c];if(!c)return;if((c.from||1)>1)return;var fee=Math.round(+x.fee||0);if(fee<c.fee)return;all.push({sid:sid,c:x.c,fee:fee,r:fee/c.fee,ts:b.ts||0});});});
  all.sort(function(a,b){return b.r-a.r||b.fee-a.fee||a.ts-b.ts||(a.sid<b.sid?-1:1);});
  var won={},cnt={},taken={};
  all.forEach(function(x){if(taken[x.c])return;if((cnt[x.sid]||0)>=BG.MAXCR)return;taken[x.c]={sid:x.sid,fee:x.fee};cnt[x.sid]=(cnt[x.sid]||0)+1;(won[x.sid]=won[x.sid]||[]).push({c:x.c,fee:x.fee});});
  /* every bid with its outcome, for the teams' report */
  var out={};all.forEach(function(x){(out[x.sid]=out[x.sid]||[]).push({c:x.c,fee:x.fee,win:!!taken[x.c]&&taken[x.c].sid===x.sid,top:taken[x.c]?taken[x.c].fee:null});});
  return {won:won,taken:taken,bids:out};
};

/* which creator the scandal card hits: a hired creator with a high risk
   mark, not hit before; the one with the most views; else medium risk */
BG.pickScandal=function(sim,used){
  used=used||[];var best=null;
  ['H','M'].some(function(risk){
    Object.keys(sim).forEach(function(sid){(sim[sid].roster||[]).forEach(function(r){var c=BG.CR[r.c];if(c.risk!==risk||used.indexOf(r.c)>=0)return;if(!best||c.mv>BG.CR[best.c].mv)best={c:r.c,sid:sid};});});
    return !!best;});
  return best;
};

function mul(o,k){return (o&&o[k]!=null)?o[k]:1;}

/* ---- one round ----------------------------------------------------------
   sim: {sid: state} before the round (states are copied, never changed)
   decs: {sid: raw decisions or null}; news: a card id; extra: {scandal:c}
   lastDecs: {sid: the decisions used last round} for the defaults
   Returns {sim (after), rep:{sid: report}, market:{...}}                */
BG.round=function(sim,decs,newsId,extra,lastDecs){
  var K=BG.K,N=BG.NEWSID[newsId]||BG.NEWSID.quiet,E=N.eff||{};extra=extra||{};lastDecs=lastDecs||{};
  BG.norm(sim);var sids=Object.keys(sim).sort(),after={},rep={};
  /* 1. roster changes, in order of submission: drops first, then hires */
  var claimed={};sids.forEach(function(s){(sim[s].roster||[]).forEach(function(r){claimed[r.c]=s;});});
  var order=sids.slice().sort(function(a,b){return ((decs[a]||{}).ts||9e15)-((decs[b]||{}).ts||9e15);});
  var D={};
  sids.forEach(function(s){
    var st=JSON.parse(JSON.stringify(sim[s])),raw=decs[s],sent=!!raw;
    var d=BG.clean(raw||BG.defaultDec(st,lastDecs[s]),st);d.sent=sent;
    after[s]=st;D[s]=d;
  });
  var notes={};sids.forEach(function(s){notes[s]=[];});
  var term={};
  sids.forEach(function(s){var st=after[s],d=D[s];term[s]=0;
    Object.keys(d.drop).forEach(function(c){
      var r=st.roster.filter(function(x){return x.c===c;})[0];if(!r)return;
      var free=E.scandal&&extra.scandal===c;
      if(!free){term[s]+=r.fee;}
      st.roster=st.roster.filter(function(x){return x.c!==c;});delete d.cr[c];delete claimed[c];
      st.dropped=(st.dropped||[]).concat([c]);
      notes[s].push('You ended the contract with '+BG.CR[c].h+(free?' under the conduct clause (no cost).':': the notice costs one post fee, CHF '+fmt(r.fee)+'.'));
    });});
  order.forEach(function(s){var st=after[s],d=D[s];(d.hires||[]).forEach(function(hh){
    var c=BG.CR[hh.c];
    if(!BG.available(c,extra.r)){notes[s].push(c.h+' joins the market only in round '+c.from+', so this hire did not happen.');return;}
    if(claimed[hh.c]){notes[s].push(c.h+' was not free (another brand hired them first), so this hire did not happen.');return;}
    if(st.roster.length>=BG.MAXCR){notes[s].push('You already had five content creators, so '+c.h+' was not hired.');return;}
    var fee=Math.round(c.fee*K.hireMark/10)*10;
    st.roster.push({c:hh.c,fee:fee,h:[]});claimed[hh.c]=s;
    d.cr[hh.c]={p:hh.p,f:hh.f};
    notes[s].push('You hired '+c.h+' at CHF '+fmt(fee)+' a post (the fee the creator asks + 15 %).');
  });});
  /* 2. attention each brand earns */
  var cpm=K.cpm*mul(E,'cpm'),U={},A={};
  sids.forEach(function(s){
    var st=after[s],d=D[s],crs=[],fees=0,ae=0,posts=0,tutPosts=0,lowFit=0,hiddenPen=0;
    st.roster.forEach(function(r){
      var c=BG.CR[r.c],x=d.cr[r.c]||{p:0,f:c.best},f=BG.FMT[x.f],p=x.p;
      var h=r.h||[],prev=(h[h.length-1]||0)+(h[h.length-2]||0);
      var fat=Math.max(K.fatMin,1-K.fatigue*prev);
      var views=0,eng=0,act=0;
      if(p>0){
        views=c.mv*Math.pow(p,0.85)*f.v*BG.fmtFit(c,f.id)*mul(E.v,f.id)*fat;
        var tv=views*c.ch/100*c.fit/100;
        var em=c.er/100*f.e*mul(E.e,f.id)*mul(E,'eng')*(d.label?1:K.hidden);
        if(E.scandal&&extra.scandal===r.c)em*=0.4;
        eng=tv*em;act=eng*f.c*mul(E.c,f.id);
        posts+=p;if(f.id==='tut')tutPosts+=p;if(c.fit<40)lowFit+=1;
      }
      var cost=Math.round(p*r.fee*f.fee);fees+=cost;ae+=act;
      crs.push({c:r.c,p:p,f:f.id,fee:r.fee,cost:cost,views:Math.round(views),fat:Math.round(fat*100),eng:Math.round(eng),act:Math.round(act)});
      r.h=h.concat([p]);
    });
    var bImp=d.boost>0?d.boost/cpm*1000/(1+d.boost/K.boostSat):0;
    var bAct=bImp*K.boostTarget*K.boostEr*K.boostConv*mul(E,'eng');
    st.aw=K.carry*st.aw+ae+bAct;
    st.seo=K.seoKeep*st.seo+d.seo;
    var seoT=K.seo*(1-Math.exp(-st.seo/K.seoScale))*mul(E,'seo');
    var b=K.b*mul(E,'b');
    var u=K.aw*Math.log(1+st.aw/K.awScale)+seoT-b*(d.price/BG.PRODUCT.ref-1)+K.rep*(st.rep-70)+(K.disc[d.disc]||0)*mul(E,'disc');
    U[s]=u;
    A[s]={crs:crs,fees:fees,ae:ae,bImp:Math.round(bImp),bAct:Math.round(bAct),posts:posts,tutPosts:tutPosts,lowFit:lowFit,seoT:seoT,u:u};
  });
  /* 3. the market: each buyer picks one brand, or none (logit) */
  var n=sids.length,dem=Math.round(K.demPerTeam*n*mul(E,'dem'));
  var u0=K.u0+(E.u0||0),den=Math.exp(u0);sids.forEach(function(s){den+=Math.exp(U[s]);});
  var totalSales=0;
  sids.forEach(function(s){
    var st=after[s],d=D[s],a=A[s],share=Math.exp(U[s])/den,sales=Math.round(dem*share);totalSales+=sales;
    var unit=d.price*(1-d.disc/100),revenue=Math.round(sales*unit),over=Math.max(0,sales-K.cap),cogs=(sales-over)*BG.PRODUCT.cost+over*K.capCost;
    var fine=0,r0=st.rep,dr=K.repDrift*(K.repBase-st.rep),why=[];
    if(!d.label&&a.posts>0){if(E.check){fine=K.fine;dr-=15;why.push(['Posts without the "Paid partnership" label during the check: fine and −15',-15]);}else{dr-=2;why.push(['Posts without the "Paid partnership" label: −2',-2]);}}
    if(d.disc===20){dr-=2;why.push(['A 20 % discount code (people wait for discounts): −2',-2]);}else if(d.disc===10){dr-=0.5;why.push(['A 10 % discount code: −0.5',-0.5]);}
    if(a.posts>0&&a.tutPosts/a.posts>=0.3){dr+=1.5;why.push(['At least 30 % of the posts are tutorials (people learn something): +1.5',1.5]);}
    if(a.lowFit>0){dr-=a.lowFit;why.push(['Creators whose audience barely buys skincare (under 40 %) posted: −'+a.lowFit,-a.lowFit]);}
    if(d.price>=69){dr+=0.5;why.push(['A premium price (CHF 69 or more) signals quality: +0.5',0.5]);}
    if(E.scandal&&extra.scandal){var mine=(sim[s].roster||[]).some(function(r){return r.c===extra.scandal;});
      if(mine){var x=d.cr[extra.scandal];
        if(d.drop[extra.scandal]||!x){dr-=1;why.push(['You ended the contract with the creator of the scandal: −1',-1]);}
        else if(x.p>0){dr-=12;why.push(['You kept posting with the creator of the scandal: −12',-12]);}
        else{dr-=4;why.push(['You paused the creator of the scandal but kept the contract: −4',-4]);}}}
    st.rep=Math.max(0,Math.min(100,Math.round((st.rep+dr)*10)/10));
    var mkt=a.fees+d.boost+d.seo+term[s]+fine;
    var profit=revenue-cogs-mkt;st.cum+=profit;st.last=profit;
    rep[s]={sent:d.sent,dec:d,crs:a.crs,boostViews:a.bImp,boostAct:a.bAct,aw:Math.round(st.aw),seoStock:Math.round(st.seo),seoPull:Math.round(a.seoT*100)/100,
      share:Math.round(share*1000)/10,sales:sales,price:d.price,unit:Math.round(unit*100)/100,revenue:revenue,cogs:cogs,over:over,fees:a.fees,boost:d.boost,seo:d.seo,term:term[s],fine:fine,mkt:mkt,profit:profit,cum:st.cum,
      rep0:r0,rep:st.rep,repWhy:why,notes:notes[s],score:BG.score(st)};
  });
  return {sim:after,rep:rep,market:{news:N.id,demand:dem,sold:totalSales,none:Math.round(dem*Math.exp(u0)/den),teams:n,scandal:extra.scandal||null}};
};

/* Firebase drops empty arrays and objects: put them back after a read */
BG.norm=function(sim){Object.keys(sim||{}).forEach(function(s){var st=sim[s];st.roster=st.roster||[];st.roster.forEach(function(r){r.h=r.h||[];});['aw','seo','cum'].forEach(function(k){st[k]=st[k]||0;});if(st.rep==null)st.rep=70;});return sim;};

BG.score=function(st){return Math.round(st.cum+BG.K.scoreRep*(st.rep-BG.K.repBase));};

function fmt(n){return Math.round(n).toLocaleString('en-US').replace(/,/g,'’');}
BG.fmt=fmt;

if(typeof module!=='undefined'&&module.exports)module.exports=BG;else root.BG=BG;
})(this);
