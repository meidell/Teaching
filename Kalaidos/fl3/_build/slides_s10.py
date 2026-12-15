#!/usr/bin/env python3
"""FL III — the deck AND the instructor transcript of séance 10 (Tue 15 Dec 2026, 17h30–21h00, Zoom), generated.

Jan Erik, 15 Dec 2026: "make slides for séance 10 and a instructor transcript for 3 hours and solutions".
Same light design and FIT script as séance 7 (deck.py). One call per slide writes the slide and its
transcript entry (the words to say, the key, a cue), so the two cannot drift.

Séance 10 as it stands since the same afternoon: 10.1 théorie (six cards, each with a « Pas à pas »
widget) · 10.2 cas 1 · 10.3 cas 2 (the sheet) · 10.4 mise en équivalence · 10.5 Bovay · 10.6 l'examen.
Theory slides carry the page's own worked figures (they are on the page). The cases, the controls and
the two equity-method ateliers get their data and the list of what to compute, with NO answer on a
slide (the PDF goes to students); every answer is in the speaker notes (S) and in the yellow boxes of
the transcript. The full teacher key is _private/build_s10_corrige.py.

Run:  python3 _build/slides_s10.py && python3 _build/slides_pdf.py seance10
Edit HERE, never in seance10-slides.html or seance10-transcript.html.
"""
import io, os, re
from deck import Deck

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

d = Deck(10, [('10.1', '10.1 Théorie'), ('10.2', '10.2 Cas 1'), ('10.3', '10.3 Cas 2'), ('10.4', '10.4 Équivalence'),
              ('10.5', '10.5 Bovay'), ('10.6', '10.6 Examen')], gen='slides_s10.py')
T = []   # transcript: (kind, payload)


def plain(s):
    return re.sub(r'<[^>]+>', '', s)


def S(sec, card, title, body, note, say, key=None, cue=None, cls=''):
    d.slide(sec, card, title, body, note, cls)
    T.append(('sl', dict(n=len(d.out), title=plain(title), sec=(sec + (' · carte « %s »' % card if card else '')) if sec else '', say=say, key=key, cue=cue)))


def R(cls, inner, note, title, say, key=None, cue=None, sec='intercalaire'):
    d.raw(cls, inner, note)
    T.append(('sl', dict(n=len(d.out), title=title, sec=sec, say=say, key=key, cue=cue)))


def PART(label):
    T.append(('part', label))


def KEY(head, rows):
    return (head, rows)


C1 = '1 · Le principe et les quatre familles'
C2 = '2 · Le bénéfice intermédiaire sur stocks, pas à pas'
C3 = '3 · Le bénéfice intermédiaire sur une immobilisation'
C4 = '4 · Les dividendes internes'
C5 = '5 · La consolidation subséquente et le goodwill dans le temps'
C6 = '6 · La feuille de consolidation et ses contrôles'

# ======================================================================== opening
PART('Ouverture · 17h30')
R('title', """<div class="eyebrow">Financial Leadership III · séance 10 · mardi 15 décembre 2026 · 17h30–21h00 · Zoom</div>
<h1>Les éliminations et la mise en équivalence</h1>
<p>Ouvrez la page de la séance 10 dans un onglet. Chaque diapositive indique, dans la bande du haut, la section et la carte de cette page où se trouve le même texte.</p>
<div class="url">janerikmeidell.com/Kalaidos/fl3/seance10.html</div>""",
  'Accueil. Page de la séance 10 ouverte, connexion. Dernière séance du module.',
  'Les éliminations et la mise en équivalence',
  ["Bonsoir à toutes et à tous. Ouvrez la page de la séance 10 dans un onglet et connectez-vous avec votre nom et votre mot de passe, comme d’habitude. C’est la dernière séance du module, et elle couvre deux thèmes : la consolidation subséquente avec les éliminations, que nous aurions dû traiter jeudi passé, et la mise en équivalence.",
   "Jeudi dernier, la séance 9 a été l’examen blanc. Merci à celles et ceux qui l’ont fait ; la correction détaillée est sur la page du cours, sous la carte de la séance 9. Si vous ne l’avez pas encore lue, faites-le cette semaine : elle montre les erreurs que l’examen de janvier va punir.",
   "Sur chaque diapositive, la bande du haut vous dit dans quelle section et dans quelle carte de la page vous retrouvez le même texte. Vous n’avez rien à recopier : tout ce que je dis ce soir est écrit sur la page."],
  cue='Garder la diapositive 1 pendant que les derniers arrivent et que les présences se marquent (environ cinq minutes).', sec='titre')

S(None, None, 'Ce soir : un exposé, deux cas que vous résolvez seul·e, puis la mise en équivalence', """
<table class="t">
<tr><th>Partie 1 · 17h30–19h00</th><th></th></tr>
<tr><td class="k">10.1</td><td>Théorie : les quatre familles d’éliminations, les minoritaires, le goodwill dans le temps, la feuille de consolidation</td></tr>
<tr><td class="k">10.2</td><td>Cas 1, seul·e : Charpente Muller SA livre un stock et une machine à sa mère</td></tr>
<tr><th>Partie 2 · 19h15–21h00</th><th></th></tr>
<tr><td class="k">10.3</td><td>Cas 2, seul·e : la feuille de consolidation 2028, seize écritures</td></tr>
<tr><td class="k">10.4</td><td>La mise en équivalence : une participation de 30 % dans une scierie</td></tr>
<tr><td class="k">10.5</td><td>Transports Bovay SA : des réserves latentes et une année de perte</td></tr>
<tr><td class="k">10.6</td><td>L’examen du 25 janvier 2027 : comment il est construit, comment le préparer</td></tr>
</table>""",
  'Le plan. La correction des cas se fait à partir de « Who did this page » : on ne reprend que ce que la classe a manqué.',
  ["Voici le plan de la soirée. Dans la partie 1, je présente la théorie des éliminations : c’est la section 10.1, six cartes, et sous chaque carte un petit outil « pas à pas » qui montre, clic par clic, comment les comptes changent. Ensuite, vous résolvez seuls le cas 1 : une filiale qui livre un stock et une machine à sa mère.",
   "Après la pause, le cas 2 : la feuille de consolidation complète de 2028, seize écritures, que vous passez vous-mêmes dans la page. Puis je présente la mise en équivalence, la méthode pour une participation de 20 à 50 %, sur deux cas que nous faisons ensemble. Et pour terminer, l’examen du 25 janvier : comment il est construit, et ce que je vous conseille de faire d’ici là.",
   "Comme pour les séances précédentes, la correction ne reprend pas tout. Ma page me montre combien d’entre vous ont trouvé chaque montant ; je reprends ce qui a été manqué."],
  cue='Ouvrir sur votre appareil le bouton « Who did this page » (en bas à gauche de la page de la séance, visible seulement en vue enseignant).')

S(None, None, 'Les deux sociétés de ce soir : Alpibois SA, la mère, et Charpente Muller SA, la fille à 80 %', """
<div class="two">
<div class="box"><div class="tag">La mère</div><h3>Alpibois SA</h3><p>Elle achète <b>80 %</b> de Charpente Muller SA le <b>1.1.2027</b> pour <b>400</b> (KCHF). Elle lui vend des marchandises et lui prête de l’argent.</p></div>
<div class="box"><div class="tag">La fille (la filiale)</div><h3>Charpente Muller SA</h3><p>Ses fonds propres à l’acquisition (BC 2) : capital-actions <b>100</b>, réserves <b>220</b>. Les <b>20 %</b> restants appartiennent à des actionnaires minoritaires.</p></div>
</div>
<p class="small" style="margin-top:.7em"><b>Downstream</b> : la mère livre à la fille, du haut du groupe vers le bas. <b>Upstream</b> : la fille livre à la mère, du bas vers le haut. Le sens décide qui supporte une élimination.</p>""",
  'Fixer les deux noms et les deux mots downstream / upstream : toute la soirée en dépend.',
  ["Avant de commencer, les deux sociétés de ce soir, que vous connaissez depuis la séance 8. Alpibois SA est la mère. Le 1er janvier 2027, elle a acheté 80 % de Charpente Muller SA pour 400, en milliers de francs. Charpente Muller est la fille, la filiale. Ses fonds propres à la date d’acquisition, au BC 2, c’est-à-dire à leur valeur réelle, étaient de 320 : 100 de capital-actions et 220 de réserves. Les 20 % de Charpente Muller qu’Alpibois n’a pas achetés appartiennent à d’autres actionnaires : ce sont les minoritaires.",
   "Deux mots anglais reviennent toute la soirée, et ils sont aussi dans les manuels. Downstream veut dire que la mère livre à la fille : la marchandise descend dans le groupe. Upstream veut dire que la fille livre à sa mère : la marchandise remonte. Retenez dès maintenant que le sens de la livraison décide qui supporte une élimination. Nous y reviendrons à la carte 2.",
   "Dans la page, les outils « pas à pas » montrent les comptes de la mère en bleu, ceux de la fille en brun, et ceux de la consolidation en vert. Les écritures de consolidation ne sont inscrites ni chez la mère ni chez la fille : elles n’existent que dans la feuille de consolidation."])

# ======================================================================== 10.1
PART('Partie 1 · section 10.1 · l’exposé (environ 17h40–18h30)')
R('part', '<div class="num">Partie 1 · section 10.1 de la page</div><h2>Ce que le groupe se fait à lui-même : les éliminations, les minoritaires, le goodwill dans le temps, la feuille</h2><p>L’exposé est écrit en entier dans la section 10.1. Sous chaque carte, un outil « pas à pas » rejoue les écritures, un clic par écriture. Trois contrôles en bas de la section la terminent.</p>',
  'Exposé d’environ cinquante minutes, les six outils compris. Les trois contrôles se font juste après, seul·e.',
  'Ce que le groupe se fait à lui-même',
  ["Première et unique partie de théorie de la soirée sur la consolidation. Tout ce que je vais dire est écrit dans la section 10.1, en six cartes numérotées. Sous chacune, il y a un outil « pas à pas » : je vais le partager à l’écran et cliquer avec vous. Vous pouvez le refaire chez vous, autant de fois que vous voulez ; il ne compte pas dans la progression.",
   "À la fin de la section, trois contrôles : un classement de huit opérations, trois montants sur le goodwill, et un classement de six écritures. Ce sont eux qui terminent la section dans votre barre de progression."])

S('10.1', C1, 'Le groupe est une seule entreprise : il ne peut ni se devoir de l’argent, ni gagner sur lui-même', """
<ul class="pts">
<li>Au départ, on additionne les BC 2 de la mère et de la fille : c’est la colonne <b>Cumul</b>. Puis on élimine la participation contre les fonds propres de la fille (la consolidation du capital, séance 8).</li>
<li>Le cumul contient encore tout ce que les deux sociétés ont fait <b>entre elles</b> : un prêt, des ventes, des intérêts, un dividende.</li>
<li>Pour le groupe, ces opérations n’ont pas eu lieu. On les <b>élimine</b> par des écritures de consolidation, qui ne sont inscrites que dans la feuille.</li>
<li>Pour chaque élimination, une question : <b>le résultat consolidé change-t-il ?</b></li>
</ul>""",
  'Insister sur la question « le résultat change-t-il ? » : c’est elle que pose l’examen, et c’est le contrôle 3.',
  ["Le principe tient en une phrase. Les comptes consolidés présentent le groupe comme s’il était une seule entreprise. Or une entreprise ne peut pas se devoir de l’argent à elle-même, et elle ne peut pas gagner de l’argent en se vendant quelque chose à elle-même.",
   "Rappelez-vous la séance 8. Pour consolider, on additionne d’abord les bilans et les comptes de résultat de la mère et de la fille, à leurs valeurs réelles, le BC 2. C’est la colonne Cumul. Ensuite on élimine la participation de la mère contre les fonds propres de la fille : c’est la consolidation du capital. Mais après ces deux étapes, le cumul contient encore tout ce que les deux sociétés ont fait entre elles pendant l’année. Alpibois a prêté de l’argent à Charpente Muller : le prêt est une créance chez la mère et une dette chez la fille. Alpibois a vendu des marchandises à Charpente Muller : c’est une vente chez la mère et un achat chez la fille. Charpente Muller a payé des intérêts et un dividende à sa mère.",
   "Pour le groupe vu comme une seule entreprise, rien de tout cela n’a eu lieu. On l’élimine donc, par des écritures de consolidation. Et je vous demande de vous poser, pour chaque élimination, toujours la même question : le résultat consolidé change-t-il ? Vous allez voir que la réponse est non pour deux familles et oui pour les deux autres."])

