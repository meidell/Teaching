#!/usr/bin/env python3
"""FL III — the deck of séance 3 (la fusion), generated. Built 7 Dec 2026.

Same light design as séances 4–7 (deck.py): very large type, few lines per
slide, and on every content slide a band naming the section and the card of
the séance page holding the same text. The two theory sections (3.1 and 3.3)
are covered in full, one slide per idea. Each case gets its data and an
"à vous" slide listing what to compute, with NO amounts: the PDF goes to
students. Every answer is in the speaker notes (key S).

The only figures that are not on the séance page are two small examples,
labelled "exemple de la diapositive": 600 / 400 (rapport d'échange) and
4 actions à 100 + 1 à 50 (prix d'émission, DPS).

Run:  python3 _build/slides_s3.py && python3 _build/slides_pdf.py seance3
Edit the slides HERE, never in the generated seance3-slides.html.
"""
import io, os
from deck import Deck

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

d = Deck(3, [('3.1', '3.1 Théorie'), ('3.2', '3.2 Cas 1'), ('3.3', '3.3 Théorie'), ('3.4', '3.4 Cas 2'),
             ('3.5', '3.5 Cas 3'), ('3.6', '3.6 Cas 4'), ('3.7', '3.7 Quiz'), ('3.8', '3.8')], gen='slides_s3.py')

C1 = '1 · Deux formes, une contrepartie en actions'
C2 = '2 · La procédure et les créanciers'
C3 = '3 · Le rapport d’échange, l’agio et le compte Fusion'
C4 = '4 · Le problème et les trois leviers'
C5 = '5 · La formule du prix d’émission et le DPS'

# ---------------------------------------------------------------- opening
d.raw('title', """<div class="eyebrow">Financial Leadership III · séance 3 · en ligne (Zoom)</div>
<h1>La fusion : deux sociétés deviennent une seule</h1>
<p>Ouvrez la page de la séance 3 dans un onglet. Chaque diapositive indique, dans la bande du haut, la section et la carte de cette page où se trouve le même texte.</p>
<div class="url">janerikmeidell.com/Kalaidos/fl3/seance3.html</div>""",
      'Accueil. Demander à chacun d’ouvrir la page de la séance 3 et de se connecter avec le même compte que les autres séances. Demander d’ouvrir aussi la LFus sur fedlex dans un onglet, et de sortir la calculatrice.')

d.slide(None, None, 'Ce soir : deux exposés de théorie, puis quatre cas que vous résolvez seul·e', """
<table class="t">
<tr><th>Partie 1</th><th></th></tr>
<tr><td class="k">3.1</td><td>Théorie I : les formes de fusion, la procédure, le rapport d’échange, l’agio</td></tr>
<tr><td class="k">3.2</td><td>Cas 1 : Alpibois SA absorbe Menuiserie du Jorat SA, en trois versions</td></tr>
<tr><th>Partie 2, après la pause</th><th></th></tr>
<tr><td class="k">3.3</td><td>Théorie II : ajuster la valeur de l’action avant la fusion</td></tr>
<tr><td class="k">3.4</td><td>Cas 2 : Clos des Roches SA absorbe Cave de Bonvillars SA</td></tr>
<tr><td class="k">3.5</td><td>Cas 3 : Alpibois SA absorbe Charpenterie Gillièron SA, une société en perte de capital</td></tr>
<tr><td class="k">3.6</td><td>Cas 4 : la fusion par combinaison, Bois Romand SA</td></tr>
<tr><td class="k">3.7 · 3.8</td><td>Le quiz, puis ce qui reste flou</td></tr>
</table>
<p class="small" style="margin-top:.4em">Vous entrez chaque réponse sur votre page, qui la vérifie tout de suite.</p>""",
        'Lire le tableau. Dire que les cas se font seul·e : la page vérifie chaque montant et chaque écriture. La correction en classe ne reprend que les questions manquées.')

# ---------------------------------------------------------------- 3.1
d.raw('part', '<div class="num">Partie 1 · section 3.1 de la page</div><h2>La fusion selon la LFus</h2><p>Une fusion réunit le patrimoine de deux sociétés dans une seule. La loi qui la règle en Suisse est la loi sur la fusion (LFus), art. 3 à 28.</p>',
      'Définir la fusion avant tout. Rappeler le fil du cours : assainissement (séance 5), liquidation (séance 6), et ici la réunion de deux sociétés.')

d.slide('3.1', C1, 'La loi connaît deux formes de fusion : l’absorption et la combinaison', """
<div class="two">
<div class="box"><div class="tag">Art. 3 al. 1 let. a LFus</div><h3>Fusion par absorption</h3><p>Une société reprend tout le patrimoine d’une autre. La société reprise est dissoute <b>sans liquidation</b> et radiée du registre du commerce.</p><p>Ses actionnaires reçoivent des actions de la société absorbante.</p></div>
<div class="box"><div class="tag">Art. 3 al. 1 let. b LFus</div><h3>Fusion par combinaison</h3><p>Deux sociétés ou plus fondent une société nouvelle, qui reprend leurs patrimoines. Toutes les anciennes sociétés sont dissoutes.</p><p>Leurs actionnaires reçoivent des actions de la société nouvelle.</p></div>
</div>
<p class="small" style="margin-top:.7em">Vocabulaire : l’<b>absorbante</b> est la société qui continue ; l’<b>absorbée</b> (ou société transférante) est celle qui disparaît.</p>""",
        'Faire dire la différence par un étudiant : dans l’absorption une société survit ; dans la combinaison aucune. Insister sur « dissoute sans liquidation » : rien n’est vendu, rien n’est remboursé (contraste avec la séance 6).')

