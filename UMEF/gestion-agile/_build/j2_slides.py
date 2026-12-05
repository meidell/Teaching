#!/usr/bin/env python3
"""MPM 503 · journée 2 · les diapositives du matin (Scrum en entier, sections 2.1 à 2.8), en français.

Écrit trois fichiers à partir de la liste SLIDES ci-dessous (la seule source) :
  _private/journee2-slides.html           avec les diapositives « Solution » (jamais publiée)
  journee2-slides-enseignant.html         la même, publique mais liée nulle part (les réponses sont déjà dans le code de la page)
  journee2-slides.html                    sans les diapositives « Solution », liée depuis la page et le hub
Gabarit et raccourcis repris de UMEF/ia-production/_build/j2_slides.py (← → espace · F · numéro + Entrée).
Le contenu suit journee2.html, sections m1 à m8 : changer l'un, c'est changer l'autre.
    python3 _build/j2_slides.py
"""
import html, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

CSS = """
@page{size:1280px 720px;margin:0}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#0b1820;font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;color:#17222d}
.stage{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
.slide{width:1280px;height:720px;background:#fff;position:absolute;transform-origin:center center;display:none;flex-direction:column;padding:44px 64px 40px;overflow:hidden}
.slide.on{display:flex}
.top{display:flex;align-items:center;gap:12px;min-height:30px;margin-bottom:10px}
.step{font-size:15px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#176B87}
.tag{font-size:14px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:4px 14px;border-radius:99px;color:#fff}
.k-do .tag{background:#176B87}.k-hint .tag{background:#B7791F}.k-sol .tag{background:#B42318}.k-res .tag{background:#1D6B3A}.k-keep .tag{background:#17222d}
.k-sol{border-top:10px solid #B42318}.k-hint{border-top:10px solid #B7791F}.k-do{border-top:10px solid #176B87}.k-res{border-top:10px solid #1D6B3A}.k-keep{border-top:10px solid #17222d}.k-info{border-top:10px solid #9AA7B4}
h1{font-size:36px;line-height:1.18;margin:0 0 16px;color:#0f4c60;font-weight:800}
.body{flex:1;font-size:23px;line-height:1.42;min-height:0}
.body p{margin:0 0 12px}.body ul,.body ol{margin:0 0 12px;padding-left:34px}.body li{margin-bottom:9px}
code{font-family:Menlo,Consolas,monospace;font-size:.86em;background:#EEF2F6;padding:1px 6px;border-radius:5px}
pre{font-family:Menlo,Consolas,monospace;margin:0 0 12px;border-radius:10px;padding:14px 18px;white-space:pre-wrap;word-break:break-word}
pre.code{background:#0f1b24;color:#E6EDF3;font-size:17.5px;line-height:1.42}
pre.code.sm{font-size:14.6px;line-height:1.36}
pre.out{background:#EAF6EE;color:#12351f;border-left:6px solid #1D6B3A;font-size:17.5px;line-height:1.4}
table{border-collapse:collapse;width:100%;font-size:19.5px;line-height:1.32;margin:0 0 12px}
table.sm{font-size:17px}
th{background:#0f4c60;color:#fff;text-align:left;padding:7px 12px;font-weight:700}
td{border-bottom:1px solid #D5DCE4;padding:7px 12px;vertical-align:top}
.foot{position:absolute;left:64px;right:64px;bottom:14px;display:flex;justify-content:space-between;font-size:13px;color:#8593A1}
.k-part,.k-title{background:#0f4c60;color:#fff;justify-content:center}
.k-part h1,.k-title h1{color:#fff;font-size:54px;margin-bottom:18px}
.k-title h1{font-size:60px}
.pn{font-size:22px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#8FD3E8;margin-bottom:14px}
.ps{font-size:26px;color:#D6EEF5;line-height:1.4}
.k-part .foot,.k-title .foot{color:#8FB9C6}
.bar{position:fixed;left:0;bottom:0;height:5px;background:#3FB6D6;z-index:5}
.help{position:fixed;right:12px;top:10px;color:#6f8794;font-size:12px;z-index:5}
@media print{html,body{height:auto;background:#fff}.stage{position:static;display:block}.slide{display:flex!important;position:relative;transform:none!important;page-break-after:always;break-after:page}.bar,.help{display:none}}
"""

JS = """
var s=[].slice.call(document.querySelectorAll('.slide')),i=0,buf='';
function fit(){var k=Math.min(innerWidth/1280,innerHeight/720);s.forEach(function(x){x.style.transform='scale('+k+')';});}
function go(n){i=Math.max(0,Math.min(s.length-1,n));s.forEach(function(x,j){x.classList.toggle('on',j===i);});document.getElementById('bar').style.width=((i+1)/s.length*100)+'%';try{history.replaceState(null,'','#'+(i+1));}catch(e){}}
addEventListener('resize',fit);
addEventListener('keydown',function(e){
  if(/^[0-9]$/.test(e.key)){buf+=e.key;return;}
  if(e.key==='Enter'&&buf){go(parseInt(buf,10)-1);buf='';return;}
  buf='';
  if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();go(i+1);}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(i-1);}
  else if(e.key==='Home')go(0);else if(e.key==='End')go(s.length-1);
  else if(e.key==='f'||e.key==='F'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();}
});
addEventListener('click',function(e){if(e.clientX>innerWidth/3)go(i+1);else go(i-1);});
fit();go((parseInt(location.hash.slice(1),10)||1)-1);
"""

TAGS = {"do": "À vous", "hint": "Indice", "sol": "Solution", "res": "Résultat", "keep": "À retenir", "info": ""}



# Pièces propres à ce jeu : le cycle en boîtes, les cinq nombres du cadre, les éléments d'un exercice.
CSS += """
.flow{display:flex;align-items:stretch;gap:8px;margin:0 0 14px}
.flow .st{flex:1;border-radius:12px;padding:12px 14px;font-size:17px;line-height:1.3;border:2px solid}
.flow .st b{display:block;font-size:20px;margin-bottom:4px}
.flow .ev{background:#E3EEF2;border-color:#176B87}.flow .ev b{color:#0f4c60}
.flow .ar{background:#FFF6DB;border-color:#8A6D00}.flow .ar b{color:#6B5400}
.flow .to{align-self:center;font-size:30px;color:#8593A1;font-weight:800}
.key{font-size:17px;color:#4A5560;margin:0 0 12px}.key i{display:inline-block;width:16px;height:16px;border-radius:4px;vertical-align:-2px;margin:0 6px 0 14px;border:2px solid}
.ov{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:6px}
.ov>div{background:#E3EEF2;border-radius:14px;padding:16px 16px 12px}
.ov .n{font-size:64px;font-weight:800;color:#176B87;line-height:1}
.ov h4{margin:4px 0 8px;font-size:22px;color:#0f4c60}
.ov p{font-size:17px;line-height:1.35;margin:0}
.items{counter-reset:it;list-style:none;padding-left:0!important}
.items li{counter-increment:it;position:relative;padding-left:44px}
.items li::before{content:counter(it);position:absolute;left:0;top:1px;width:30px;height:30px;border-radius:50%;background:#176B87;color:#fff;font-size:17px;font-weight:800;text-align:center;line-height:30px}
.body.tight{font-size:20.5px;line-height:1.36}.body.tight li{margin-bottom:6px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.chips span{background:#EEF2F6;border:1px solid #C8D2DC;border-radius:99px;padding:3px 14px;font-size:18px;font-weight:700;color:#0f4c60}
.ans{color:#1D6B3A;font-weight:800}
.letter{background:#FBF8F1;border:1px solid #E2D8C3;border-left:6px solid #8A6D00;border-radius:10px;padding:16px 22px;font-size:20px;line-height:1.42}
.letter .from{font-size:16px;color:#6B5400;font-weight:700;margin-bottom:10px}
.letter p{margin:0 0 9px}
.bad{color:#B42318;font-weight:700}.good{color:#1D6B3A;font-weight:700}
td.rh{font-weight:800;color:#0f4c60;white-space:nowrap}
"""