S('10.1', C1, 'Quatre familles d’éliminations, et deux seulement changent le résultat', """
<table class="t">
<tr><th>Opération interne</th><th>Écriture type</th><th>Le résultat change ?</th></tr>
<tr><td class="k">Créances et dettes</td><td>Dette intragroupe à Créance intragroupe</td><td><b>Non</b> : bilan contre bilan</td></tr>
<tr><td class="k">Charges et produits</td><td>Ventes à Charges de marchandises · Produits financiers à Charges financières</td><td><b>Non</b> : le même montant des deux côtés</td></tr>
<tr><td class="k">Bénéfices intermédiaires</td><td>Réserves à Stocks (début) · Charges de marchandises à Stocks (variation)</td><td><b>Oui</b>, pour la variation de l’année</td></tr>
<tr><td class="k">Dividendes internes</td><td>Produits financiers à Réserves</td><td><b>Oui</b> : un produit de la mère disparaît</td></tr>
</table>""",
  'Lire le tableau ligne par ligne. Puis ouvrir le pas à pas 1 sous la carte.',
  ["Voici les quatre familles, et c’est le tableau de la carte 1. Première famille : les créances et les dettes. Un prêt, un compte courant, des factures pas encore payées, des intérêts courus. On élimine la créance de l’un contre la dette de l’autre. Le résultat ne change pas, parce qu’on touche deux comptes du bilan.",
   "Deuxième famille : les charges et les produits. Les ventes de la mère à la fille, les intérêts, un loyer, des frais de gestion. On élimine le produit de l’un contre la charge de l’autre, du même montant. Le résultat ne change pas, seule la taille du compte de résultat diminue.",
   "Troisième famille : les bénéfices intermédiaires. Quand une société vend à l’autre avec une marge, et que le bien est encore dans le groupe à la fin de l’année, cette marge n’a pas été gagnée par le groupe. Ici, le résultat change, pour la variation de l’année. Quatrième famille : les dividendes internes. Le dividende que la fille verse à la mère est un produit chez la mère ; on l’élimine contre les réserves, et le résultat baisse.",
   "Retenez donc : les deux premières familles ne changent pas le résultat, les deux dernières le changent. Ouvrons maintenant l’outil sous la carte 1."])

S('10.1', C1, 'Pas à pas 1 : quatre éliminations, et le bénéfice du groupe ne bouge pas', """
<table class="t">
<tr><th>Clic</th><th>Écriture de consolidation</th><th>KCHF</th><th>Effet sur le bénéfice</th></tr>
<tr><td class="k">1</td><td>Prêt d’Alpibois (dette de la fille) à Prêt à Charpente Muller (créance de la mère)</td><td>200</td><td>0</td></tr>
<tr><td class="k">2</td><td>Passifs de régularisation à Actifs de régularisation (intérêts courus 200 × 4 % × 6/12)</td><td>4</td><td>0</td></tr>
<tr><td class="k">3</td><td>Ventes à Charges de marchandises (la mère a vendu à la fille)</td><td>300</td><td>0</td></tr>
<tr><td class="k">4</td><td>Produits financiers à Charges financières (intérêts 200 × 4 %)</td><td>8</td><td>0</td></tr>
</table>
<p class="small" style="margin-top:.5em">Le bilan perd 204 à l’actif et 204 au passif ; le compte de résultat perd 308 de produits et 308 de charges.</p>""",
  'Partager l’écran sur l’outil tw1 et cliquer les quatre écritures. Montrer la ligne « Cumul = mère … + fille … » sous chaque compte.',
  ["Je partage l’outil. Au départ, vous voyez huit comptes de la consolidation, avec leur montant dans la colonne Cumul. Sous chaque nom, une petite ligne dit d’où vient le montant : par exemple, le prêt à Charpente Muller, 200, vient entièrement de la mère, et le prêt d’Alpibois, 200, entièrement de la fille.",
   "Clic 1. Le 1er juillet 2027, la mère a prêté 200 à la fille. Le cumul montre ce prêt deux fois : une créance chez la mère et une dette chez la fille. On débite la dette et on crédite la créance de 200 ; les deux comptes tombent à zéro. Regardez le compteur sous l’écriture : effet sur le bénéfice du groupe, zéro.",
   "Clic 2. Les intérêts se paient chaque 30 juin, pour les douze mois précédents. Au 31 décembre 2028, les intérêts de juillet à décembre ne sont donc pas encore payés : 200 fois 4 %, fois six douzièmes, égale 4. La mère les a inscrits en actif de régularisation, la fille en passif de régularisation. On les élimine l’un contre l’autre. Effet, zéro.",
   "Clic 3. En 2028, la mère a vendu à la fille des marchandises pour 300. Ces 300 sont dans les ventes de la mère et dans les charges de marchandises de la fille. On débite les ventes et on crédite les charges de marchandises de 300. Les deux baissent du même montant ; le bénéfice ne bouge pas.",
   "Clic 4. La charge d’intérêts de 2028 est de 8, une année entière : 4 pour janvier à juin, payés le 30 juin, et 4 pour juillet à décembre, les intérêts courus du clic 2. Produit financier chez la mère, charge financière chez la fille. On élimine les deux. À la fin, le tableau résume : le bilan consolidé a perdu 204 de chaque côté, le compte de résultat 308 de chaque côté, et le bénéfice du groupe est exactement le même. Il reste 24 de produits financiers : c’est le dividende, nous le traitons à la carte 4."],
  cue='Environ six minutes. Cliquer lentement ; à chaque clic, montrer le compteur « Effet sur le bénéfice du groupe ».')

S('10.1', C2, 'Un bénéfice intermédiaire : une marge interne sur un bien qui est encore dans le groupe', """
<ul class="pts">
<li>La mère vend à la fille avec une marge de <b>25 % du prix de vente</b> : sur 100 facturés, 75 sont le prix de revient de la mère, 25 son bénéfice.</li>
<li>Tant que la marchandise est dans le stock de la fille, aucun client du dehors n’a payé. La marge n’est pas gagnée par le groupe : c’est un <b>bénéfice intermédiaire</b>, et le stock consolidé est surévalué de cette marge.</li>
<li>La marge du stock du <b>début</b> a déjà été éliminée du résultat de l’année passée : elle sort des <b>réserves</b>.</li>
<li>Seule la <b>variation</b> de l’année touche le résultat : le stock interne monte, le résultat baisse ; il baisse, le résultat monte.</li>
</ul>""",
  'Le mot « intermédiaire » : la marge est entre deux sociétés du même groupe, pas encore réalisée auprès d’un tiers.',
  ["Carte 2, le bénéfice intermédiaire sur stocks. C’est la notion la plus importante de la soirée, et la plus fréquente à l’examen.",
   "Une société du groupe vend à une autre avec une marge. Dans notre cas, la mère vend à la fille avec une marge de 25 % du prix de vente. Cela veut dire : sur 100 francs facturés à la fille, 75 sont ce que la marchandise a coûté à la mère, et 25 sont le bénéfice de la mère.",
   "Si la fille revend la marchandise à un client du dehors, tout va bien : le groupe a vendu quelque chose à quelqu’un, et la marge est gagnée. Mais si, au 31 décembre, la marchandise est encore dans le stock de la fille, aucun client n’a payé. La marge de la mère n’est pas gagnée par le groupe. On l’appelle un bénéfice intermédiaire, parce qu’elle est restée entre deux sociétés du même groupe. Et le stock consolidé est trop élevé de cette marge : il doit être au prix de revient du groupe.",
   "Deuxième idée, plus subtile. La marge qui était déjà dans le stock au début de l’année a été éliminée l’an passé, dans la consolidation de 2027. Elle a donc déjà réduit le bénéfice consolidé 2027. Mais les comptes des sociétés ne le savent pas : cette marge est encore dans les réserves de la mère. On la retire donc des réserves, pas du résultat de cette année. Seule la variation pendant l’année touche le résultat de l’année. Si le stock interne augmente, la marge non gagnée augmente, et le résultat consolidé baisse. S’il diminue, le résultat consolidé monte."])

S('10.1', C2, 'Le stock de la fille venant de la mère : 10 de marge au début, 15 à la fin, 5 de variation', """
<table class="t">
<tr><th></th><th>Stock chez la fille (prix payé à la mère)</th><th>Prix de revient du groupe (75 %)</th><th>Bénéfice intermédiaire (25 %)</th></tr>
<tr><td class="k">1.1.2028</td><td>40</td><td>30</td><td><b>10</b> → Réserves à Stocks 10</td></tr>
<tr><td class="k">31.12.2028</td><td>60</td><td>45</td><td><b>15</b> → le stock consolidé est diminué de 15</td></tr>
<tr><td class="k">Variation</td><td>+20</td><td>+15</td><td><b>+5</b> → Charges de marchandises à Stocks 5</td></tr>
</table>
<p class="small" style="margin-top:.5em">Écriture 1 : 10 contre les réserves. Écriture 2 : 5 contre le résultat. Ensemble, le stock consolidé baisse de 15.</p>""",
  'Montrer que 10 + 5 = 15 : le stock est diminué de toute la marge de fin d’année, mais en deux morceaux, réserves et résultat.',
  ["Le tableau de la carte 2, avec les chiffres du cas Alpibois. Au 1er janvier 2028, la fille a 40 de marchandises achetées à la mère, au prix payé à la mère. Le prix de revient pour le groupe, 75 %, est de 30. La marge de la mère, 25 %, est de 10.",
   "Au 31 décembre 2028, la fille a 60 de marchandises venant de la mère. Prix de revient du groupe 45, marge 15. La variation est donc de plus 20 au prix interne, plus 15 au prix de revient, et plus 5 de marge.",
   "Deux écritures. La première retire la marge du début, 10 : Réserves à Stocks 10. La deuxième retire l’augmentation de l’année, 5 : Charges de marchandises à Stocks 5. Le bénéfice du groupe baisse de 5, pas de 15. Et le stock consolidé baisse de 15 en tout, 10 plus 5 : il est maintenant au prix de revient du groupe.",
   "Un piège d’examen se trouve ici : on n’élimine pas tout le stock interne, les 60, mais seulement la marge qu’il contient, les 15."])

