# -*- coding: utf-8 -*-
"""Hand-written replacements for from_fl3.py. Keys: the FL III séance number
(pages), 'bloc.js', or (séance, 'deck') / (séance, 'transcript').
Each pair is (text in the FL III file, text for FL&C); a pair that no longer
matches stops the build."""
import re

T1_S1 = '''<section class="screen" id="s1">
  <button class="crumb" data-home>← Menu du thème</button>
  <div class="sec-head"><div class="kicker">Section 1.1 · Partie 1</div><span class="mode m-ex">🎤 Exposé</span><h2>Le module : quatre blocs, dix thèmes, un examen</h2></div>
  <p class="ex-note">Exposé de l’enseignant. S’il n’a pas lieu, lisez cette section seul·e, puis faites le vrai/faux en bas de page.</p>

  <div class="card">
    <span class="label def">Le plan du module</span>
    <h3>Quatre blocs de 3 h 30 sur Zoom, dix thèmes</h3>
    <div class="tblwrap"><table class="fx txt">
      <tr><th>Bloc</th><th>Date</th><th>Thèmes</th></tr>
      <tr><td>1</td><td>mar. 19.01.2027</td><td>1 Création · 2 Transformation · 3 Assainissement · 4 Liquidation</td></tr>
      <tr><td>2</td><td>mar. 26.01.2027</td><td>5 Évaluation d’entreprise · 6 Fusion · 7 Scission et transfert de patrimoine</td></tr>
      <tr><td>3</td><td>jeu. 28.01.2027</td><td>8 Comptes consolidés : le groupe et son capital · la mise en équivalence (thème 9, sections 9.4 et 9.5)</td></tr>
      <tr><td>4</td><td>mar. 09.02.2027</td><td>9 Comptes consolidés : éliminations et feuille de consolidation · 10 Coûts de processus et préparation à l’examen</td></tr>
      <tr><td>Examen</td><td>lun. 15.03.2027</td><td>Examen écrit sur Inspera, 120 minutes</td></tr>
    </table></div>
    <p>Le module compte 180 heures de travail : 14 heures de cours et 166 heures d’étude autonome. Un bloc ne suffit donc pas à traiter un thème en entier. En classe, l’enseignant expose la théorie de chaque thème et la classe résout un cas. Les autres cas de la page sont à faire seul·e après le bloc : la page corrige chaque réponse tout de suite.</p>
    <p>Dans le menu de chaque thème, une étiquette dit pour chaque section si elle est traitée <b>en classe</b> ou si vous la faites <b>seul·e, après le bloc</b>.</p>
  </div>

  <div class="card">
    <span class="label def">L’évaluation</span>
    <h3>Une seule note : l’examen écrit</h3>
    <div class="tblwrap"><table class="fx txt">
      <tr><th></th><th>Examen écrit</th></tr>
      <tr><td>Forme</td><td>120 points · 120 minutes · individuel · open book et calculatrice · sur la plateforme <b>Inspera</b></td></tr>
      <tr><td>Quand</td><td><b>lundi 15 mars 2027</b></td></tr>
      <tr><td>Contenu</td><td>les quatre domaines du module : cas particuliers de la comptabilité financière (thèmes 1 à 4, 6 et 7), évaluation d’entreprise (thème 5), comptes consolidés (thèmes 8 et 9), coûts de processus (thème 10) ; questions ouvertes, questions fermées corrigées automatiquement, écritures à compléter, calculs</td></tr>
      <tr><td>Règles</td><td>environ une minute par point ; l’énoncé dit pour quoi les points sont attribués</td></tr>
    </table></div>
    <p>La note va de 1 à 6. Il n’y a pas de travail noté pendant le module : les cas de ce site servent à vous entraîner, dans les formats de l’examen, avec d’autres chiffres.</p>
  </div>

  <div class="card">
    <span class="label def">Ce site</span>
    <h3>Comment un thème se déroule</h3>
    <ul>
      <li><strong>À la maison, avant le bloc</strong> : le chapitre du manuel et ses exercices (le volume des solutions sert à se corriger). Sans cette préparation, 3 h 30 ne suffisent pas pour trois ou quatre thèmes.</li>
      <li><strong>🎤 Exposé</strong> : le mécanisme, la loi, les écritures. Il est écrit en entier sur la page, pour être relu seul·e ; les diapositives sont liées en haut de la page : 🖥️ pour les afficher, ⬇ PDF pour les télécharger.</li>
      <li><strong>🛠 Atelier ou cas</strong> : en classe, vous résolvez un cas avec l’enseignant. Après le bloc, vous faites les autres cas, seul·e ou à deux. Chaque écriture et chaque montant se vérifie sur la page, autant de fois qu’il le faut. Les champs ✍ sont enregistrés et lus par l’enseignant.</li>
      <li><strong>✅ Quiz</strong> : des questions au format de l’examen. L’enseignant ouvre le quiz ; il reste ouvert ensuite.</li>
      <li><strong>Les manuels</strong> : Comptabilité financière 3 (chap. 2, 4, 5, 6, 7, 8), Comptes consolidés (chap. 10 à 14), Fondements de l’évaluation d’entreprise (BRW112), Comptabilité analytique d’exploitation (coûts de processus).</li>
    </ul>
  </div>

  <div class="card">
    <span class="label play">Vérifiez</span>
    <h3>Vrai ou faux ?</h3>
    <div class="lab">
      <div class="lab-title">Le module</div>
      <div id="modRows"></div>
      <div class="caption" id="modRowsCap"></div>
    </div>
  </div>
  <div class="sec-status" data-sec="s1" data-need="Le vrai/faux termine cette section."></div>

  <div class="nav-foot">
    <button class="btn ghost" data-home>← Menu</button>
    <button class="btn" data-next="s2">Suite : la vie juridique d’une entreprise →</button>
  </div>
</section>'''