d.slide('3.1', C1, 'Le patrimoine passe de plein droit, et les actionnaires sont payés en actions', """
<p class="def"><b>La succession universelle :</b> tous les actifs, toutes les dettes et tous les contrats de la société absorbée passent à l’absorbante en une fois, par l’effet de la loi, sans acte de cession pour chaque élément.</p>
<ul class="pts">
<li>Personne ne paie en argent : la contrepartie est des <b>actions</b>. Les actionnaires de l’absorbée conservent leurs droits (art. 7 al. 1 LFus).</li>
<li><b>La soulte</b> est un petit montant en espèces qui arrondit l’échange. Elle ne dépasse pas <b>10 %</b> de la valeur réelle des parts attribuées (art. 7 al. 2).</li>
<li><b>Le dédommagement</b> est de l’argent versé à la place d’actions. Il faut que 90 % des associés de la société transférante l’acceptent (art. 8 al. 2 et art. 18 al. 5).</li>
</ul>""",
        'Exemple oral de succession universelle : les contrats de travail, le bail et l’hypothèque de l’absorbée passent sans être re-signés. La soulte de 10 % revient dans le cas 1 version B et dans le quiz.')

d.slide('3.1', C1 + ' · deux cas particuliers', 'La fusion simplifiée : une mère qui absorbe sa filiale détenue à 100 % saute quatre étapes', """
<p class="def"><b>La fusion simplifiée</b> (art. 23–24 LFus) s’applique quand l’absorbante détient <b>100 %</b> des parts de l’absorbée, ou quand deux sociétés sœurs sont détenues à 100 % par la même mère.</p>
<ul class="pts">
<li>Ces sociétés se passent du <b>rapport de fusion</b> et de la <b>vérification</b> par un expert-réviseur.</li>
<li>Elles se passent aussi du <b>droit de consultation</b> des associés et de la <b>décision des assemblées générales</b>.</li>
</ul>
<p class="small">Avec 90 % des parts, la simplification est aussi possible, si les minoritaires reçoivent des parts ou un dédommagement.</p>""",
        'Raison : il n’y a aucun actionnaire externe à protéger. C’est l’affirmation 7 du contrôle 1 (« une mère doit faire voter les deux assemblées » : faux).')

d.slide('3.1', C1 + ' · deux cas particuliers', 'Une société en perte de capital peut fusionner, à une condition (art. 6 LFus)', """
<p class="def"><b>La perte de capital :</b> les fonds propres sont tombés sous la moitié du capital-actions et des réserves légales (art. 725a CO). <b>Le découvert</b> est ce qui manque pour revenir à ce seuil.</p>
<div class="formula"><small>Découvert au sens de l’art. 6 LFus</small>50 % × (capital-actions + réserves légales) − fonds propres</div>
<ul class="pts">
<li>La fusion est admise si l’<b>autre société</b> a des fonds propres <b>librement disponibles</b> au moins égaux au découvert, ou si des créanciers <b>postposent</b> leurs créances pour ce montant.</li>
<li>Un <b>expert-réviseur agréé</b> l’atteste.</li>
</ul>""",
        'C’est la fusion dite d’assainissement : une société saine absorbe une société malade, ou l’inverse. Postposer = accepter d’être payé après tous les autres créanciers (séance 5). Le calcul revient au contrôle 2 (réponse 70 000) et au cas 3 (25 000).')

d.slide('3.1', C2, 'La procédure de fusion compte six étapes, dans cet ordre', """
<ol class="steps">
<li><b>Bilan de fusion</b> de chaque société, vieux de six mois au plus (art. 11) ; sinon un bilan intermédiaire.</li>
<li><b>Contrat de fusion</b> écrit, conclu par les conseils d’administration : le rapport d’échange, la soulte, la date de la reprise comptable (art. 12–13).</li>
<li><b>Rapport de fusion</b>, qui justifie le rapport d’échange (art. 14), et <b>vérification</b> par un expert-réviseur agréé (art. 15).</li>
<li><b>Droit de consultation</b> des associés pendant 30 jours avant la décision (art. 16).</li>
<li><b>Décision</b> des assemblées générales, en la forme authentique (art. 18 et 20).</li>
<li><b>Inscription</b> au registre du commerce (art. 21–22).</li>
</ol>""",
        'Lire les six étapes. Demander de retrouver chaque article dans la LFus ouverte dans l’onglet. Les détails des étapes 3 à 6 sont sur les deux diapositives suivantes.')

d.slide('3.1', C2 + ' · étapes 3 à 5', 'Une PME peut renoncer à trois étapes si tous ses associés sont d’accord', """
<p class="def"><b>Une PME au sens de la LFus</b> (art. 2 let. e) : une société non cotée qui reste sous deux de ces trois seuils : total du bilan 20 millions de francs, chiffre d’affaires 40 millions, 250 emplois à plein temps.</p>
<ul class="pts">
<li>Avec l’accord de <b>tous</b> les associés, une PME renonce au <b>rapport de fusion</b>, à la <b>vérification</b> et au <b>droit de consultation</b> (art. 14 al. 2, 15 al. 2, 16 al. 2).</li>
<li>La <b>décision</b> reste obligatoire. Pour une SA, elle demande les deux tiers des voix représentées <b>et</b> la majorité absolue des valeurs nominales représentées (art. 18 al. 1).</li>
</ul>""",
        'Presque toutes les sociétés des cas sont des PME. Faire remarquer : « tous les associés », pas une majorité. La double majorité de l’art. 18 est une question d’examen classique.')

d.slide('3.1', C2 + ' · étape 6 et le piège', 'La fusion devient effective à l’inscription au registre du commerce, et les créanciers agissent après', """
<div class="two">
<div class="box"><div class="tag">Art. 21–22 LFus</div><h3>La date qui compte</h3><p>La fusion déploie ses effets le jour de l’<b>inscription au registre du commerce</b>. L’absorbée est radiée ce jour-là.</p><p>Ce n’est ni la signature du contrat, ni la décision des assemblées.</p></div>
<div class="box"><div class="tag">Art. 25 LFus</div><h3>Les créanciers</h3><p>Ils peuvent exiger des <b>sûretés</b> dans les <b>trois mois</b> qui suivent la publication de la fusion.</p><p>La société y échappe si elle prouve que la fusion ne met pas leurs créances en danger.</p></div>
</div>
<p class="small" style="margin-top:.7em">Dans la scission (séance 4), l’ordre est inverse : l’appel aux créanciers vient <b>avant</b> la décision.</p>""",
        'Deux pièges d’examen : « effective à la décision des assemblées » est faux ; « les créanciers s’opposent avant » est faux. Une sûreté = une garantie (gage, cautionnement) donnée au créancier.')