def S(kind, step, title, body, tight=False):
    """One ordinary slide. body = HTML."""
    return {"k": kind, "step": step, "title": title, "body": body, "tight": tight}


def PART(pn, title, ps):
    return {"k": "part", "pn": pn, "title": title, "ps": ps}


def T(head, rows, sm=False, rh=True):
    """A table: head = list of column titles, rows = lists of cells (HTML). First cell bold when rh."""
    h = '<table' + (' class="sm"' if sm else '') + '><tr>' + ''.join('<th>' + c + '</th>' for c in head) + '</tr>'
    for r in rows:
        h += '<tr>' + ''.join(('<td class="rh">' if (j == 0 and rh) else '<td>') + c + '</td>' for j, c in enumerate(r)) + '</tr>'
    return h + '</table>'


def ITEMS(xs):
    return '<ol class="items">' + ''.join('<li>' + x + '</li>' for x in xs) + '</ol>'


def CHIPS(xs):
    return '<div class="chips">' + ''.join('<span>' + x + '</span>' for x in xs) + '</div>'


def ANS(pairs):
    """Solution list: (situation, answer, why)."""
    return '<ol class="items">' + ''.join('<li>' + s + ' → <span class="ans">' + a + '</span>. ' + w + '</li>' for s, a, w in pairs) + '</ol>'


def BOX(cls, name, text):
    return '<div class="st ' + cls + '"><b>' + name + '</b>' + text + '</div>'


TO = '<div class="to">→</div>'

FLOW = ('<div class="flow">' + BOX('ar', 'Product Backlog', 'La liste ordonnée de tout ce qui pourrait améliorer le produit.') + TO
        + BOX('ev', 'Sprint Planning', 'L’équipe choisit un objectif et le travail du sprint.') + TO
        + BOX('ar', 'Sprint Backlog', 'L’objectif du sprint, le travail choisi et le plan.') + TO
        + BOX('ev', 'Daily Scrum', 'Chaque jour, 15 minutes : les Developers ajustent leur plan.') + '</div>'
        + '<div class="flow">' + BOX('ar', 'Incrément', 'Un résultat utilisable qui respecte la définition de « terminé ».') + TO
        + BOX('ev', 'Sprint Review', 'L’équipe examine le résultat avec les parties prenantes.') + TO
        + BOX('ev', 'Rétrospective', 'L’équipe améliore sa façon de travailler.') + TO
        + BOX('ev', 'Sprint suivant', 'Il commence dès que le précédent se termine.') + '</div>'
        + '<p class="key">Légende :<i style="background:#E3EEF2;border-color:#176B87"></i>un événement, une réunion qui a un but'
        '<i style="background:#FFF6DB;border-color:#8A6D00"></i>un artefact, une information que tout le monde peut lire</p>')

OV = ('<div class="ov">'
      '<div><div class="n">3</div><h4>piliers</h4><p>Transparence, inspection, adaptation. Ils décrivent comment l’équipe apprend : rendre visible, examiner, changer.</p></div>'
      '<div><div class="n">5</div><h4>valeurs</h4><p>Engagement, focalisation, ouverture, respect, courage. Elles rendent les piliers possibles entre les personnes.</p></div>'
      '<div><div class="n">3</div><h4>responsabilités</h4><p>Product Owner, Scrum Master, Developers. Ensemble, elles forment l’équipe Scrum.</p></div>'
      '<div><div class="n">5</div><h4>événements</h4><p>Le sprint, qui contient la planification, le Daily Scrum, la revue et la rétrospective.</p></div>'
      '<div><div class="n">3</div><h4>artefacts</h4><p>Product Backlog, Sprint Backlog, Incrément. Chacun a un engagement : objectif de produit, objectif du sprint, définition de « terminé ».</p></div>'
      '</div>')

ON_PAGE = '<p>Faites l’exercice sur la page de la journée. La réponse s’affiche avec son explication après chaque choix.</p>'