S('10.1', C2, 'Qui supporte l’élimination ? La société qui a réalisé la marge, et ses actionnaires', """
<div class="two">
<div class="box"><div class="tag">Downstream · la mère livre</div><h3>Tout au groupe</h3><p>La marge a été gagnée par la mère. L’élimination est entièrement à la charge du groupe, même si la fille a des minoritaires.</p></div>
<div class="box"><div class="tag">Upstream · la fille livre</div><h3>Partagée 80 / 20</h3><p>La marge a été gagnée par la fille, donc par tous ses actionnaires. Le stock du début : <b>Réserves</b> et <b>PMC</b>. La variation : <b>résultat</b> du groupe et <b>PMB</b>.</p></div>
</div>
<p class="small" style="margin-top:.6em">PMC : la part des minoritaires au capital (au bilan). PMB : la part des minoritaires au bénéfice (au compte de résultat). Une marge de 25 % du prix de vente est une marge de 33,3 % sur le coût.</p>""",
  'Règle à faire répéter : on regarde qui a VENDU. Le cas 1 (10.2) est upstream : c’est là qu’ils l’appliquent.',
  ["Maintenant la question des minoritaires. Qui supporte l’élimination ? La règle est simple : on regarde qui a réalisé la marge, c’est-à-dire qui a vendu.",
   "Si la mère vend à la fille, downstream, la marge a été gagnée par la mère. Les minoritaires de la fille n’y sont pour rien. L’élimination est entièrement à la charge du groupe, même si la fille n’est détenue qu’à 80 %. C’est le cas de l’exemple que nous venons de voir.",
   "Si la fille vend à la mère, upstream, ou à une société sœur, la marge a été gagnée par la fille. Or le bénéfice de la fille appartient à tous ses actionnaires : 80 % au groupe, 20 % aux minoritaires. L’élimination se partage donc dans la même proportion. Pour le stock du début, 80 % contre les réserves du groupe et 20 % contre la PMC, la part des minoritaires au capital, au bilan. Pour la variation de l’année, 80 % contre le résultat du groupe et 20 % contre la PMB, la part des minoritaires au bénéfice.",
   "Dernière remarque sur la carte : la marge s’exprime en pour-cent du prix de vente. Si un énoncé la donne en pour-cent du prix de revient, convertissez. Une marge de 25 % du prix de vente, c’est 25 sur un coût de 75, donc 33,3 % sur le coût."])

S('10.1', C2, 'Pas à pas 2 : le stock, dans les comptes de la fille puis dans la consolidation', """
<ol class="steps">
<li><b>Chez la fille</b> : elle achète à la mère pour 300 pendant l’année (75 de marge de la mère).</li>
<li><b>Chez la fille</b> : elle revend à des clients du dehors des marchandises payées 280. Il reste 60 en stock, dont 15 de marge.</li>
<li><b>La consolidation</b> additionne : Stocks 1'510, Réserves 2'070, Charges de marchandises 7'880.</li>
<li><b>Écriture de consolidation 1</b> : Réserves à Stocks 10.</li>
<li><b>Écriture de consolidation 2</b> : Charges de marchandises à Stocks 5. Effet sur le bénéfice : −5.</li>
</ol>
<p class="small">À la fin : stock consolidé 1'495 ; le stock de la fille, dans ses propres comptes, vaut toujours 60.</p>""",
  'Partager tw2. Montrer les couleurs : brun = la fille, vert = consolidation ; les clics 1–2 n’ont pas d’effet sur le bénéfice du groupe.',
  ["L’outil sous la carte 2. En haut, la boîte « Qui est qui » et le sens de la livraison : ici la mère vend à la fille, c’est downstream.",
   "Clic 1 et clic 2 se passent dans les propres comptes de la fille ; vous les voyez en brun. Clic 1 : la fille achète à la mère pour 300 pendant l’année. Ce prix contient 75 de marge de la mère, que la mère a inscrite dans son propre bénéfice. Clic 2 : la fille revend à des clients du dehors des marchandises qu’elle avait payées 280. Pour celles-ci, la marge est maintenant gagnée par le groupe. Il reste 60 en stock, dont 15 de marge.",
   "Clic 3 : la fin de l’année. La consolidation additionne les comptes des deux sociétés. Les trois comptes verts se remplissent : stocks 1’510, dont 1’350 chez la mère et 160 chez la fille ; réserves 2’070 ; charges de marchandises 7’880.",
   "Clics 4 et 5 : les deux écritures de consolidation, 10 contre les réserves, 5 contre le résultat. Le compteur indique moins 5 sur le bénéfice du groupe. À la fin, le stock consolidé vaut 1’495. Regardez le compte brun : dans ses propres comptes, la fille a toujours 60 de stock. La consolidation ne touche jamais les comptes des sociétés."],
  cue='Environ cinq minutes.')

S('10.1', C3, 'Une machine vendue à l’intérieur du groupe : le gain disparaît, puis revient par l’amortissement', """
<ul class="pts">
<li>La vente l’année <b>de la cession</b> : le gain est éliminé en entier (Gain sur cession à Machines) ; la machine revient à sa valeur comptable d’origine.</li>
<li>L’acheteuse amortit le <b>prix payé</b>, qui contient la marge. Chaque année, le groupe corrige l’amortissement (Machines à Amortissements) et <b>rend</b> une part du gain au résultat.</li>
<li>Sur la durée d’utilisation, tout s’annule : le groupe a amorti la valeur d’origine, pas plus.</li>
<li>Effet l’année de la vente = <b>− gain + correction d’amortissement de l’année</b>. Partage avec les minoritaires : selon qui a vendu, comme pour les stocks.</li>
</ul>""",
  'Différence avec le stock : un stock est revendu vite ; une machine reste, et la marge sort par l’amortissement sur toute la durée.',
  ["Carte 3 : le bénéfice intermédiaire sur une immobilisation, ici une machine. Le principe est le même que pour le stock, mais le rythme est différent.",
   "Une société vend à l’autre une machine au-dessus de sa valeur comptable, et inscrit un gain. Pour le groupe, la machine n’a pas changé de valeur : elle est simplement passée d’un atelier à l’autre. Donc, l’année de la vente, on élimine le gain en entier : Gain sur cession de machines à Machines. La machine revient à sa valeur comptable d’origine.",
   "Ensuite, l’acheteuse amortit le prix qu’elle a payé, et ce prix contient la marge. Son amortissement est donc trop élevé pour le groupe. Chaque année, on corrige l’amortissement pour la différence : Machines à Amortissements. Cette correction augmente le résultat consolidé, et elle rend chaque année au résultat une partie du gain éliminé. À la fin de la durée d’utilisation, tout s’annule : le groupe aura amorti exactement la valeur d’origine.",
   "Retenez la formule de l’année de la vente : moins le gain, plus la correction d’amortissement de l’année. Et la même règle de partage que pour les stocks : si c’est la fille qui a vendu, les minoritaires en supportent leur part."])

S('10.1', C3, 'Pas à pas 3 : la fille vend à la mère pour 90 une machine qui valait 60 chez elle', """
<table class="t">
<tr><th>Clic</th><th>Qui</th><th>Ce qui se passe</th></tr>
<tr><td class="k">1</td><td>La fille · la mère</td><td>La fille sort la machine (60) et inscrit un gain de 30 ; la mère inscrit une machine de 90</td></tr>
<tr><td class="k">2</td><td>La mère</td><td>Elle amortit 90 ÷ 5 = 18 ; la machine vaut 72 chez elle</td></tr>
<tr><td class="k">3</td><td>Consolidation</td><td>Le cumul : Machines 72, Gain 30, Amortissements 18</td></tr>
<tr><td class="k">4 · 5</td><td>Consolidation</td><td>Gain à Machines 30 ; Machines à Amortissements 6 (18 − 12) : effet net −24</td></tr>
<tr><td class="k">6</td><td>Consolidation</td><td>Upstream : PMC à PMB 4,8 (20 % × 24) ; le groupe supporte −19,2</td></tr>
</table>""",
  'Partager tw3. Ces chiffres sont aussi ceux du cas 1 (10.2) partie B : ne pas les commenter plus que l’outil, le cas les fait calculer.',
  ["L’outil sous la carte 3 utilise la machine du cas 1, que vous allez calculer vous-mêmes tout à l’heure. Regardez bien, parce que vous en aurez besoin. Ici, c’est la fille qui vend à la mère : upstream.",
   "Clic 1 : le 1er janvier 2028, la fille vend la machine à la mère pour 90. Dans ses propres comptes, la fille sort une machine de 60 et inscrit un gain de 30. Dans ses propres comptes, la mère inscrit une machine de 90. Vous avez trois comptes Machines à l’écran : celui de la fille, celui de la mère, et celui de la consolidation.",
   "Clic 2 : la mère amortit ce qu’elle a payé, 90 divisé par 5 ans, 18. Clic 3 : la fin d’année, le cumul. Machines 72, gain 30, amortissements 18.",
   "Clic 4 : on élimine le gain de 30. Clic 5 : on corrige l’amortissement. Le groupe amortit 60 divisé par 5, soit 12, et pas 18 ; on réduit l’amortissement de 6. Effet net de l’année, moins 30 plus 6, moins 24. Clic 6 : c’est la fille qui a réalisé le gain, donc ses minoritaires supportent 20 % de l’effet, 4,8. Le groupe supporte le reste, moins 19,2.",
   "À la fin : la machine vaut 48 au bilan consolidé et 72 chez la mère. Les 24 d’écart sont la marge qui reste dans la machine. Chaque année jusqu’en 2032, la correction rend 6 au résultat, et l’écart passe à 18, 12, 6, puis zéro."],
  cue='Environ six minutes.')

S('10.1', C4, 'Le dividende de la fille à la mère : de l’argent qui change de poche, pas un produit du groupe', """
<ul class="pts">
<li>Le bénéfice que la fille distribue a déjà été <b>consolidé l’année où elle l’a gagné</b>. Le compter encore comme produit de la mère le compterait deux fois.</li>
<li>On élimine la part reçue par la mère : <b>Produits financiers à Réserves</b>. Le résultat consolidé baisse d’autant.</li>
<li>La part versée aux <b>minoritaires</b> quitte vraiment le groupe. Elle a déjà réduit les fonds propres de la fille, donc la PMC : rien à éliminer.</li>
</ul>
<p class="small" style="margin-top:.5em">Pas à pas 4 : la fille verse 30 en 2028 ; la mère reçoit 24 (80 %), les minoritaires 6. Écriture : Produits financiers à Réserves 24 ; effet sur le bénéfice du groupe −24.</p>""",
  'Partager tw4 rapidement (quatre clics). Point d’examen : 80 % du dividende seulement.',
  ["Carte 4, les dividendes internes. Quand la fille verse un dividende, la mère en reçoit sa part et l’inscrit dans ses produits financiers. Pour le groupe, c’est de l’argent qui passe d’une poche à l’autre. Et surtout, le dividende versé en 2028 est pris sur le bénéfice 2027 de la fille, approuvé par son assemblée générale au printemps 2028. Ce bénéfice de la fille a déjà été compté dans le bénéfice consolidé de l’année où la fille l’a gagné. Le compter encore une fois, cette année, comme produit de la mère, le compterait deux fois.",
   "On élimine donc la part reçue par la mère, contre les réserves, là où le bénéfice passé de la fille se trouve : Produits financiers à Réserves. Le résultat consolidé baisse d’autant.",
   "Et la part des minoritaires ? Elle a vraiment quitté le groupe : un actionnaire du dehors a reçu de l’argent. Elle a déjà réduit les réserves de la fille, donc la part des minoritaires au capital. Il n’y a rien à éliminer.",
   "L’outil, en quatre clics : la fille verse 30 ; ses réserves passent de 270 à 240 ; la mère reçoit 24 et ses produits financiers passent de 8 à 32. Le cumul. Puis l’écriture : Produits financiers à Réserves 24, et le bénéfice du groupe baisse de 24. Les 6 des minoritaires : rien à faire. Attention à l’examen : on élimine 80 % du dividende, pas 100 %."],
  cue='Environ quatre minutes.')