d.slide('3.1', C3, 'Le rapport d’échange part de la valeur intrinsèque d’une action de chaque société', """
<p class="def"><b>La valeur intrinsèque</b> d’une société : ses fonds propres comptables, plus ses <b>réserves latentes</b>. Une réserve latente : la valeur réelle d’un actif, moins sa valeur au bilan.</p>
<div class="formula"><small>Valeur intrinsèque</small>capital-actions + réserves − pertes reportées + réserves latentes</div>
<div class="formula"><small>Valeur intrinsèque par action</small>valeur intrinsèque ÷ nombre d’actions</div>
<p class="small">Dans les cas de ce soir, le rapport d’échange se fonde sur cette valeur. La séance 7 a montré d’autres méthodes.</p>""",
        'Faire le lien avec la valeur substantielle de la séance 7. Dire que dans la pratique le rapport d’échange se fonde souvent sur une valeur de rendement ; à l’examen, on suit la donnée.')

d.slide('3.1', C3, 'Le rapport d’échange dit combien d’actions de l’absorbante valent une action de l’absorbée', """
<div class="formula"><small>Rapport d’échange</small>valeur d’une action absorbée ÷ valeur d’une action absorbante</div>
<div class="formula"><small>Actions nouvelles à émettre</small>actions absorbées échangées × rapport d’échange</div>
<table class="t">
<tr><th>Exemple de la diapositive</th><th></th></tr>
<tr><td>Une action de l’absorbée vaut 600 CHF ; une action de l’absorbante vaut 400 CHF</td><td class="n">600 ÷ 400 = 1,5</td></tr>
<tr><td>Le rapport se lit : 3 actions absorbantes pour 2 absorbées. L’absorbée a 1'000 actions, toutes échangées</td><td class="n">1'000 × 1,5 = 1'500 actions nouvelles</td></tr>
</table>""",
        'Les chiffres 600 et 400 sont inventés pour la diapositive. Faire dire le rapport dans les deux sens : « 3 pour 2 » veut dire 3 actions de l’absorbante remises contre 2 de l’absorbée. Le mot « échangées » prépare la participation déjà détenue.')

d.slide('3.1', C3, 'L’agio de fusion est ce que l’absorbante reçoit au-dessus du nominal des actions qu’elle émet', """
<div class="formula"><small>Augmentation nominale</small>actions nouvelles × valeur nominale</div>
<div class="formula"><small>Agio de fusion</small>actif net repris − augmentation nominale − soulte</div>
<ul class="pts">
<li>L’<b>actif net repris</b> : les actifs de l’absorbée moins ses dettes, <b>aux valeurs intrinsèques</b>. Ses réserves latentes sont dissoutes, c’est-à-dire inscrites au bilan.</li>
<li>L’agio va à la <b>réserve légale issue du capital</b> (art. 671 al. 2 CO).</li>
<li>L’absorbante <b>garde</b> ses propres réserves latentes hors de son bilan.</li>
</ul>""",
        'Pourquoi dissoudre les réserves latentes de l’absorbée : les actions de l’absorbante sont remises à la valeur intrinsèque, qui les comprend ; l’actif net repris doit correspondre à ce qui est payé en actions. C’est la question 8 du quiz.')

d.slide('3.1', C3, 'Chez l’absorbante, le compte Fusion reçoit les deux côtés et doit finir à zéro', """
<p class="def"><b>Le compte Fusion</b> est un compte de passage dans les livres de l’absorbante : il sert seulement pendant la fusion, et son solde final est zéro.</p>
<table class="t">
<tr><th>Écriture (débit à crédit)</th><th>Ce qu’elle enregistre</th></tr>
<tr><td class="k">Actifs repris à Fusion</td><td>les actifs de l’absorbée, aux valeurs intrinsèques</td></tr>
<tr><td class="k">Fusion à Dettes reprises</td><td>les dettes de l’absorbée</td></tr>
<tr><td class="k">Fusion à Capital-actions</td><td>le nominal des actions nouvelles</td></tr>
<tr><td class="k">Fusion à Réserve légale issue du capital</td><td>l’agio de fusion</td></tr>
</table>
<p class="small" style="margin-top:.5em">S’il y a lieu : <b>Fusion à Banque</b> pour la soulte. Les <b>frais de fusion</b> (notaire, expert-réviseur, registre) sont une charge de l’exercice, jamais un actif : Frais de fusion à Banque.</p>""",
        'Après les deux premières écritures, le compte Fusion montre au crédit l’actif net repris. Les deux suivantes le vident. Si le compte ne finit pas à zéro, il y a une erreur : c’est le contrôle de l’étudiant.')

d.slide('3.1', C3 + ' · une participation déjà détenue', 'Si l’absorbante possède déjà des actions de l’absorbée, ces actions ne s’échangent pas', """
<ul class="pts">
<li>Seules les actions <b>externes</b>, détenues par les autres actionnaires, sont échangées.</li>
<li>La participation sort du bilan : <b>Fusion à Participation</b>, à sa valeur comptable. La part du patrimoine repris qu’elle représente lui est comparée.</li>
</ul>
<div class="two">
<div class="box"><div class="tag">La part reprise vaut plus</div><h3>Bénéfice de fusion</h3><p>Un produit : Fusion à Bénéfice de fusion. Il est imposable chez l’absorbante (art. 61 al. 5 LIFD).</p></div>
<div class="box"><div class="tag">La part reprise vaut moins</div><h3>Perte de fusion</h3><p>Une charge : Perte de fusion à Fusion.</p></div>
</div>""",
        'Exemple du contrôle 2 à garder pour les étudiants (ne pas donner la réponse : 100 000). Dire seulement la méthode : pourcentage détenu × valeur intrinsèque de l’absorbée, comparé à la valeur comptable de la participation. Le cas 1 version C donne un bénéfice, le cas 3 une perte.')

