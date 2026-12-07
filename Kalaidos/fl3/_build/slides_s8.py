#!/usr/bin/env python3
"""FL III — the deck of séance 8 (comptes consolidés : fondements, BC 1 → BC 2,
première consolidation), generated. Built 7 Dec 2026 for Tue 8 Dec 2026.

Same light design as séances 3–7 (deck.py). The two theory sections (8.1 and
8.3) are covered in full, one slide per idea. Each case gets its data and an
"à vous" slide listing what to compute, with NO amounts: the PDF goes to
students. Every answer is in the speaker notes (key S).

The only figures that are not on the séance page are two small examples,
labelled "exemple de la diapositive": a réserve latente of 100 taxed at 20 %,
and 80 % bought for 800 of fonds propres of 900.

Run:  python3 _build/slides_s8.py && python3 _build/slides_pdf.py seance8
Edit the slides HERE, never in the generated seance8-slides.html.
"""
import io, os
from deck import Deck

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

d = Deck(8, [('8.1', '8.1 Théorie'), ('8.2', '8.2 Cas 1'), ('8.3', '8.3 Théorie'), ('8.4', '8.4 Cas 2'),
             ('8.5', '8.5 Cas 3'), ('8.6', '8.6 Quiz'), ('8.7', '8.7')], gen='slides_s8.py')

C1 = '1 · Le groupe et les comptes consolidés'
C2 = '2 · Qui doit consolider · art. 963, 963a, 963b CO'
C3 = '3 · Le périmètre et les méthodes'
C4 = '4 · Les quatre étapes'
C5 = '5 · L’apurement : pourquoi, et la règle de répartition'
C6 = '6 · Les apurements que l’on rencontre, et les impôts différés'
C7 = '7 · La consolidation du capital : la méthode de l’acquisition'
C8 = '8 · Le goodwill : RPC 30, IFRS, et le badwill'

# ---------------------------------------------------------------- opening
d.raw('title', """<div class="eyebrow">Financial Leadership III · séance 8 · mardi 8 décembre 2026 · 17h30–21h00 · Zoom</div>
<h1>Les comptes consolidés : le groupe présenté comme une seule entreprise</h1>
<p>Ouvrez la page de la séance 8 dans un onglet. Chaque diapositive indique, dans la bande du haut, la section et la carte de cette page où se trouve le même texte.</p>
<div class="url">janerikmeidell.com/Kalaidos/fl3/seance8.html</div>""",
      'Accueil. Demander à chacun d’ouvrir la page de la séance 8 et de se connecter. Dire que les séances 8, 9 et 10 forment un bloc : la consolidation. Ce soir, les fondements et la première consolidation.')

d.slide(None, None, 'Ce soir : deux exposés de théorie, puis trois cas que vous résolvez seul·e', """
<table class="t">
<tr><th>Partie 1</th><th></th></tr>
<tr><td class="k">8.1</td><td>Théorie I : le groupe, l’obligation de consolider, le périmètre, les méthodes</td></tr>
<tr><td class="k">8.2</td><td>Cas 1 : Alpibois Holding SA, les seuils et neuf sociétés à classer</td></tr>
<tr><th>Partie 2</th><th></th></tr>
<tr><td class="k">8.3</td><td>Théorie II : du BC 1 au BC 2, le goodwill, le badwill, les minoritaires</td></tr>
<tr><td class="k">8.4</td><td>Cas 2 : Vuilleumier Escaliers SA, détenue à 100 %</td></tr>
<tr><td class="k">8.5</td><td>Cas 3 : Ferblanterie Chevalley SA, détenue à 75 %, douze écritures</td></tr>
<tr><td class="k">8.6 · 8.7</td><td>Le quiz, puis ce qui reste flou</td></tr>
</table>
<p class="small" style="margin-top:.4em">Vous entrez chaque réponse sur votre page, qui la vérifie tout de suite.</p>""",
        'Lire le tableau. La pause vient après la théorie II (8.3). Les cas se font seul·e ; la correction en classe ne reprend que les questions manquées.')

# ---------------------------------------------------------------- 8.1
d.raw('part', '<div class="num">Partie 1 · section 8.1 de la page</div><h2>Le groupe, l’obligation de consolider, le périmètre et les méthodes</h2><p>Les comptes consolidés sont les comptes d’un groupe de sociétés, établis comme si le groupe était une seule entreprise.</p>',
      'Définir les comptes consolidés avant tout. Demander qui travaille dans un groupe et qui a déjà vu un rapport annuel avec des comptes consolidés.')

d.slide('8.1', C1, 'Un groupe : des sociétés juridiquement autonomes sous une direction unique', """
<p class="def"><b>Un groupe</b> est un ensemble de sociétés juridiquement autonomes, placées sous une direction unique : une <b>société mère</b> contrôle une ou plusieurs <b>filiales</b>.</p>
<div class="two">
<div class="box"><div class="tag">Chaque société</div><h3>Comptes individuels</h3><p>Établis selon le droit du pays de la société. Ils servent à l’impôt, aux dividendes et à la protection des créanciers de <b>cette</b> société.</p></div>
<div class="box"><div class="tag">Le groupe entier</div><h3>Comptes consolidés</h3><p>Ils montrent ce que l’ensemble possède, doit et gagne. Ils servent aux actionnaires de la mère, aux banques du groupe et aux analystes.</p></div>
</div>""",
        'Insister : le groupe lui-même n’a pas de personnalité juridique. Personne ne paie d’impôt ni ne verse de dividende sur la base des comptes consolidés.')