S('10.1', C5, 'Chaque année, on refait la consolidation du capital avec les montants de l’acquisition', """
<ul class="pts">
<li><b>Fixé pour toujours</b> : les fonds propres de la fille à la date d’acquisition (BC 2), éliminés contre la participation ; le goodwill calculé une seule fois.</li>
<li><b>Ce qui bouge chaque année</b> : les réserves que la fille a constituées <b>depuis</b> (part du groupe dans les réserves consolidées, part des minoritaires à la PMC) ; les amortissements cumulés du goodwill ; le résultat de l’année et sa part des minoritaires.</li>
<li>Pourquoi refaire ? La mère garde sa participation au <b>coût</b> (400) dans ses propres comptes : chaque année, le cumul la contient de nouveau.</li>
</ul>""",
  'Lien avec la séance 8 : même calcul du goodwill, mais l’année suivante.',
  ["Carte 5 : la consolidation subséquente, c’est-à-dire la consolidation des années après l’acquisition. Une question vient naturellement : pourquoi refaire chaque année les écritures du capital ? Parce que la mère garde sa participation au coût, 400, dans ses propres comptes. Chaque année, le cumul contient de nouveau cette participation et, en face, les fonds propres de la fille. Chaque année, il faut donc les éliminer de nouveau.",
   "Ce qui est fixé une fois pour toutes : les fonds propres de la fille à la date d’acquisition, au BC 2, qu’on élimine contre la participation ; et le goodwill, calculé une seule fois, à l’acquisition. On ne recalcule jamais le goodwill avec les fonds propres de l’année.",
   "Ce qui bouge chaque année : trois choses. Les réserves que la fille a constituées depuis l’acquisition : la part du groupe reste dans les réserves consolidées, la part des minoritaires va à la PMC. Les amortissements cumulés du goodwill. Et le résultat de l’année, avec la part qui revient aux minoritaires."])

S('10.1', C5, 'Le goodwill de 144 sur cinq ans : activé et amorti, ou compensé avec les fonds propres', """
<table class="t">
<tr><th></th><th>Activé et amorti</th><th>Compensé avec les fonds propres</th></tr>
<tr><td class="k">À l’actif fin 2027 / 2028 / 2029</td><td>115,2 · 86,4 · 57,6</td><td>0 · 0 · 0</td></tr>
<tr><td class="k">Charge par an</td><td>28,8</td><td>aucune</td></tr>
<tr><td class="k">Dans la feuille</td><td>les années <b>passées</b> contre les réserves ; l’année en cours contre le résultat</td><td>Réserves à Participation 144, une fois, à l’acquisition</td></tr>
<tr><td class="k">Annexe</td><td>le tableau du goodwill</td><td>l’effet « comme si » il avait été activé</td></tr>
</table>
<p class="small" style="margin-top:.5em">Swiss GAAP RPC 30 permet les deux. Le goodwill : 400 − 80 % × 320 = 144.</p>""",
  'Le contrôle 2 porte sur ce tableau (fin 2029 activé, annexe compensé, écart de fonds propres).',
  ["Le goodwill de Charpente Muller : 400 payés, moins 80 % de 320, égale 144. Selon Swiss GAAP RPC 30, le groupe a deux possibilités.",
   "Première possibilité : l’activer et l’amortir, ici sur cinq ans, 28,8 par an. À l’actif, il vaut 115,2 fin 2027, 86,4 fin 2028, 57,6 fin 2029. Dans la feuille de consolidation de 2028, l’amortissement de 2027 se passe contre les réserves, parce qu’il a déjà réduit le résultat consolidé de 2027. Seul celui de 2028 se passe contre le résultat de 2028. C’est le deuxième piège d’examen : passer l’amortissement d’une année passée contre le résultat de l’année.",
   "Deuxième possibilité : le compenser avec les fonds propres, à l’acquisition. Une seule écriture, Réserves à Participation 144, et ensuite plus aucun goodwill à l’actif, plus aucune charge. Mais l’annexe doit alors montrer l’effet théorique, comme si le goodwill avait été activé : le goodwill, l’amortissement, le résultat et les fonds propres que le groupe aurait eus. Le contrôle 2, tout à l’heure, porte sur ce tableau."])

S('10.1', C5, 'Pas à pas 5 : la consolidation du capital refaite fin 2028, en huit écritures', """
<table class="t">
<tr><th>Clic</th><th>Écriture de consolidation</th><th>KCHF</th></tr>
<tr><td class="k">1 · 2</td><td>Capital-actions à Participation 80 · Capital-actions à Minoritaires (PMC) 20</td><td>100</td></tr>
<tr><td class="k">3 · 4</td><td>Réserves à Participation 176 · Réserves à PMC 44 (les 220 de l’acquisition)</td><td>220</td></tr>
<tr><td class="k">5</td><td>Goodwill à Participation : la participation tombe à 0</td><td>144</td></tr>
<tr><td class="k">6</td><td>Réserves à PMC : 20 % des réserves gagnées depuis (240 − 220)</td><td>4</td></tr>
<tr><td class="k">7</td><td>Réserves à Goodwill : l’amortissement de 2027</td><td>28,8</td></tr>
<tr><td class="k">8</td><td>Amortissement du goodwill à Goodwill : celui de 2028</td><td>28,8</td></tr>
</table>""",
  'Partager tw5. Insister : 1 à 5 seront identiques en 2029 ; 6 et 7 changent.',
  ["L’outil sous la carte 5 rejoue la consolidation du capital à la fin de 2028, en huit écritures. Clics 1 et 2 : le capital de la fille, 100 ; 80 contre la participation, 20 à la part des minoritaires. Clics 3 et 4 : les réserves de la fille à l’acquisition, 220 ; 176 contre la participation, 44 aux minoritaires. Clic 5 : il reste 144 dans la participation, c’est le goodwill ; on le sort dans son propre compte. La participation tombe à zéro : c’est le premier contrôle de toute feuille de consolidation.",
   "Clic 6 : depuis l’acquisition, la fille a gardé 20 de réserves en plus, de 220 à 240. 80 % de ces 20 restent dans les réserves du groupe ; 20 %, soit 4, vont aux minoritaires. Clic 7 : l’amortissement 2027 du goodwill, contre les réserves. Clic 8 : celui de 2028, contre le résultat ; le bénéfice du groupe baisse de 28,8, et le goodwill restant vaut 86,4.",
   "En 2029, les clics 1 à 5 seront exactement les mêmes. Le clic 6 prendra les réserves de la fille de fin 2029. Et deux amortissements passés, 57,6, iront contre les réserves."],
  cue='Environ cinq minutes.')

S('10.1', C6, 'La feuille de consolidation : huit groupes d’écritures, toujours dans le même ordre', """
<ol class="steps">
<li>Le <b>capital</b> : la participation, le goodwill, la PMC à l’acquisition.</li>
<li>Les réserves constituées depuis l’acquisition, part des minoritaires.</li>
<li>Le <b>goodwill</b> : les années passées contre les réserves, l’année en cours en charge.</li>
<li>La part des minoritaires au bénéfice (<b>PMB</b>).</li>
<li>Les <b>créances et dettes</b> internes.</li>
<li>Les <b>charges et produits</b> internes.</li>
<li>Les <b>bénéfices intermédiaires</b>.</li>
<li>Les <b>dividendes</b> internes.</li>
</ol>""",
  'C’est l’ordre du corrigé du cas 2 (10.3).',
  ["Carte 6, la feuille de consolidation. Elle a une colonne par société, au BC 2, une colonne Cumul, une colonne pour les écritures de consolidation, et la colonne Consolidé, qui est le résultat pour le groupe.",
   "Je vous recommande de toujours passer les écritures dans le même ordre, l’ordre de la carte. Un : le capital, avec l’élimination de la participation, le goodwill et la part des minoritaires à l’acquisition. Deux : les réserves constituées depuis l’acquisition, pour la part des minoritaires. Trois : le goodwill, les années passées contre les réserves et l’année en cours en charge. Quatre : la part des minoritaires au bénéfice de l’année. Cinq : les créances et dettes. Six : les charges et produits. Sept : les bénéfices intermédiaires. Huit : les dividendes.",
   "Pourquoi un ordre fixe ? Parce qu’à l’examen, avec le stress, on oublie une écriture. Si vous suivez toujours la même liste, vous voyez immédiatement celle qui manque. C’est aussi l’ordre du corrigé du cas 2."])

S('10.1', C6, 'Trois contrôles qui doivent tomber juste, et trois pièges d’examen', """
<div class="two">
<div class="box"><div class="tag">Les trois contrôles</div><p>1 · La <b>participation</b> vaut 0.</p><p>2 · La <b>PMC</b> = 20 % × (capital + réserves + bénéfice BC 2 de la fille), corrigée des éliminations qui touchent les minoritaires.</p><p>3 · Le <b>bénéfice du groupe</b> = bénéfices BC 2 cumulés − dividende interne − amortissement du goodwill − variation des bénéfices intermédiaires − PMB.</p></div>
<div class="box"><div class="tag">Les trois pièges</div><p>1 · Éliminer tout le stock interne au lieu de la seule marge.</p><p>2 · Passer l’amortissement du goodwill d’une année passée contre le résultat de l’année.</p><p>3 · Faire supporter aux minoritaires une marge réalisée par la mère.</p></div>
</div>""",
  'Puis le pas à pas 6 : seize écritures sur la feuille entière. Le faire défiler vite ; les étudiants le referont seuls au cas 2.',
  ["Trois contrôles terminent toute feuille. Un : la participation vaut zéro. Si elle ne vaut pas zéro, une écriture du capital manque ou est fausse. Deux : la part des minoritaires au bilan égale leur pourcentage multiplié par le capital, les réserves et le bénéfice BC 2 de la fille, corrigé des éliminations qui touchent les minoritaires, par exemple une marge upstream. Trois : le bénéfice part du groupe égale la somme des bénéfices BC 2, moins le dividende interne, moins l’amortissement du goodwill, moins la variation des bénéfices intermédiaires, moins la part des minoritaires au bénéfice.",
   "Et trois pièges, que l’on retrouve chaque année dans les copies d’examen. Un : éliminer tout le stock interne au lieu de la seule marge. Deux : passer l’amortissement du goodwill d’une année passée contre le résultat de l’année. Trois : faire supporter aux minoritaires une marge réalisée par la mère.",
   "Le dernier outil, sous la carte 6, rejoue les seize écritures sur la feuille entière, avec les colonnes Mère, Fille, Cumul, Écritures de consolidation et Consolidé. Je le fais défiler rapidement : vous allez passer ces mêmes écritures vous-mêmes dans le cas 2, après la pause. Si vous bloquez pendant le cas 2, ne regardez pas l’outil tout de suite : essayez d’abord avec la liste des huit groupes."],
  cue='Faire défiler tw6 en deux minutes : montrer le bénéfice qui passe de 504 à 434,2 et les trois contrôles à la fin.')

S('10.1', 'Contrôles 1 à 3', 'Les trois contrôles de la section 10.1, seul·e', """
<ol class="steps">
<li><b>Contrôle 1</b> : huit opérations entre la mère et la fille. Classez chacune dans une des quatre familles.</li>
<li><b>Contrôle 2</b> : trois montants sur le goodwill de 144 amorti sur cinq ans (activé, compensé, l’écart de fonds propres).</li>
<li><b>Contrôle 3</b> : six écritures. Pour chacune, dites si elle touche le résultat consolidé.</li>
</ol>
<p class="small">Seul·e, avec la section 10.1 ouverte. Ceux qui ont fini enchaînent sur le cas 1.</p>""",
  'Réponses : contrôle 1 = D, P, B, V, B, D, P, P · contrôle 2 = 57,6 · 57,6 · 86,4 · contrôle 3 = oui, non, non, non, oui, oui.',
  ["Maintenant, à vous, seuls. En bas de la section 10.1, trois contrôles. Contrôle 1 : huit opérations entre la mère et la fille ; classez chacune dans une des quatre familles. Contrôle 2 : trois montants sur le goodwill. Contrôle 3 : six écritures de consolidation ; pour chacune, est-ce qu’elle touche le résultat consolidé, oui ou non ?",
   "La page vous dit tout de suite si c’est juste, et explique pourquoi. Quand vous avez terminé, passez directement au cas 1, section 10.2. Je reste sur Zoom pour les questions, par le chat."],
  key=KEY('Les réponses des trois contrôles', [
      ('Contrôle 1', '35 de factures = créances/dettes · 60 de frais de gestion = charges/produits · la machine avec un gain de 20 = bénéfice intermédiaire · le dividende de 30 = dividende · les marchandises en stock = bénéfice intermédiaire · les intérêts courus = créances/dettes · le loyer de 48 = charges/produits · les intérêts de 8 = charges/produits'),
      ('Contrôle 2', 'goodwill fin 2029 activé 57,6 (144 − 3 × 28,8) · amortissements cumulés dans l’annexe fin 2028 si compensé 57,6 (2 × 28,8) · écart de fonds propres fin 2028 86,4 (le goodwill restant)'),
      ('Contrôle 3', 'dividende : oui · ventes internes : non · prêt et intérêts courus : non · intérêts internes : non · variation du bénéfice intermédiaire : oui · amortissement du goodwill de l’année : oui')]),
  cue='Environ dix minutes (18h30–18h40). Ne pas corriger à l’écran : la correction se fait après la pause, à partir de « Who did this page ».', cls='todo')