d.slide('3.1', C3 + ' · la neutralité fiscale', 'Une fusion ne déclenche pas d’impôt sur le bénéfice si l’absorbante reprend les valeurs fiscales', """
<p class="def"><b>La neutralité fiscale</b> (art. 61 al. 1 LIFD) : la fusion n’est pas imposée si l’absorbante reprend les <b>valeurs déterminantes pour l’impôt</b> et si l’assujettissement en Suisse continue.</p>
<ul class="pts">
<li>Les réserves latentes inscrites au bilan de fusion commercial restent <b>latentes pour le fisc</b>.</li>
<li>Pour les actionnaires, l’échange d’actions n’est pas un revenu. Une <b>soulte</b> prélevée sur des réserves issues du bénéfice de l’absorbée peut en être un.</li>
<li>Le <b>droit de timbre d’émission</b> n’est pas dû sur les actions émises pour une fusion (art. 6 al. 1 let. a<sup>bis</sup> LT).</li>
</ul>""",
        'Valeurs déterminantes pour l’impôt = les valeurs que le fisc avait admises chez l’absorbée. Conséquence : deux bilans, un commercial (valeurs intrinsèques) et un fiscal (anciennes valeurs). Le droit de timbre est normalement de 1 % sur une émission d’actions.')

d.slide('3.1', 'Contrôle 1 · vrai ou faux — Contrôle 2 · quatre calculs de théorie', 'À vous : huit affirmations sur la LFus, puis quatre calculs', """
<div class="go">Section 3.1, en bas de la page</div>
<ol class="steps">
<li><b>Contrôle 1 :</b> décidez pour chaque affirmation si elle est vraie ou fausse. La page affiche ensuite l’article de loi.</li>
<li><b>Contrôle 2 :</b> calculez un nombre d’actions nouvelles, un agio de fusion avec une soulte, un résultat de fusion sur une participation, et un découvert au sens de l’art. 6 LFus.</li>
<li>La section 3.1 est terminée quand les huit affirmations sont classées et les quatre calculs justes.</li>
</ol>
<p class="small">Seul·e, la LFus ouverte, calculatrice autorisée.</p>""",
        'Contrôle 1 : F (dissoute sans liquidation), V (soulte 10 %), F (inscription au RC), V (sûretés, trois mois), V (PME, tous les associés), F (art. 6), F (fusion simplifiée), V (art. 671 al. 2 CO). Contrôle 2 : 4 500 actions ; agio 270 000 ; bénéfice de fusion 100 000 ; découvert 70 000 (seuil 450 000 − 380 000).', 'todo')

# ---------------------------------------------------------------- 3.2 · cas 1
d.slide('3.2', 'Les données · CHF', 'Cas 1 : Alpibois SA absorbe Menuiserie du Jorat SA, bilans de fusion au 31.12.2026', """
<table class="t">
<tr><th>CHF</th><th>Alpibois SA (absorbante)</th><th>Menuiserie du Jorat SA (absorbée)</th></tr>
<tr><td class="k">Actifs, valeurs comptables</td><td>7'000'000</td><td>3'500'000</td></tr>
<tr><td class="k">Dettes</td><td>3'700'000</td><td>1'400'000</td></tr>
<tr><td class="k">Capital-actions</td><td>2'500'000 (5'000 actions de 500)</td><td>1'000'000 (2'000 actions de 500)</td></tr>
<tr><td class="k">Réserves</td><td>800'000</td><td>1'100'000</td></tr>
<tr><td class="k">Réserves latentes expertisées</td><td>1'700'000</td><td>400'000</td></tr>
</table>
<p class="small" style="margin-top:.6em">Les actionnaires de Jorat reçoivent des actions nouvelles d’Alpibois, de nominal 500. Jorat est reprise aux valeurs intrinsèques ; les réserves latentes d’Alpibois restent hors de son bilan.</p>""",
        'Laisser lire. Vérifier que chacun voit que chaque bilan est équilibré : Alpibois 7 000 000 = 3 700 000 + 2 500 000 + 800 000 ; Jorat 3 500 000 = 1 400 000 + 1 000 000 + 1 100 000.')

d.slide('3.2', 'A · l’échange, les écritures, le bilan de fusion', 'Cas 1, version A, à vous : sept montants, quatre écritures, puis le bilan de fusion', """
<div class="go">Section 3.2, carte A</div>
<ol class="steps">
<li>La <b>valeur intrinsèque</b> de chaque société, puis <b>par action</b>.</li>
<li>Le <b>rapport d’échange</b>, et le nombre d’<b>actions nouvelles</b> qu’Alpibois émet.</li>
<li>L’<b>augmentation nominale</b> du capital-actions et l’<b>agio de fusion</b>.</li>
<li>Les <b>quatre écritures</b> chez Alpibois : actifs repris, dettes reprises, capital-actions, réserve légale issue du capital. Le compte Fusion doit finir à zéro.</li>
<li>Le <b>bilan de fusion</b> d’Alpibois : actifs, dettes, capital-actions, réserve légale issue du capital.</li>
</ol>""",
        'Réponses A : VI Alpibois 5 000 000, Jorat 2 500 000 ; par action 1 000 et 1 250 ; rapport 1,25 = 5 Alpibois pour 4 Jorat ; 2 500 actions nouvelles ; nominal 1 250 000 ; agio 1 250 000. Écritures : a 3 900 000 (3 500 000 + 400 000), b 1 400 000, c 1 250 000, d 1 250 000. Bilan : actifs 10 900 000, dettes 5 100 000, capital 3 750 000, réserve issue du capital 1 250 000 (+ réserves 800 000 = 10 900 000).', 'todo')