T1_MOD = '''buildClassify('modRows','modRowsCap',[['V','Vrai'],['F','Faux']],[
  {s:'L’examen écrit du 15 mars 2027 dure 120 minutes pour 120 points, open book',a:'V',w:'Environ une minute par point ; manuels, notes, CO et calculatrice autorisés.'},
  {s:'La note du module vient d’un seul contrôle : l’examen écrit',a:'V',w:'Le plan d’enseignement prévoit un examen écrit. Aucun travail n’est noté pendant le module.'},
  {s:'Les quatre blocs suffisent : il n’y a rien à faire entre deux blocs',a:'F',w:'Le module compte 180 heures, dont 14 en classe. Les sections marquées « Seul·e, après le bloc » se font entre les blocs.'},
  {s:'La page dit tout de suite si une écriture ou un montant est juste',a:'V',w:'Une réponse fausse se corrige autant de fois qu’il le faut ; la page affiche alors une explication.'},
  {s:'L’évaluation d’entreprise (thème 5) est traitée avant la fusion (thème 6)',a:'V',w:'Le rapport d’échange d’une fusion se calcule à partir de la valeur des deux sociétés.'},
  {s:'La présence aux blocs est obligatoire',a:'F',w:'Aucune obligation de présence (plan d’enseignement). Mais chaque bloc suppose les chapitres lus et les exercices faits.'}
],'les règles du module sont connues.',null);'''

PATCHES = {
    1: [
        (re.compile(r'<section class="screen" id="s1">.*?</section>', re.S), lambda m: T1_S1),
        (re.compile(r"buildClassify\('modRows'.*?'les règles du module sont connues\.',null\);", re.S), lambda m: T1_MOD),
        ('— le module, l’EEA et l’examen Inspera ; ', '— le module et l’examen Inspera ; '),
        (' ; quatre exercices de fondation dans la dernière heure.', ' ; quatre exercices de fondation.'),
        ('Une première partie sur le fonctionnement du module — le plan de cours, l’exercice d’étude autonome (EEA) publié ce soir, l’examen Inspera du 25 janvier. Puis',
         'Une première partie sur le fonctionnement du module : les quatre blocs, les dix thèmes, l’examen Inspera du 15 mars 2027. Puis'),
        ('et la dernière heure est faite de quatre exercices de fondation que vous corrigez sur la page.', 'et vous faites quatre exercices de fondation que vous corrigez sur la page.'),
        ('Avant le bloc, à la maison — cochez', 'Avant le bloc 1, à la maison — cochez'),
        ('c’est la première question à poser ce soir.', 'c’est la première question à poser en classe.'),
        ('que les écritures de ce soir traduisent en comptes', 'que les écritures de ce thème traduisent en comptes'),
        ('Les quatre cas sont nouveaux : aucun n’est dans le manuel ni dans l’EEA.', 'Les quatre cas sont nouveaux : aucun n’est dans le manuel.'),
        (' (mardi 17 novembre, 17h30) — à la maison</b>', '</b>'),
        ("name:'Le module : dix séances, un EEA, un examen',tag:'Plan de cours · EEA 20 % · examen Inspera 25 janvier 2027'",
         "name:'Le module : quatre blocs, dix thèmes, un examen',tag:'Le plan du module · l’examen Inspera du 15 mars 2027 · comment travailler entre les blocs'"),
    ],
    'bloc.js': [
        ("(b.label||('Partie '+b.n))+' · '+b.t+'</span><span", "(b.label||('Partie '+b.n))+(b.t?' · '+b.t:'')+'</span><span"),
    ],
}
DECK_PATCHES = {}
INCLASS = {}