# ======================================================================== 10.2
PART('Partie 1 · section 10.2 · cas 1, seul·e (environ 18h40–19h00, à terminer après la pause)')
R('part', '<div class="num">Partie 1 · section 10.2 de la page</div><h2>Cas 1, seul·e : Charpente Muller SA livre à sa mère un stock et une machine</h2><p>Deux bénéfices intermédiaires réalisés par une filiale à 80 % : la marge se partage. Dix montants, sept écritures, une explication écrite.</p>',
  'Les étudiants travaillent seuls. Répondre aux questions dans le chat, une indication à la fois.',
  'Cas 1 : Charpente Muller livre à sa mère',
  ["Le cas 1, section 10.2. Vous le faites seuls. C’est l’application directe des cartes 2 et 3, mais cette fois dans le sens upstream : c’est la fille, Charpente Muller, qui livre à sa mère. La marge a donc été gagnée par la fille, et elle se partage entre le groupe et les minoritaires."])

S('10.2', 'Les données · KCHF', 'Cas 1 : les données', """
<div class="two">
<div class="box"><div class="tag">A · le stock</div><p>En 2028, la <b>fille</b> (Charpente Muller, 80 %) livre des escaliers à la <b>mère</b> (Alpibois) pour <b>200</b>, avec une marge brute de <b>25 %</b> du prix de vente.</p><p>Stock de la mère venant de la fille : <b>40</b> au 1.1.2028, <b>60</b> au 31.12.2028.</p></div>
<div class="box"><div class="tag">B · la machine</div><p>Le 1.1.2028, la <b>fille</b> vend à la <b>mère</b> une machine pour <b>90</b> ; sa valeur comptable chez la fille était de <b>60</b>.</p><p>Durée restante <b>5 ans</b>, amortissement linéaire chez la mère comme pour le groupe.</p></div>
</div>""",
  'Upstream des deux côtés : tout se partage 80 / 20.',
  ["Les données. Partie A, le stock : en 2028, la fille livre des escaliers à la mère pour 200, avec une marge de 25 % du prix de vente. Le stock de la mère qui vient de la fille vaut 40 au début de l’année et 60 à la fin. Partie B, la machine : le 1er janvier 2028, la fille vend à la mère une machine pour 90, qui valait 60 dans ses comptes. Il reste cinq ans d’utilisation.",
   "Attention aux 200 : c’est le montant des livraisons de l’année. Ils ne servent pas pour le bénéfice intermédiaire, qui se calcule sur le stock restant. Ils serviraient pour éliminer les ventes internes, qui ne sont pas demandées ici."])

S('10.2', 'A · le stock · B · la machine', 'Cas 1 : à vous, dix montants, sept écritures, une explication', """
<ol class="steps">
<li><b>Le stock</b> : la marge dans le stock du début et dans celui de la fin ; la part des minoritaires dans l’élimination du début ; l’effet sur le résultat du groupe. Puis les quatre écritures (a à d).</li>
<li><b>La machine</b> : la marge au 1.1.2028 ; l’amortissement chez la mère et pour le groupe ; la machine au bilan consolidé ; l’effet total ; la part du groupe. Puis les trois écritures (a à c).</li>
<li><b>Le champ</b> : expliquez à Léa Muller, actionnaire minoritaire, pourquoi sa part du bénéfice consolidé baisse. Trois phrases, avec les deux chiffres qui la concernent.</li>
</ol>""",
  'Réponses : bi 10 · 15 · 2 · −4 ; bj Réserves/Stocks 8, PMC/Stocks 2, CM/Stocks 4, PMB/Stocks 1 ; ix 30 · 18 · 12 · 48 · −24 · −19,2 ; ij Gain/Machines 30, Machines/Amort. 6, PMC/PMB 4,8.',
  ["Ce que vous faites. Pour le stock, quatre montants : la marge dans le stock du début, celle dans le stock de fin, la part des minoritaires dans l’élimination du début, et l’effet sur le résultat du groupe. Puis quatre écritures, de a à d. Chaque écriture se choisit dans des listes : le compte au débit, le compte au crédit, le montant. Sous les écritures, les comptes en T montrent ce que vous avez passé.",
   "Pour la machine, six montants et trois écritures. Et pour finir, un champ de texte. Léa Muller est actionnaire minoritaire de Charpente Muller. Elle ne comprend pas pourquoi sa part du bénéfice consolidé est diminuée d’une marge que sa société a bel et bien facturée. Répondez-lui en trois phrases, avec les deux chiffres qui la concernent.",
   "Vous avez jusqu’à la pause, puis dix minutes après. Si vous bloquez, relisez le tableau de la carte 2 et l’outil de la carte 3 : la machine est exactement la même."],
  key=KEY('Cas 1 · les réponses', [
      ('A · montants', 'marge début 10 (40 × 25 %) · marge fin 15 (60 × 25 %) · part des minoritaires dans l’élimination du début 2 (20 % × 10) · effet sur le résultat du groupe −4 (80 % × 5)'),
      ('A · écritures', 'a Réserves à Stocks 8 · b Minoritaires (PMC) à Stocks 2 · c Charges de marchandises à Stocks 4 · d PMB à Stocks 1'),
      ('B · montants', 'marge 30 (90 − 60) · amortissement chez la mère 18 · pour le groupe 12 · machine consolidée 48 (60 − 12) · effet total −24 (−30 + 6) · part du groupe −19,2'),
      ('B · écritures', 'a Gain sur cession de machines à Machines 30 · b Machines à Amortissements 6 · c Minoritaires (PMC) à PMB 4,8'),
      ('Léa Muller', 'Pour le groupe, une marge n’est gagnée que quand le bien est vendu à un client du dehors ; fin 2028, 15 restent dans le stock de la mère et 24 dans la machine. Comme c’est votre société qui a vendu, vos 20 % en supportent leur part : 1 sur la variation du stock et 4,8 sur la machine en 2028 (et 2 de réserves pour le stock du début). Ce n’est pas une perte définitive : la marge revient au résultat quand l’escalier est vendu, et de 6 par an pour la machine jusqu’en 2032.')]),
  cue='18h40–19h00, puis 19h15–19h25 après la pause. Questions individuelles dans le chat.', cls='todo')

R('part', '<div class="num">Pause</div><h2>Reprise à 19h15</h2><p>Après la pause : la correction de ce qui a été manqué, puis le cas 2, la feuille de consolidation 2028.</p>',
  'Pause de 19h00 à 19h15.', 'Pause',
  ["Il est 19 heures. Pause de quinze minutes. Ceux qui n’ont pas fini le cas 1 le terminent juste après la pause : je vous laisse dix minutes avant la correction. Reprise à 19h15."])

# ======================================================================== correction 1
PART('Partie 2 · 19h15 · fin du cas 1 et correction')
S(None, None, 'La correction des contrôles et du cas 1 porte sur ce que la classe a manqué', """
<ol class="steps">
<li>Les montants du cas 1 que <b>peu d’entre vous</b> ont trouvés : nous les refaisons à l’écran.</li>
<li>Les écritures où le <b>partage 80 / 20</b> a été oublié.</li>
<li>Une ou deux <b>explications à Léa Muller</b>, lues sans nom.</li>
</ol>
<p class="small" style="margin-top:.5em">Gardez la page ouverte et corrigez vos réponses pendant la correction : la page les vérifie de nouveau.</p>""",
  'Choisir dans « Who did this page ». Les plus probables : bi4 (−5 au lieu de −4), bi3, ix6, ij3, et le contrôle 3 (ventes internes jugées « oui »).',
  ["Dix minutes pour finir le cas 1, puis la correction. Comme d’habitude, je ne refais pas tout ; je reprends ce que ma page me montre comme le plus souvent manqué.",
   "Si c’est l’effet sur le résultat du groupe pour le stock : la marge passe de 10 à 15, la variation est de 5. Mais c’est la fille qui a vendu, donc le groupe n’en supporte que 80 %, moins 4. Le dernier franc va à la part des minoritaires au bénéfice. Si vous avez moins 5, vous avez oublié le partage.",
   "Si c’est la part des minoritaires dans l’élimination du début : 20 % de 10, soit 2, contre la PMC au bilan, pas contre la PMB, parce que le stock du début concerne les années passées. Même logique que les réserves pour le groupe.",
   "Si c’est la machine : moins 30 pour le gain, plus 6 pour la correction de l’amortissement, moins 24 au total. 20 % pour les minoritaires, 4,8 ; 80 % pour le groupe, moins 19,2. L’écriture des minoritaires : Minoritaires PMC à PMB 4,8. Leur part au bénéfice baisse, et leur part au bilan aussi.",
   "Pour Léa Muller, voici ce que j’attends : la marge n’est gagnée par le groupe que quand le bien est vendu à un client du dehors ; comme c’est sa société qui a vendu, elle supporte sa part, 1 sur la variation du stock et 4,8 sur la machine ; et ce n’est pas une perte définitive, la marge reviendra au résultat."],
  cue='19h15–19h35 environ : dix minutes de travail, dix minutes de correction.')

# ======================================================================== 10.3
PART('Partie 2 · section 10.3 · cas 2, seul·e (environ 19h35–20h05)')
R('part', '<div class="num">Partie 2 · section 10.3 de la page</div><h2>Cas 2, seul·e : la feuille de consolidation 2028 d’Alpibois SA et de Charpente Muller SA</h2><p>Seize écritures environ, dans l’ordre de la carte 6. Puis sept lectures du résultat.</p>',
  'Le cas le plus long de la soirée : la feuille complète, comme dans l’EEA, mais avec la page qui vérifie.',
  'Cas 2 : la feuille de consolidation 2028',
  ["Le cas 2, section 10.3 : la feuille de consolidation complète de 2028. C’est le même groupe que dans les outils de la théorie : la mère Alpibois vend à la fille Charpente Muller, downstream. Vous passez vous-mêmes toutes les écritures dans la page, puis vous lisez le résultat."])