d.slide('8.1', C1, 'Additionner les comptes individuels ne suffit pas : trois éléments seraient comptés à tort', """
<p class="def"><b>Le bilan cumulé</b> est l’addition, ligne par ligne, des bilans individuels des sociétés du groupe.</p>
<ul class="pts">
<li>Les <b>fonds propres de la filiale</b> seraient comptés deux fois : une fois chez elle, une fois dans la participation inscrite chez la mère.</li>
<li>Les <b>créances et les dettes</b> entre sociétés du groupe resteraient au bilan, alors que le groupe les doit à lui-même.</li>
<li>Un <b>bénéfice</b> réalisé en vendant un stock à une société sœur resterait dans le résultat, alors que la société sœur n’a pas encore revendu ce stock hors du groupe.</li>
</ul>
<p class="small">La consolidation supprime ces trois éléments. La participation chez la mère est remplacée par les actifs et les dettes de la filiale.</p>""",
        'Faire dire aux étudiants pourquoi chaque élément est faux pour le groupe. Les éliminations des créances, des dettes et des bénéfices internes sont la matière de la séance 9.')

d.slide('8.1', C2 + ' · art. 963', 'L’obligation de consolider naît du contrôle, et le contrôle se prouve de trois façons', """
<p class="def"><b>Art. 963 CO :</b> une personne morale tenue de tenir une comptabilité, qui <b>contrôle</b> une ou plusieurs entreprises, établit des comptes consolidés.</p>
<ol class="steps">
<li>Elle dispose, directement ou indirectement, de la <b>majorité des voix</b> à l’assemblée générale ;</li>
<li><b>ou</b> elle a le droit de nommer ou de révoquer la <b>majorité du conseil d’administration</b> ;</li>
<li><b>ou</b> elle exerce une <b>influence dominante</b> grâce aux statuts, à un contrat ou à une convention d’actionnaires.</li>
</ol>
<p class="small">Le contrôle est une question de pouvoir, pas de pourcentage du capital.</p>""",
        'Une seule des trois conditions suffit. Exemple à annoncer : dans le cas 1, une société détenue à 40 % est contrôlée par convention, et une société détenue à 55 % du capital ne l’est pas.')

d.slide('8.1', C2 + ' · art. 963a al. 1 ch. 1', 'Un petit groupe est dispensé de consolider : les trois seuils de taille', """
<div class="three">
<div class="box"><div class="tag">Seuil 1</div><h3>20 millions</h3><p>de francs de total du bilan</p></div>
<div class="box"><div class="tag">Seuil 2</div><h3>40 millions</h3><p>de francs de chiffre d’affaires</p></div>
<div class="box"><div class="tag">Seuil 3</div><h3>250 emplois</h3><p>à plein temps, en moyenne annuelle</p></div>
</div>
<ul class="pts" style="margin-top:.7em">
<li>La société est dispensée si, <b>avec les entreprises qu’elle contrôle</b>, elle ne dépasse pas <b>deux des trois seuils</b> pendant <b>deux exercices consécutifs</b>.</li>
<li>Les chiffres des sociétés s’additionnent <b>sans éliminations</b>.</li>
<li>L’obligation naît donc au deuxième exercice consécutif où deux seuils sont dépassés. Elle cesse après deux exercices consécutifs au-dessous.</li>
</ul>""",
        'Ce sont les mêmes seuils que ceux du contrôle ordinaire (art. 727 CO). La règle des deux exercices est la lecture usuelle, par analogie avec l’art. 727. C’est exactement le cas 1.')

d.slide('8.1', C2 + ' · art. 963a', 'Deux autres dispenses existent, et une demande d’associés peut annuler toute dispense', """
<div class="two">
<div class="box"><div class="tag">Art. 963a al. 1 ch. 2 et 3</div><h3>Les autres dispenses</h3><p>Une société <b>sous-groupe</b>, c’est-à-dire une filiale qui contrôle elle-même des sociétés, est dispensée si sa propre mère établit et publie des comptes consolidés selon une norme reconnue.</p><p>Une société qui a transféré l’obligation à une autre personne morale l’est aussi.</p></div>
<div class="box"><div class="tag">Art. 963a al. 2</div><h3>La demande</h3><p>Même dispensée, la société doit consolider si des associés représentant <b>10 % du capital</b> le demandent.</p><p>Elle le doit aussi si les comptes consolidés sont nécessaires pour apprécier fidèlement sa situation économique.</p></div>
</div>""",
        'Pour une coopérative : 20 % des membres ; pour une association : 10 % ; pour une fondation : l’autorité de surveillance. Retenir surtout les 10 % du capital.')

d.slide('8.1', C2 + ' · art. 963b', 'Une société cotée consolide selon une norme comptable reconnue', """
<p class="def"><b>Une norme comptable reconnue :</b> un ensemble de règles de présentation des comptes admis par le Conseil fédéral. Les quatre normes : Swiss GAAP RPC, IFRS, US GAAP, IPSAS.</p>
<ul class="pts">
<li>Les sociétés <b>cotées en bourse</b> doivent appliquer une de ces normes. Les grandes coopératives et fondations soumises au contrôle ordinaire aussi.</li>
<li>Les autres sociétés peuvent consolider selon les <b>seuls principes du CO</b>, qui impose la consolidation mais presque aucune méthode.</li>
<li>Des associés représentant <b>20 % du capital</b> peuvent exiger une norme reconnue.</li>
</ul>
<p class="small">Dans ce cours, la norme est Swiss GAAP RPC ; la recommandation RPC 30 traite des comptes consolidés.</p>""",
        'Ne pas confondre les deux pourcentages : 10 % du capital pour exiger des comptes consolidés, 20 % pour exiger une norme reconnue.')

d.slide('8.1', C3, 'La méthode d’intégration dépend de la relation entre la mère et la société', """
<table class="t">
<tr><th>Relation</th><th>Indice habituel</th><th>Méthode selon RPC 30</th></tr>
<tr><td class="k">Filiale : contrôle</td><td>plus de 50 % des voix, ou contrôle par contrat</td><td><b>Consolidation intégrale :</b> 100 % des actifs et des dettes, la part des tiers à part</td></tr>
<tr><td class="k">Coentreprise : contrôle conjoint</td><td>décisions prises à l’unanimité avec un partenaire</td><td><b>Consolidation proportionnelle</b> (la quote-part de chaque poste) ou mise en équivalence</td></tr>
<tr><td class="k">Société associée : influence notable</td><td>20 % à 50 % des voix, ou un siège au conseil</td><td><b>Mise en équivalence :</b> une seule ligne à l’actif, qui suit la quote-part aux fonds propres</td></tr>
<tr><td class="k">Placement financier</td><td>moins de 20 % des voix, sans influence</td><td>Au coût d’acquisition ou à la valeur actuelle</td></tr>
</table>""",
        'La mise en équivalence est la matière de la séance 10. Les minoritaires = les actionnaires de la filiale autres que la mère ; ils n’existent que dans la consolidation intégrale.')