PATCHES[1] += [
    ('les règles comptables de ce soir viennent', 'les règles comptables de ce thème viennent'),
    ('on la <b>fonde</b> (ce soir)', 'on la <b>fonde</b> (ce thème)'),
    ('fondée ce soir ;', 'fondée dans ce thème ;'),
    ('Rôles · en salle de sous-groupe', 'Rôles · à deux'),
    ('En salle de sous-groupe : l’un passe l’écriture, l’autre la contrôle avant de cliquer « Vérifier », et on alterne.',
     'Si vous travaillez à deux : l’un passe l’écriture, l’autre la contrôle avant de cliquer « Vérifier », puis vous échangez les rôles.'),
    ('Suite : la dernière heure, quatre exercices →', 'Suite : quatre exercices de fondation →'),
    ('Section 1.6 · Partie 2 · 20h00–20h50', 'Section 1.6 · Partie 2'),
    ('⏱ Dernière heure · quatre exercices', '🛠 Quatre exercices'),
    ('sans regarder vos réponses de ce soir, en vingt minutes : chaque', 'sans regarder vos réponses : chaque'),
    ('la dernière heure : quatre exercices', 'quatre exercices de fondation'),
    ("name:'La dernière heure : quatre exercices'", "name:'Quatre exercices de fondation'"),
]

PATCHES[2] = [
    ('— l’exercice typique de l’EEA et de l’examen.', '— l’exercice typique de l’examen.'),
    ('sur le même compte que mardi.', 'avec votre adresse e-mail.'),
    ('C’est la méthode de l’exercice typique de l’EEA (§ 1) et de l’examen.', 'C’est la méthode de l’exercice typique de l’examen.'),
    ('<b>Avant le thème 6 (jeudi 19 novembre, 17h30)</b> : lire Comptabilité financière 3, chapitre 5 (fusion).',
     '<b>Avant le thème 3</b> : lire Comptabilité financière 3, chapitre 6 (assainissement).'),
    ('Onze questions · lancé en classe · EEA § 1 réalisable', 'Onze questions · lancé en classe'),
    ('Bien. Relisez 2.3 avant de faire l’EEA § 1.', 'Bien. Relisez 2.3.'),
    ('Reprenez 2.3 et refaites 2.4 avant l’EEA § 1.', 'Reprenez 2.3 et refaites 2.4.'),
]

# the two FL III Saturday pages (séances 4 and 5 → themes 7 and 3) share their logistics
SATURDAY = [
    ('<li><b>Si vous travaillez en groupe :</b> sur Zoom, l’enseignant ouvre une salle de discussion par groupe ; à Lausanne, vous vous asseyez à la même table. Une personne partage son écran et entre les réponses ; les autres calculent et contrôlent.</li>',
     '<li><b>Si vous travaillez à deux :</b> appelez-vous sur Zoom. Une personne partage son écran et entre les réponses ; l’autre calcule et contrôle.</li>'),
    (', ou appelez-le dans votre salle', ''),
    ('C’est ce texte que vous lirez à la classe.', 'L’enseignant lit ce texte avant le bloc suivant.'),
    ('<li><b>Retour en classe.</b> Chaque cas', '<li><b>Si un cas est repris en classe.</b> Chaque cas'),
    ('Retour en classe · ce que vous montrez', 'Si le cas est repris en classe · ce que vous montrez'),
    ('que vous résolvez et montrez', 'que vous résolvez seul·e ou à deux'),
    ('à deux ou trois', 'seul·e ou à deux'),
]