S('10.3', 'Les opérations à traiter · KCHF', 'Cas 2 : les six opérations à traiter', """
<table class="t">
<tr><td class="k">1 · Capital</td><td>80 % de la fille achetés le 1.1.2027 pour 400 ; fonds propres de la fille (BC 2) : capital 100, réserves 220. Réserves fin 2028 : 240.</td></tr>
<tr><td class="k">2 · Goodwill</td><td>400 − 80 % × 320 = 144, amorti sur 5 ans : 2027 contre les réserves, 2028 contre le résultat.</td></tr>
<tr><td class="k">3 · Minoritaires</td><td>20 % du capital et des réserves à l’acquisition, des réserves constituées depuis, du bénéfice 2028 de la fille.</td></tr>
<tr><td class="k">4 · Ventes</td><td>La mère vend à la fille pour 300, marge 25 % ; stock de la fille venant de la mère : 40 puis 60.</td></tr>
<tr><td class="k">5 · Prêt</td><td>200 à 4 % depuis le 1.7.2027 ; intérêts 2028 : 8 ; intérêts courus : 4.</td></tr>
<tr><td class="k">6 · Dividende</td><td>La fille verse 30 ; la mère reçoit 24.</td></tr>
</table>""",
  'Dans la feuille de la page, M = Alpibois (la mère), T = Charpente Muller (la fille).',
  ["Les six opérations à traiter, que vous connaissez toutes depuis l’exposé. Un, le capital. Deux, le goodwill de 144. Trois, les minoritaires : 20 % du capital et des réserves à l’acquisition, 20 % des réserves constituées depuis, et 20 % du bénéfice 2028 de la fille. Quatre, les ventes internes et le stock. Cinq, le prêt et les intérêts. Six, le dividende.",
   "Une précision sur la page : dans la feuille, la colonne M est la mère, Alpibois, et la colonne T est la fille, Charpente Muller. Ce sont les BC 2 au 31 décembre 2028."])

S('10.3', 'La feuille', 'Cas 2 : à vous, la feuille, puis sept lectures', """
<ol class="steps">
<li>Pour chaque écriture, choisissez la <b>ligne débitée</b>, la <b>ligne créditée</b> et le <b>montant</b>, puis « Passer l’écriture ». La colonne Consolidé se met à jour.</li>
<li>Suivez l’ordre des huit groupes de la carte 6. Une écriture fausse se retire avec ×.</li>
<li>Quand vous pensez avoir fini, « Vérifier » : les lignes fausses s’affichent en rouge. N’ouvrez le corrigé qu’après.</li>
<li>Puis, sous la feuille, <b>sept lectures</b> : le bénéfice du groupe, le total du bilan, les ventes, les minoritaires, le bénéfice total, et deux montants sur le dividende.</li>
</ol>""",
  'Réponses des lectures : 434,2 · 9\'911,4 · 11\'000 · 80 · 446,2 · 24 · 6. Les seize écritures : voir le transcript.',
  ["À vous. Pour chaque écriture, vous choisissez la ligne débitée, la ligne créditée et le montant, et vous cliquez sur « Passer l’écriture ». La colonne Consolidé se met à jour immédiatement. Si vous vous trompez, vous retirez l’écriture avec la petite croix.",
   "Suivez l’ordre des huit groupes. Quand vous pensez avoir terminé, cliquez sur Vérifier : les lignes fausses deviennent rouges. Le corrigé est en dessous, fermé ; ne l’ouvrez qu’après avoir vérifié. Puis les sept lectures, sous la feuille.",
   "Un conseil : faites les trois contrôles de la carte 6 avant de vérifier. Si la participation n’est pas à zéro, il manque une écriture du capital. Si les minoritaires ne valent pas 20 % de 400, soit 80, il manque une écriture des minoritaires."],
  key=KEY('Cas 2 · les seize écritures et les lectures', [
      ('(1) capital', 'Capital-actions à Participation 80 · Capital-actions à Minoritaires 20 · Réserves à Participation 176 · Réserves à Minoritaires 44 · Goodwill à Participation 144'),
      ('(2) réserves depuis', 'Réserves à Minoritaires 4'),
      ('(3) goodwill', 'Réserves à Goodwill 28,8 (2027) · Amortissement du goodwill à Goodwill 28,8 (2028)'),
      ('(4) PMB', 'Part des minoritaires au bénéfice à Minoritaires 12 (20 % × 60)'),
      ('(5) créances/dettes', 'Prêt d’Alpibois à Prêt à Charpente Muller 200 · Passifs de régularisation à Actifs de régularisation 4'),
      ('(6) charges/produits', 'Ventes à Charges de marchandises 300 · Produits financiers à Charges financières 8'),
      ('(7) stock', 'Réserves à Stocks 10 · Charges de marchandises à Stocks 5'),
      ('(8) dividende', 'Produits financiers à Réserves 24'),
      ('Lectures', 'bénéfice du groupe 434,2 · total du bilan 9\'911,4 · ventes 11\'000 · minoritaires 80 · bénéfice total 446,2 · dividende éliminé 24 · sortie vers les minoritaires 6'),
      ('Contrôles', 'participation 0 · minoritaires 20 % × (100 + 240 + 60) = 80 · bénéfice 444 + 60 − 24 − 28,8 − 5 − 12 = 434,2')]),
  cue='Environ trente minutes (19h35–20h05). Pendant ce temps, suivre « Who did this page » : la ligne de la feuille (ws28) et les lectures.', cls='todo')

S(None, None, 'La correction du cas 2 : la feuille, les contrôles, et les lectures manquées', """
<ol class="steps">
<li>Les trois <b>contrôles</b> de la feuille, sur votre écran : la participation, les minoritaires, le bénéfice du groupe.</li>
<li>Les <b>écritures</b> que la classe a le plus souvent manquées.</li>
<li>Les <b>lectures</b> manquées, en particulier le total du bilan et le bénéfice total.</li>
</ol>
<p class="small" style="margin-top:.5em">L’outil « pas à pas » sous la carte 6 de la section 10.1 rejoue les seize écritures : refaites-le chez vous si la feuille vous a résisté.</p>""",
  'Les plus probables : l’amortissement 2027 du goodwill contre le résultat ; Réserves à Minoritaires 4 oublié ; Réserves à Stocks 10 oublié ; le total du bilan (le bénéfice de 434,2 + 12 n’est pas une ligne de la feuille) ; wn5 = 446,2.',
  ["La correction du cas 2. Je partage l’outil sous la carte 6 et je m’arrête sur les écritures qui ont posé problème.",
   "Le contrôle des minoritaires d’abord : 20 + 44 + 4 + 12, égale 80, c’est-à-dire 20 % de 100 de capital, 240 de réserves et 60 de bénéfice 2028. Si vous avez 76, vous avez oublié les 4 des réserves constituées depuis l’acquisition. Si vous avez 68, vous avez oublié la part au bénéfice.",
   "Le bénéfice du groupe : 444 chez la mère, plus 60 chez la fille, 504. Moins 24 de dividende, moins 28,8 de goodwill, moins 5 de bénéfice intermédiaire, moins 12 pour les minoritaires : 434,2. Si vous avez 405,4, vous avez passé l’amortissement de 2027 contre le résultat : c’est le piège numéro deux.",
   "Le total du bilan consolidé : le bilan cumulé, 10’444, moins la participation 400, moins le prêt 200, moins les intérêts courus 4, moins la marge dans le stock 15, plus le goodwill restant 86,4 : 9’911,4. Et le bénéfice consolidé total, avant le partage, est 434,2 plus 12, soit 446,2 : le compte de résultat consolidé montre ce total, puis le partage entre le groupe et les minoritaires."],
  cue='Environ dix minutes (20h05–20h15).')

# ======================================================================== 10.4
PART('Partie 2 · section 10.4 · la mise en équivalence (environ 20h15–20h35)')
R('part', '<div class="num">Partie 2 · section 10.4 de la page</div><h2>La mise en équivalence : une participation de 30 % dans la Scierie du Gros-de-Vaud SA</h2><p>Un court exposé, puis trois montants, trois écritures, cinq affirmations et une vente à la société associée, avec la classe.</p>',
  'Changement de méthode : on quitte la consolidation intégrale.',
  'La mise en équivalence',
  ["Deuxième thème de la soirée : la mise en équivalence. Jusqu’ici, la mère contrôlait la fille, à 80 %, et on reprenait tous les comptes de la fille, ligne par ligne : c’est la consolidation intégrale. Que fait-on quand le groupe détient seulement 20 à 50 % d’une société, et qu’il a une influence notable sans le contrôle ? On la met en équivalence."])

S('10.4', 'Le principe', 'Une ligne au bilan et une ligne au compte de résultat, qui suivent les fonds propres de la société associée', """
<ul class="pts">
<li>La mise en équivalence est une <b>méthode d’évaluation</b> de la participation, pas une technique de consolidation : on ne reprend ni les actifs, ni les dettes, ni le chiffre d’affaires de la société associée.</li>
<li>Une ligne au bilan : la <b>participation</b>. Une ligne au compte de résultat : la <b>quote-part au résultat</b>. Pas de minoritaires.</li>
</ul>
<div class="formula"><small>La valeur mise en équivalence</small>Valeur fin = valeur début + quote-part au bénéfice − dividendes reçus − amortissement du goodwill compris</div>
<p class="small">Le dividende reçu <b>diminue</b> la valeur : une partie des fonds propres de l’associée est sortie chez l’investisseur.</p>""",
  'Faire dire pourquoi le dividende diminue la valeur : c’est l’erreur classique (le compter en produit).',
  ["Le principe, carte 1 de la section 10.4. La mise en équivalence n’est pas une consolidation : c’est une manière d’évaluer la participation dans les comptes consolidés. On ne reprend ni les actifs, ni les dettes, ni le chiffre d’affaires de la société associée. On a une seule ligne au bilan, la participation, et une seule ligne au compte de résultat, la quote-part au résultat de l’associée. Et comme on ne reprend qu’une part, il n’y a pas de minoritaires.",
   "La formule est à la diapositive. La valeur de fin d’année égale la valeur du début, plus la quote-part au bénéfice de l’année, moins les dividendes reçus, moins l’amortissement du goodwill compris dans le prix.",
   "Pourquoi le dividende diminue-t-il la valeur ? Parce que la valeur mise en équivalence suit les fonds propres de l’associée. Quand l’associée verse un dividende, ses fonds propres diminuent, et une partie de cet argent est arrivée chez l’investisseur. Ce n’est pas un produit du groupe : c’est la quote-part au bénéfice, déjà comptée, qui revient en espèces. Le compter en produit, c’est le compter deux fois, exactement comme le dividende interne de la carte 4.",
   "Enfin, le goodwill compris dans le prix d’achat reste dans la valeur mise en équivalence, et selon RPC 30, il s’amortit comme le goodwill d’une filiale."])