d.slide('8.1', C3, 'Les pourcentages sont des indices : ce sont les droits de vote et les contrats qui décident', """
<ul class="pts">
<li>On regarde les <b>droits de vote</b>, pas le capital. Des actions à droit de vote privilégié séparent les deux.</li>
<li>On compte les <b>options</b> qui peuvent être exercées immédiatement, et les <b>conventions d’actionnaires</b>.</li>
<li>Une participation de 40 % peut donner le contrôle. 60 % du capital peut n’en donner aucun.</li>
</ul>
<p class="def"><b>Une filiale sort du périmètre de consolidation</b> dans deux cas : elle est détenue pour être revendue à court terme, ou des restrictions durables empêchent la mère d’exercer son contrôle, par exemple un pays qui bloque les transferts d’argent.</p>""",
        'Le périmètre de consolidation = la liste des sociétés comprises dans les comptes consolidés. Une action à droit de vote privilégié a un nominal plus petit pour une voix : son détenteur a plus de voix que de capital.')

d.slide('8.1', C4, 'La consolidation se fait en quatre étapes, toujours dans cet ordre', """
<ol class="steps">
<li><b>BC 1 :</b> les comptes individuels de chaque société, établis selon le CO et le droit fiscal. Ils sont prudents et contiennent des réserves latentes.</li>
<li><b>BC 2 :</b> les mêmes comptes après <b>apurement</b> : même structure et mêmes règles d’évaluation pour tout le groupe, réserves latentes dissoutes, impôts différés constitués.</li>
<li><b>Cumul :</b> l’addition, ligne par ligne, des BC 2 de toutes les sociétés consolidées.</li>
<li><b>Consolidation :</b> l’élimination du capital (la participation contre les fonds propres acquis), puis des opérations internes au groupe.</li>
</ol>
<p class="small"><b>Piège d’examen.</b> « Les comptes consolidés selon Swiss GAAP RPC respectent les valeurs maximales du CO » : faux. Le BC 2 suit l’image fidèle de la norme.</p>""",
        'BC = bilan commercial. Ce soir : étapes 1 à 4 pour le capital seulement. Les éliminations des opérations internes viennent jeudi (séance 9). L’image fidèle = les valeurs effectives, sans réserves latentes.')

d.slide('8.1', 'Contrôle · vrai ou faux', 'À vous : huit affirmations sur le groupe, l’obligation et le périmètre', """
<div class="go">Section 8.1, en bas de la page</div>
<ol class="steps">
<li>Décidez pour chaque affirmation si elle est vraie ou fausse.</li>
<li>La page affiche ensuite la raison, avec l’article du CO.</li>
<li>La section 8.1 est terminée quand les huit affirmations sont classées.</li>
</ol>
<p class="small">Seul·e, calculatrice autorisée.</p>""",
        'Réponses : V (autonomes) ; F (fonds propres consolidés plus bas) ; F (aucun seuil dépassé) ; V (sans éliminations) ; F (cotée = norme reconnue) ; F (40 % des voix) ; F (60 % = intégrale) ; V (sous-groupe).', 'todo')

# ---------------------------------------------------------------- 8.2 · cas 1
d.slide('8.2', 'Les données', 'Cas 1, à vous : à partir de quel exercice Alpibois Holding SA doit-elle consolider ?', """
<table class="t">
<tr><th>Exercice</th><th>Total du bilan, millions de CHF</th><th>Chiffre d’affaires, millions de CHF</th><th>Emplois à plein temps</th></tr>
<tr><td class="k">2024</td><td>18,0</td><td>42,0</td><td>230</td></tr>
<tr><td class="k">2025</td><td>21,0</td><td>44,0</td><td>245</td></tr>
<tr><td class="k">2026</td><td>22,0</td><td>46,0</td><td>260</td></tr>
<tr><td class="k">2027</td><td>19,0</td><td>39,0</td><td>262</td></tr>
</table>
<p class="small" style="margin-top:.5em">Ce sont les chiffres additionnés de la holding et de ses filiales, sans éliminations.</p>
<ol class="steps">
<li>L’exercice à partir duquel la holding doit établir des comptes consolidés.</li>
<li>Le nombre de seuils dépassés en 2027.</li>
<li>Si 2028 reste sous deux seuils : l’exercice à partir duquel la dispense s’applique de nouveau.</li>
</ol>""",
        'Réponses : 2026 (2024 : un seuil ; 2025 : deux ; 2026 : trois ; deux exercices consécutifs = 2025 et 2026) ; un seul seuil en 2027 (262 emplois) ; 2028 (2027 et 2028 au-dessous ; pour 2027 l’obligation subsiste).', 'todo')