PATCHES[5] = SATURDAY + [
    ('Cet après-midi : le diagnostic', 'Dans ce thème : le diagnostic'),
    (re.compile(r'<ol class="jour">\s*<li><b>Sections 3\.1 et 3\.2 · l’enseignant explique</b>(.*?)</li>.*?</ol>\s*<p>Les cas 3 et 4 continuent.*?</p>\s*<p>Le quiz \(section 3\.8\).*?</p>', re.S),
     lambda m: '''<ol class="jour">
      <li><b>Sections 3.1 et 3.2 · l’enseignant explique</b>''' + m.group(1) + '''</li>
      <li><b>Section 3.3 · un atelier avec la classe.</b> Vous appliquez l’exposé à Alpibois Design SA, une entreprise fictive qui a une perte de capital. La page vérifie chaque montant et chaque écriture.</li>
      <li><b>Section 3.4 · seul·e, après le bloc.</b> Menuiserie Vallotton SA : vous établissez le bilan avant et après l’assainissement.</li>
      <li><b>Section 3.5 · cas 3, après le bloc.</b> Vous diagnostiquez et vous assainissez une société anonyme surendettée. Vous travaillez seul·e ou à deux.</li>
      <li><b>Section 3.6 · cas 4, après le bloc 2.</b> Vous contrôlez douze points d’un dossier, vous trouvez ceux qui sont faux et vous les corrigez. Ce cas reprend la création, la transformation, l’assainissement et la scission. La scission est le thème 7 : faites ce cas après le bloc 2.</li>
      <li><b>Si un cas est repris en classe.</b> Chaque cas se termine par une carte « Si le cas est repris en classe · ce que vous montrez » : elle dit quel écran vous partagez, ce que vous expliquez et quel texte vous lisez.</li>
      <li><b>Section 3.7.</b> Vous écrivez ce qui reste flou ; l’enseignant lit ce champ avant le bloc suivant.</li>
      <li><b>Section 3.8 · le quiz.</b> Onze questions au format de l’examen. L’enseignant l’ouvre à la fin du bloc.</li>
    </ol>
    <p>Les cas 3 et 4 utilisent l’entreprise fictive <b>Cafés Cuendet</b>. Son histoire commence dans le <a href="theme7.html">thème 7</a> (cas 1 et 2), mais chaque cas donne toutes ses données : vous pouvez faire le cas 3 sans avoir fait les cas 1 et 2.</p>'''),
    ('Fin du samedi : l’EEA et la suite', 'Pour la suite'),
    (re.compile(r'<span class="label why">L’EEA · §§ 3 et 4 réalisables</span>\s*<p>.*?</p>\s*<p><b>Avant le thème 4 \(mardi 24 novembre, 17h30, Zoom\)</b> : lire', re.S),
     lambda m: '<span class="label why">Avant le thème 4</span>\n    <p>Lire'),
    ('Ce qui reste flou après ce samedi —', 'Ce qui reste flou après ce thème —'),
    ('data-worklabel="Fin du samedi — ce qui reste flou"', 'data-worklabel="Thème 3 — ce qui reste flou"'),
    ('Le champ termine cette section — et le samedi.', 'Le champ termine cette section.'),
    ('Suite : fin du samedi →', 'Suite →'),
    ("name:'Fin du samedi',tag:'L’EEA §§ 3 et 4 · ce qui reste flou'", "name:'Pour la suite',tag:'Ce qui reste flou · avant le thème 4'"),
    ('<span class="label why">Après cette journée</span>', '<span class="label why">Pour vous entraîner encore</span>'),
    ('terminent ce cas — et la journée.', 'terminent ce cas.'),
]