S('10.4', 'Les données · en milliers de francs (KCHF)', 'La Scierie du Gros-de-Vaud SA : les données', """
<div class="two">
<div class="box"><div class="tag">1 · L’achat, le 1.1.2027</div><p>Alpibois achète <b>30 %</b> de la scierie pour <b>450</b>.</p><p>Fonds propres de la scierie à leur valeur réelle (BC 2) : <b>1'200</b>.</p><p>Goodwill amorti sur <b>5 ans</b>.</p></div>
<div class="box"><div class="tag">2 · L’année 2027</div><p>Bénéfice de la scierie : <b>150</b>.</p><p>Dividende versé à tous ses actionnaires, pris sur le bénéfice 2026 : <b>60</b>.</p><p>Chez Alpibois : la participation reste à <b>450</b> ; le dividende reçu est un produit financier.</p></div>
</div>
<p class="small" style="margin-top:.6em">Avec la classe : trois montants, trois écritures, cinq affirmations vrai/faux. Puis une vente de bois à la scierie (marge 25 %, 40 en stock).</p>""",
  'Réponses : goodwill 90 · valeur fin 2027 459 · résultat des sociétés associées 27. Écritures : Participation / Produit des sociétés associées 45 ; Produit financier (dividendes) / Participation 18 ; Produit des sociétés associées / Participation 18. V/F : V, V, F, F, V. Vente : 10 · 3 · 456 · 24.',
  ["Les données, telles que la page les présente maintenant, en quatre blocs. Qui est qui : Alpibois est l’investisseur, la Scierie du Gros-de-Vaud est la société associée, détenue à 30 %. L’achat : le 1er janvier 2027, Alpibois achète 30 % pour 450. Les fonds propres de la scierie à leur valeur réelle valent 1’200. Le goodwill s’amortit sur cinq ans. L’année 2027 : la scierie gagne 150 et verse un dividende de 60 à tous ses actionnaires, pris sur le bénéfice 2026. Dans ses propres comptes, Alpibois garde la participation à 450 et inscrit le dividende reçu en produit financier.",
   "Nous le faisons ensemble. Je vous laisse trois minutes pour le goodwill et la valeur de fin 2027, puis nous comparons.",
   "Le goodwill : 450 moins 30 % de 1’200, 450 moins 360, 90. La valeur de fin 2027 : 450, plus 30 % de 150, soit 45, moins 30 % du dividende de 60, soit 18, moins l’amortissement du goodwill, 90 divisé par 5, soit 18. 450 plus 45 moins 18 moins 18 : 459. Et le résultat des sociétés associées au compte de résultat consolidé : 45 moins 18 de goodwill, 27. Le dividende n’y figure pas.",
   "Les trois écritures qui passent des comptes d’Alpibois aux comptes consolidés : la quote-part, Participation à Produit des sociétés associées 45 ; le dividende, Produit financier à Participation 18, parce qu’il ne doit pas être compté en plus ; le goodwill, Produit des sociétés associées à Participation 18."],
  key=KEY('10.4 · les réponses', [
      ('Montants', 'goodwill 90 (450 − 30 % × 1\'200) · valeur fin 2027 459 (450 + 45 − 18 − 18) · résultat des sociétés associées 27 (45 − 18)'),
      ('Écritures', '1 Participation à Produit des sociétés associées 45 · 2 Produit financier (dividendes) à Participation 18 · 3 Produit des sociétés associées à Participation 18'),
      ('Vrai / faux', 'CA plus petit : vrai · dettes plus faibles : vrai · minoritaires : faux · 20–49 % toujours en équivalence : faux (contrôle par convention, coentreprise) · dividende diminue la valeur : vrai'),
      ('Vente à l’associée', 'marge non réalisée 10 (40 × 25 %) · part à éliminer 3 (30 % × 10) · valeur après élimination 456 · résultat des sociétés associées 24')]),
  cue='Environ quinze minutes avec la vente à la société associée (diapositive suivante).', cls='todo')

S('10.4', 'Une vente à la société associée', 'Une vente à la société associée : on élimine seulement la part du groupe dans la marge', """
<ul class="pts">
<li>En 2027, Alpibois vend du bois à la scierie avec une marge de <b>25 %</b> du prix de vente. Au 31.12.2027, la scierie en a encore <b>40</b> en stock.</li>
<li>Les actifs de la scierie ne sont pas repris : on n’élimine pas son stock, mais la <b>part du groupe</b> dans la marge non réalisée (30 %).</li>
<li>L’élimination se fait directement dans la <b>valeur mise en équivalence</b> et dans le <b>résultat des sociétés associées</b>.</li>
</ul>
<p class="small">À vous : la marge non réalisée, la part à éliminer, la valeur et le résultat après l’élimination.</p>""",
  'Réponses : 10 · 3 · 456 · 24.',
  ["Dernière carte de la section : une marge interne avec une société associée. En 2027, Alpibois a vendu du bois à la scierie avec une marge de 25 %, et la scierie en a encore 40 en stock à la fin de l’année.",
   "Le principe est le même que pour une filiale : cette marge n’est pas gagnée par le groupe tant que le bois n’est pas vendu à un client du dehors. Mais comme on ne reprend pas le stock de la scierie, on ne peut pas diminuer son stock. On élimine seulement la part du groupe dans la marge, 30 %, directement dans la valeur mise en équivalence et dans le résultat des sociétés associées.",
   "Calculons. La marge non réalisée : 40 fois 25 %, 10. La part du groupe : 30 % de 10, 3. La valeur mise en équivalence après l’élimination : 459 moins 3, 456. Le résultat des sociétés associées : 27 moins 3, 24. La marge sera reconnue quand la scierie aura vendu le bois."],
  cue='Cinq minutes.')

# ======================================================================== 10.5
PART('Partie 2 · section 10.5 · Transports Bovay SA (environ 20h35–20h50)')
S('10.5', 'Les données · en milliers de francs (KCHF)', 'Transports Bovay SA : le BC 1 que la société publie, et le BC 2 à la valeur réelle', """
<div class="two">
<div class="box"><div class="tag">BC 1</div><h3>Ce que Bovay publie</h3><p>Avec ses réserves latentes : des actifs inscrits en dessous de leur valeur réelle.</p><p>Constituer une réserve latente <b>diminue</b> le résultat BC 1 ; la dissoudre l’<b>augmente</b>.</p></div>
<div class="box"><div class="tag">BC 2</div><h3>La valeur réelle</h3><p>Le même bilan, réserves latentes comprises. La mise en équivalence se calcule <b>toujours</b> sur le BC 2.</p><p>Au BC 2, une réserve latente constituée ou dissoute ne change pas le résultat.</p></div>
</div>""",
  'Ancrer BC 1 / BC 2 avant les chiffres : c’est la clé des deux pièges du cas (57 et −140).',
  ["Section 10.5 : Transports Bovay SA, une autre participation de 30 %, suivie sur trois ans, avec deux difficultés : des réserves latentes et une année de perte.",
   "D’abord la distinction entre BC 1 et BC 2, que la page explique maintenant en haut des données. Le BC 1, c’est le bilan que Bovay publie, avec ses réserves latentes, c’est-à-dire des actifs inscrits en dessous de leur valeur réelle. Le BC 2, c’est le même bilan à la valeur réelle. La mise en équivalence se calcule toujours sur le BC 2, comme la consolidation.",
   "Conséquence pour le résultat. Quand Bovay constitue une réserve latente, par exemple en sous-évaluant son stock, son résultat publié baisse. Mais à la valeur réelle, rien n’a changé : il faut rajouter ce montant pour obtenir le résultat BC 2. Quand Bovay dissout une réserve latente, son résultat publié monte, et il faut retirer ce montant pour obtenir le résultat BC 2."])

S('10.5', 'Les données · en milliers de francs (KCHF)', 'Transports Bovay SA : les données, année par année', """
<p class="small" style="margin-bottom:.5em"><b>L’achat, le 1.1.2027</b> : Alpibois achète 30 % pour 390. Capital 500 et réserves 400 au BC 1 ; réserves latentes sur les immobilisations 200 ; goodwill amorti sur 5 ans.</p>
<table class="t">
<tr><th></th><th>2027</th><th>2028</th><th>2029</th></tr>
<tr><td class="k">Résultat publié (BC 1)</td><td>bénéfice 150</td><td>perte 80</td><td>—</td></tr>
<tr><td class="k">Réserves latentes</td><td>constitue 40 (stock)</td><td>dissout 60</td><td>—</td></tr>
<tr><td class="k">Résultat BC 2</td><td>à calculer</td><td>à calculer</td><td>bénéfice 100</td></tr>
<tr><td class="k">Dividende versé</td><td>60</td><td>50</td><td>aucun</td></tr>
</table>
<p class="small" style="margin-top:.5em">Avec la classe : six montants pour 2027–2028, quatre affirmations, puis 2029 et la valeur dans les comptes d’Alpibois.</p>""",
  'Réponses : 60 · 57 · 417 · −140 · 348 · −54 ; V/F : F, F, V, F ; 2029 : 366 · 390 · 42.',
  ["Les données, dans le tableau de la page. À l’achat, le 1er janvier 2027 : 30 % pour 390. Capital 500, réserves 400 au BC 1, et 200 de réserves latentes sur les immobilisations, qui ne changent pas les amortissements. Goodwill sur cinq ans.",
   "En 2027, Bovay publie un bénéfice de 150, après avoir constitué 40 de réserves latentes sur son stock, et verse un dividende de 60. En 2028, Bovay publie une perte de 80, après avoir dissous 60 de réserves latentes, et verse 50. En 2029, le bénéfice BC 2 est de 100, sans dividende.",
   "Faisons-le ensemble, étape par étape. Le goodwill : les fonds propres achetés sont ceux du BC 2, 500 plus 400 plus 200 de réserves latentes, 1’100. 30 % de 1’100 font 330. 390 moins 330, goodwill 60, soit 12 par an.",
   "La quote-part 2027 : au BC 2, il faut rajouter les 40 de réserves latentes constituées, 150 plus 40, 190. 30 % de 190, 57. Valeur fin 2027 : 390 plus 57, moins 18 de dividende, moins 12 de goodwill, 417.",
   "2028 : la perte publiée de 80 a été réduite par la dissolution de 60. Au BC 2, la perte est de 140. 30 % de moins 140, moins 42. Valeur fin 2028 : 417 moins 42, moins 15 de dividende, moins 12 de goodwill, 348. Vous voyez que la valeur peut baisser. Si elle tombait sous zéro, on s’arrêterait à zéro, sauf si la mère s’est engagée à couvrir les pertes. Et le résultat des sociétés associées en 2028 : moins 42 moins 12, moins 54."],
  key=KEY('10.5 · les réponses', [
      ('2027–2028', 'goodwill 60 (390 − 30 % × 1\'100) · quote-part 2027 57 (30 % × 190) · valeur fin 2027 417 (390 + 57 − 18 − 12) · résultat BC 2 2028 −140 · valeur fin 2028 348 (417 − 42 − 15 − 12) · résultat des sociétés associées 2028 −54'),
      ('Vrai / faux', 'dividende produit du groupe : faux · dissolution sans effet : faux (perte BC 2 140) · goodwill s’amortit comme une filiale : vrai · 30 % du CA repris : faux'),
      ('2029 et comptes d’Alpibois', 'valeur fin 2029 366 (348 + 30 − 12) · valeur dans les comptes d’Alpibois fin 2028 390 (le coût) · écart 42')]),
  cue='Environ quinze minutes. Laisser deux minutes avant chaque montant ; donner la réponse ensuite.', cls='todo')

S('10.5', 'La même participation, deux valeurs', 'La même participation a deux valeurs : au coût chez Alpibois, à l’équivalence dans les comptes consolidés', """
<ul class="pts">
<li>Dans ses <b>propres comptes</b>, Alpibois garde la participation au <b>coût d’acquisition</b>, tant qu’aucune perte durable n’oblige à la déprécier.</li>
<li>Dans les <b>comptes consolidés</b>, la valeur mise en équivalence suit les fonds propres BC 2 de Bovay, à la hausse comme à la baisse.</li>
<li>L’écart montre que la consolidation voit la perte de Bovay, et que les comptes d’Alpibois ne la voient pas encore.</li>
</ul>""",
  '2029 : 348 + 30 % × 100 − 12 = 366. Écart fin 2028 : 390 − 348 = 42.',
  ["Dernier point de la section : la même participation a deux valeurs. Dans ses propres comptes, Alpibois garde la participation à son coût, 390, tant qu’aucune perte durable ne l’oblige à la déprécier. Dans les comptes consolidés, la valeur suit les fonds propres de Bovay : 348 fin 2028.",
   "L’écart, 42, est la part d’Alpibois dans la perte de Bovay que les comptes consolidés montrent déjà, et que les comptes d’Alpibois ne montrent pas encore. En 2029, Bovay gagne 100 au BC 2 : la valeur mise en équivalence remonte à 348 plus 30, moins 12 de goodwill, 366."])