d.slide('3.2', 'B · une soulte — C · une participation déjà détenue', 'Cas 1, versions B et C, à vous : la même fusion avec une soulte, puis avec une participation', """
<div class="two">
<div class="box"><div class="tag">Version B · cinq montants</div><h3>Une soulte</h3><p>Les conseils retiennent <b>6 actions Alpibois pour 5 actions Jorat</b>, au lieu du rapport exact.</p><p>Calculez les actions nouvelles, ce que reçoit un actionnaire de Jorat en actions, la soulte par action, la soulte totale, et la soulte maximale de l’art. 7 al. 2 LFus.</p></div>
<div class="box"><div class="tag">Version C · six montants, six écritures</div><h3>Une participation déjà détenue</h3><p>Alpibois détient déjà <b>400 des 2'000 actions</b> de Jorat, achetées <b>420'000</b> et inscrites à l’actif. Le reste est comme dans la version A.</p><p>Calculez les actions échangées, les actions nouvelles, le nominal, l’agio, le résultat de fusion et la part des anciens actionnaires de Jorat dans Alpibois.</p></div>
</div>""",
        'B : 2 400 actions ; 1 200 par action Jorat ; soulte 50 par action ; 100 000 au total (agio 2 500 000 − 1 200 000 − 100 000 = 1 200 000) ; maximum 240 000 (10 % × 2 400 × 1 000). C : 1 600 actions échangées ; 2 000 nouvelles ; nominal 1 000 000 ; agio 1 000 000 (80 % × 2 500 000 − 1 000 000) ; bénéfice de fusion 80 000 (500 000 − 420 000) ; 28,57 % (2 000 ÷ 7 000). Écritures C : a 3 900 000, b 1 400 000, c 420 000, d 1 000 000, e 1 000 000, f 80 000.', 'todo')

# ---------------------------------------------------------------- 3.3
d.raw('part', '<div class="num">Partie 2 · section 3.3 de la page</div><h2>Ajuster la valeur de l’action avant la fusion</h2><p>Quand le rapport d’échange ne donne pas un nombre simple, les deux sociétés modifient la valeur de leurs actions avant de fusionner.</p>',
      'Reprise après la pause. Demander combien ont terminé le cas 1 ; regarder avec « Who did this page » quelles questions ont été manquées et en corriger une ou deux avant de continuer.')

d.slide('3.3', C4, 'Un rapport d’échange de 2,083 est impraticable : les sociétés déplacent la valeur par action', """
<table class="t">
<tr><th>L’exemple de la page, cas 2</th><th></th></tr>
<tr><td>Une action de l’absorbée vaut 150 CHF ; une action de l’absorbante vaut 72 CHF</td><td class="n">150 ÷ 72 = 2,083</td></tr>
<tr><td>Le rapport que les conseils veulent obtenir</td><td class="n">2 pour 1</td></tr>
</table>
<ul class="pts" style="margin-top:.7em">
<li>Une soulte ne suffit pas toujours : elle est limitée à 10 %.</li>
<li>Les conseils modifient donc la valeur <b>par action</b> avant la fusion. Les deux premiers moyens laissent la valeur totale de la société inchangée ou l’augmentent de l’argent apporté ; le troisième la réduit de ce qui est distribué.</li>
<li>Trois moyens : émettre des actions <b>sous la valeur intrinsèque</b>, remettre des <b>actions gratuites</b>, <b>distribuer</b> des réserves.</li>
</ul>""",
        'Faire calculer 150 ÷ 72 à haute voix. Demander pourquoi 2,083 est impraticable : il faudrait remettre 2 083 actions pour 1 000, et la plupart des actionnaires n’ont pas 1 000 actions.')

d.slide('3.3', C4, 'Deux moyens augmentent le nombre d’actions, donc chaque action vaut moins', """
<div class="two">
<div class="box"><div class="tag">Moyen 1</div><h3>Une augmentation de capital émise sous la valeur intrinsèque</h3><p>Les actionnaires actuels souscrivent des actions nouvelles à un prix inférieur à la valeur de l’action.</p><p>La valeur après l’émission est la <b>moyenne pondérée</b> des anciennes et des nouvelles actions. De l’argent <b>entre</b> dans la société.</p></div>
<div class="box"><div class="tag">Moyen 2</div><h3>Des actions gratuites</h3><p>La société remet des actions nouvelles sans rien demander : elles sont libérées par les réserves, qui deviennent du capital-actions.</p><p>La valeur de la société se répartit sur plus d’actions. <b>Aucun argent</b> n’entre.</p></div>
</div>""",
        'Exemple oral pour les actions gratuites (question 11 du quiz, ne pas donner la réponse) : la valeur totale ne change pas, seul le nombre d’actions change.')

d.slide('3.3', C4, 'Le troisième moyen, une distribution, peut coûter 35 % d’impôt anticipé', """
<p class="def"><b>Moyen 3 · une distribution</b> de réserves ou un dividende extraordinaire : chaque action vaut moins, du montant distribué par action. De l’argent <b>sort</b> de la société.</p>
<table class="t">
<tr><th>La distribution est prélevée sur…</th><th>Impôt anticipé de 35 %</th></tr>
<tr><td class="k">des réserves issues du bénéfice</td><td><span class="c">oui</span></td></tr>
<tr><td class="k">la valeur nominale (réduction de capital)</td><td>non</td></tr>
<tr><td class="k">des réserves issues d’apports de capital</td><td>non</td></tr>
</table>
<p class="small" style="margin-top:.6em">Le moyen inverse existe aussi : un <b>regroupement</b> d’actions (deux anciennes pour une nouvelle) double la valeur par action ; une <b>division</b> la réduit.</p>""",
        'Rappel de la séance 6 : l’impôt anticipé est retenu par la société et versé à l’AFC ; l’actionnaire suisse le récupère en déclarant le revenu. C’est la matière du champ écrit du cas 2.')

