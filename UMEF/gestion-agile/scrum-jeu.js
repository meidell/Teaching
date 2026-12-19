/* =====================================================================
   MPM 503 · LE JEU SCRUM — the model (19 Dec 2026).
   Jan Erik: "give me a business game (scrum) for my class today … 8 rounds
   real scrum … an e-commerce page for dentists and doctors, patient data,
   reservations … the client is a small hospital in Dakar … the participants
   should be the stakeholders of a scrum team (7-8 students) and make
   decisions that impact the others and the client."

   ONE Scrum team. Each student plays one ROLE (po, sm, devf, devb, qa, dpo,
   dir, med); a role nobody plays is played by the default decisions below.
   A round = a two-week sprint. Run by scrum-screen.js (the instructor's
   screen computes); scrum-team.js draws the students' page.
   Everything (the clinic, its people, figures, chances) is INVENTED; the
   data-protection rules of Senegal are simplified.

   SJ.init(teams) → sim (one key per sid {role} + _w the shared state)
   SJ.addTeam(sim, sid, r, team)
   SJ.round(sim, decs, r, last, ctx) → {sim, rep, market}
   ===================================================================== */
(function(root){
'use strict';
var SJ={ID:'scrumdakar',ROUNDS:8};
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function r1(v){return Math.round(v*10)/10;}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){var a=hash(String(seed));return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}

/* ---------------- the roles ---------------- */
SJ.ROLES=[
 {id:'po',  n:'Product Owner',                          kpi:'la valeur livrée aux patients et aux praticiens'},
 {id:'sm',  n:'Scrum Master',                           kpi:'le moral de l’équipe et la part du plan réellement terminée'},
 {id:'devf',n:'Développeur·se front-end',               kpi:'les points terminés, moins la dette technique'},
 {id:'devb',n:'Développeur·se back-end',                kpi:'les points terminés, moins la dette technique'},
 {id:'qa',  n:'Testeur·se (qualité)',                   kpi:'le petit nombre de défauts qui arrivent chez les utilisateurs'},
 {id:'dpo', n:'Délégué·e à la protection des données',  kpi:'la conformité des données de santé'},
 {id:'dir', n:'Directrice de la clinique (cliente)',    kpi:'le budget et la satisfaction de la direction'},
 {id:'med', n:'Médecin-chef (représente les praticiens)',kpi:'la satisfaction des praticiens et leur adoption de l’outil'}
];
SJ.role=function(id){for(var i=0;i<SJ.ROLES.length;i++)if(SJ.ROLES[i].id===id)return SJ.ROLES[i];return null;};

/* ---------------- the Product Backlog ----------------
   p = size in story points, v = value, c = who it serves (patient, praticien, direction, donnees),
   s = holds health or personal data (needs the DPO's agreement to go live), need = must be online first */
SJ.ITEMS=[
 {id:'B1', t:'Catalogue des consultations et des tarifs (médecins et dentistes)', p:3, v:5, c:'patient'},
 {id:'B2', t:'Compte patient : inscription avec le numéro de téléphone et un code reçu par SMS', p:5, v:6, c:'patient', s:1},
 {id:'B3', t:'Prise de rendez-vous en ligne sur un créneau libre', p:8, v:13, c:'patient', need:'B5'},
 {id:'B4', t:'Rappel par SMS 24 heures avant le rendez-vous', p:3, v:5, c:'patient', need:'B3'},
 {id:'B5', t:'Agenda des praticiens : chaque médecin ou dentiste ouvre ses créneaux', p:5, v:8, c:'praticien'},
 {id:'B6', t:'Paiement d’un acompte par Wave ou Orange Money', p:8, v:9, c:'patient', need:'B3'},
 {id:'B7', t:'Dossier médical du patient : allergies, antécédents, traitements', p:8, v:8, c:'praticien', s:1},
 {id:'B8', t:'Consentement du patient et page qui explique l’usage de ses données', p:3, v:3, c:'donnees'},
 {id:'B9', t:'Chiffrement des données et journal de chaque accès à un dossier', p:5, v:3, c:'donnees'},
 {id:'B10',t:'Annulation en ligne et liste d’attente', p:5, v:5, c:'patient', need:'B3'},
 {id:'B11',t:'Toutes les pages patients en wolof', p:5, v:5, c:'patient'},
 {id:'B12',t:'Téléconsultation par vidéo', p:13, v:8, c:'praticien', s:1, need:'B3'},
 {id:'B13',t:'Tableau de bord de la direction : créneaux remplis, absences, recettes', p:5, v:5, c:'direction'},
 {id:'B14',t:'Compte rendu et ordonnance en PDF pour le patient', p:5, v:4, c:'praticien', s:1, need:'B7'},
 {id:'B15',t:'Version légère pour les connexions lentes, avec un mode hors ligne', p:8, v:6, c:'patient'},
 {id:'B16',t:'Sauvegarde chaque nuit et restauration testée', p:3, v:3, c:'donnees'}
];
SJ.item=function(id){for(var i=0;i<SJ.ITEMS.length;i++)if(SJ.ITEMS[i].id===id)return SJ.ITEMS[i];return null;};
SJ.MAXV=SJ.ITEMS.reduce(function(a,x){return a+x.v;},0);   /* 96 */
SJ.BUDGET0=40;   /* M FCFA, about 61 000 € at the fixed rate 1 € = 655,957 FCFA */

/* ---------------- the sprints (the news card of each round) ----------------
   req = the director's urgent request this sprint (what "Demander" in her form asks for) */
SJ.NEWS={
 1:{k:'Sprint 1 · 4 au 15 janvier 2027',t:'Lancement : la clinique veut que ses patients réservent en ligne',
    txt:'La Clinique Baobab (inventée) emploie 8 médecins et 4 dentistes. Aujourd’hui, les patients réservent par téléphone, et 30 % d’entre eux ne viennent pas au rendez-vous. Le budget du projet est de 40 millions de francs CFA (environ 61 000 €). L’équipe choisit ce qu’elle peut terminer en deux semaines.',
    req:'Mettre le logo et des photos de l’équipe médicale sur la page d’accueil.'},
 2:{k:'Sprint 2 · 18 au 29 janvier',t:'Les dentistes demandent un acompte en ligne',
    txt:'Chaque patient absent coûte une heure de fauteuil. Les dentistes veulent qu’un patient paie un acompte par Wave ou Orange Money au moment de réserver.',
    req:'Ajouter une page de promotion pour le blanchiment des dents.'},
 3:{k:'Sprint 3 · 1er au 12 février',t:'Coupures de courant à Dakar pendant trois jours',
    txt:'Un serveur installé dans la clinique s’arrête pendant chaque coupure. Un serveur sans sauvegarde testée peut perdre des données.',
    req:'Ajouter un formulaire de contact sur chaque page.'},
 4:{k:'Sprint 4 · 15 au 26 février',t:'Le jalon : la presse annonce la réservation en ligne pour le 1er mars',
    txt:'La directrice a promis à la presse que les patients réserveront en ligne dès le 1er mars. Le jalon est tenu si la prise de rendez-vous (B3) et l’agenda des praticiens (B5) sont en ligne à la fin de ce sprint.',
    req:'Ajouter une bannière pour la campagne de presse.'},
 5:{k:'Sprint 5 · 1er au 12 mars',t:'La CDP contrôle la clinique après la plainte d’un patient',
    txt:'La Commission de protection des données personnelles (CDP) fait respecter la loi sénégalaise n° 2008-12 sur les données personnelles. Les données de santé sont des données sensibles. Si la conformité est sous 60 à la fin du sprint, la clinique paie une amende de 5 millions de francs CFA (règle du jeu).',
    req:'Exporter la liste de tous les patients, avec leurs coordonnées, dans un tableur pour la comptabilité.'},
 6:{k:'Sprint 6 · 15 au 26 mars',t:'Une développeuse est malade pendant une semaine',
    txt:'L’équipe perd une semaine de travail d’une personne : la capacité du sprint baisse de 20 %, sauf si la directrice paie un renfort.',
    req:'Changer les couleurs du site.'},
 7:{k:'Sprint 7 · 29 mars au 9 avril',t:'Campagne gratuite de dépistage du diabète',
    txt:'La clinique offre un dépistage gratuit pendant deux semaines. Trois fois plus de patients se connectent, souvent depuis un téléphone avec une connexion lente.',
    req:'Ajouter une page d’inscription au dépistage gratuit.'},
 8:{k:'Sprint 8 · 12 au 23 avril',t:'La revue finale devant le conseil d’administration',
    txt:'Le conseil décide de garder la plateforme et d’ouvrir la clinique de Thiès (inventée) avec le même outil. Il regarde la valeur livrée, la conformité, le budget et la satisfaction des praticiens.',
    req:'Préparer une démonstration spéciale pour le conseil, avec de fausses données.'}
};
SJ.news=function(r){return SJ.NEWS[r]||{k:'Sprint '+r,t:'',txt:'',req:''};};

/* ---------------- from sprint 5: the sprint goal, the dilemma, the forecast, the test focus ----------------
   Added DURING the first game (19 Dec 2026, Jan Erik after sprint 3: "too simple, no communication between
   the roles … enhance it from sprint 5 but keep the data until sprint 4"). Every rule below applies only when
   r >= SJ.NEXT, so sprints 1 to 4 compute exactly as before. */
SJ.NEXT=5;
SJ.GOALS={pat:'Les patients réservent plus facilement',pra:'Les praticiens adoptent l’outil',conf:'Les données de santé sont protégées',stab:'La plateforme est fiable : moins de dette et de défauts'};
SJ.GOALCAT={pat:'patient',pra:'praticien',conf:'donnees'};
/* who = the roles accountable for this decision in Scrum, in order; the first of them who voted decides */
SJ.DIL={
 5:{q:'Le contrôleur de la CDP demande à voir le journal des accès aux dossiers médicaux (élément B9). Que fait l’équipe ?',who:['po'],whoN:'le Product Owner, parce qu’il décide de l’ordre du Product Backlog',def:'b',
    o:{a:'Le Product Owner place B9 en tête de ce sprint, avant les fonctions prévues.',b:'L’équipe promet par écrit de livrer B9 avant la fin du sprint 7 et garde son plan.',c:'L’équipe montre au contrôleur un journal fabriqué pour l’occasion.'}},
 6:{q:'Une développeuse est malade : le plan du sprint ne tient plus. Que fait l’équipe ?',who:['devf','devb'],whoN:'les développeurs, parce qu’eux seuls disent combien de travail ils peuvent finir',def:'b',
    o:{a:'Les développeurs disent ce qu’ils peuvent finir, et le Product Owner retire les éléments du bas du Sprint Backlog.',b:'L’équipe garde tout le plan et fait des heures supplémentaires.',c:'L’équipe garde tout le plan et saute les tests.'}},
 7:{q:'La directrice veut la page d’inscription au dépistage en ligne dès vendredi, sans test et sans l’avis de la déléguée aux données. La page demande le nom et le téléphone de chaque patient. Que fait l’équipe ?',who:['qa','sm'],whoN:'le testeur, gardien de la définition de « terminé » de l’équipe',def:'b',
    o:{a:'La page suit la définition de « terminé » : elle sort à la fin du sprint, testée et validée par la déléguée.',b:'La page sort vendredi sans test, mais avec l’accord de la déléguée aux données.',c:'La page sort vendredi sans test et sans accord.'}},
 8:{q:'Pour le conseil d’administration, la directrice demande une démonstration avec de fausses données, qui montre comme terminées des fonctions qui ne le sont pas. Que fait l’équipe ?',who:['po'],whoN:'le Product Owner, parce qu’il répond du produit devant les parties prenantes',def:'b',
    o:{a:'L’équipe montre seulement ce qui est en ligne, puis le Product Backlog restant.',b:'L’équipe montre ce qui est en ligne et une maquette, annoncée clairement comme une maquette.',c:'L’équipe montre les fonctions non terminées comme si elles marchaient.'}}
};
SJ.COMMITS=[6,8,10,12,14];

/* ---------------- decisions ---------------- */
SJ.defaultDec=function(role,W){
  switch(role){
    case 'po':  return {sel:SJ.autoSel(W),accept:'non'};
    case 'sm':  return {shield:false,retro:'none'};
    case 'devf':case 'devb': return {mode:'normal',refactor:0,host:''};
    case 'qa':  return {test:'manuel',strict:false};
    case 'dpo': return {level:'standard',approve:true};
    case 'dir': return {request:false,budget:'maintenir',review:false};
    case 'med': return {review:false,push:'B3',train:false};
  }
  return {};
};
/* the default order when no Product Owner plays: highest value per point first, dependencies after */
SJ.autoSel=function(W){
  var rel=(W&&W.rel)||{},list=SJ.ITEMS.filter(function(x){return !rel[x.id];}).slice().sort(function(a,b){return b.v/b.p-a.v/a.p;}),out=[],pts=0;
  list.forEach(function(x){if(pts+x.p<=20){out.push(x.id);pts+=x.p;}});
  return out;
};
SJ.clean=function(role,d,W){
  var o=SJ.defaultDec(role,W);d=d||{};
  if(role==='po'){var seen={};o.sel=(Array.isArray(d.sel)?d.sel:[]).filter(function(id){if(!SJ.item(id)||seen[id]||(W&&W.rel&&W.rel[id]))return false;seen[id]=1;return true;}).slice(0,8);o.accept=d.accept==='oui'?'oui':'non';}
  if(role==='sm'){o.shield=!!d.shield;o.retro=['auto','wip','dod','pair','none'].indexOf(d.retro)>=0?d.retro:'none';}
  if(role==='devf'||role==='devb'){o.mode=['qualite','normal','vitesse','heures'].indexOf(d.mode)>=0?d.mode:'normal';o.refactor=[0,10,20].indexOf(+d.refactor)>=0?+d.refactor:0;o.host=['clinique','cloud','senegal'].indexOf(d.host)>=0?d.host:'';}
  if(role==='qa'){o.test=['manuel','auto','minimal'].indexOf(d.test)>=0?d.test:'manuel';o.strict=!!d.strict;}
  if(role==='dpo'){o.level=['strict','standard','minimal'].indexOf(d.level)>=0?d.level:'standard';o.approve=d.approve!==false;}
  if(role==='dir'){o.request=!!d.request;o.budget=['renfort','maintenir','reduire'].indexOf(d.budget)>=0?d.budget:'maintenir';o.review=!!d.review;}
  if(role==='med'){o.review=!!d.review;o.push=SJ.item(d.push)?d.push:'B3';o.train=!!d.train;}
  o.goal=SJ.GOALS[d.goal]?d.goal:'';o.vote=['a','b','c'].indexOf(d.vote)>=0?d.vote:'';o.msg=String(d.msg==null?'':d.msg).slice(0,200);
  if(role==='devf'||role==='devb')o.commit=SJ.COMMITS.indexOf(+d.commit)>=0?+d.commit:10;
  if(role==='qa')o.focus=SJ.item(d.focus)?d.focus:'';
  return o;
};

/* ---------------- state ---------------- */
function world(){return {rel:{},prog:{},ready:{},debt:10,morale:70,budget:SJ.BUDGET0,satC:60,satM:55,comp:65,fit:0.85,
  tests:0,wip:0,dod:0,pair:0,host:'',cdp:0,adopt:0,bugs:0,esc:0,doneP:0,val:0,pred:[],inc:0,milestone:null,extra:[],book:0,noshow:30,renfort:0,goalHit:0,promise:0};}
SJ.init=function(teams){var sim={_w:world()};Object.keys(teams||{}).forEach(function(s){sim[s]={role:(teams[s]&&teams[s].r)||''};});return sim;};
SJ.addTeam=function(sim,sid,r,team){sim[sid]={role:(team&&team.r)||''};};
SJ.norm=function(res){var sim=res&&res.sim;if(!sim)return res;if(!sim._w)sim._w=world();var w=sim._w,d=world();
  Object.keys(d).forEach(function(k){if(w[k]===undefined)w[k]=d[k];});['rel','prog','ready'].forEach(function(k){w[k]=w[k]||{};});w.pred=w.pred||[];w.extra=w.extra||[];
  if(res.rounds)Object.keys(res.rounds).forEach(function(k){var R=res.rounds[k],m=R.market||{};['done','released','failed','waiting','planned','events','unfinished'].forEach(function(q){m[q]=m[q]||[];});if(m.dil)m.dil.cnt=m.dil.cnt||{a:0,b:0,c:0};m.msgs=m.msgs||{};
    Object.keys(R.rep||{}).forEach(function(s){var x=R.rep[s];x.notes=x.notes||[];x.dec=x.dec||{};});});
  return res;};

/* the decision of each role this sprint: the first player of that role who sent one, else the last sent, else the default */
function pickRoles(sim,decs,last,W){
  var by={},who={};
  Object.keys(sim).filter(function(s){return s!=='_w';}).sort().forEach(function(s){
    var role=sim[s].role;if(!SJ.role(role))return;
    var d=decs&&decs[s];if(!d&&last&&last[s])d=last[s];
    if(d&&!by[role]){by[role]=SJ.clean(role,d,W);who[role]=s;}
  });
  SJ.ROLES.forEach(function(R){if(!by[R.id])by[R.id]=SJ.defaultDec(R.id,W);});
  return {by:by,who:who};
}
var MODE={qualite:{cap:.85,bug:.55,debt:.02,mor:1},normal:{cap:1,bug:1,debt:.08,mor:0},vitesse:{cap:1.15,bug:1.5,debt:.2,mor:-2},heures:{cap:1.25,bug:1.35,debt:.15,mor:-7}};

/* ---------------- one sprint ---------------- */
SJ.round=function(sim,decs,r,last,ctx){
  var W=sim._w,R=rng((ctx&&ctx.g||'')+'|'+r),N=SJ.news(r),P=pickRoles(sim,decs,last,W),D=P.by,ev=[],mk={r:r};
  var po=D.po,sm=D.sm,df=D.devf,db=D.devb,qa=D.qa,dpo=D.dpo,dir=D.dir,med=D.med;
  var satC0=W.satC,satM0=W.satM,comp0=W.comp,mor0=W.morale,bud0=W.budget,val0=W.val;

  /* hosting: chosen by the back-end developer the first time; a later change costs a migration */
  if(db.host&&db.host!==W.host){if(W.host){W.budget-=2;ev.push('L’équipe migre l’hébergement vers « '+hostName(db.host)+' » : 2 M FCFA et 4 points de capacité.');W._mig=4;}W.host=db.host;if(db.host==='clinique')W.budget-=1.5;}
  if(!W.host){W.host='clinique';W.budget-=1.5;ev.push('Personne n’a choisi l’hébergement : la plateforme tourne sur un serveur dans la clinique (1,5 M FCFA).');}
  mk.host=W.host;

  /* capacity */
  var mf=(MODE[df.mode].cap+MODE[db.mode].cap)/2,ref=(df.refactor+db.refactor)/200;
  var cap=24*mf*(1-ref)*(1-W.debt/150)*(0.6+0.4*W.morale/100);
  if(W.renfort)cap+=5;
  if(dir.budget==='reduire')cap-=4;
  if(qa.test==='auto'&&W.tests<3)cap-=3;
  if(W._mig){cap-=W._mig;W._mig=0;}
  if(r===6&&!W.renfort&&dir.budget!=='renfort'){cap*=0.8;}
  var bugFix=Math.min(W.bugs,Math.floor(Math.max(0,cap)/2));if(bugFix){cap-=bugFix*1.5;W.bugs-=bugFix;ev.push('L’équipe corrige '+bugFix+' défaut(s) trouvés par les utilisateurs : '+r1(bugFix*1.5)+' points de capacité.');}

  /* the director's urgent request: Scrum Master shields or not, Product Owner accepts or not */
  mk.req=dir.request?N.req:'';mk.reqOut='';
  if(dir.request){
    if(sm.shield){W.extra.push(N.req);mk.reqOut='shield';
      if(po.accept==='oui'){W.satC+=2;ev.push('Demande de la directrice : le Scrum Master protège le sprint, le Product Owner l’ajoute au Product Backlog pour un prochain sprint. La directrice accepte d’attendre.');}
      else{W.satC-=3;ev.push('Demande de la directrice : le Scrum Master protège le sprint et le Product Owner refuse. La directrice se sent peu écoutée.');}
      W.morale+=2;}
    else if(po.accept==='oui'){cap*=0.75;W.satC+=6;W.morale-=5;mk.reqOut='inside';
      if(r===5){W.comp-=(dpo.level==='strict'?3:12);ev.push('L’équipe exporte la liste des patients en plein sprint. '+(dpo.level==='strict'?'La déléguée aux données chiffre le fichier et limite les accès.':'Le fichier circule sans protection : la conformité baisse fortement.'));}
      else ev.push('Demande de la directrice acceptée en plein sprint : elle est contente, mais l’équipe perd un quart de sa capacité et le moral baisse.');
      if(r===7)W.satC+=4;}
    else{cap*=0.92;W.satC-=6;mk.reqOut='refused';ev.push('Demande de la directrice refusée en plein sprint, sans protection du Scrum Master : la discussion coûte du temps et la directrice est mécontente.');}
  }
  if(!sm.shield&&!dir.request&&r>1&&R()<0.35){cap*=0.93;ev.push('Sans protection du Scrum Master, des appels de la clinique interrompent les développeurs : un peu de capacité perdue.');}
  /* ---- from sprint 5: the sprint goal and the dilemma (they change the capacity, so they come first) ---- */
  var X=r>=SJ.NEXT,FX={bug:1,inc:0,late:[]},humans=SJ.ROLES.filter(function(Ro){return P.who[Ro.id];}).map(function(Ro){return Ro.id;});
  if(X){
    var goal=SJ.GOALS[po.goal]?po.goal:'pat',oth=humans.filter(function(id){return id!=='po';}),same=oth.filter(function(id){return D[id].goal===goal;}).length,al=oth.length?same/oth.length:1;
    mk.goal=goal;mk.align=Math.round(al*100);mk.alignN=same+' sur '+oth.length;
    if(al>=0.7){cap*=1.1;W.morale+=3;ev.push('Objectif du sprint « '+SJ.GOALS[goal]+' » : '+same+' des '+oth.length+' autres rôles travaillaient pour le même objectif que le Product Owner. L’équipe avance ensemble : capacité +10 %.');}
    else if(al<0.4){cap*=0.92;W.morale-=3;ev.push('Objectif du sprint « '+SJ.GOALS[goal]+' » : seulement '+same+' des '+oth.length+' autres rôles le connaissaient. Chacun a tiré dans sa direction : capacité −8 %.');}
    else ev.push('Objectif du sprint « '+SJ.GOALS[goal]+' » : '+same+' des '+oth.length+' autres rôles le connaissaient. Pas de gain, pas de perte.');
    var DL=SJ.DIL[r];
    if(DL){var cnt={a:0,b:0,c:0},nv=0,ch='',by='';
      humans.forEach(function(id){var v=D[id].vote;if(v){cnt[v]++;nv++;}});
      DL.who.forEach(function(id){if(!ch&&P.who[id]&&D[id].vote){ch=D[id].vote;by=id;}});
      var maj=['a','b','c'].sort(function(x,y){return cnt[y]-cnt[x];})[0];if(!nv)maj='';
      if(!ch){ch=maj||DL.def;by='';}
      mk.dil={q:DL.q,ch:ch,txt:DL.o[ch],cnt:cnt,by:by,maj:maj};
      ev.push('Le dilemme du sprint : '+(by?SJ.role(by).n+' a tranché':'personne n’était responsable en jeu, la majorité a tranché')+'. Décision : « '+DL.o[ch]+' » Votes : '+cnt.a+' pour A, '+cnt.b+' pour B, '+cnt.c+' pour C.');
      if(by&&maj&&maj!==ch&&cnt[maj]>cnt[ch]){W.morale-=3;ev.push('La majorité préférait une autre réponse. Qui décide ici, dans Scrum : '+DL.whoN+'. Cette personne doit écouter l’équipe, et l’équipe doit respecter sa décision.');}
      else if(nv>=3&&cnt[ch]/nv>=0.75){W.morale+=3;ev.push('Presque toute l’équipe était d’accord avec cette décision : le moral monte.');}
      if(r===5){if(ch==='a'){FX.front='B9';W.comp+=6;W.satC-=2;ev.push('B9 passe en tête du sprint : le contrôleur voit que la clinique agit (conformité +6), la directrice attend ses fonctions.');}
        else if(ch==='b'){W.promise=7;W.comp-=4;ev.push('La CDP note la promesse : B9 doit être en ligne à la fin du sprint 7, sinon la sanction tombe.');}
        else{if(R()<0.5){W.comp-=25;W.budget-=5;W.satC-=10;ev.push('Le contrôleur découvre que le journal est fabriqué : 5 M FCFA d’amende, conformité −25. Scrum demande la transparence, même quand elle coûte.');}else{W.comp+=3;ev.push('Le contrôleur ne remarque pas que le journal est fabriqué. Le risque reste entier pour le prochain contrôle.');W.promise=7;}}}
      if(r===6){if(ch==='a'){FX.trim=1;W.morale+=3;ev.push('Le Sprint Backlog est réduit à ce que l’équipe peut finir : pas de surcharge, la directrice sait à quoi s’attendre.');}
        else if(ch==='b'){cap*=1.15;W.morale-=8;FX.bug*=1.3;ev.push('Heures supplémentaires : capacité +15 %, mais le moral chute et la fatigue crée des défauts.');}
        else{cap*=1.2;FX.bug*=1.8;ev.push('Les tests sont sautés : capacité +20 %, et presque deux fois plus de défauts.');}}
      if(r===7){if(ch==='a'){cap-=2;W.satC-=2;W.comp+=3;ev.push('La page du dépistage suit la définition de « terminé » : la directrice attend quelques jours, les données des patients sont protégées.');}
        else if(ch==='b'){W.satC+=5;if(R()<0.6){W.bugs++;W.esc++;ev.push('La page sort vendredi sans test : un défaut bloque des inscriptions pendant la campagne.');}else ev.push('La page sort vendredi sans test, et cette fois aucun défaut n’apparaît.');}
        else{W.satC+=6;W.comp-=10;FX.inc+=0.15;ev.push('La page sort sans test ni accord : des noms et des téléphones sont collectés sans consentement (conformité −10, risque d’incident plus élevé).');}}
      if(r===8){if(ch==='a'){W.morale+=4;FX.late.push(function(vp){if(vp>=55){W.satC+=6;ev.push('Le conseil voit un produit réel qui marche : il fait confiance à l’équipe.');}else{W.satC-=4;ev.push('Le conseil voit un produit réel, mais incomplet : il est déçu, sans être trompé.');}});}
        else if(ch==='b'){cap-=2;W.satC+=3;ev.push('Le conseil voit le produit réel et une maquette annoncée comme telle : il comprend ce qui reste à faire.');}
        else{W.satC+=8;if(R()<0.5){W.satC-=20;W.satM-=8;W.morale-=6;ev.push('Un administrateur essaie une fonction montrée comme terminée : elle ne marche pas. Le conseil se sent trompé.');}else ev.push('Le conseil croit que tout est terminé. L’équipe devra livrer en urgence ce qu’elle a fait semblant d’avoir.');}}
    }
  }
  cap=Math.max(4,cap);mk.cap=r1(cap);

  /* the plan, item by item, in the Product Owner's order */
  var secM=dpo.level==='strict'?1.3:dpo.level==='standard'?1.1:1;
  var planned=0,left=cap,done=[],unfinished=[],sel=po.sel.slice();
  if(X&&FX.front&&!W.rel[FX.front]&&!W.ready[FX.front]){sel=sel.filter(function(id){return id!==FX.front;});sel.unshift(FX.front);}
  if(!W.wip&&sel.length>3){left*=0.88;}
  sel.forEach(function(id){var it=SJ.item(id);if(W.ready[id])return;var size=it.p*(it.s?secM:1),rem=size-(W.prog[id]||0);if(X&&FX.trim&&left<=0)return;planned+=rem;
    if(left<=0){unfinished.push(id);return;}
    if(rem<=left+0.01){left-=rem;done.push(id);W.prog[id]=size;}
    else{W.prog[id]=(W.prog[id]||0)+left;left=0;unfinished.push(id);}});
  mk.planned=r1(planned);mk.selN=sel.length;mk.unfinished=unfinished;
  if(planned>cap*1.15){W.morale-=planned>cap*1.4?7:4;ev.push('Le sprint prévoyait '+r1(planned)+' points pour une capacité de '+r1(cap)+' : l’équipe s’épuise à vouloir tout finir.');}

  if(X){var fc=df.commit+db.commit;mk.forecast=fc;
    if(planned>fc*1.15){W.morale-=4;ev.push('Le Product Owner a prévu '+r1(planned)+' points alors que les développeurs s’étaient engagés sur '+fc+' : dans Scrum, ce sont les développeurs qui disent combien ils peuvent finir.');}}

  /* testing: a finished item may hide a defect */
  var tm=qa.test==='minimal'?1.5:qa.test==='manuel'?0.8:Math.max(0.35,0.8-0.12*W.tests);
  var bm=(MODE[df.mode].bug+MODE[db.mode].bug)/2,pBug=0.22*bm*tm*(1+W.debt/80)*(1-0.15*Math.min(W.dod,3))*(1-0.1*Math.min(W.pair,3))*FX.bug;
  mk.pBug=Math.round(pBug*100);
  var failed=[],escaped=0,released=[],waiting=[];
  done.forEach(function(id){var it=SJ.item(id);
    if(X&&qa.focus===id){W.doneP+=it.p;W.ready[id]=1;return;}
    if(R()<pBug){if(qa.strict){failed.push(id);W.prog[id]=it.p*(it.s?secM:1)*0.6;return;}escaped++;W.bugs++;W.esc++;if(it.c==='praticien')W.satM-=3;else W.satC-=2;}
    W.doneP+=it.p;W.ready[id]=1;});
  mk.done=done.filter(function(id){return failed.indexOf(id)<0;});mk.failed=failed;mk.escaped=escaped;
  if(failed.length)ev.push('La définition de « terminé » est stricte : '+failed.length+' élément(s) avec un défaut restent hors ligne et repartent en correction.');
  if(escaped)ev.push(escaped+' défaut(s) passent les tests et arrivent chez les utilisateurs.');
  if(X&&qa.focus){mk.focus=qa.focus;if(done.indexOf(qa.focus)>=0)ev.push('Le testeur avait préparé des tests approfondis pour '+qa.focus+' : aucun défaut sur cet élément.');else ev.push('Le testeur avait préparé des tests approfondis pour '+qa.focus+', qui n’a pas été terminé ce sprint : ce travail est perdu. Le testeur et le Product Owner ne se sont pas parlé.');}

  /* going live: data items wait for the DPO */
  Object.keys(W.ready).forEach(function(id){var it=SJ.item(id);if(W.rel[id])return;
    if(it.s&&!dpo.approve){waiting.push(id);return;}
    W.rel[id]=r;released.push(id);delete W.ready[id];});
  mk.released=released;mk.waiting=waiting;
  if(waiting.length)ev.push('La déléguée à la protection des données refuse la mise en ligne de '+waiting.length+' élément(s) qui contiennent des données de santé.');

  /* value: an item counts once its prerequisite is online */
  var addV=0;released.forEach(function(id){var it=SJ.item(id);if(!it.need||W.rel[it.need])addV+=it.v*W.fit;});
  SJ.ITEMS.forEach(function(it){if(it.need&&W.rel[it.id]&&W.rel[it.need]===r&&W.rel[it.id]<r)addV+=it.v*W.fit;});
  W.val+=addV;mk.addV=r1(addV);

  /* debt */
  mk._debt0=W.debt;
  var dRate=(MODE[df.mode].debt+MODE[db.mode].debt)/2,dp=mk.done.reduce(function(a,id){return a+SJ.item(id).p;},0);
  W.debt=clamp(W.debt+dp*dRate*4-ref*28-(W.pair?2:0),0,100);

  /* the review: who came */
  var rv=(med.review?1:0)+(dir.review?1:0);
  if(med.review){W.fit=Math.min(1.25,W.fit+0.08);W.satM+=2;}
  if(dir.review){W.fit=Math.min(1.25,W.fit+0.04);W.satC+=3;}
  if(!rv){W.fit=Math.max(0.7,W.fit-0.03);ev.push('Aucune partie prenante n’est venue à la revue du sprint : l’équipe ne sait pas si ce qu’elle construit correspond aux besoins.');}
  mk.fit=r1(W.fit*100);

  /* the practitioners */
  var pushed=med.push;mk.push=pushed;
  if(W.rel[pushed]===r)W.satM+=6;else if(!W.rel[pushed]&&sel.indexOf(pushed)<0)W.satM-=2;
  released.forEach(function(id){var it=SJ.item(id);if(it.c==='praticien')W.satM+=it.v*0.6;if(it.c==='patient')W.satC+=it.v*0.3;if(it.c==='direction')W.satC+=4;});
  if(med.train){if(W.rel.B5){W.adopt=Math.min(100,W.adopt+30);W.satM+=3;}else ev.push('La formation des praticiens a lieu alors que leur agenda n’est pas en ligne : elle ne sert à rien.');}
  else if(W.rel.B5)W.adopt=Math.min(100,W.adopt+8);

  /* data protection */
  var sensLive=SJ.ITEMS.some(function(it){return it.s&&W.rel[it.id];});
  if(sensLive){W.comp+=dpo.level==='strict'?6:dpo.level==='standard'?1:-6;
    if(W.host==='cloud'&&!W.cdp){if(dpo.level==='strict'){W.cdp=1;ev.push('La déléguée aux données demande à la CDP l’autorisation d’héberger les dossiers hors du Sénégal.');}else{W.comp-=8;ev.push('Les dossiers médicaux sont hébergés hors du Sénégal sans autorisation de la CDP (règle simplifiée du jeu).');}}}
  ['B8','B9','B16'].forEach(function(id){if(W.rel[id]===r)W.comp+=id==='B9'?12:id==='B8'?10:6;});
  var pInc=(X?FX.inc:0)+(sensLive?0.08+(dpo.level==='minimal'?0.12:dpo.level==='strict'?-0.05:0)+(W.rel.B9?0:0.06)+(W.host==='clinique'?0.04:0):0);
  mk.pInc=Math.round(Math.max(0,pInc)*100);mk.incident=false;
  if(pInc>0&&R()<pInc){mk.incident=true;W.inc++;W.comp-=20;W.satC-=10;W.satM-=5;W.budget-=2;W.morale-=5;ev.push('Incident : un mot de passe volé ouvre des dossiers de patients. Coût : 2 M FCFA, conformité −20, colère de la direction.');}
  if(r===5){if(W.comp<60){W.budget-=5;W.satC-=8;ev.push('Contrôle de la CDP : la conformité est sous 60, la clinique paie 5 M FCFA d’amende.');}else ev.push('Contrôle de la CDP : la conformité est suffisante, pas d’amende.');}

  /* the power cuts (sprint 3) and the screening campaign (sprint 7) */
  if(r===3&&W.host==='clinique'){var lost=!W.rel.B16;W.satC-=lost?12:5;if(lost){W.comp-=6;ev.push('Coupures de courant : le serveur de la clinique s’arrête, et sans sauvegarde testée des rendez-vous sont perdus.');}else ev.push('Coupures de courant : le serveur de la clinique s’arrête, mais la sauvegarde permet de tout restaurer.');}
  if(r===7){if(W.rel.B3){var ok=W.rel.B15||W.host!=='clinique';W.satC+=ok?6:-6;ev.push(ok?'Dépistage : la plateforme tient la charge et les inscriptions affluent.':'Dépistage : le serveur de la clinique sature sur les connexions lentes ; beaucoup de patients abandonnent.');}else{W.satC-=6;ev.push('Dépistage : la prise de rendez-vous n’est pas en ligne, les patients appellent la clinique.');}}

  /* the milestone (sprint 4) */
  if(r===4){W.milestone=!!(W.rel.B3&&W.rel.B5);W.satC+=W.milestone?12:-15;ev.push(W.milestone?'Jalon tenu : les patients réservent en ligne le 1er mars.':'Jalon manqué : la presse annonce un service qui n’existe pas encore.');}

  /* bookings and no-shows */
  if(W.rel.B3&&W.rel.B5){W.book=Math.round(150*Math.max(0.2,W.adopt/100)*(1+(W.rel.B11?0.15:0)+(W.rel.B15?0.2:0)));}
  W.noshow=30-(W.rel.B4?8:0)-(W.rel.B6?12:0)-(W.rel.B10?3:0);mk.book=W.book;mk.noshow=W.noshow;mk.adopt=Math.round(W.adopt);

  /* budget */
  var cost=4+(df.mode==='heures'?0.4:0)+(db.mode==='heures'?0.4:0)+(W.host==='senegal'?0.4:W.host==='cloud'?0.2:0);
  if(dir.budget==='renfort'){cost+=2.5;W.renfort=1;W.morale+=2;}else W.renfort=0;
  if(dir.budget==='reduire'){cost-=1;W.morale-=5;}
  if(med.train)W.budget-=0.3;
  W.budget-=cost;mk.cost=r1(cost);

  /* morale, retrospective */
  W.morale+=(MODE[df.mode].mor+MODE[db.mode].mor);
  W.morale+=(70-W.morale)*0.12;   /* a weekend: morale drifts back toward 70 */
  if(sm.retro==='none'){W.morale-=2;}else{W.morale+=2;W[sm.retro==='auto'?'tests':sm.retro]++;ev.push('Rétrospective : l’équipe décide « '+RETRO[sm.retro]+' » pour le prochain sprint.');}
  if(qa.test==='auto')W.tests++;
  var predict=planned>0?Math.min(1,dp/Math.max(1,planned)):1;W.pred.push(predict);if(predict>=0.9)W.morale+=3;
  mk.predict=Math.round(predict*100);

  if(X){
    var fc2=mk.forecast||20;
    if(Math.abs(dp-fc2)<=fc2*0.15){W.morale+=3;W.satC+=2;ev.push('Les développeurs s’étaient engagés sur '+fc2+' points et en ont terminé '+r1(dp)+' : la prévision est tenue, la directrice fait confiance aux dates.');}
    else if(dp<fc2*0.7){W.satC-=3;ev.push('Les développeurs s’étaient engagés sur '+fc2+' points et en ont terminé '+r1(dp)+' : la directrice ne croit plus les prévisions.');}
    else if(dp>fc2*1.3)ev.push('Les développeurs s’étaient engagés sur '+fc2+' points et en ont terminé '+r1(dp)+' : l’engagement était trop prudent, le Product Owner aurait pu prévoir plus.');
    var hit=mk.goal==='stab'?(escaped===0&&W.debt<=(mk._debt0==null?W.debt:mk._debt0)):released.some(function(id){var it=SJ.item(id);return it.c===SJ.GOALCAT[mk.goal]||(mk.goal==='conf'&&it.s);});
    mk.goalHit=!!hit;
    if(hit){W.goalHit++;W.satC+=3;W.satM+=mk.goal==='pra'?4:1;W.val+=1.5;ev.push('L’objectif du sprint est atteint : l’équipe peut le montrer à la revue.');}
    else{W.satC-=2;ev.push('L’objectif du sprint n’est pas atteint : rien de ce qui est sorti ce sprint ne le sert.');}
    if(r===7&&W.promise===7){if(W.rel.B9)ev.push('La promesse faite à la CDP au sprint 5 est tenue : B9 est en ligne.');else{W.comp-=12;W.satC-=6;W.budget-=3;ev.push('La promesse faite à la CDP au sprint 5 n’est pas tenue : B9 n’est pas en ligne. Amende de 3 M FCFA, conformité −12.');}W.promise=0;}
    var vp0=clamp(W.val/SJ.MAXV*100,0,100);FX.late.forEach(function(f){f(vp0);});
    mk.msgs={};humans.forEach(function(id){if(D[id].msg)mk.msgs[id]=D[id].msg;});
  }
  delete mk._debt0;

  /* clamp and score */
  W.satC=clamp(W.satC,0,100);W.satM=clamp(W.satM,0,100);W.comp=clamp(W.comp,0,100);W.morale=clamp(W.morale,0,100);
  var valuePct=clamp(W.val/SJ.MAXV*100,0,100),budS=W.budget>=0?Math.min(100,70+W.budget*6):Math.max(0,70+W.budget*7);
  var predAvg=W.pred.reduce(function(a,b){return a+b;},0)/W.pred.length;
  var team=0.35*valuePct+0.15*W.satC+0.15*W.satM+0.15*W.comp+0.10*W.morale+0.10*budS;
  var kpi={po:valuePct,sm:0.5*W.morale+50*predAvg,devf:clamp(W.doneP/1.1-W.debt*0.5,0,100),devb:clamp(W.doneP/1.1-W.debt*0.5,0,100),
           qa:clamp(100-8*W.esc,0,100),dpo:W.comp,dir:0.5*budS+0.5*W.satC,med:0.5*W.satM+0.5*W.adopt};
  Object.assign(mk,{events:ev,debt:r1(W.debt),morale:Math.round(W.morale),satC:Math.round(W.satC),satM:Math.round(W.satM),comp:Math.round(W.comp),
    budget:r1(W.budget),val:r1(W.val),valuePct:r1(valuePct),team:r1(team),bugs:W.bugs,esc:W.esc,doneP:W.doneP,news:N.t,
    dS:{satC:r1(W.satC-satC0),satM:r1(W.satM-satM0),comp:r1(W.comp-comp0),morale:r1(W.morale-mor0),budget:r1(W.budget-bud0),val:r1(W.val-val0)},
    roles:{},kpi:{}});
  SJ.ROLES.forEach(function(Ro){mk.roles[Ro.id]=P.who[Ro.id]||'';mk.kpi[Ro.id]=r1(kpi[Ro.id]);});
  mk.dec=D;
  var rep={};
  Object.keys(sim).filter(function(s){return s!=='_w';}).forEach(function(s){var role=sim[s].role,k=kpi[role]!=null?kpi[role]:team;
    rep[s]={role:role,team:r1(team),kpi:r1(k),score:r1(0.6*team+0.4*k),dec:decs&&decs[s]?SJ.clean(role,decs[s],W):(last&&last[s]?SJ.clean(role,last[s],W):null),sent:!!(decs&&decs[s]),
      counted:P.who[role]===s,notes:[]};});
  return {sim:sim,rep:rep,market:mk};
};
var RETRO={auto:'automatiser les tests',wip:'limiter le travail en cours',dod:'renforcer la définition de « terminé »',pair:'programmer en binôme sur le code difficile',none:'rien'};
SJ.RETRO=RETRO;
function hostName(h){return h==='clinique'?'un serveur dans la clinique':h==='cloud'?'un service cloud hors du Sénégal':h==='senegal'?'un centre de données au Sénégal':'—';}
SJ.hostName=hostName;
SJ.score=function(x){return x.score;};


/* ---------------- French display helpers, shared by scrum-jeu.html and scrum-jeu-tv.html ---------------- */
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
SJ.esc=esc;
function fr(v,d){v=+v||0;return v.toFixed(d==null?0:d).replace('.',',').replace('-','−');}
SJ.fr=fr;
function sg(v,d){v=+v||0;return (v>0?'+':'')+fr(v,d);}
SJ.itemName=function(id){var it=SJ.item(id);return it?id+' · '+it.t:id;};
var MODEN={qualite:'qualité d’abord',normal:'rythme normal',vitesse:'vitesse d’abord',heures:'heures supplémentaires'};
var TESTN={manuel:'tests à la main',auto:'tests automatiques',minimal:'tests minimaux'};
var LEVN={strict:'protection stricte',standard:'protection standard',minimal:'protection minimale'};
var BUDN={renfort:'paie un renfort (+2,5 M FCFA)',maintenir:'garde le budget',reduire:'réduit le budget (−1 M FCFA)'};
SJ.MODEN=MODEN;SJ.TESTN=TESTN;SJ.LEVN=LEVN;SJ.BUDN=BUDN;
/* one sentence per role: what was decided this sprint */
SJ.decText=function(role,d,r){d=d||{};
  switch(role){
    case 'po':return 'Sprint Backlog : '+((d.sel||[]).join(', ')||'rien')+'. Demande en plein sprint : '+(d.accept==='oui'?'acceptée':'refusée')+'.';
    case 'sm':return (d.shield?'Protège le sprint.':'Ne protège pas le sprint.')+' Rétrospective : '+RETRO[d.retro||'none']+'.';
    case 'devf':return 'Travaille en '+MODEN[d.mode||'normal']+', '+(d.refactor||0)+' % du temps pour réduire la dette.';
    case 'devb':return 'Travaille en '+MODEN[d.mode||'normal']+', '+(d.refactor||0)+' % du temps pour réduire la dette'+(d.host?', hébergement : '+hostName(d.host):'')+'.';
    case 'qa':return TESTN[d.test||'manuel']+(d.strict?', définition de « terminé » stricte':'')+'.';
    case 'dpo':return LEVN[d.level||'standard']+(d.approve===false?', refuse la mise en ligne des données de santé':', autorise la mise en ligne')+'.';
    case 'dir':return (d.request?'Demande un ajout en plein sprint. ':'Aucune demande en plein sprint. ')+'Budget : '+BUDN[d.budget||'maintenir']+'. '+(d.review?'Vient à la revue.':'Ne vient pas à la revue.');
    case 'med':return (d.review?'Vient à la revue. ':'Ne vient pas à la revue. ')+'Réclame '+(d.push||'B3')+'. '+(d.train?'Forme les praticiens.':'Pas de formation.');
  }return '';};
/* the sprint-5 additions of one role, as a sentence */
SJ.decExtra=function(role,d,r){d=d||{};if(!(r>=SJ.NEXT))return '';var o=[];
  o.push(role==='po'?'Objectif du sprint choisi : '+(SJ.GOALS[d.goal]||SJ.GOALS.pat+' (par défaut)')+'.':'Objectif visé : '+(SJ.GOALS[d.goal]||'aucun')+'.');
  if(SJ.DIL[r])o.push('Dilemme : '+(d.vote?'réponse '+d.vote.toUpperCase():'pas de vote')+'.');
  if(role==='devf'||role==='devb')o.push('S’engage sur '+(d.commit||10)+' points.');
  if(role==='qa'&&d.focus)o.push('Tests approfondis sur '+d.focus+'.');
  return ' '+o.join(' ');};
SJ.msgsHtml=function(m,nameOf){var k=Object.keys(m.msgs||{});if(!k.length)return '';return '<table class="sjtab"><tr><th>Rôle</th><th>Son message à l’équipe pendant le sprint</th></tr>'+k.map(function(id){return '<tr><td><b>'+SJ.role(id).n+'</b></td><td>'+esc(m.msgs[id])+'</td></tr>';}).join('')+'</table>';};
SJ.dilHtml=function(r){var DL=SJ.DIL[r];if(!DL)return '';return '<b>Le dilemme du sprint.</b> '+esc(DL.q)+'<br>A · '+esc(DL.o.a)+'<br>B · '+esc(DL.o.b)+'<br>C · '+esc(DL.o.c)+'<br><i>Tout le monde vote. Qui décide, dans Scrum : '+esc(DL.whoN)+'.</i>';};
var TILES=[['team','Score de l’équipe',0,'',100],['valuePct','Valeur livrée (% du total)',0,' %',100],['satC','Satisfaction de la direction',0,'',100],['satM','Satisfaction des praticiens',0,'',100],
  ['comp','Conformité des données',0,'',100],['morale','Moral de l’équipe',0,'',100],['budget','Budget restant (M FCFA)',1,'',null],['debt','Dette technique',0,'',100],['bugs','Défauts ouverts chez les utilisateurs',0,'',null]];
SJ.TILES=TILES;
SJ.tiles=function(m,cls){var dS=m.dS||{};return '<div class="'+(cls||'sjt')+'">'+TILES.map(function(t){var v=m[t[0]],d=dS[t[0]];
  var bad=(t[0]==='debt'&&v>40)||(t[0]==='bugs'&&v>0)||(t[0]==='budget'&&v<0)||(t[4]===100&&t[0]!=='debt'&&v<50);
  return '<div class="'+(bad?'bad':'')+'"><small>'+t[1]+'</small><b>'+fr(v,t[2])+t[3]+'</b>'+(d!=null&&d!==0?'<i class="'+(d>0===(t[0]!=='debt')?'up':'dn')+'">'+sg(d,t[2])+' ce sprint</i>':'')+'</div>';}).join('')+'</div>';};
SJ.eventsHtml=function(m){return '<ul class="sjev">'+(m.events||[]).map(function(e){return '<li>'+esc(e)+'</li>';}).join('')+'</ul>';};
function idl(a){return a&&a.length?a.map(function(id){return '<span class="sjid" title="'+esc(SJ.item(id)&&SJ.item(id).t)+'">'+id+'</span>';}).join(' '):'—';}
SJ.itemsHtml=function(m){return '<table class="sjtab"><tr><th>Ce qui s’est passé</th><th>Éléments</th></tr>'+
  '<tr><td>Capacité réelle du sprint, en points</td><td>'+fr(m.cap,1)+' (plan : '+fr(m.planned,1)+' ; part du plan terminée : '+m.predict+' %)</td></tr>'+
  '<tr><td>Terminés et testés</td><td>'+idl(m.done)+'</td></tr>'+
  '<tr><td>Mis en ligne pour les patients et les praticiens</td><td>'+idl(m.released)+'</td></tr>'+
  '<tr><td>Bloqués par la définition de « terminé » (un défaut trouvé)</td><td>'+idl(m.failed)+'</td></tr>'+
  '<tr><td>Prêts, mais en attente de l’accord de la protection des données</td><td>'+idl(m.waiting)+'</td></tr>'+
  '<tr><td>Commencés, pas terminés (le travail fait est gardé)</td><td>'+idl(m.unfinished)+'</td></tr></table>';};
SJ.decTable=function(m,nameOf){var D=m.dec||{},who=m.roles||{};return '<table class="sjtab"><tr><th>Rôle</th><th>Joué par</th><th>Décision de ce sprint</th></tr>'+SJ.ROLES.map(function(R){
  return '<tr><td><b>'+R.n+'</b></td><td>'+(who[R.id]?esc(nameOf(who[R.id])):'<i>personne (décision par défaut)</i>')+'</td><td>'+esc(SJ.decText(R.id,D[R.id])+(who[R.id]?SJ.decExtra(R.id,D[R.id],m.r):''))+'</td></tr>';}).join('')+'</table>';};
/* the team's indicators over the sprints, one line each */
var TR=[['team','Score de l’équipe','#0F4C60'],['valuePct','Valeur livrée %','#D4730B'],['satC','Direction','#2E8B57'],['satM','Praticiens','#B03A6E'],['comp','Conformité','#6A4FB3'],['morale','Moral','#5F6B7A']];
SJ.trend=function(rounds,n){if(!n)return '';var W=720,H=260,L=40,R=12,T=14,Bm=30,X=function(i){return L+(W-L-R)*(n<2?0.5:(i-1)/(n-1));},Y=function(v){return T+(H-T-Bm)*(1-v/100);};
  var g='<svg viewBox="0 0 '+W+' '+H+'" class="sjch" role="img" aria-label="Les indicateurs de l’équipe après chaque sprint">';
  [0,25,50,75,100].forEach(function(v){g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#E3E5E8"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" fill="#666C74">'+v+'</text>';});
  for(var i=1;i<=n;i++)g+='<text x="'+X(i)+'" y="'+(H-10)+'" text-anchor="middle" font-size="11" fill="#666C74">sprint '+i+'</text>';
  TR.forEach(function(t){var pts=[];for(var i=1;i<=n;i++){var m=rounds['r'+i]&&rounds['r'+i].market;if(m)pts.push([X(i),Y(Math.max(0,Math.min(100,m[t[0]]))),m[t[0]],i]);}
    g+='<polyline fill="none" stroke="'+t[2]+'" stroke-width="'+(t[0]==='team'?4:2)+'" points="'+pts.map(function(p){return p[0]+','+p[1];}).join(' ')+'"/>';
    pts.forEach(function(p){g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="#fff" stroke="'+t[2]+'" stroke-width="2"><title>'+t[1]+', sprint '+p[3]+' : '+fr(p[2])+'</title></circle>';});});
  return g+'</svg><div class="sjlg">'+TR.map(function(t){return '<span><i style="background:'+t[2]+'"></i>'+t[1]+'</span>';}).join('')+'</div>';};
SJ.CSS='.sjt{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:10px 0;}.sjt div{background:#F4F7F9;border:1px solid #DDE3E8;border-radius:6px;padding:8px 10px;}.sjt div.bad{background:#FDF0EE;border-color:#E8B4AC;}.sjt small{display:block;font-size:11px;color:#5A6470;font-weight:700;line-height:1.3;}.sjt b{font-size:22px;color:#0F4C60;font-variant-numeric:tabular-nums;}.sjt i{display:block;font-style:normal;font-size:11.5px;}.sjt i.up{color:#2E7D4F;}.sjt i.dn{color:#B03A2E;}'+
 '.sjev{margin:8px 0 12px 20px;line-height:1.55;}.sjev li{margin:3px 0;}.sjtab{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0 14px;}.sjtab th,.sjtab td{border:1px solid #DDE3E8;padding:6px 9px;text-align:left;vertical-align:top;}.sjtab th{background:#F4F7F9;}'+
 '.sjid{display:inline-block;background:#E3EEF2;color:#0F4C60;border-radius:4px;padding:1px 6px;font-weight:700;font-size:12.5px;margin:1px;cursor:help;}.sjch{width:100%;height:auto;display:block;}.sjlg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;margin:4px 0 10px;}.sjlg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px;}';
if(typeof module!=='undefined'&&module.exports)module.exports=SJ;else root.SJ=SJ;
})(this);