d.slide('8.2', 'Le périmètre d’Alpibois Holding SA', 'Cas 1, suite, à vous : neuf sociétés, une méthode d’intégration pour chacune', """
<table class="t" style="font-size:clamp(13px,1.45vw,19px)">
<tr><th>Société</th><th>Part détenue et particularité</th></tr>
<tr><td class="k">Charpente Muller SA</td><td>80 % du capital et des voix</td></tr>
<tr><td class="k">Alpibois Design SA</td><td>100 %</td></tr>
<tr><td class="k">Scierie du Gros-de-Vaud SA</td><td>30 %, un siège sur cinq au conseil</td></tr>
<tr><td class="k">Bois Léman SA</td><td>55 % du capital, mais 40 % des voix (actions à droit de vote privilégié)</td></tr>
<tr><td class="k">Vuilleumier Escaliers SA</td><td>40 %, et une convention donne à Alpibois la majorité du conseil</td></tr>
<tr><td class="k">Swiss Timber Lab SA</td><td>50 % avec un partenaire, décisions à l’unanimité</td></tr>
<tr><td class="k">Forêts du Jura SA</td><td>25 %, plus des options exerçables immédiatement sur 30 % de plus</td></tr>
<tr><td class="k">Menuiserie Rochat SA</td><td>15 %, Alpibois est son principal fournisseur et siège au conseil</td></tr>
<tr><td class="k">Banque Cantonale Vaudoise</td><td>0,01 % des actions, détenues comme placement</td></tr>
</table>
<p class="small" style="margin-top:.4em">Choisissez : intégrale, mise en équivalence, proportionnelle ou placement financier. C’est la particularité qui décide.</p>""",
        'Réponses dans l’ordre : intégrale (20 % de minoritaires) ; intégrale ; équivalence ; équivalence (40 % des voix) ; intégrale (convention, 60 % de minoritaires) ; proportionnelle ; intégrale (options : 55 %) ; équivalence (influence notable démontrée) ; placement.', 'todo')

# ---------------------------------------------------------------- 8.3
d.raw('part', '<div class="num">Partie 2 · section 8.3 de la page</div><h2>Du BC 1 au BC 2, puis la consolidation du capital</h2><p>Avant d’additionner les bilans, chaque bilan individuel est corrigé aux valeurs effectives. Ensuite la participation de la mère est remplacée par les actifs et les dettes de la filiale.</p>',
      'Avant de commencer, regarder avec « Who did this page » ce que la classe a manqué dans le cas 1, et corriger une ou deux lignes du périmètre.')

d.slide('8.3', C5, 'L’apurement transforme des comptes individuels prudents en comptes fidèles', """
<p class="def"><b>L’apurement :</b> la correction du bilan individuel d’une société (BC 1) pour obtenir un bilan aux valeurs effectives et dans la structure du groupe (BC 2).</p>
<p>Pourquoi le BC 1 est trop bas : chaque société tient ses comptes selon le CO et le droit fiscal.</p>
<ul class="pts">
<li>Les <b>stocks</b> sont sous-évalués, souvent d’un tiers.</li>
<li>Les <b>amortissements</b> sont plus rapides que l’usure réelle.</li>
<li>Les <b>actifs immatériels</b> développés par la société, un brevet ou une marque, ne sont jamais inscrits.</li>
<li>Les <b>provisions</b> sont larges.</li>
</ul>""",
        'Rappel des séances précédentes : ces sous-évaluations sont les réserves latentes. Les comptes consolidés suivent l’image fidèle et une structure uniforme : on apure avant d’additionner.')

d.slide('8.3', C5, 'La date d’acquisition décide où va chaque correction dans les fonds propres du BC 2', """
<table class="t">
<tr><th>La correction concerne…</th><th>Elle va au BC 2…</th><th>Pourquoi</th></tr>
<tr><td class="k">ce qui existait à la date d’acquisition</td><td>aux <b>réserves issues du capital</b></td><td>La mère les a achetés ; ils seront éliminés contre la participation.</td></tr>
<tr><td class="k">les années depuis l’acquisition, avant l’exercice</td><td>aux <b>réserves issues du bénéfice</b></td><td>La filiale l’a gagné depuis : c’est au groupe et aux minoritaires.</td></tr>
<tr><td class="k">l’exercice en cours</td><td>au <b>résultat</b> (charges et produits)</td><td>C’est le bénéfice de l’année au BC 2.</td></tr>
</table>
<div class="formula" style="margin-top:.5em;font-size:clamp(17px,2.1vw,27px)"><small>Réserves issues du capital au BC 2</small>réserves ouvertes à l’acquisition + réserves latentes dissoutes à l’acquisition − impôts différés</div>""",
        'C’est la règle la plus importante de la soirée. Toutes les réserves ouvertes à l’acquisition, légales et facultatives, deviennent au BC 2 des réserves issues du capital, parce qu’elles ont été achetées.')

d.slide('8.3', C6, 'Quatre apurements reviennent dans tous les cas', """
<table class="t">
<tr><th>Poste</th><th>Ce que fait le BC 2</th></tr>
<tr><td class="k">Un stock sous-évalué</td><td>Le stock est relevé à sa valeur effective. Si la réserve latente baisse pendant l’exercice, le BC 2 a une charge de marchandises en plus ; si elle monte, une charge en moins.</td></tr>
<tr><td class="k">Un immeuble</td><td>Il est porté à sa valeur effective à l’acquisition et l’ancien correctif de valeur est annulé. Puis il s’amortit sur sa durée économique. Un terrain ne s’amortit pas.</td></tr>
<tr><td class="k">Un actif immatériel non inscrit</td><td>Un brevet ou une marque est porté à sa valeur à l’acquisition, puis amorti sur sa durée résiduelle.</td></tr>
<tr><td class="k">Une provision excessive</td><td>La part sans objet est dissoute.</td></tr>
</table>
<p class="small" style="margin-top:.5em">Pour chaque poste, la règle de la diapositive précédente répartit la correction entre réserves issues du capital, réserves issues du bénéfice et résultat.</p>""",
        'Le correctif de valeur = le cumul des amortissements. Pour l’immeuble, seule la différence entre l’amortissement du BC 2 et celui du BC 1 s’apure chaque année. Les quatre postes sont dans le cas 2, sauf la provision.')