d.slide('3.3', C5, 'La valeur après une émission est la moyenne pondérée des anciennes et des nouvelles actions', """
<p class="small">Pour <b>a</b> anciennes actions de valeur <b>A</b>, la société émet <b>n</b> actions nouvelles au prix <b>E</b>. La valeur d’une action après l’émission est <b>V</b>.</p>
<div class="formula"><small>Valeur après l’émission</small>V = (a × A + n × E) ÷ (a + n)</div>
<div class="formula"><small>Prix d’émission qui donne la valeur V, pour une action nouvelle (n = 1)</small>E = V × (a + 1) − a × A</div>
<table class="t">
<tr><th>Exemple de la diapositive : 1 action nouvelle pour 4 anciennes</th><th></th></tr>
<tr><td>4 anciennes actions de 100 CHF, 1 nouvelle à 50 CHF</td><td class="n">V = (400 + 50) ÷ 5 = 90</td></tr>
<tr><td>Dans l’autre sens : la valeur voulue est 90</td><td class="n">E = 90 × 5 − 4 × 100 = 50</td></tr>
</table>""",
        'Les chiffres 100 et 50 sont inventés pour la diapositive. Faire refaire le calcul dans les deux sens. Insister sur a + 1 au dénominateur : quatre anciennes plus une nouvelle font cinq.')

d.slide('3.3', C5, 'Le droit préférentiel de souscription vaut ce que perd chaque ancienne action', """
<p class="def"><b>Le droit préférentiel de souscription (DPS) :</b> le droit de chaque actionnaire de souscrire les actions nouvelles en proportion de ses actions (art. 652b CO).</p>
<div class="formula"><small>Valeur du DPS, par ancienne action</small>DPS = A − V = (A − E) ÷ ((a ÷ n) + 1)</div>
<ul class="pts">
<li>Dans l’exemple : 100 − 90 = <b>10</b>, ou (100 − 50) ÷ (4 + 1) = 10.</li>
<li>Si tous les actionnaires souscrivent, personne ne perd.</li>
<li>Un actionnaire qui ne souscrit pas <b>vend son droit</b> et reçoit le DPS : l’émission sous la valeur intrinsèque reste équitable.</li>
</ul>""",
        'Contrôle mental : l’actionnaire avec 4 actions avait 400 ; après, il a 4 × 90 = 360 d’actions plus 4 droits × 10 = 40 s’il vend ses droits. Il n’a rien perdu.')

d.slide('3.3', C5 + ' · le contrôle et le piège', 'Le contrôle de tout ajustement : après l’échange, l’action de l’absorbante vaut autant qu’avant', """
<p class="def"><b>Le contrôle :</b> calculez la valeur intrinsèque d’une action de l’absorbante après la fusion. Si elle a changé, l’un des deux groupes d’actionnaires a payé l’autre, et le rapport d’échange est faux.</p>
<div class="box" style="border-top-color:var(--coral)"><div class="tag" style="color:var(--coral)">Piège d’examen</div><h3>Une émission « 1 pour 5 » se calcule sur 5 anciennes + 1 nouvelle</h3><p>E = V × <b>6</b> − <b>5</b> × A.</p><p>Les deux erreurs les plus fréquentes : compter 5 + 5 actions, ou oublier de multiplier A par 5.</p></div>""",
        'Le contrôle est la question ax6 du cas 2 (réponse 60). Répéter : « 1 pour 5 » = une nouvelle pour cinq anciennes = six actions après.')

d.slide('3.3', 'Contrôle · quatre calculs', 'À vous : quatre calculs sur l’ajustement de la valeur', """
<div class="go">Section 3.3, en bas de la page</div>
<ol class="steps">
<li>La <b>valeur après une émission</b> « 1 pour 5 ».</li>
<li>Le <b>DPS</b> par ancienne action, dans le même cas.</li>
<li>Le <b>prix d’émission</b> qui amène l’action à une valeur donnée, pour une émission « 1 pour 4 ».</li>
<li>L’<b>impôt anticipé</b> sur une distribution prélevée sur des réserves issues du bénéfice.</li>
</ol>
<p class="small">La section 3.3 est terminée quand les quatre calculs sont justes.</p>""",
        'Réponses : 84 ((5 × 90 + 54) ÷ 6) ; DPS 6 ; prix d’émission 20 (100 × 5 − 4 × 120) ; impôt anticipé 31 500 (35 % × 90 000).', 'todo')

# ---------------------------------------------------------------- 3.4 · cas 2
d.slide('3.4', 'Les données · CHF', 'Cas 2 : Clos des Roches SA absorbe Cave de Bonvillars SA, deux domaines viticoles', """
<table class="t">
<tr><th>CHF</th><th>Clos des Roches SA (absorbante)</th><th>Cave de Bonvillars SA (absorbée)</th></tr>
<tr><td class="k">Nombre d’actions</td><td>60'000</td><td>8'000</td></tr>
<tr><td class="k">Valeur nominale</td><td>20</td><td>100</td></tr>
<tr><td class="k">Valeur intrinsèque par action</td><td>72</td><td>150</td></tr>
<tr><td class="k">Réserves issues du bénéfice</td><td>2'400'000</td><td>650'000</td></tr>
</table>
<ul class="pts" style="margin-top:.6em">
<li><b>Clos des Roches</b> émet 1 action nouvelle pour 3 anciennes, à un prix qui ramène la valeur de l’action à <b>60</b>. Les actionnaires actuels souscrivent et paient en banque.</li>
<li><b>Bonvillars</b> distribue une partie de ses réserves issues du bénéfice pour obtenir <b>2 actions Clos des Roches pour 1 action Bonvillars</b>.</li>
</ul>""",
        'C’est le format de la question « ajustement de la valeur des actions » de l’examen. Faire remarquer que les deux sociétés ajustent : l’absorbante par une émission, l’absorbée par une distribution.')