PATCHES[6] = [
    ('Ce soir : le déroulement légal', 'Dans ce thème : le déroulement légal'),
    ('Avant le thème 5 · mardi 1er décembre, 17h30', 'Avant le thème 5 · bloc 2, mardi 26 janvier 2027'),
    ('Mardi 1er décembre : valeur substantielle, valeur de rendement, méthode des praticiens, DCF — et le § 6 de l’EEA.',
     'Le thème 5 traite la valeur substantielle, la valeur de rendement, la méthode des praticiens et le DCF.'),
    ("tag:'L’EEA § 5 · ce qui reste flou'", "tag:'Ce qui reste flou · avant le bloc 2'"),
]

# ---- thème 5 · évaluation (FL III séance 7)
PATCHES[7] = [
    (re.compile(r'<span class="label why">Avant le thème 8 · mardi 8 décembre, 17h30</span>\s*<ul>\s*<li>.*?</li>', re.S),
     lambda m: '<span class="label why">Avant le thème 6</span>\n    <ul>\n      <li>Lire Comptabilité financière 3, chapitre 5 (fusion) : le thème 6 calcule un rapport d’échange à partir de la valeur de deux sociétés.</li>'),
    ("tag:'Ce qui reste flou · EEA § 6 · lire avant le 8 décembre'", "tag:'Ce qui reste flou · lire avant le thème 6'"),
]

# ---- thème 6 · fusion (FL III séance 3)
PATCHES[3] = [
    ('sur le même compte que les séances précédentes', 'avec votre adresse e-mail'),
    ("tag:'Ce qui reste flou · EEA § 2'", "tag:'Ce qui reste flou'"),
    ('Bien. Reprenez les écritures du cas 1 avant de faire l’EEA § 2.', 'Bien. Reprenez les écritures du cas 1.'),
    ('Relisez 6.1 et refaites les cas 1 et 3 avant l’EEA § 2.', 'Relisez 6.1 et refaites les cas 1 et 3.'),
]

# ---- thème 7 · scission et transfert (FL III séance 4)
PATCHES[4] = SATURDAY + [
    ('Ce matin, l’enseignant explique les deux opérations. Vous résolvez ensuite deux cas sur une entreprise fictive, Cafés Cuendet, et vous montrez votre résultat à la classe.',
     'L’enseignant explique les deux opérations. Vous résolvez ensuite deux cas sur une entreprise fictive, Cafés Cuendet.'),
    (re.compile(r'<li><b>Sections 7\.3 et 7\.4 · deux ateliers avec la classe\.</b>.*?</li>', re.S),
     lambda m: '<li><b>Section 7.3 · un atelier avec la classe.</b> L’enseignant pose les questions, vous répondez, puis vous vérifiez la réponse sur la page : vous coupez Alpibois Design SA en deux (scission).</li>\n'
               '      <li><b>Section 7.4 · seul·e, après le bloc.</b> Alpibois SA cède son parc de véhicules (transfert de patrimoine). La page vérifie chaque montant et chaque écriture.</li>'),
    ('<li><b>Section 7.5 · cas 1.</b>', '<li><b>Section 7.5 · cas 1, après le bloc.</b>'),
    ('<li><b>Section 7.6 · cas 2.</b>', '<li><b>Section 7.6 · cas 2, après le bloc.</b>'),
    ('Les cas 3 et 4, cet après-midi dans le <a href="theme3.html">thème 3</a>, continuent son histoire. À l’examen du 25 janvier 2027, la partie « cas particuliers » vaut 50 points sur 120 et chaque question a la forme de ces cas :',
     'Les cas 3 et 4, dans le <a href="theme3.html">thème 3</a>, continuent son histoire. À l’examen du 15 mars 2027, chaque question de la partie « cas particuliers » a la forme de ces cas :'),
    (re.compile(r'\s*<div class="card">\s*<span class="label idea">Thème 6 · la fusion</span>.*?</div>', re.S), lambda m: ''),
    ('<span class="label idea">Sur l’écran de la salle et sur Zoom</span>', '<span class="label idea">Sur l’écran partagé</span>'),
    ('Cinq catégories, vingt-cinq questions sur les quatre premières séances. Deux équipes : la salle contre Zoom.',
     'Cinq catégories, vingt-cinq questions sur la création, la transformation, la fusion et la scission. Deux équipes, ou deux joueurs.'),
    ('Ouvrir le Jeopardy (écran de la salle) ↗', 'Ouvrir le Jeopardy ↗'),
    (re.compile(r'<span class="label why">L’EEA · où en êtes-vous \?</span>\s*<p>.*?</p>', re.S), lambda m: '<span class="label why">Ce qui reste flou</span>'),
    ('Ce qui reste flou après cette matinée —', 'Ce qui reste flou après ce thème —'),
    ('data-worklabel="Fin de la matinée — ce qui reste flou"', 'data-worklabel="Thème 7 — ce qui reste flou"'),
    ('Le champ termine cette section — et la matinée.', 'Le champ termine cette section.'),
    ('<b>Rejouez le Jeopardy</b> des thèmes 1 à 7 (section 7.9), en équipe.', '<b>Rejouez le Jeopardy</b> (section 7.9).'),
    ('<h2>Jeopardy des thèmes 1 à 7</h2>', '<h2>Jeopardy : création, transformation, fusion, scission</h2>'),
    ("name:'Jeopardy des thèmes 1 à 7',tag:'La salle contre Zoom · l’EEA · ce qui reste flou'",
     "name:'Jeopardy : création, transformation, fusion, scission',tag:'Vingt-cinq questions · ce qui reste flou'"),
]