d.slide('8.3', C6 + ' · les impôts différés', 'Une réserve latente dissoute sera imposée plus tard : le BC 2 inscrit cet impôt tout de suite', """
<p class="def"><b>Les impôts différés passifs :</b> l’impôt que la société paiera le jour où la réserve latente se réalisera dans ses comptes individuels, par exemple à la vente du stock. Ils se calculent au taux d’impôt de la société, sur les réserves latentes dissoutes.</p>
<table class="t">
<tr><th>Exemple de la diapositive</th><th></th></tr>
<tr><td>Réserve latente dissoute à l’acquisition 100, taux d’impôt 20 %</td><td class="n">impôts différés 20</td></tr>
<tr><td>Fonds propres acquis en plus</td><td class="n">100 − 20 = 80</td></tr>
</table>
<ul class="pts" style="margin-top:.5em">
<li>À l’acquisition, ils réduisent les fonds propres achetés, donc ils <b>augmentent le goodwill</b>.</li>
<li>Chaque année, l’amortissement supplémentaire du BC 2 réduit la réserve latente : une part des impôts différés est <b>reprise en produit</b>.</li>
</ul>""",
        'Les chiffres 100 et 20 % sont inventés pour la diapositive. L’examen précise souvent « impôts différés négligés » : alors on ne les comptabilise pas. Cas 2 : négligés. Cas 3 : à 20 %.')

d.slide('8.3', C6 + ' · le contrôle', 'Le contrôle de fin d’apurement : cinq lignes de fonds propres, et un bilan qui boucle', """
<ol class="steps">
<li>Le <b>capital-actions</b> est inchangé.</li>
<li>Les <b>réserves issues du capital</b> : tout ce qui existait à l’acquisition.</li>
<li>Les <b>réserves issues du bénéfice</b> : les mouvements depuis l’acquisition jusqu’au début de l’exercice.</li>
<li>Le <b>bénéfice de l’exercice</b> : celui du BC 1, plus ou moins les apurements de l’exercice.</li>
<li>Les <b>impôts différés</b> au passif, s’ils ne sont pas négligés.</li>
</ol>
<p class="def">Le total de l’actif du BC 2 doit être égal au total du passif. Si le bilan ne boucle pas, une correction a été classée dans la mauvaise période.</p>""",
        'C’est la méthode à suivre dans le cas 2 : remplir le passif du BC 2 ligne par ligne, puis vérifier le total.')

d.slide('8.3', C7, 'La consolidation du capital remplace la participation par les actifs et les dettes de la filiale', """
<p class="def"><b>La méthode de l’acquisition :</b> dans les comptes consolidés, la ligne « Participation » de la mère disparaît. À sa place, le groupe reprend tous les actifs et toutes les dettes de la filiale, au BC 2.</p>
<ul class="pts">
<li>En contrepartie, les <b>fonds propres de la filiale à la date d’acquisition</b> sont éliminés : le capital-actions et les réserves issues du capital.</li>
<li>La <b>part de la mère</b> est éliminée contre la participation.</li>
<li>La <b>part des tiers</b> est portée au compte des minoritaires.</li>
<li>Si la mère a payé plus que sa part des fonds propres acquis, la différence est le <b>goodwill</b>.</li>
</ul>""",
        'Le goodwill = ce que la mère a payé pour ce qui n’est pas au bilan : la clientèle, le personnel, les synergies attendues. Lien avec la séance 7 : le goodwill de la méthode des praticiens.')

d.slide('8.3', C7, 'Trois formules donnent le goodwill et les parts des minoritaires', """
<div class="formula"><small>Goodwill</small>prix payé − part de la mère × fonds propres acquis au BC 2</div>
<div class="formula"><small>Part des minoritaires au capital (PMC), puis au bénéfice (PMB)</small>PMC = part des tiers × fonds propres de la filiale au BC 2<br>PMB = part des tiers × bénéfice de la filiale au BC 2</div>
<table class="t">
<tr><th>Exemple de la diapositive : 80 % achetés pour 800 ; fonds propres acquis au BC 2 : 900</th><th></th></tr>
<tr><td>Goodwill = 800 − 80 % × 900 = 80</td><td class="n">PMC = 20 % × 900 = 180</td></tr>
</table>""",
        'Les chiffres 800 et 900 sont inventés pour la diapositive. Faire refaire le calcul avec 70 % au même prix : goodwill 170, PMC 270.')

d.slide('8.3', C7, 'Après l’acquisition, les réserves de la filiale restent : elles appartiennent au groupe et aux minoritaires', """
<ul class="pts">
<li>Les réserves que la filiale constitue <b>après</b> l’acquisition ne sont pas éliminées. La part de la mère appartient au groupe ; l’autre part aux minoritaires.</li>
<li>Les <b>minoritaires</b> figurent au passif du bilan consolidé, dans les fonds propres ou à part, selon la norme.</li>
<li>Leur part au bénéfice est retranchée du bénéfice consolidé. Ce qui reste est le <b>bénéfice part du groupe</b>.</li>
<li>Un <b>dividende</b> versé par la filiale aux minoritaires sort réellement du groupe : il réduit la part des minoritaires au capital.</li>
</ul>""",
        'Le dividende versé à la mère, lui, reste dans le groupe : il est éliminé du résultat consolidé (question r5 du cas 3, et séance 9).')

d.slide('8.3', C8, 'Le goodwill peut être traité de trois façons, selon la norme', """
<table class="t">
<tr><th>Norme</th><th>Traitement du goodwill</th><th>Effet</th></tr>
<tr><td class="k">Swiss GAAP RPC 30, option 1</td><td><b>Inscrit à l’actif et amorti</b> linéairement, en règle générale sur 5 ans, 20 ans au plus si c’est justifié</td><td>Une charge d’amortissement chaque année</td></tr>
<tr><td class="k">Swiss GAAP RPC 30, option 2</td><td><b>Compensé</b> avec les fonds propres à la date d’acquisition. L’annexe montre ce qu’une inscription à l’actif aurait donné</td><td>Aucun amortissement ; les fonds propres baissent du goodwill en une fois</td></tr>
<tr><td class="k">IFRS (IFRS 3, IAS 36)</td><td><b>Inscrit à l’actif, non amorti.</b> Chaque année, un test de dépréciation vérifie sa valeur</td><td>Aucune charge tant que la valeur tient ; une dépréciation en une fois sinon</td></tr>
</table>""",
        'Compenser = déduire le goodwill directement des fonds propres consolidés, sans passer par le résultat. Le test de dépréciation (impairment) compare la valeur comptable à la valeur recouvrable.')