d.slide('3.4', 'A · les deux ajustements — B · la fusion, le contrôle et les écritures', 'Cas 2, à vous : quinze montants, quatre écritures et une explication écrite', """
<div class="go">Section 3.4</div>
<ol class="steps">
<li><b>Chez Clos des Roches :</b> le prix d’émission, le DPS, les actions nouvelles, l’augmentation nominale, l’agio de l’augmentation.</li>
<li><b>Chez Bonvillars :</b> la distribution par action, la distribution totale, l’impôt anticipé.</li>
<li><b>La fusion :</b> les actions émises pour les actionnaires de Bonvillars, l’augmentation nominale, l’actif net repris après la distribution, l’agio de fusion, le total des actions.</li>
<li><b>Le contrôle :</b> la valeur d’une action Clos des Roches après la fusion. Puis le montant net reçu par action Bonvillars.</li>
<li>Les <b>quatre écritures</b> de la distribution chez Bonvillars, et le champ écrit sur l’impôt anticipé.</li>
</ol>""",
        'A : E = 24 ((3 × 72 + E) ÷ 4 = 60) ; DPS 12 ; 20 000 actions ; nominal 400 000 ; agio 80 000 ; distribution 30 par action (150 − 120) ; 240 000 ; impôt anticipé 84 000. B : 16 000 actions ; nominal 320 000 ; actif net 960 000 ; agio 640 000 ; 96 000 actions ; contrôle 60 ; net 19,50. Écritures : a Réserves à Dividende à payer 240 000 ; b Dividende à payer à Impôt anticipé à payer 84 000 ; c Dividende à payer à Banque 156 000 ; d Impôt anticipé à payer à Banque 84 000. Champ : la valeur par action baisse de 30 mais l’actionnaire reçoit 30 ; il récupère l’impôt en déclarant le revenu ; une réduction du nominal ou des réserves issues d’apports de capital aurait évité l’impôt.', 'todo')

# ---------------------------------------------------------------- 3.5 · cas 3
d.slide('3.5', 'Les données · CHF', 'Cas 3 : Alpibois SA absorbe Charpenterie Gillièron SA, qui a perdu de l’argent trois ans de suite', """
<div class="two">
<div class="box"><div class="tag">Gillièron au 31.12.2026 · 500 actions de 1'000</div><table class="t">
<tr><td>Actifs</td><td class="n">900'000</td></tr>
<tr><td>Dettes</td><td class="n">650'000</td></tr>
<tr><td>Capital-actions</td><td class="n">500'000</td></tr>
<tr><td>Réserve légale issue du bénéfice</td><td class="n">50'000</td></tr>
<tr><td>Pertes reportées</td><td class="n">300'000</td></tr>
<tr><td>Réserves latentes (l’atelier)</td><td class="n">250'000</td></tr>
</table></div>
<div class="box"><div class="tag">Alpibois SA</div><p>Valeur intrinsèque par action <b>1'000</b>, nominal 500.</p><p>Actifs 7'000'000, dettes 3'700'000, capital 2'500'000, réserves issues du bénéfice librement disponibles <b>800'000</b>.</p><p>Elle détient déjà <b>100 actions</b> de Gillièron, achetées <b>130'000</b>.</p><p>Frais de fusion payés par Alpibois : <b>15'000</b>.</p></div>
</div>""",
        'Le cas difficile : l’art. 6 LFus, une participation en perte, des frais, et un bilan de fusion qui doit boucler. Le rapport d’échange se fonde sur les valeurs intrinsèques.')

d.slide('3.5', 'A · les montants — B · les écritures chez Alpibois', 'Cas 3, à vous : dix montants et six écritures', """
<div class="go">Section 3.5</div>
<ol class="steps">
<li>Les <b>fonds propres comptables</b> de Gillièron, puis le <b>découvert</b> au sens de l’art. 6 LFus. La fusion est-elle admise ?</li>
<li>La <b>valeur intrinsèque</b> de Gillièron et le rapport d’échange.</li>
<li>Les <b>actions nouvelles</b>, l’augmentation nominale, l’agio de fusion.</li>
<li>Le <b>résultat de fusion</b> sur la participation : un bénéfice ou une perte ?</li>
<li>Le <b>bilan de fusion</b> d’Alpibois : les actifs, et les réserves issues du bénéfice après la perte de fusion et les frais. Puis la soulte maximale.</li>
<li>Les <b>six écritures</b> : le compte Fusion doit finir à zéro.</li>
</ol>""",
        'Réponses : fonds propres 250 000 ; seuil 275 000, découvert 25 000 (couvert par les 800 000 d’Alpibois) ; VI 500 000 = 1 000 par action, rapport 1 pour 1 ; 400 actions nouvelles ; nominal 200 000 ; agio 200 000 ; perte de fusion 30 000 (100 000 − 130 000) ; actifs 8 005 000 (7 000 000 − 130 000 + 1 150 000 − 15 000) ; réserves 755 000 ; soulte maximale 40 000. Écritures : a 1 150 000 ; b 650 000 ; c 130 000 ; d 200 000 ; e 200 000 ; f Perte de fusion à Fusion 30 000 ; frais : Frais de fusion à Banque 15 000. Passif : 4 350 000 + 2 700 000 + 200 000 + 755 000 = 8 005 000.', 'todo')