SLIDES = [
    {"k": "title", "title": "Scrum en entier : le cycle, les principes, les responsabilités, les événements et les artefacts",
     "ps": "MPM 503 · Gestion de projet agile et méthodes hybrides<br>Journée 2 · samedi 5 décembre 2026 · le matin"},
    S("info", "", "Le programme de la journée",
      T(["Bloc", "Horaire", "Ce que vous faites"], [
          ["1", "09h00–10h30", "Vous voyez le cycle complet de Scrum, ses principes et les trois responsabilités (sections 2.1 à 2.3)."],
          ["2", "10h45–12h15", "Vous voyez les cinq événements, les trois artefacts et un sprint d’une semaine. Vous réparez le plan de sprint de la boulangerie et vous répondez au quiz (sections 2.4 à 2.8)."],
          ["3", "13h30–15h00", "Votre client, le directeur du CAMJ, vient vous demander une plateforme de formation en ligne pour ses apprenti·e·s. Vous menez l’entretien de découverte (sections 2.9 et 2.10)."],
          ["4", "15h15–16h45", "Vous écrivez l’objectif de produit et le Product Backlog, vous planifiez le sprint 1 en équipe de quatre et vous mettez la plateforme de votre équipe en ligne (sections 2.11 à 2.13)."]])),
    S("do", "", "Pour commencer",
      '<ol><li>Ouvrez <b>janerikmeidell.com/UMEF/gestion-agile</b>, puis « Journée 2 ». Connectez-vous avec le même nom que samedi dernier.</li>'
      '<li>Ouvrez aussi le <b>Guide Scrum 2020 en français</b> (Ken Schwaber et Jeff Sutherland, 14 pages). Le lien est sur la page, sous « Préparez votre travail ». Ce matin, chaque règle vient de ce guide.</li>'
      '<li>Chaque section de la page se termine par un exercice. Vous le faites quand la diapositive « À vous » s’affiche.</li></ol>'
      '<p>Pourquoi tout le cadre ce matin : cet après-midi, vous lancez un vrai projet avec Scrum. Il vous faut la carte entière pour savoir, à chaque moment, où vous êtes et ce que vous devez produire.</p>'),

    PART("Bloc 1 · 09h00–10h30", "Scrum sur une seule page, puis ses principes et les trois responsabilités", "Sections 2.1, 2.2 et 2.3"),
    S("info", "2.1", "Scrum est un cadre de travail léger pour des problèmes complexes",
      '<p>Le Guide Scrum le définit ainsi : Scrum aide des personnes, des équipes et des organisations à créer de la valeur grâce à des solutions adaptatives pour des problèmes complexes.</p>'
      '<ul><li>Un <b>cadre de travail</b> est un petit ensemble de règles qui organise une équipe. Il ne dit pas comment faire chaque tâche.</li>'
      '<li><b>Léger</b> veut dire que le Guide fixe peu de règles, sur environ quatorze pages.</li>'
      '<li>L’équipe choisit ses techniques elle-même. Les récits utilisateur et les points d’estimation, par exemple, ne sont pas dans le Guide : beaucoup d’équipes les ajoutent.</li></ul>'
      '<p>L’exemple de tout le matin est le site de la <b>Boulangerie du Lac</b>, que vous avez construit en journée 1.</p>'),
    S("info", "2.1", "Le cycle complet de Scrum, de gauche à droite",
      FLOW + '<p>Le <b>sprint</b> contient tout le reste : c’est une période de durée fixe, un mois au plus, pendant laquelle l’équipe produit au moins un résultat utilisable. Dans votre projet, un sprint dure une semaine, d’un samedi de cours au suivant.</p>', True),
    S("info", "2.1", "Le cadre compte trois piliers, cinq valeurs, trois responsabilités, cinq événements et trois artefacts", OV),
    S("info", "2.1", "Scrum vient d’un article de 1986 sur le développement de produits",
      T(["Année", "Ce qui s’est passé"], [
          ["1986", "Hirotaka Takeuchi et Ikujiro Nonaka publient « The New New Product Development Game » dans la <i>Harvard Business Review</i>. Ils comparent les meilleures équipes de produits japonaises à une mêlée de rugby, en anglais <i>scrum</i> : toute l’équipe avance ensemble, au lieu de se passer le travail d’un service à l’autre."],
          ["1995", "Ken Schwaber et Jeff Sutherland présentent Scrum comme méthode de développement logiciel à la conférence OOPSLA."],
          ["2001", "Les deux auteurs font partie des dix-sept signataires du Manifeste agile, vu en journée 1."],
          ["2010–2020", "Le Guide Scrum paraît en 2010, puis il est révisé en 2011, 2013, 2016, 2017 et 2020. La version de 2020 remplace « l’équipe de développement » par « les Developers », ajoute l’objectif de produit et un engagement pour chaque artefact, et retire les trois questions imposées du Daily Scrum."]])),
    S("info", "2.1", "Le cadre Cynefin aide à décider si Scrum vaut son coût",
      '<p>Le cadre <b>Cynefin</b> (David Snowden et Mary Boone, <i>Harvard Business Review</i>, 2007) classe les problèmes en quatre types, selon ce que l’on sait de la cause et de l’effet.</p>'
      + T(["Type de problème", "Ce qu’on sait", "Ce qui marche", "Exemple"], [
          ["Simple (aujourd’hui « clair »)", "La cause et l’effet sont évidents pour tous.", "Appliquer la procédure connue.", "Traiter une note de frais."],
          ["Compliqué", "La réponse existe, mais il faut un expert pour la trouver.", "Analyser, puis planifier en détail.", "Construire un pont d’un modèle déjà connu."],
          ["Complexe", "On ne comprend la cause qu’après coup. Les besoins changent quand les gens voient le produit.", "Essayer par petits pas, observer, adapter : <b>c’est le terrain de Scrum.</b>", "Un site web dont le client ne sait pas encore exactement ce qu’il veut."],
          ["Chaotique", "Aucune relation stable entre cause et effet.", "Agir d’abord pour stabiliser, puis réfléchir.", "Une panne générale du site le jour des inscriptions."]], sm=True), True),
    S("do", "2.1", "Rangez les huit pièces du cadre dans leur famille",
      '<p>Les six familles :</p>' + CHIPS(["Pilier", "Valeur", "Responsabilité", "Événement", "Artefact", "Engagement"])
      + '<p>Les huit pièces :</p>' + CHIPS(["Transparence", "Courage", "Product Owner", "Rétrospective", "Sprint Backlog", "Définition de « terminé »", "Objectif de produit", "Adaptation"])
      + ON_PAGE),
    S("sol", "2.1", "Les huit pièces dans leur famille",
      ANS([("Transparence", "Pilier", "Rendre le travail et ses résultats visibles."),
           ("Courage", "Valeur", "Faire ce qui est juste et traiter les problèmes difficiles."),
           ("Product Owner", "Responsabilité", "Il répond de la valeur du produit."),
           ("Rétrospective", "Événement", "Le dernier événement du sprint."),
           ("Sprint Backlog", "Artefact", "L’objectif du sprint, les éléments choisis et le plan."),
           ("Définition de « terminé »", "Engagement", "L’engagement de l’incrément."),
           ("Objectif de produit", "Engagement", "L’engagement du Product Backlog."),
           ("Adaptation", "Pilier", "Changer le produit ou le plan après une inspection.")]), True),

    S("info", "2.2", "Scrum décide à partir de ce que l’équipe a observé",
      '<p>Scrum repose sur l’<b>empirisme</b> : on décide à partir de ce qu’on a observé, et non à partir de ce qu’on avait prévu.</p>'
      '<ul><li>Les <b>trois piliers</b> disent comment observer.</li>'
      '<li>Les <b>cinq valeurs</b> disent comment les personnes doivent se comporter pour que l’observation soit honnête.</li></ul>'
      '<p>Scrum s’appuie aussi sur la pensée <b>lean</b>, venue de l’industrie automobile japonaise : on réduit le travail qui n’apporte rien au client, pour se concentrer sur l’essentiel.</p>'),
    S("info", "2.2", "Les trois piliers : rendre visible, examiner, changer",
      T(["Pilier", "Ce qu’il veut dire", "À quoi on le voit", "Ce qui arrive s’il manque"], [
          ["Transparence", "Le travail, son état et les résultats sont visibles pour ceux qui font le travail et ceux qui en profitent.", "Le tableau Jira est à jour. La définition de « terminé » est écrite. Le site en ligne est accessible à tous.", "On inspecte une image fausse. Le client croit que le formulaire de précommande marche alors qu’il n’a jamais été testé."],
          ["Inspection", "On examine souvent les artefacts et l’avancement vers les objectifs, pour repérer tôt un écart.", "Les cinq événements sont des moments d’inspection. La revue examine le produit, la rétrospective la façon de travailler.", "Les problèmes se découvrent à la fin, quand ils coûtent le plus cher."],
          ["Adaptation", "Quand un écart est inacceptable, on change le produit ou le plan dès que possible.", "Le Product Owner réordonne le Product Backlog après la revue. L’équipe change une pratique après la rétrospective.", "L’équipe voit le problème et continue quand même. L’inspection devient une perte de temps."]], sm=True)
      + '<p>Les trois vont ensemble : la transparence rend l’inspection possible, et une inspection sans adaptation ne sert à rien.</p>', True),
    S("do", "2.2", "Reliez chaque action de la boulangerie à son pilier",
      ITEMS(["La boulangerie publie sur le tableau de l’équipe le résultat des trois tests de précommande, y compris celui qui a échoué.",
             "À la revue, la boulangère essaie le formulaire sur son téléphone et regarde où elle hésite.",
             "Après la revue, le Product Owner place l’affichage des horaires avant le logo.",
             "L’équipe écrit sa définition de « terminé » et l’affiche dans Jira."]) + ON_PAGE),
    S("sol", "2.2", "Les quatre actions et leur pilier",
      ANS([("Publier les trois tests, y compris l’échec", "Transparence", "L’information devient visible pour tous."),
           ("La boulangère essaie le formulaire", "Inspection", "On examine un résultat réel."),
           ("Les horaires passent avant le logo", "Adaptation", "On change la suite du travail à partir de ce qui a été observé."),
           ("La définition de « terminé » affichée dans Jira", "Transparence", "La règle de qualité devient visible pour tous.")])),
    S("info", "2.2", "Les cinq valeurs, et le comportement qui contredit chacune",
      T(["Valeur", "Ce que fait la personne", "Ce qui la contredit"], [
          ["Engagement", "Elle s’engage à atteindre les objectifs de l’équipe et à aider les autres.", "« Ma tâche est finie, le reste ne me regarde pas. »"],
          ["Focalisation", "Elle concentre son travail sur l’objectif du sprint en cours.", "Elle commence cinq choses à la fois et n’en termine aucune."],
          ["Ouverture", "Elle dit où en est son travail et quelles difficultés elle rencontre.", "Elle répond « ça avance » pendant trois jours alors qu’elle est bloquée."],
          ["Respect", "Elle considère les autres comme des personnes capables et autonomes.", "Elle refait le travail d’un collègue sans lui en parler."],
          ["Courage", "Elle fait ce qui est juste et s’attaque aux problèmes difficiles.", "Elle cache au client qu’un test a échoué, pour ne pas le décevoir."]])),
    S("do", "2.2", "Dites quelle valeur chaque comportement met en pratique",
      ITEMS(["Au Daily Scrum, une Developer dit : « Je suis bloquée depuis hier sur l’e-mail, j’ai besoin d’aide. »",
             "Le Product Owner dit au client que l’objectif du sprint n’est pas atteint, alors que le client attendait le contraire.",
             "L’équipe refuse de commencer la version anglaise tant que la précommande n’est pas terminée.",
             "Un Developer qui a fini ses tâches aide une collègue à tester son formulaire.",
             "Le Scrum Master laisse les Developers choisir eux-mêmes comment découper le travail."]) + ON_PAGE, True),
    S("sol", "2.2", "Les cinq comportements et leur valeur",
      ANS([("« Je suis bloquée, j’ai besoin d’aide »", "Ouverture", "Elle dit où en est son travail."),
           ("Dire au client que l’objectif n’est pas atteint", "Courage", "Il fait ce qui est juste, même si c’est désagréable."),
           ("Pas de version anglaise avant la précommande", "Focalisation", "L’équipe se concentre sur l’objectif du sprint."),
           ("Aider une collègue à tester", "Engagement", "Il s’engage pour l’objectif de l’équipe."),
           ("Laisser les Developers découper le travail", "Respect", "Il les traite comme des personnes capables de décider.")])),

    S("info", "2.3", "L’équipe Scrum : dix personnes ou moins, pluridisciplinaire et autogérée",
      '<p>Le Guide 2020 parle de <b>responsabilités</b> (en anglais <i>accountabilities</i>) et non de postes : pour chaque responsabilité, une personne en répond.</p>'
      '<ul><li>L’équipe Scrum compte <b>un Product Owner, un Scrum Master et des Developers</b>, généralement dix personnes ou moins.</li>'
      '<li>Il n’y a ni sous-équipe ni hiérarchie à l’intérieur.</li>'
      '<li><b>Pluridisciplinaire</b> : l’équipe réunit toutes les compétences nécessaires pour produire un résultat.</li>'
      '<li><b>Autogérée</b> : l’équipe décide elle-même qui fait quoi, quand et comment.</li></ul>'
      '<p>Cet après-midi, chacun de vous prend une de ces responsabilités dans le projet du CAMJ.</p>'),
    S("info", "2.3", "Qui répond de quoi, et qui décide quoi",
      T(["", "Product Owner", "Scrum Master", "Developers"], [
          ["Répond de", "La valeur du produit : que l’équipe travaille sur ce qui compte le plus.", "L’efficacité de l’équipe Scrum : que Scrum soit compris et bien utilisé.", "La qualité du travail : un incrément utilisable à chaque sprint."],
          ["Décide", "L’objectif de produit et l’ordre du Product Backlog.", "Rien sur le produit. Il conduit l’équipe à mieux décider elle-même.", "Combien de travail entre dans le sprint, et comment le réaliser."],
          ["Ne décide pas", "Comment les Developers font le travail, ni combien ils en prennent.", "L’ordre des besoins, ni qui fait quelle tâche.", "L’ordre du Product Backlog."]])),
    S("info", "2.3", "Ce que chacun fait chaque semaine, combien ils sont, et l’erreur fréquente",
      T(["", "Product Owner", "Scrum Master", "Developers"], [
          ["Chaque semaine", "Parle aux clients et aux utilisateurs. Écrit et clarifie les éléments du backlog. Accepte ou refuse ce qui est livré, selon les critères annoncés.", "Anime les événements quand c’est utile. Fait lever les obstacles. Protège l’équipe des demandes qui arrivent par le côté.", "Planifient leur travail au Daily Scrum. Construisent, testent et vérifient ensemble. Tiennent le Sprint Backlog à jour."],
          ["Combien", "Une seule personne, jamais un comité. Elle peut représenter plusieurs parties prenantes.", "Une personne. Elle peut aussi être Developer.", "Toutes les personnes qui réalisent le travail : rédaction, design et tests en font partie, pas seulement la programmation."],
          ["Erreur fréquente", "Devenir un « preneur de commandes » qui recopie les demandes de chacun sans choisir.", "Devenir le chef de projet qui distribue les tâches et demande des comptes.", "Attendre qu’on leur dise quoi faire. Dire « terminé » sans avoir testé."]], sm=True), True),
    S("info", "2.3", "Les parties prenantes : les personnes autour de l’équipe Scrum",
      '<p>Une <b>partie prenante</b> (<i>stakeholder</i>) a un intérêt dans le produit sans faire partie de l’équipe Scrum. Cet après-midi, l’enseignant joue la plupart d’entre elles.</p>'
      + T(["Personne", "Ce qu’elle apporte", "Où elle intervient"], [
          ["Le client ou commanditaire", "Le besoin, l’argent et la décision finale d’accepter le produit.", "Il parle au Product Owner. Il vient à la revue."],
          ["Les utilisateurs", "Ce qu’ils essaient de faire, et ce qui les gêne.", "Entretiens, essais du site, revue."],
          ["Les experts (juriste, sécurité, marque)", "Des règles que le produit doit respecter.", "Leurs règles deviennent des critères d’acceptation ou des lignes de la définition de « terminé »."],
          ["Le manager ou chef de projet", "Scrum ne prévoit pas ce rôle : ses tâches se répartissent entre les trois responsabilités. Dans une organisation hybride (journée 4), il garde souvent le budget et le reporting.", "Hors de l’équipe. Il ne donne pas d’ordre aux Developers pendant le sprint."]], sm=True), True),
    S("do", "2.3", "Dites qui répond de chaque décision",
      ITEMS(["La boulangère et le livreur veulent chacun que leur demande passe en premier. Qui fixe l’ordre ?",
             "Combien d’éléments entrent dans le sprint d’une semaine ?",
             "Le Daily Scrum dure quarante minutes chaque jour. Qui aide l’équipe à le ramener à quinze ?",
             "Comment tester le formulaire de précommande, et qui le teste ?",
             "Un fournisseur appelle directement un Developer pour ajouter une page. Qui intervient pour que la demande passe par le Product Backlog ?",
             "L’objectif du sprint n’a plus de sens parce que la boulangerie ferme pour travaux. Qui peut annuler le sprint ?"]) + ON_PAGE, True),
    S("sol", "2.3", "Les six décisions et qui en répond",
      ANS([("L’ordre des deux demandes", "Product Owner", "Il répond de l’ordre du Product Backlog."),
           ("Combien d’éléments dans le sprint", "Developers", "Ils connaissent leur capacité."),
           ("Ramener le Daily à quinze minutes", "Scrum Master", "Il veille à ce que les événements restent efficaces."),
           ("Comment tester, et qui teste", "Developers", "Ils organisent le travail et répondent de sa qualité."),
           ("Le fournisseur qui appelle un Developer", "Scrum Master", "Il protège l’équipe et rappelle le chemin : le Product Owner."),
           ("Annuler le sprint", "Product Owner", "Lui seul peut annuler un sprint.")]), True),

    PART("Bloc 2 · 10h45–12h15", "Les cinq événements, les trois artefacts, un sprint d’une semaine, puis l’exercice et le quiz", "Sections 2.4 à 2.8"),
    S("info", "2.4", "Un événement est un moment fixe où l’équipe inspecte et adapte",
      '<ul><li>Un <b>événement</b> est une réunion qui a un but précis : examiner quelque chose et décider ce qu’on change.</li>'
      '<li>Chaque événement a une durée maximale, appelée <b>timebox</b> (boîte de temps) : la réunion peut finir plus tôt, jamais plus tard.</li>'
      '<li>Les événements ont lieu à heure fixe. Cela évite d’ajouter d’autres réunions.</li></ul>'
      '<p>Scrum compte cinq événements :</p>' + CHIPS(["Le sprint", "Sprint Planning", "Daily Scrum", "Sprint Review", "Sprint Retrospective"])
      + '<p>Le sprint contient les quatre autres.</p>'),
    S("info", "2.4", "Pourquoi chaque événement existe, et qui y participe",
      T(["Événement", "Pourquoi il existe", "Qui participe"], [
          ["Sprint", "Donner un rythme fixe pour transformer des idées en résultats utilisables.", "Toute l’équipe Scrum."],
          ["Sprint Planning", "Décider ce que le sprint doit apporter et comment y arriver.", "Toute l’équipe Scrum. Elle peut inviter d’autres personnes pour un conseil."],
          ["Daily Scrum", "Vérifier chaque jour l’avancement vers l’objectif du sprint et ajuster le plan.", "Les Developers. Le Product Owner et le Scrum Master y sont comme Developers s’ils travaillent sur le Sprint Backlog."],
          ["Sprint Review", "Examiner le résultat avec les parties prenantes et décider de la suite.", "L’équipe Scrum et les parties prenantes importantes."],
          ["Sprint Retrospective", "Améliorer la qualité et l’efficacité du travail de l’équipe.", "L’équipe Scrum seulement."]])),
    S("info", "2.4", "Ce qui entre dans chaque événement, ce qui en sort, et sa durée maximale",
      T(["Événement", "Ce qui entre", "Ce qui sort", "Durée maximale (sprint d’un mois)"], [
          ["Sprint", "Le Product Backlog ordonné.", "Au moins un incrément.", "Un mois. La durée reste la même d’un sprint à l’autre."],
          ["Sprint Planning", "Le Product Backlog, le dernier incrément, la capacité des Developers.", "Le Sprint Backlog : l’objectif, les éléments choisis, le plan.", "8 heures."],
          ["Daily Scrum", "Le Sprint Backlog.", "Un plan à jour pour la journée suivante. Les obstacles sont nommés.", "15 minutes, même heure, même lieu."],
          ["Sprint Review", "L’incrément, et ce qui a changé autour du produit.", "Un Product Backlog adapté.", "4 heures."],
          ["Sprint Retrospective", "Ce qui s’est passé pendant le sprint : personnes, outils, définition de « terminé ».", "Une ou deux améliorations, qui peuvent entrer dans le Sprint Backlog suivant.", "3 heures."]], sm=True), True),
    S("info", "2.4", "Pour un sprint d’une semaine, les événements sont plus courts",
      '<p>Le Guide ne donne les durées que pour un sprint d’un mois. Il précise que les événements sont généralement plus courts quand le sprint est plus court.</p>'
      '<p>Une pratique courante réduit les durées en proportion. Pour vos sprints d’une semaine :</p>'
      + T(["Événement", "Durée maximale pour une semaine"], [
          ["Sprint Planning", "2 heures."], ["Daily Scrum", "15 minutes, comme pour un sprint d’un mois."],
          ["Sprint Review", "1 heure."], ["Sprint Retrospective", "45 minutes."]])
      + '<p>Ces chiffres sont une pratique d’équipe, pas une règle du Guide.</p>'),
    S("info", "2.4", "La planification du sprint répond à trois questions",
      T(["Question", "Qui y répond", "Exemple de la boulangerie"], [
          ["1. Pourquoi ce sprint a-t-il de la valeur ?", "Le Product Owner propose. Toute l’équipe formule l’objectif du sprint.", "« Un client peut précommander son pain pour le dimanche. »"],
          ["2. Que peut-on terminer dans ce sprint ?", "Les Developers choisissent les éléments, avec le Product Owner, selon leur capacité.", "Le formulaire de précommande et l’e-mail de confirmation. Pas la version anglaise."],
          ["3. Comment le travail sera-t-il fait ?", "Les Developers seuls. Ils découpent le travail en tâches d’un jour ou moins.", "Écrire le formulaire, le relier à l’e-mail, tester avec trois commandes, le faire vérifier par un autre membre."]])),
    S("keep", "2.4", "Quatre règles qui évitent les erreurs fréquentes",
      '<ol><li><b>Le Daily Scrum n’est pas un compte rendu au chef.</b> Les Developers se parlent entre eux pour ajuster le plan. Une forme simple : « Qu’est-ce qui nous rapproche de l’objectif aujourd’hui ? Qu’est-ce qui nous bloque ? »</li>'
      '<li><b>La revue n’est pas une simple démonstration.</b> Les parties prenantes essaient le produit, disent ce qui a changé de leur côté, et l’équipe décide avec elles de la suite.</li>'
      '<li><b>Le contenu du sprint peut changer, pas son objectif.</b> Les Developers renégocient le contenu avec le Product Owner, tant que l’objectif et la qualité restent. Si l’objectif n’a plus de sens, seul le Product Owner peut annuler le sprint.</li>'
      '<li><b>L’affinage n’est pas un événement.</b> Affiner le Product Backlog, c’est découper, préciser et ordonner les éléments à venir. On le fait en continu, souvent avec au plus un dixième du temps des Developers.</li></ol>', True),
    S("do", "2.4", "Dites à quel moment l’équipe traite chaque situation",
      '<p>Les cinq moments :</p>' + CHIPS(["Sprint Planning", "Daily Scrum", "Sprint Review", "Rétrospective", "Affinage"])
      + ITEMS(["L’équipe choisit l’objectif « un client précommande son pain du dimanche ».",
               "Mercredi, le test de l’e-mail échoue. Les Developers changent l’ordre de leurs tâches pour la journée.",
               "La boulangère essaie le site et demande l’affichage des horaires du jour.",
               "L’équipe constate qu’elle a testé trop tard et décide de tester chaque élément le jour où il est fini.",
               "Le Product Owner et un Developer découpent « paiement en ligne » en trois éléments plus petits pour un futur sprint.",
               "Les Developers découpent les éléments choisis en tâches d’un jour au plus."]) + ON_PAGE, True),
    S("sol", "2.4", "Les six situations et leur moment",
      ANS([("Choisir l’objectif du sprint", "Sprint Planning", "L’objectif se fixe à la planification."),
           ("Le test échoue, les tâches changent d’ordre", "Daily Scrum", "Il adapte le plan des prochaines vingt-quatre heures."),
           ("La boulangère demande les horaires", "Sprint Review", "La revue adapte le Product Backlog."),
           ("Tester chaque élément le jour où il est fini", "Rétrospective", "Elle améliore la façon de travailler."),
           ("Découper « paiement en ligne »", "Affinage", "Une activité continue, pas un événement."),
           ("Découper en tâches d’un jour", "Sprint Planning", "La troisième question : comment le travail sera-t-il fait ?")]), True),

    S("info", "2.5", "Un artefact est une information que tout le monde peut lire, avec un repère",
      '<ul><li>Un <b>artefact</b> est une information que toute l’équipe et les parties prenantes peuvent lire : une liste, un plan, un produit.</li>'
      '<li>Chaque artefact a un <b>engagement</b> : un repère qui dit si l’on avance dans la bonne direction.</li>'
      '<li>Sans engagement, une liste peut grandir sans fin sans que personne ne sache si elle sert à quelque chose.</li></ul>'
      + T(["Artefact", "Son engagement"], [["Product Backlog", "L’objectif de produit"], ["Sprint Backlog", "L’objectif du sprint"], ["Incrément", "La définition de « terminé »"]])),
    S("info", "2.5", "Ce qu’est chaque artefact, et ce que dit son engagement",
      T(["Artefact", "Ce que c’est", "Son engagement"], [
          ["Product Backlog", "La liste ordonnée de tout ce qui pourrait améliorer le produit. Les éléments du haut sont petits et clairs ; ceux du bas peuvent rester vagues.", "<b>L’objectif de produit</b> : l’état futur que le produit doit atteindre. Un seul à la fois."],
          ["Sprint Backlog", "L’objectif du sprint, les éléments choisis pour ce sprint et le plan pour les livrer.", "<b>L’objectif du sprint</b> : le seul but du sprint, fixé à la planification."],
          ["Incrément", "Un résultat utilisable qui s’ajoute à tous les incréments précédents. Plusieurs incréments peuvent être livrés pendant un même sprint.", "<b>La définition de « terminé »</b> : la liste des conditions de qualité qu’un résultat doit remplir pour compter."]])),
    S("info", "2.5", "Qui tient chaque artefact à jour, quand il change, et l’exemple de la boulangerie",
      T(["Artefact", "Qui le tient à jour", "Quand il change", "Exemple de la boulangerie"], [
          ["Product Backlog", "Le Product Owner. Les Developers aident à préciser et à estimer.", "À tout moment, surtout après la revue.", "Objectif : « Les clients du quartier commandent et paient leur pain en ligne. » Liste : précommande, horaires du jour, paiement, version anglaise…"],
          ["Sprint Backlog", "Les Developers.", "Chaque jour, au fil du travail.", "Objectif : « Un client précommande son pain du dimanche. » Plan : quatre tâches et un test."],
          ["Incrément", "Les Developers. La définition est commune à l’équipe, parfois imposée par l’organisation.", "Chaque fois qu’un élément remplit la définition.", "Définition : en ligne sur Netlify, fonctionne sur téléphone, testé par un autre membre, rien de ce qui marchait avant n’est cassé."]], sm=True), True),
    S("keep", "2.5", "Un élément qui ne remplit pas la définition de « terminé » ne compte pas",
      '<ul><li>Il ne fait pas partie de l’incrément.</li><li>On ne le présente pas à la revue comme fait.</li>'
      '<li>Il retourne dans le Product Backlog.</li><li>On ne baisse pas la définition pour le faire passer.</li></ul>'
      + T(["", "Définition de « terminé »", "Critère d’acceptation"], [
          ["Vaut pour", "Tout le produit.", "Un seul élément."],
          ["Exemple", "« Testé sur téléphone. »", "« Le formulaire refuse une commande pour un jour de fermeture. »"],
          ["Dans le Guide ?", "Oui.", "Non, mais presque toutes les équipes les utilisent."]])),
    S("do", "2.5", "Reliez chaque trace à son artefact ou à son engagement",
      CHIPS(["Product Backlog", "Objectif de produit", "Sprint Backlog", "Objectif du sprint", "Incrément", "Définition de « terminé »"])
      + ITEMS(["« Les clients du quartier commandent leur pain en ligne, et la boulangère sait combien cuire. »",
               "Une liste de onze éléments, de la précommande à la version anglaise, du plus important au moins important.",
               "« Un client précommande son pain du dimanche cette semaine. »",
               "Trois éléments choisis, et le plan de cinq tâches que les Developers mettent à jour chaque jour.",
               "« Testé par un autre membre, fonctionne sur téléphone, rien de ce qui marchait n’est cassé. »",
               "Le formulaire de précommande, en ligne, testé, utilisable par les clients dès jeudi."]) + ON_PAGE, True),
    S("sol", "2.5", "Les six traces et leur artefact ou engagement",
      ANS([("« Les clients commandent en ligne, la boulangère sait combien cuire »", "Objectif de produit", "Un état futur, au-delà d’un sprint."),
           ("La liste de onze éléments ordonnés", "Product Backlog", ""),
           ("« Un client précommande son pain cette semaine »", "Objectif du sprint", "Le but unique de ce sprint."),
           ("Trois éléments et un plan de cinq tâches", "Sprint Backlog", ""),
           ("« Testé, fonctionne sur téléphone, rien de cassé »", "Définition de « terminé »", ""),
           ("Le formulaire en ligne, testé, utilisable", "Incrément", "Il remplit la définition de « terminé ».")]), True),

    S("info", "2.6", "Un sprint d’une semaine, jour par jour",
      '<p>À partir de la journée 3, vos sprints durent une semaine, d’un samedi de cours au suivant ; le sprint 4 dure trois semaines, à cause des vacances. Cette semaine, vous tenez deux sprints plus courts.</p>'
      + T(["Jour", "Événement ou activité"], [
          ["Samedi, jour de cours", "La revue du sprint qui se termine, puis la rétrospective, puis la planification du sprint suivant."],
          ["Dimanche à vendredi", "Un Daily Scrum de 15 minutes chaque jour travaillé, à heure fixe, en ligne si vous êtes à distance."],
          ["Au milieu de la semaine", "L’affinage : préparer les éléments du sprint suivant."],
          ["Dès qu’un élément est prêt", "La livraison d’un incrément. Le sprint n’attend pas la revue pour livrer."]])),
    S("info", "2.6", "Ce que fait chaque responsabilité pendant cette semaine",
      T(["Jour", "Product Owner", "Scrum Master", "Developers"], [
          ["Samedi", "Présente l’objectif et ce qui a été accepté ou refusé. Réordonne le Product Backlog avec les retours.", "Anime la rétrospective. Note l’amélioration retenue.", "Montrent le produit en ligne. Choisissent le travail du sprint suivant."],
          ["Dimanche à vendredi", "Répond aux questions sur les éléments.", "Veille à ce que le Daily ait lieu et reste court. Note les obstacles.", "Ajustent le plan. Tiennent le Sprint Backlog à jour."],
          ["Milieu de semaine", "Précise les éléments, écrit les critères d’acceptation.", "Protège l’équipe des demandes qui arrivent hors du Product Owner.", "Posent leurs questions, signalent ce qui est trop gros."],
          ["Élément prêt", "Vérifie les critères d’acceptation sur le site en ligne.", "—", "Vérifient la définition de « terminé » avant d’annoncer « terminé »."]], sm=True), True),
    S("info", "2.6", "Où chaque pièce de Scrum se trouve dans Jira",
      '<p>Jira affiche ce que vous y mettez ; il ne fait pas Scrum à votre place. Les noms des menus peuvent varier selon la version.</p>'
      + T(["Pièce de Scrum", "Où la mettre dans Jira"], [
          ["Objectif de produit", "La description du projet, ou un ticket épinglé en haut du backlog."],
          ["Product Backlog", "La vue « Backlog » : un ticket par élément, ordonné par glisser-déposer."],
          ["Sprint et objectif du sprint", "« Créer un sprint », puis « Démarrer le sprint » : Jira demande les dates et l’objectif."],
          ["Sprint Backlog", "Le tableau du sprint actif, avec les colonnes « À faire », « En cours », « Terminé »."],
          ["Critères d’acceptation", "La description de chaque ticket."],
          ["Définition de « terminé »", "Pas de case prévue : écrivez-la dans la description du projet et citez-la à chaque revue."],
          ["Incrément", "Pas dans Jira : c’est le site en ligne lui-même."]], sm=True), True),
    S("do", "2.6", "Vrai ou faux selon le Guide Scrum 2020 : huit affirmations courantes",
      ITEMS(["Le Scrum Master est le chef de projet de l’équipe.",
             "Scrum impose les récits utilisateur et les points d’estimation.",
             "On ne prolonge pas un sprint pour finir le travail.",
             "Le Daily Scrum sert à rendre compte au Product Owner.",
             "Un élément qui ne remplit pas la définition de « terminé » ne fait pas partie de l’incrément.",
             "On ne peut livrer qu’une fois par sprint, à la revue.",
             "Le Product Owner peut être un comité de trois directeurs.",
             "Les Developers peuvent renégocier le contenu du sprint avec le Product Owner si l’objectif du sprint reste le même."]) + ON_PAGE, True),
    S("sol", "2.6", "Les huit affirmations : trois vraies, cinq fausses",
      ANS([("Le Scrum Master est le chef de projet", "Faux", "Il aide l’équipe à bien utiliser Scrum."),
           ("Scrum impose récits et points", "Faux", "Le Guide ne les mentionne pas."),
           ("On ne prolonge pas un sprint", "Vrai", "Ce qui n’est pas fini retourne au Product Backlog."),
           ("Le Daily rend compte au Product Owner", "Faux", "Il sert aux Developers à ajuster leur plan."),
           ("Pas terminé = pas dans l’incrément", "Vrai", "C’est la règle du Guide."),
           ("Une seule livraison, à la revue", "Faux", "On livre dès qu’un incrément est terminé."),
           ("Un comité comme Product Owner", "Faux", "C’est une seule personne."),
           ("Renégocier le contenu, pas l’objectif", "Vrai", "L’objectif et la qualité restent.")]), True),

    S("do", "2.7", "Remettez en état le plan de sprint de l’équipe de la boulangerie",
      '<p>La boulangère jette chaque dimanche environ un tiers de son pain, faute de savoir combien cuire (chiffre du scénario). Elle veut que ses clients puissent le précommander. Le tableau de l’équipe met le nouveau logo en premier. Les Developers ont <b>six heures</b> de travail cette semaine.</p>'
      + T(["Élément", "Durée estimée"], [["Formulaire de précommande", "2 h"], ["E-mail de confirmation à la boulangère", "2 h"], ["Test sur téléphone et par un autre membre", "1 h"],
                                       ["Horaires du jour en page d’accueil", "1 h"], ["Nouveau logo", "2 h"], ["Version anglaise", "4 h"]], sm=True), True),
    S("do", "2.7", "Les trois cases à remplir sur la page, section 2.7",
      '<ol><li><b>Liste du produit</b> (vous jouez le Product Owner) : écrivez l’objectif de produit, ordonnez les six éléments et justifiez le premier en une phrase.</li>'
      '<li><b>Plan du sprint</b> (vous jouez les Developers) : écrivez l’objectif du sprint en une phrase qui dit ce que le client pourra faire, puis la sélection qui tient dans six heures et l’ordre du travail.</li>'
      '<li><b>État du résultat</b> : jeudi, le testeur découvre qu’une commande passée pour un lundi, jour de fermeture, est acceptée. Écrivez ce qui compte comme terminé, ce qui ne compte pas, et la règle qui vous permet de trancher.</li></ol>'
      '<p>Cet exercice vous fait utiliser les trois artefacts ensemble, comme vous le ferez cet après-midi avec votre client.</p>'),
    S("sol", "2.7", "Une réponse possible",
      '<p><b>Objectif de produit :</b> les clients du quartier commandent leur pain en ligne, et la boulangère sait combien cuire. <b>Ordre :</b> formulaire, e-mail, test, horaires, logo, version anglaise. Le formulaire passe en premier parce qu’il agit directement sur le pain jeté ; le logo n’y change rien.</p>'
      '<p><b>Objectif du sprint :</b> un client précommande son pain du dimanche, et la boulangère reçoit la commande par e-mail. <b>Sélection :</b> formulaire 2 h + e-mail 2 h + test 1 h = 5 h. L’heure restante absorbe les imprévus ; les horaires (1 h) ne sont pris que si tout le reste est fini.</p>'
      '<p><b>État :</b> le formulaire accepte un jour de fermeture, il ne remplit donc pas son critère d’acceptation. Il ne fait pas partie de l’incrément et n’est pas présenté comme terminé, même si l’e-mail fonctionne. L’équipe le corrige avant la fin du sprint si elle le peut ; sinon il retourne au Product Backlog. L’objectif du sprint n’est pas atteint, et l’équipe le dit à la revue.</p>', True),

    S("do", "2.8", "Le quiz : dix décisions Scrum",
      '<ul><li>Le quiz est sur la page, section 2.8. Il s’ouvre quand l’enseignant le lance.</li>'
      '<li>Répondez seul·e, sans assistant d’IA. Le quiz compte dans la participation.</li>'
      '<li>Après chaque réponse, lisez l’explication et retrouvez dans les tableaux du matin la règle qui vous permet de trancher.</li></ul>'),
    S("sol", "2.8", "Les réponses du quiz",
      '<ol><li>Consulter où les usagers abandonnent le formulaire : c’est l’inspection.</li>'
      '<li>Montrer le test qui a échoué et demander de l’aide : courage et ouverture.</li>'
      '<li>Le Product Owner répond de l’ordre du Product Backlog.</li>'
      '<li>Les Developers conçoivent les essais.</li>'
      '<li>Il faut ajouter l’objectif du sprint et le plan.</li>'
      '<li>Le reçu reste hors de l’incrément ; le travail inachevé retourne au Product Backlog.</li>'
      '<li>On livre dès que le résultat est utilisable et respecte la définition de « terminé ».</li>'
      '<li>Les Developers rediscutent du contenu avec le Product Owner, l’objectif et la qualité restent.</li>'
      '<li>Ils repartent avec un plan de travail adapté.</li>'
      '<li>Les notifications vont en revue, le test tardif en rétrospective.</li></ol>', True),
    S("info", "", "Cet après-midi : votre client vient vous demander une plateforme de formation en ligne",
      '<ul><li>À 13h30, le directeur du CAMJ, un centre d’apprentissage des métiers techniques à La Chaux-de-Fonds, vient vous voir pour la première fois. L’enseignant joue ce rôle.</li>'
      '<li>Vous lisez sa lettre (section 2.9), vous formez deux équipes de quatre, vous choisissez dans chacune qui est Product Owner et qui est Scrum Master, et vous préparez vos questions.</li>'
      '<li>Vous menez l’entretien de découverte, puis vous écrivez l’objectif de produit et le Product Backlog, et vous planifiez le sprint 1.</li>'
      '<li>Une plateforme de formation en ligne (LMS) est un site où les apprenti·e·s suivent des cours et font des quiz, et où leurs formateurs voient qui a fait quoi.</li>'
      '<li>Chaque équipe construit sa propre version de la plateforme avec ses assistants d’IA. La première version de chaque plateforme est en ligne ce soir, et deux sprints suivent d’ici au 12 décembre.</li></ul>'
      '<p>Tout ce que vous avez vu ce matin sert cet après-midi : les responsabilités, la planification, le Product Backlog et la définition de « terminé ».</p>'),
]