d.slide('8.3', C8, 'Compenser le goodwill augmente la rentabilité des fonds propres ; un badwill améliore le résultat', """
<div class="formula"><small>Rentabilité des fonds propres (ROE)</small>bénéfice ÷ fonds propres</div>
<ul class="pts">
<li>Avec la compensation, le <b>bénéfice est plus haut</b> (pas d’amortissement) et les <b>fonds propres sont plus bas</b> : le ROE est plus élevé, pour le même groupe.</li>
</ul>
<p class="def"><b>Le badwill :</b> la mère a payé moins que sa part des fonds propres acquis. Il est porté au passif comme provision, puis dissous en résultat les années suivantes : il améliore le résultat.</p>
<p class="small">Convention de la page : une écriture qui touche le résultat est passée une seule fois. À l’examen, suivez l’énoncé.</p>""",
        'Un badwill signale un prix négocié sous la valeur des actifs nets, ou des charges de restructuration attendues. Le manuel passe chaque écriture de résultat deux fois (bilan et compte de résultat) ; la page une seule fois.')

d.slide('8.3', 'Contrôle · vrai ou faux', 'À vous : huit affirmations sur l’apurement et le goodwill', """
<div class="go">Section 8.3, en bas de la page</div>
<ol class="steps">
<li>Décidez pour chaque affirmation si elle est vraie ou fausse, puis lisez pourquoi.</li>
<li>La section 8.3 est terminée quand les huit affirmations sont classées.</li>
</ol>
<p class="small">Seul·e. Ensuite, la pause.</p>""",
        'Réponses : V (réserves issues du capital) ; V (impôts différés augmentent le goodwill) ; F (terrain) ; V (annexe) ; F (IFRS : pas d’amortissement) ; V (ROE) ; F (badwill au passif) ; F (réserves postérieures gardées).', 'todo')

# ---------------------------------------------------------------- 8.4 · cas 2
d.slide('8.4', 'Les données · KCHF', 'Cas 2 : Vuilleumier Escaliers SA, achetée à 100 % le 1er janvier 2026 pour 420', """
<div class="two">
<div class="box"><div class="tag">BC 1 au 1.1.2026 · en milliers de CHF</div><table class="t" style="font-size:clamp(14px,1.6vw,21px)">
<tr><td>Autres actifs</td><td class="n">140</td><td>Fonds étrangers</td><td class="n">185</td></tr>
<tr><td>Stock</td><td class="n">45</td><td>Capital-actions</td><td class="n">150</td></tr>
<tr><td>Immeubles</td><td class="n">300</td><td>Réserve légale</td><td class="n">30</td></tr>
<tr><td>Correctif de valeur</td><td class="n">−60</td><td>Réserves facultatives</td><td class="n">60</td></tr>
<tr class="tot"><td>Total</td><td class="n">425</td><td>Total</td><td class="n">425</td></tr>
</table></div>
<div class="box"><div class="tag">BC 1 au 31.12.2027 · en milliers de CHF</div><table class="t" style="font-size:clamp(14px,1.6vw,21px)">
<tr><td>Autres actifs</td><td class="n">230</td><td>Fonds étrangers</td><td class="n">200</td></tr>
<tr><td>Stock</td><td class="n">48</td><td>Capital-actions</td><td class="n">150</td></tr>
<tr><td>Immeubles</td><td class="n">300</td><td>Réserve légale</td><td class="n">36</td></tr>
<tr><td>Correctif de valeur</td><td class="n">−76</td><td>Réserves facultatives</td><td class="n">94</td></tr>
<tr><td></td><td></td><td>Bénéfice 2027</td><td class="n">22</td></tr>
<tr class="tot"><td>Total</td><td class="n">502</td><td>Total</td><td class="n">502</td></tr>
</table></div>
</div>
<p class="small" style="margin-top:.5em">Les deux réserves sont issues du bénéfice. Le compte de résultat 2027 est sur la page. Les impôts différés sont négligés dans ce cas.</p>""",
        'C’est le format de la section 7.1 de l’exercice d’étude autonome. Compte de résultat 2027 du BC 1 : produits 900, charges de marchandises 520, amortissement des immeubles 8, autres charges 350, bénéfice 22.')

d.slide('8.4', 'Les données · KCHF', 'Cas 2 : quatre informations disent comment passer du BC 1 au BC 2', """
<ol class="steps">
<li><b>Le stock</b> est sous-évalué d’un quart de sa valeur effective, de manière constante : le BC 1 montre les trois quarts du BC 2. Stock au BC 1 du 31.12.2026 : <b>54</b>.</li>
<li><b>Les immeubles</b> valaient <b>400</b> à l’acquisition. Au BC 2, ils s’amortissent linéairement sur <b>40 ans</b>. Au BC 1, l’amortissement est de 8 par an.</li>
<li><b>Un brevet</b> développé par Vuilleumier n’est pas au BC 1. Il valait <b>40</b> à l’acquisition ; sa protection dure encore <b>4 ans</b>.</li>
<li><b>Pour 2028 :</b> le stock au BC 1 du 31.12.2028 est de <b>60</b>, toujours sous-évalué d’un quart. Les immeubles et le brevet s’amortissent comme en 2027.</li>
</ol>
<p class="small">Tous les montants sont en milliers de CHF.</p>""",
        'Faire calculer ensemble une seule chose pour lancer : la valeur effective d’un stock de 45 au BC 1 (45 × 4/3 = 60, réserve latente 15). Le reste se fait seul·e.')