# ---- thème 8 · le groupe et son capital (FL III séance 8)
PATCHES[8] = [
    (re.compile(r'<div class="mi" data-read="r3"><span class="box">✓</span><span><b>Sections 1 à 6 de l’EEA</b>.*?</span></div>', re.S), lambda m: ''),
    ('Le format de la section 5.1 de l’EEA. ', ''),
    (re.compile(r'<span class="label why">Avant le thème ‹9›.*?</ul>', re.S),
     lambda m: '''<span class="label why">La suite du bloc 3, puis le bloc 4</span>
    <ul>
      <li>Le bloc 3 continue avec la mise en équivalence : <a href="theme9.html">thème 9</a>, sections 9.4 et 9.5.</li>
      <li>Avant le bloc 4 (mardi 9 février 2027) : lire <i>Comptes consolidés</i>, chapitre 12 (éliminations), et la section 9.1 du thème 9.</li>
      <li>Refaire le cas 3 (Chevalley) de mémoire : les douze écritures dans l’ordre, sans la page.</li>
    </ul>'''),
    ("tag:'Ce qui reste flou · EEA § 5.1 · lire avant jeudi'", "tag:'Ce qui reste flou · lire avant le bloc 4'"),
    ('Relisez 8.3 et refaites les cas 2 et 3 avant l’examen blanc du thème ‹9›.', 'Relisez 8.3 et refaites les cas 2 et 3.'),
]

# ---- thème 9 · éliminations et mise en équivalence (FL III séance 10)
T9_S7 = '''<section class="screen" id="s7">
  <button class="crumb" data-home>← Menu du thème</button>
  <div class="sec-head"><div class="kicker">Section 9.6 · Partie 2</div><span class="mode m-do">🔁 Bilan</span><h2>Pour la suite</h2></div>
  <div class="card">
    <div class="wb">
      <div class="wq"><span class="qn">✍</span>Ce qui reste flou après ce thème — une notion, un calcul, une écriture. L’enseignant lit ce champ avant le bloc suivant.</div>
      <textarea data-work="t9_flou" data-worklabel="Thème 9 — ce qui reste flou" placeholder="p. ex. Les bénéfices intermédiaires (je confonds encore la marge du début et la variation)…"></textarea>
    </div>
  </div>
  <div class="card">
    <span class="label why">L’examen du 15 mars 2027</span>
    <p>La forme de l’examen, la manière de s’y préparer et un examen d’essai sont dans le <a href="theme10.html">thème 10</a>, section 10.3. Les comptes consolidés (thèmes 8 et 9) sont le domaine qui compte le plus de points.</p>
  </div>
  <div class="sec-status" data-sec="s7" data-need="Le champ termine cette section — et le thème."></div>

  <div class="nav-foot">
    <button class="btn ghost" data-prev="s6">← Retour</button>
    <button class="btn" data-home>Menu du thème</button>
  </div>
</section>'''