# ---------------------------------------------------------------- 3.6 · cas 4
d.slide('3.6', 'La variante · CHF — Absorption ou combinaison ?', 'Cas 4, à vous : Alpibois et Jorat fondent ensemble une société nouvelle, Bois Romand SA', """
<p class="def">Bois Romand SA reprend les deux patrimoines aux valeurs intrinsèques du cas 1 : Alpibois <b>5'000'000</b>, Jorat <b>2'500'000</b>. Les deux anciennes sociétés sont dissoutes. Bois Romand émet des actions de <b>nominal 500</b>, à une valeur d’émission de <b>1'000</b> par action.</p>
<ol class="steps">
<li><b>Six montants :</b> les actions émises au total et pour les actionnaires d’Alpibois, le capital-actions, la réserve légale issue du capital, la part des anciens actionnaires de Jorat, les réserves latentes dissoutes.</li>
<li><b>Six affirmations</b> à classer : absorption, combinaison, ou les deux.</li>
<li><b>Le champ écrit :</b> votre recommandation aux deux conseils d’administration en trois phrases, avec un argument juridique, un argument comptable et un argument humain.</li>
</ol>""",
        'Réponses : 7 500 actions ; 5 000 pour Alpibois ; capital 3 750 000 ; réserve issue du capital 3 750 000 ; 33,33 % (comme dans l’absorption) ; 2 100 000 de réserves latentes dissoutes (1 700 000 + 400 000). Classement : C, A, les deux, C, les deux, les deux. Champ : l’absorption garde la personnalité, les contrats et les réserves latentes d’Alpibois ; la combinaison dissout tout mais met les deux sociétés sur le même pied.', 'todo')

# ---------------------------------------------------------------- correction · 3.7 · 3.8
d.slide(None, None, 'La correction en classe porte sur les questions que la classe a manquées', """
<ol class="steps">
<li>L’enseignant regarde, question par question, combien d’entre vous ont la bonne réponse.</li>
<li>Il reprend au tableau les questions où moins de la moitié de la classe a réussi.</li>
<li>Dites aussi quelle question vous a pris le plus de temps : elle sera reprise.</li>
</ol>
<p class="small">Les cas restent ouverts après la séance : vous pouvez les terminer et les refaire.</p>""",
        'Ouvrir « Who did this page » sur la page de la séance 3. Candidats habituels : l’agio de la version C (80 % de l’actif net), l’actif net après distribution du cas 2, les actifs du bilan de fusion du cas 3 (8 005 000).')

d.slide('3.7', 'Quiz de la séance 3', 'Le quiz de la séance 3 : onze questions, lancé pour tout le monde en même temps', """
<ol class="steps">
<li>Ouvrez la <b>section 3.7</b>. La page est verrouillée jusqu’à ce que l’enseignant lance le quiz ; elle se déverrouille toute seule.</li>
<li>Onze questions à choix unique, au format de l’examen : le rapport d’échange, l’agio, la soulte, l’art. 6 LFus, le prix d’émission, l’impôt anticipé, la participation déjà détenue.</li>
<li>Une seule tentative par question ; chaque réponse est expliquée tout de suite.</li>
</ol>
<p class="small">Seul·e, sans assistant, calculatrice autorisée.</p>""",
        'Lancer le quiz depuis la vue enseignant. Réponses dans l’ordre : 3 pour 2 ; 300 000 ; 10 % de la valeur réelle ; art. 6 ; 80 ; 35 000 ; inscription au RC ; valeur intrinsèque qui les comprend ; perte de 100 000 ; 2 250 ; 80.', 'todo')

d.slide('3.8', 'Pour la suite', 'Fin de la séance : ce qui reste flou, la section 2 de l’exercice d’étude autonome, et les exercices', """
<ol class="steps">
<li><b>Section 3.8 :</b> écrivez ce qui reste flou, une notion, un calcul ou une écriture. L’enseignant lit ce champ avant la séance suivante.</li>
<li><b>L’exercice d’étude autonome :</b> la section 2 (fusion) est faisable avec la théorie de 3.1 et 3.3 et les cas 1 à 3.</li>
<li><b>Exercices :</b> <i>Comptabilité financière 3</i>, chapitre 5 (fusion), tous les exercices.</li>
<li><b>Trois variantes à refaire seul·e :</b> le cas 1 version C avec une participation achetée 560'000 ; le cas 2 avec une émission « 1 pour 5 » ; le cas 3 sans la participation.</li>
</ol>""",
        'Remercier. Variantes : participation à 560 000 → perte de fusion de 60 000 ; « 1 pour 5 » à valeur cible 60 → E = 60 × 6 − 5 × 72 = 0, donc des actions gratuites ; cas 3 sans participation → 500 actions nouvelles, nominal 250 000, agio 250 000.', 'todo')

FIT = """<script>(function(){
  function fitAll(){
    if(window.matchMedia&&matchMedia('print').matches)return;
    var sl=[].slice.call(document.querySelectorAll('.slide')),cur=document.querySelector('.slide.on');
    sl.forEach(function(s){
      var i=s.querySelector('.inner');if(!i)return;i.style.zoom='';
      var was=s.classList.contains('on');s.classList.add('on');
      var loc=s.querySelector('.loc'),avail=s.clientHeight-(loc?loc.offsetHeight:0)-34;i.style.flex='0 0 auto';var need=i.offsetHeight;i.style.flex='';
      if(need>avail)i.style.zoom=Math.max(0.7,avail/need).toFixed(3);
      if(!was)s.classList.remove('on');
    });
    if(cur)cur.classList.add('on');
  }
  window.addEventListener('load',fitAll);window.addEventListener('resize',fitAll);
  window.addEventListener('beforeprint',function(){[].forEach.call(document.querySelectorAll('.inner'),function(i){i.style.zoom='';});});
  window.addEventListener('afterprint',fitAll);
})();</script>
</body>"""

io.open(os.path.join(ROOT, 'seance3-slides.html'), 'w', encoding='utf-8').write(d.html(
    'Séance 3 · Diapositives · FL III',
    'Financial Leadership III, séance 3 — les diapositives : les deux formes de fusion, la procédure de la LFus, le rapport d’échange, l’agio et le compte Fusion, la participation déjà détenue, puis l’ajustement de la valeur de l’action, et les quatre cas à résoudre seul·e. Chaque diapositive indique la section de la page de la séance où se trouve le même texte.').replace('</body>', FIT, 1))
print('seance3-slides.html', len(d.out), 'slides')