d.slide('8.4', 'A · le BC 2 — B · les écritures — C · le prix payé, et l’année suivante', 'Cas 2, à vous : treize montants, trois écritures et une explication écrite', """
<div class="go">Section 8.4</div>
<ol class="steps">
<li><b>Le BC 2 au 31.12.2027 :</b> le stock, le correctif de valeur des immeubles, celui du brevet, les réserves issues du capital, les réserves issues du bénéfice, le bénéfice 2027, le total du bilan.</li>
<li><b>Trois écritures d’apurement</b> de l’exercice 2027 : une pour le stock, une pour les immeubles, une pour le brevet.</li>
<li><b>Le prix payé :</b> les fonds propres au BC 2 à l’acquisition, puis le goodwill ou le badwill, avec son signe.</li>
<li><b>Deux contrôles</b> (immeubles nets au BC 2, réserves latentes fin 2027), puis <b>2028</b> : le stock au BC 2 et l’effet des apurements sur le bénéfice.</li>
<li><b>Le champ écrit :</b> trois phrases sur l’effet de l’apurement, le badwill et le résultat consolidé 2027.</li>
</ol>""",
        'A : stock 64 ; correctif immeubles 20 ; correctif brevet 20 ; réserves issues du capital 305 (30 + 60 + 15 + 100 + 60 + 40) ; réserves issues du bénéfice 31 (6 + 34 + 3 − 2 − 10) ; bénéfice 8 (22 − 2 − 2 − 10) ; total 694. B : Charges de marchandises à Stock 2 ; Amortissement des immeubles à Correctif de valeur 2 ; Amortissement du brevet à Correctif de valeur du brevet 10. C : fonds propres acquis 455 ; badwill −35 (dissous sur cinq ans, 7 par an) ; immeubles nets 380 ; réserves latentes 192 (16 + 156 + 20) ; stock 2028 : 80 ; effet 2028 : −8 (+4 − 2 − 10).', 'todo')

# ---------------------------------------------------------------- 8.5 · cas 3
d.slide('8.5', 'Les données · KCHF', 'Cas 3 : Alpibois SA achète 75 % de Ferblanterie Chevalley SA le 1er janvier 2027 pour 1’050', """
<div class="two">
<div class="box"><div class="tag">À l’acquisition · en milliers de CHF</div><table class="t" style="font-size:clamp(15px,1.7vw,22px)">
<tr><td>Capital-actions au BC 1</td><td class="n">600</td></tr>
<tr><td>Réserves au BC 1</td><td class="n">300</td></tr>
<tr><td>Terrain : vaut en plus (pas d’amortissement)</td><td class="n">100</td></tr>
<tr><td>Bâtiment : vaut en plus, durée résiduelle 20 ans</td><td class="n">200</td></tr>
<tr><td>Machines : valent en plus, durée résiduelle 4 ans</td><td class="n">40</td></tr>
</table><p>Impôts différés à <b>20 %</b> sur les réserves latentes dissoutes.</p></div>
<div class="box"><div class="tag">2027 et 2028</div><p>Bénéfice 2027 de Chevalley au BC 1 : <b>120</b>, sans dividende.</p><p>Le goodwill est inscrit à l’actif et amorti sur <b>5 ans</b>.</p><p>Fin 2027, le groupe publie un bénéfice part du groupe de <b>420</b> et des fonds propres part du groupe de <b>3’000</b>.</p><p>En 2028, Chevalley verse un dividende de <b>40</b>.</p></div>
</div>""",
        'Le cas complet de première consolidation, au niveau de la section 2 de l’examen, impôts différés compris. Les impôts différés sont repris à mesure que les amortissements supplémentaires du BC 2 réduisent les réserves latentes.')

d.slide('8.5', 'A · les montants', 'Cas 3, à vous d’abord : neuf montants, dans cet ordre', """
<div class="go">Section 8.5, carte A</div>
<ol class="steps">
<li>Les <b>réserves latentes brutes</b> à l’acquisition, puis les <b>impôts différés</b>.</li>
<li>Les <b>fonds propres de Chevalley au BC 2</b> à l’acquisition.</li>
<li>Le <b>goodwill</b>, et la <b>part des minoritaires au capital</b> à l’acquisition.</li>
<li>L’<b>amortissement annuel</b> du goodwill.</li>
<li>Le <b>bénéfice 2027 de Chevalley au BC 2</b> : les amortissements supplémentaires, puis la reprise d’impôts différés.</li>
<li>La <b>part des minoritaires au bénéfice</b> 2027, puis la part des minoritaires au bilan consolidé du 31.12.2027.</li>
</ol>""",
        'Réponses : 340 ; 68 ; 1 172 (600 + 300 + 340 − 68) ; goodwill 171 (1 050 − 879 ; sans impôts différés il serait de 120) ; PMC 293 ; amortissement 34,2 ; bénéfice BC 2 : 104 (120 − 10 − 10 + 4) ; PMB 26 ; minoritaires fin 2027 : 319.', 'todo')

d.slide('8.5', 'B · les douze écritures au 31.12.2027', 'Cas 3, à vous ensuite : douze écritures, en trois groupes', """
<div class="three">
<div class="box"><div class="tag">Écritures 1 à 3</div><h3>Les apurements à l’acquisition</h3><p>Le terrain et le bâtiment, puis les machines, sont portés à leur valeur effective. Puis l’impôt différé sur ces réserves latentes.</p></div>
<div class="box"><div class="tag">Écritures 4 à 8</div><h3>L’élimination de la participation</h3><p>Le capital-actions, part d’Alpibois puis part des tiers. Les réserves à l’acquisition, de même. Puis le solde de la participation.</p></div>
<div class="box"><div class="tag">Écritures 9 à 12</div><h3>L’exercice 2027</h3><p>L’amortissement du goodwill, les amortissements supplémentaires, la reprise d’impôts différés, la part des minoritaires au bénéfice.</p></div>
</div>
<p class="small" style="margin-top:.6em">Contrôle : après l’écriture 8, le compte Participation doit être à zéro.</p>""",
        '1 Immeubles à Réserves 300 ; 2 Machines à Réserves 40 ; 3 Réserves à Impôts différés 68 (réserves BC 2 : 572) ; 4 Capital-actions à Participation 450 ; 5 Capital-actions à Minoritaires 150 ; 6 Réserves à Participation 429 ; 7 Réserves à Minoritaires 143 ; 8 Goodwill à Participation 171 (450 + 429 + 171 = 1 050) ; 9 Amortissement du goodwill à Goodwill 34,2 ; 10 Amortissements à Correctifs de valeur 20 ; 11 Impôts différés à Produit d’impôts différés 4 ; 12 PMB à Minoritaires 26.', 'todo')