def render(slides, title, footer="MPM 503 · Journée 2 · le matin"):
    n = len(slides)
    parts = []
    for i, sl in enumerate(slides):
        foot = '<div class="foot"><span>' + footer + '</span><span>' + str(i + 1) + ' / ' + str(n) + '</span></div>'
        if sl["k"] == "title":
            parts.append('<section class="slide k-title"><h1>' + sl["title"] + '</h1><div class="ps">' + sl["ps"] + '</div>' + foot + '</section>')
        elif sl["k"] == "part":
            parts.append('<section class="slide k-part"><div class="pn">' + sl["pn"] + '</div><h1>' + sl["title"] + '</h1><div class="ps">' + sl["ps"] + '</div>' + foot + '</section>')
        else:
            tag = TAGS[sl["k"]]
            parts.append('<section class="slide k-' + sl["k"] + '"><div class="top"><span class="step">' + sl["step"] + '</span>' +
                         ('<span class="tag">' + tag + '</span>' if tag else '') + '</div><h1>' + sl["title"] + '</h1><div class="body' + (' tight' if sl.get("tight") else '') + '">' + sl["body"] + '</div>' + foot + '</section>')
    return ('<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">\n'
            '<title>' + title + '</title><style>' + CSS + '</style></head><body><div class="stage" id="stage">\n' + "\n".join(parts) +
            '\n</div><div class="bar" id="bar"></div><div class="help">← → ou espace · F plein écran · tapez un numéro puis Entrée</div>\n<script>' + JS + '</script></body></html>')


def build():
    full = render(SLIDES, "MPM 503 · Journée 2 · Scrum en entier (enseignant)")
    student = render([s for s in SLIDES if s["k"] != "sol"], "MPM 503 · Journée 2 · Scrum en entier")
    os.makedirs(os.path.join(ROOT, "_private"), exist_ok=True)
    open(os.path.join(ROOT, "_private", "journee2-slides.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee2-slides-enseignant.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee2-slides.html"), "w", encoding="utf-8").write(student)
    print("slides:", len(SLIDES), "with solutions;", len([s for s in SLIDES if s["k"] != "sol"]), "for students")


if __name__ == "__main__":
    build()