# ======================================================================== 10.6
PART('Partie 2 · section 10.6 · l’examen du 25 janvier (environ 20h50–21h00)')
S('10.6', 'L’examen', 'L’examen du lundi 25 janvier 2027 : 120 minutes, 120 points, sur Inspera, open book', """
<table class="t">
<tr><td class="k">Durée · points</td><td><b>120 minutes · 120 points</b> : environ une minute par point</td></tr>
<tr><td class="k">Aides</td><td>Open book et calculatrice : manuels, notes, Code des obligations, loi sur la fusion</td></tr>
<tr><td class="k">Contenu</td><td>Les cas particuliers (création à liquidation), les comptes consolidés, l’évaluation d’entreprise</td></tr>
<tr><td class="k">Questions</td><td>Au moins 30 % ouvertes, au moins 30 % fermées : choix, vrai/faux, montants, écritures à compléter</td></tr>
<tr><td class="k">Note</td><td>De 1 à 6 ; l’examen compte pour 80 %, l’EEA pour 20 %</td></tr>
</table>""",
  'Rappel : la correction de l’examen blanc (séance 9) est sur la page du cours.',
  ["Pour terminer, l’examen du lundi 25 janvier 2027. Il se passe sur Inspera, la plateforme d’examen de Kalaidos. 120 minutes, 120 points : une minute par point. C’est open book, avec une calculatrice : vous pouvez prendre vos manuels, vos notes, le Code des obligations et la loi sur la fusion.",
   "Le contenu couvre les trois thèmes du module : les cas particuliers de la comptabilité financière, de la création à la liquidation ; les comptes consolidés ; et l’évaluation d’entreprise. Au moins 30 % des points viennent de questions ouvertes, où vous rédigez une réponse, et au moins 30 % de questions fermées corrigées automatiquement : choix, vrai ou faux, montants, écritures à compléter avec des listes, comme sur ce site.",
   "La note va de 1 à 6. L’examen compte pour 80 % de la note du module, l’EEA, pour 20 %."])

S('10.6', 'L’examen', 'Comment préparer l’examen : une feuille d’aide par thème, et les ateliers refaits en temps limité', """
<ol class="steps">
<li><b>Open book ne veut pas dire tout chercher.</b> À une minute par point, il n’y a pas le temps de découvrir une méthode pendant l’examen.</li>
<li><b>Une feuille d’aide par thème</b> : les formules, les écritures types, les articles du CO et de la LFus.</li>
<li><b>Refaites les ateliers du site en vous chronométrant</b>, et refaites l’examen blanc de la séance 9 avec sa correction.</li>
<li><b>Écrivez dans la section 10.6</b> les deux thèmes que vous allez réviser en priorité, et pourquoi. L’enseignant y répond par message.</li>
</ol>""",
  'Clore à 21h00. Rappeler que le fil de messages du site reste ouvert jusqu’à l’examen.',
  ["Comment préparer l’examen. Premièrement, open book ne veut pas dire que vous allez tout chercher pendant l’examen. À une minute par point, il n’y a pas le temps de découvrir une méthode. Il faut la connaître avant.",
   "Deuxièmement, préparez une feuille d’aide par thème : les formules, les écritures types, les articles du Code des obligations et de la loi sur la fusion. Une page par thème, pas plus ; si elle est trop longue, vous ne la lirez pas pendant l’examen.",
   "Troisièmement, refaites les ateliers du site en vous chronométrant. Toutes les pages restent ouvertes. Refaites aussi l’examen blanc de la séance 9, puis lisez sa correction détaillée. Les grands tableaux, la feuille complète de consolidation, le passage du BC 1 au BC 2, étaient dans l’EEA ; l’examen pose des questions plus courtes : une écriture, un montant, une règle, une explication.",
   "Enfin, une dernière chose ce soir : dans la section 10.6, écrivez les deux thèmes que vous allez réviser en priorité, et pourquoi. Je vous réponds par message sur le site. Le fil de messages reste ouvert jusqu’à l’examen : posez-y toutes vos questions.",
   "Merci pour ces dix séances. Je vous souhaite de bonnes fêtes et une bonne préparation, et je vous retrouve le 25 janvier."],
  cue='Remercier. Laisser la page ouverte : le champ de la section 10.6 reste modifiable après la séance.', cls='todo')

# ======================================================================== write the deck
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

io.open(os.path.join(ROOT, 'seance10-slides.html'), 'w', encoding='utf-8').write(d.html(
    'Séance 10 · Diapositives · FL III',
    'Financial Leadership III, séance 10 — les diapositives : les éliminations intragroupe, les minoritaires, le goodwill dans le temps, la feuille de consolidation, la mise en équivalence et l’examen du 25 janvier. Chaque diapositive indique la section de la page de la séance où se trouve le même texte.').replace('</body>', FIT, 1))

# ======================================================================== write the transcript
CSS_T = r"""
:root{--ink:#10262B;--dim:#3E565C;--grey:#6B7F84;--teal:#007A87;--deep:#0B4F58;--pale:#E3F1F3;--line:#C5D9DC;--surface:#F3F7F8;--card:#fff;--amber:#FFE9A8;--coral:#C8372D;}
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;background:var(--surface);color:var(--ink);line-height:1.62;-webkit-font-smoothing:antialiased;}
.wrap{max-width:780px;margin:0 auto;padding:30px 22px 90px;}
.head{background:var(--deep);color:#fff;border-radius:16px;padding:24px 26px;margin-bottom:18px;}
.head .kick{font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:800;color:#A9DCE2;}
.head h1{font-size:26px;line-height:1.15;margin:8px 0 6px;color:#fff;font-weight:800;}
.head p{font-size:14px;color:rgba(255,255,255,.85);margin-top:8px;}
.head a{color:#FFE9A8;}
.how{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin-bottom:14px;}
.how h2{font-size:15px;color:var(--deep);margin-bottom:10px;}
.how p{font-size:13.5px;color:var(--dim);margin-bottom:6px;}
.how b{color:var(--ink);}
.part{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--teal);font-weight:800;margin:30px 0 8px;padding-top:12px;border-top:1px solid var(--line);}
.sl{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 22px;margin:12px 0;box-shadow:0 1px 8px rgba(11,79,88,.05);}
.sl .lbl{display:flex;align-items:baseline;gap:10px;border-bottom:1px dashed var(--line);padding-bottom:8px;margin-bottom:12px;flex-wrap:wrap;}
.sl .no{font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#fff;background:var(--teal);border-radius:20px;padding:3px 11px;white-space:nowrap;}
.sl .ti{font-size:14.5px;font-weight:800;color:var(--deep);}
.sl .sec{font-size:11.5px;color:var(--grey);font-weight:700;}
.sl p{font-size:15.5px;margin-bottom:10px;}
.sl p:last-child{margin-bottom:0;}
.cue{font-size:13px;color:var(--grey);font-style:italic;background:var(--surface);border-left:3px solid var(--line);padding:7px 12px;margin:10px 0;border-radius:0 8px 8px 0;}
.key{background:#FFF8E1;border:1px solid #F0DC9A;border-radius:10px;padding:10px 14px;margin:10px 0;font-size:14px;}
.key .kh{font-size:10.5px;letter-spacing:2px;text-transform:uppercase;font-weight:800;color:#8A6D14;margin-bottom:4px;}
.key table{border-collapse:collapse;width:100%;font-size:13.5px;}
.key td{padding:3px 6px;border-bottom:1px solid #F0DC9A;vertical-align:top;}
.key td:first-child{font-weight:700;white-space:nowrap;padding-right:12px;}
.foot{text-align:center;font-size:12.5px;color:var(--grey);margin-top:26px;}
.foot a{color:var(--teal);}
@media(max-width:560px){.key td:first-child{white-space:normal;}}
@media print{body{background:#fff;} .sl,.how,.head{box-shadow:none;break-inside:avoid;} .head{color:#000;background:#fff;border:1px solid #999;} .head h1,.head .kick{color:#000;}}
"""


def h(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


N = len(d.out)
body = []
for kind, x in T:
    if kind == 'part':
        body.append('<div class="part">%s</div>' % h(x))
        continue
    out = ['<div class="sl">', '  <div class="lbl"><span class="no">Diapositive %d</span><span class="ti">%s</span>%s</div>' % (
        x['n'], h(x['title']), ('<span class="sec">%s</span>' % h(x['sec'])) if x['sec'] else '')]
    out += ['  <p>%s</p>' % h(p) for p in x['say']]
    if x['key']:
        kh, rows = x['key']
        out.append('  <div class="key"><div class="kh">%s</div><table>%s</table></div>' % (
            h(kh), ''.join('<tr><td>%s</td><td>%s</td></tr>' % (h(a), h(b)) for a, b in rows)))
    if x['cue']:
        out.append('  <div class="cue">%s</div>' % h(x['cue']))
    out.append('</div>')
    body.append('\n'.join(out))

words = sum(len(' '.join(x['say']).split()) for k, x in T if k == 'sl')
html = """<!doctype html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<base href="/Kalaidos/fl3/">
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Séance 10 · Transcript · FL III</title>
<meta name="description" content="Financial Leadership III, séance 10 — le texte à dire, diapositive par diapositive, pour l’enseignant. Les réponses des cas y figurent.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0B4F58">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📒</text></svg>">
<!-- GENERATED by _build/slides_s10.py together with seance10-slides.html — edit the generator, not this file. -->
<style>%s</style>
</head>
<body>
<div class="wrap">

<div class="head">
  <div class="kick">Financial Leadership III · séance 10 · mardi 15 décembre 2026 · 17h30–21h00 · Zoom</div>
  <h1>Le transcript de la séance 10, diapositive par diapositive</h1>
  <p>Le texte à dire pour chacune des %d diapositives de <a href="seance10-slides.html">seance10-slides.html</a>, avec le corrigé de chaque cas, de chaque contrôle et du quiz. À garder ouvert à côté du deck. Les étudiants ont la page <a href="seance10.html">seance10.html</a> ; la bande en haut de chaque diapositive leur dit où lire le même texte.</p>
</div>

<div class="how">
  <h2>Comment l’utiliser</h2>
  <p><b>Le rythme (3 h 30, une pause).</b> Partie 1, 17h30–19h00 : l’ouverture (diapositives 1 à 3) jusqu’à 17h40 ; l’exposé 10.1 avec les six outils « pas à pas » (4 à 19) jusqu’à 18h30 ; les trois contrôles (20) seuls jusqu’à 18h40 ; le cas 1 (21 à 23) seuls jusqu’à 19h00. Pause 19h00–19h15. Partie 2, 19h15–21h00 : fin du cas 1 et correction (25) jusqu’à 19h35 ; le cas 2 seuls (26 à 28) jusqu’à 20h05 ; sa correction (29) jusqu’à 20h15 ; la mise en équivalence (30 à 33) jusqu’à 20h35 ; Bovay (34 à 36) jusqu’à 20h50 ; l’examen (37, 38) jusqu’à 21h00.</p>
  <p><b>Les cas se font seuls ; la mise en équivalence se fait avec la classe.</b> Pendant les cas 1 et 2, répondez aux questions par le chat, une indication à la fois. Les réponses sont dans les encadrés jaunes de ce transcript et dans les notes du deck (touche S), jamais sur une diapositive de cas : le PDF des diapositives va aux étudiants. Les diapositives de théorie montrent les chiffres de la page, qui sont publics.</p>
  <p><b>La correction.</b> Le bouton « Who did this page », en bas à gauche de la page de la séance sur votre appareil, compte pour chaque montant combien d’étudiants l’ont trouvé. Ne reprenez que ce qui a été manqué. Le corrigé complet est dans <i>FL3-seance10-solutions.pdf</i> (sur le bureau, et dans <code>_private/</code>).</p>
</div>

%s

<div class="foot">Séance 10 · <a href="seance10.html">la page</a> · <a href="seance10-slides.html">les diapositives</a> · <a href="files/seance10-slides.pdf">le PDF</a></div>

</div>
</body>
</html>
""" % (CSS_T, N, '\n\n'.join(body))
io.open(os.path.join(ROOT, 'seance10-transcript.html'), 'w', encoding='utf-8').write(html)
print('seance10-slides.html', N, 'slides · seance10-transcript.html', words, 'words')