d.slide('8.5', 'C · le ROE, le badwill, le dividende', 'Cas 3, à vous pour finir : cinq calculs et une recommandation au conseil d’administration', """
<div class="go">Section 8.5, carte C</div>
<ol class="steps">
<li>Le <b>ROE publié</b>, avec le goodwill inscrit à l’actif.</li>
<li>Le <b>ROE</b> si le goodwill avait été compensé avec les fonds propres à l’acquisition.</li>
<li>Le <b>goodwill net</b> au bilan consolidé du 31.12.2028.</li>
<li><b>Variante :</b> Alpibois paie 850 pour ses 75 %. Goodwill ou badwill, avec son signe ?</li>
<li><b>2028 :</b> le montant du dividende de Chevalley à éliminer du résultat consolidé.</li>
<li><b>Le champ écrit :</b> quel traitement du goodwill recommandez-vous, et que faut-il écrire dans l’annexe ? Trois phrases, avec l’effet chiffré sur le ROE.</li>
</ol>""",
        'Réponses : 14,0 % (420 ÷ 3 000) ; 15,86 % (454,2 ÷ 2 863,2) ; 102,6 (171 − 2 × 34,2) ; badwill −29 (850 − 879) ; 30 (75 % × 40 ; les 10 versés aux minoritaires réduisent la PMC). Les réponses du champ s’affichent sur l’écran de la classe avec le bouton « Sur l’écran ».', 'todo')

# ---------------------------------------------------------------- correction · 8.6 · 8.7
d.slide(None, None, 'La correction en classe porte sur les questions que la classe a manquées', """
<ol class="steps">
<li>L’enseignant regarde, question par question, combien d’entre vous ont la bonne réponse.</li>
<li>Il reprend au tableau les questions où moins de la moitié de la classe a réussi.</li>
<li>Dites aussi quelle question vous a pris le plus de temps : elle sera reprise.</li>
</ol>
<p class="small">Les cas restent ouverts après la séance : vous pouvez les terminer et les refaire.</p>""",
        'Ouvrir « Who did this page ». Candidats habituels : les réserves issues du bénéfice du cas 2 (31), le bénéfice BC 2 de Chevalley (la reprise d’impôts différés de 4), le ROE compensé (les fonds propres retrouvent 34,2).')

d.slide('8.6', 'Quiz de la séance', 'Le quiz de la séance 8 : onze questions, lancé pour tout le monde en même temps', """
<ol class="steps">
<li>Ouvrez la <b>section 8.6</b>. La page est verrouillée jusqu’à ce que l’enseignant lance le quiz ; elle se déverrouille toute seule.</li>
<li>Onze questions à choix unique, au format de l’examen : le goodwill, les minoritaires, les réserves issues du capital, la méthode d’intégration, les seuils, le badwill, le ROE.</li>
<li>Une seule tentative par question ; chaque réponse est expliquée tout de suite.</li>
</ol>
<p class="small">Seul·e, sans assistant, calculatrice autorisée.</p>""",
        'Lancer le quiz depuis la vue enseignant. Réponses dans l’ordre : 200 ; 300 ; réserves issues du capital ; consolidation intégrale ; 220 ; améliore le résultat ; à sa valeur à l’acquisition contre les réserves issues du capital ; non, deux seuils sur trois ; goodwill 80 et minoritaires 280 ; 10,4 % ; IFRS : pas d’amortissement, test de dépréciation.', 'todo')

d.slide('8.7', 'Pour la suite', 'Fin de la séance : ce qui reste flou, et ce qu’il faut faire avant jeudi 10 décembre', """
<ol class="steps">
<li><b>Section 8.7 :</b> écrivez ce qui reste flou, une notion, un calcul ou une écriture. L’enseignant lit ce champ avant jeudi.</li>
<li><b>L’exercice d’étude autonome :</b> la section 7.1 (du BC 1 au BC 2) est faisable dès ce soir. Les sections 7.2 et 7.3 suivent la séance 9.</li>
<li><b>Avant la séance 9, jeudi 10 décembre à 17h30 :</b> lire <i>Comptes consolidés</i>, chapitres 12 et 14, et faire les exercices.</li>
<li><b>Refaire le cas 3</b> de mémoire : les douze écritures dans l’ordre, sans la page.</li>
</ol>
<p class="small">Deux variantes : Vuilleumier avec des impôts différés à 20 % ; Chevalley avec 60 % au lieu de 75 %, au même prix.</p>""",
        'Remercier. Variantes : Vuilleumier à 20 % → réserves latentes à l’acquisition 215, impôts différés 43, réserves issues du capital 262, fonds propres acquis 412, donc un goodwill de 8 au lieu d’un badwill de 35. Chevalley à 60 % → goodwill 1 050 − 703,2 = 346,8 ; PMC 468,8 ; PMB 41,6.', 'todo')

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


io.open(os.path.join(ROOT, 'seance8-slides.html'), 'w', encoding='utf-8').write(d.html(
    'Séance 8 · Diapositives · FL III',
    'Financial Leadership III, séance 8 — les diapositives : le groupe, l’obligation de consolider (art. 963 à 963b CO), le périmètre et les méthodes, l’apurement du BC 1 au BC 2, les impôts différés, le goodwill, le badwill et les minoritaires, puis les trois cas à résoudre seul·e. Chaque diapositive indique la section de la page de la séance où se trouve le même texte.').replace('</body>', FIT, 1))
print('seance8-slides.html', len(d.out), 'slides')