PATCHES[10] = [
    (' et l’examen du 25 janvier 2027.">', '.">'),
    ('<h1>Les éliminations et la mise en équivalence, <em>deux thèmes en une séance</em></h1>', '<h1>Les éliminations intragroupe, puis <em>la mise en équivalence</em></h1>'),
    (re.compile(r'<p class="sub">Le thème ‹9› du 10 décembre.*?</p>', re.S),
     lambda m: '<p class="sub">Ce thème est traité sur deux blocs. <b>Au bloc 3</b>, après la consolidation du capital : la mise en équivalence, la méthode pour une participation de 20 % à 50 %, sur deux cas (sections 9.4 et 9.5). <b>Au bloc 4</b> : tout ce que les sociétés d’un groupe se vendent, se prêtent et se versent entre elles, et comment on l’élimine ; le goodwill année après année ; la feuille de consolidation, avec deux cas (sections 9.1 à 9.3).</p>'),
    ('<li>Dire comment l’examen du 25 janvier est construit et à quoi ressemblent ses questions sur Inspera.</li>', ''),
    ('<div class="mi" data-read="r4"><span class="box">✓</span><span><b>Relu</b> la correction de l’examen blanc du thème ‹9›.</span></div>', ''),
    ('Suite : l’examen du 25 janvier →', 'Suite →'),
    (re.compile(r'<section class="screen" id="s7">.*?</section>', re.S), lambda m: T9_S7),
    ("name:'la mise en équivalence · l’examen du 25 janvier'", "name:'la mise en équivalence'"),
    (re.compile(r"\{id:'s7',num:'9\.6',name:'L’examen du 25 janvier',tag:'[^']*',mode:'ex',block:2\}"),
     lambda m: "{id:'s7',num:'9.6',name:'Pour la suite',tag:'Ce qui reste flou · l’examen est présenté dans le thème 10',mode:'do',block:2}"),
]

# ---- the menu of a theme says what is done in class (section ids), per bloc
INCLASS = {
    1: ['s1', 's2', 's3'],
    2: ['s1', 's2'],
    3: ['s1', 's3', 's2'],
    4: ['s1', 's2'],
    5: ['s1', 's2', 's4'],
    6: ['s1', 's2'],
    7: ['s1', 's4', 's3'],
    8: ['s1', 's2', 's3', 's5'],
    9: {'s5': 3, 's1': 4, 's3': 4},      # section -> bloc: this theme runs over two blocs
}

PATCHES['bloc.js'] += [
    ("+modeChip(s)+'</div><div class=\"status\">'",
     "+modeChip(s)+inClassChip(s)+'</div><div class=\"status\">'"),
    ("function renderList(){",
     "/* FL&C: a theme is taught in part of a bloc; the menu says which sections are done in class */\n"
     "function inClassChip(s){var ic=DAY.inclass;if(!ic)return '';var b=Array.isArray(ic)?(ic.indexOf(s.id)>=0?DAY.bloc:0):(ic[s.id]||0);\n"
     "  return b?' <span class=\"mode m-ic\">En classe · bloc '+b+'</span>':' <span class=\"mode m-al\">Seul·e, après le bloc</span>';}\n"
     "function renderList(){"),
]

PATCHES['bloc.js'] += [
    # the presence button of a theme page belongs to the session of its bloc (w1…w4)
    ("StatsPresence.mount({el:document.getElementById('presSlot'),mod:MOD,label:DAY.title});",
     "StatsPresence.mount({el:document.getElementById('presSlot'),mod:(DAY.bloc?'w'+DAY.bloc:MOD),label:(DAY.bloc?'Bloc '+DAY.bloc:DAY.title)});"),
    # themeN.html#s3 opens section s3 (the bloc plan pages link to a section)
    ("initTimers();renderTimeline();renderList();updateBar();secCheck();mountResets();",
     "initTimers();renderTimeline();renderList();updateBar();secCheck();mountResets();\n"
     "  (function(){var h=(location.hash||'').slice(1);if(/^s\\d+$/.test(h)&&document.getElementById(h)){try{show(h);}catch(e){}}})();"),
]

# FL&C does not compare the four accounting standards: the two links to that FL III deck go
PATCHES[10] += [
    (re.compile(r'\s*<a class="home" href="seance9-normes-slides\.html".*?</a>\s*<a class="home" href="files/seance9-normes-slides\.pdf".*?</a>', re.S), lambda m: ''),
]

# ---- decks. Keys: (FL III séance, 'slides')
DECK_PATCHES[(1, 'slides')] = [
    (' : le module, l’EEA et l’examen ; la création', ' : le module et l’examen ; la création'),
    ('les ateliers et les quatre exercices de la dernière heure.', 'les ateliers et quatre exercices de fondation.'),
    (re.compile(r'<h2>Dix séances de 3 h 30, les soirs sur Zoom et un samedi à Lausanne</h2>\s*<ul class="cal">.*?</ul>', re.S),
     lambda m: '''<h2>Quatre blocs de 3 h 30 sur Zoom, dix thèmes, un examen le 15 mars 2027</h2>
      <ul class="cal">
        <li><span class="d">mar. 19.01</span><span><b>Bloc 1</b> · thèmes 1 à 4 : création, transformation, assainissement, liquidation</span></li>
        <li><span class="d">mar. 26.01</span><span><b>Bloc 2</b> · thèmes 5 à 7 : évaluation d’entreprise, fusion, scission et transfert de patrimoine</span></li>
        <li><span class="d">jeu. 28.01</span><span><b>Bloc 3</b> · thème 8 et fin du thème 9 : le groupe et son capital, la mise en équivalence</span></li>
        <li><span class="d">mar. 9.02</span><span><b>Bloc 4</b> · thèmes 9 et 10 : éliminations et feuille de consolidation, coûts de processus, préparation de l’examen</span></li>
        <li><span class="d">lun. 15.03</span><span><b>Examen</b> · 120 minutes, 120 points, sur Inspera, open book</span></li>
      </ul>'''),
    ('<span class="k">Ce soir</span>', '<span class="k">Thème 1</span>'),
    (re.compile(r'<span class="k">Thèmes 2 – 3</span><span>.*?</span></li>'),
     lambda m: '<span class="k">Thèmes 2 et 6</span><span>Charpente Muller Sàrl <b>se transforme</b> en SA · Alpibois <b>absorbe</b> Menuiserie du Jorat SA</span></li>'),
    (re.compile(r'<span class="k">Thèmes 7 – 6</span><span>.*?</span></li>'),
     lambda m: '<span class="k">Thèmes 7, 3 et 4</span><span>Alpibois Design SA est <b>scindée</b> puis <b>assainie</b> · Alpibois Export Sàrl est <b>liquidée</b></span></li>'),
    ('<span class="k">Thèmes 8 – 10</span>', '<span class="k">Thèmes 8 et 9</span>'),
    (re.compile(r'<div class="eyebrow">Atelier 1\.3 · 45 min · à deux, en salle de sous-groupe</div>'), lambda m: '<div class="eyebrow">Atelier 1.3 · avec la classe</div>'),
    ('<div class="eyebrow">Atelier 1.5 · 25 min · à deux</div>', '<div class="eyebrow">Atelier 1.5 · seul·e, après le bloc</div>'),
    ('<div class="num">20h00 – 21h00 · Section 1.6</div>', '<div class="num">Section 1.6 · seul·e, après le bloc</div>'),
    ('<h2>La dernière heure : quatre fondations à comptabiliser, corrigées sur la page</h2>', '<h2>Quatre fondations à comptabiliser, corrigées sur la page</h2>'),
    ('<div class="eyebrow">Section 1.6 · 45 min · seul·e ou à deux</div>', '<div class="eyebrow">Section 1.6 · seul·e, après le bloc</div>'),
    (re.compile(r'<span class="d">([A-D]) · \d+ min</span>'), lambda m: '<span class="d">%s</span>' % m.group(1)),
    ('<div class="eyebrow">Section 1.7 · 10 min</div>', '<div class="eyebrow">Section 1.7</div>'),
    (re.compile(r'data-note="20h00\.[^"]*"'), lambda m: 'data-note=""'),
    (re.compile(r'data-note="Accueil\. Dire que la séance est enregistrée[^"]*"'), lambda m: 'data-note="Accueil. La page du thème est ouverte dans un autre onglet ; le site enregistre le travail une fois connecté."'),
]
DECK_PATCHES[(5, 'slides')] = [(re.compile(r'data-note="Reprise après la pause de midi\.[^"]*"'), lambda m: 'data-note="Faire ouvrir la page du thème 3."')]
