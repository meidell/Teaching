#!/usr/bin/env python3
"""FL III — the deck AND the transcript of séance 7 (Tue 1 Dec 2026, 17h30–21h00, Zoom), generated.

Same light design as séances 4–6 (deck.py). Séance 7 was rebuilt on 24 Nov 2026:
two theory sections written in full (7.1, 7.4) that the instructor presents, and
three cases the students solve ALONE (7.2, 7.3, 7.5). So the deck covers both
theory sections in full; each case gets its data and the list of what to compute,
with NO amounts on a student slide (the PDF goes to students). The amounts are in
the speaker notes (S) and in the yellow boxes of the transcript.

One call per slide writes both: the slide, and its entry in the transcript
(the words to say, the key, a cue). The two files cannot drift apart.

Run:  python3 _build/slides_s7.py && python3 _build/slides_pdf.py seance7
Edit HERE, never in seance7-slides.html or seance7-transcript.html.
Every figure is the page's own (seance7.html, verified in _private/check_s7b.py).
"""
import io, os, re
from deck import Deck

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

d = Deck(7, [('7.1', '7.1 Théorie I'), ('7.2', '7.2 Cas 1'), ('7.3', '7.3 Cas 2'), ('7.4', '7.4 Théorie II'),
             ('7.5', '7.5 Cas 3'), ('7.6', '7.6 Quiz'), ('7.7', '7.7 Fin')], gen='slides_s7.py')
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


# ======================================================================== opening
PART('Ouverture')
R('title', """<div class="eyebrow">Financial Leadership III · séance 7 · mardi 1er décembre 2026 · 17h30–21h00 · Zoom</div>
<h1>Ce que vaut une entreprise : l’évaluation</h1>
<p>Ouvrez la page de la séance 7 dans un onglet, avec un tableur à côté. Chaque diapositive indique, dans la bande du haut, la section et la carte de cette page où se trouve le même texte.</p>
<div class="url">janerikmeidell.com/Kalaidos/fl3/seance7.html</div>""",
  'Accueil. Page de la séance 7 ouverte, connexion, un tableur ouvert. Ce soir, les étudiants calculent seuls.',
  'Ce que vaut une entreprise : l’évaluation',
  ['Bonsoir à toutes et à tous. Ouvrez la page de la séance 7 dans un onglet et connectez-vous avec votre nom et votre mot de passe, comme d’habitude. Ouvrez aussi un tableur, Excel, Numbers ou Google Sheets : ce soir, vous allez actualiser des flux de trésorerie sur trois ans, et c’est plus sûr dans un tableur qu’à la calculatrice.',
   'Sur chaque diapositive, la bande du haut vous dit dans quelle section et dans quelle carte de la page vous retrouvez le même texte. Vous n’avez rien à recopier : tout ce que je dis ce soir est écrit sur la page.'],
  cue='Garder la diapositive 1 pendant que les derniers arrivent et que les présences se marquent.', sec='titre')

S(None, None, 'Ce soir : deux exposés de théorie, et trois cas que vous résolvez seul·e', """
<table class="t">
<tr><th>Partie 1</th><th></th></tr>
<tr><td class="k">7.1</td><td>Théorie I : la valeur substantielle, la valeur de rendement, la méthode des praticiens, le DCF</td></tr>
<tr><td class="k">7.2</td><td>Cas 1, seul·e : Alpibois SA et Menuiserie du Jorat SA, seize montants</td></tr>
<tr><td class="k">7.3</td><td>Cas 2, seul·e : Fromagerie des Ormonts SA, vingt et un montants, au niveau de l’examen</td></tr>
<tr><th>Partie 2, après la pause</th><th></th></tr>
<tr><td class="k">7.4</td><td>Théorie II : l’EVA, les multiples, le rapport d’évaluation</td></tr>
<tr><td class="k">7.5</td><td>Cas 3, seul·e : le rapport d’un expert, dix affirmations à contrôler</td></tr>
<tr><td class="k">7.6 · 7.7</td><td>Le quiz, la correction de ce que la classe a manqué, puis ce qui reste flou</td></tr>
</table>""",
  'Rappeler la demande de la classe le 24 novembre : faire les exercices seuls. Ce soir, la correction ne porte que sur ce qui a été manqué.',
  ['Mardi dernier, vous m’avez dit que vous vouliez faire les exercices vous-mêmes, plutôt que de les suivre pendant que je les fais. C’est ce que nous faisons ce soir. Je présente la théorie en deux exposés, un dans chaque partie. Entre les deux, vous résolvez trois cas seuls, sans moi, avec la page qui vérifie chaque montant.',
   'Partie 1 : la théorie des quatre méthodes, la valeur substantielle, la valeur de rendement, la méthode des praticiens et le DCF. Ensuite le cas 1, Alpibois et Jorat, que vous connaissez depuis la séance 3, et le cas 2, Fromagerie des Ormonts, qui est au niveau de l’examen. Partie 2 : la théorie de l’EVA, des multiples et du rapport d’évaluation, puis le cas 3, le rapport d’un expert dont vous cherchez les erreurs, le quiz, et à la fin la correction.',
   'La correction ne reprend pas tout. Je vois sur ma page combien d’entre vous ont trouvé chaque montant. Je reprends uniquement les montants que beaucoup ont manqués.'],
  cue='Ouvrir sur votre écran le bouton « Who did this page » (en bas à gauche de la page de la séance, visible seulement sur votre appareil) : il compte, pour chaque montant, combien d’étudiants l’ont trouvé. C’est lui qui choisit la correction.')

# ======================================================================== 7.1
PART('Partie 1 · section 7.1 · théorie I')
R('part', '<div class="num">Partie 1 · section 7.1 de la page</div><h2>Les méthodes d’évaluation : la substance, le rendement, les praticiens, le DCF</h2><p>L’exposé est écrit en entier dans la section 7.1. Les deux contrôles en bas de la section la terminent.</p>',
  'Exposé d’environ trente minutes. Les deux contrôles se font juste après, seul·e.',
  'Les méthodes d’évaluation : la substance, le rendement, les praticiens, le DCF',
  ['Première partie de la théorie. Tout ce que je vais dire est écrit dans la section 7.1, en cinq paragraphes numérotés. Je vous conseille de garder la page ouverte à côté des diapositives et de lire en même temps. À la fin, deux contrôles terminent la section : une classification et cinq calculs.'])

S('7.1', '1 · Pourquoi évaluer, et ce qu’est une valeur', 'Une valeur sert une décision ; un prix est ce que l’acheteur et le vendeur finissent par accepter', """
<ul class="pts">
<li>On évalue pour <b>décider</b> : acheter ou vendre, fusionner (le rapport d’échange de la séance 3), faire entrer un investisseur, partager une succession, fixer l’impôt sur la fortune, tester une participation au bilan.</li>
<li>La valeur dépend de <b>qui évalue, pour quoi</b>, et des hypothèses sur l’avenir. Elle n’est pas une donnée de l’entreprise comme son chiffre d’affaires.</li>
<li>Le <b>prix</b> contient la négociation, la rareté, une prime de contrôle ou une décote de minorité.</li>
<li>Un évaluateur livre donc une <b>fourchette</b>, documente chaque hypothèse et recommande une valeur pour la décision en cause.</li>
</ul>""",
  'Phrase à faire retenir : une valeur, c’est pour une décision ; un prix, c’est une négociation.',
  ['Commençons par une distinction. Une valeur et un prix ne sont pas la même chose. On évalue une entreprise parce qu’on doit prendre une décision : l’acheter, la vendre, la fusionner avec une autre, comme Alpibois et Jorat à la séance 3, faire entrer un investisseur, partager une succession entre héritiers, ou fixer l’impôt sur la fortune d’un actionnaire.',
   'La valeur dépend de la personne qui évalue, de la décision en cause et des hypothèses sur l’avenir. Un acheteur qui a des synergies ne voit pas la même valeur qu’un héritier qui veut vendre. Le prix, lui, est le chiffre que l’acheteur et le vendeur finissent par signer. Il contient la négociation, la rareté, parfois une prime pour obtenir le contrôle, ou une décote parce qu’on n’achète qu’une minorité.',
   'Conséquence pratique, et elle reviendra dans le rapport en partie 2 : un évaluateur ne livre jamais un seul chiffre. Il livre une fourchette, il écrit chaque hypothèse, et il dit quelle valeur il recommande pour la décision précise de son client.'])

S('7.1', '1 · Pourquoi évaluer, et ce qu’est une valeur', 'Les méthodes regardent le bilan d’aujourd’hui, les revenus de demain, ou ce que le marché a payé', """
<table class="t">
<tr><th>Famille</th><th>Elle regarde</th><th>Méthodes de la séance</th></tr>
<tr><td class="k">Patrimoniale</td><td>Le bilan d’aujourd’hui : les actifs moins les dettes, aux valeurs réelles</td><td>La valeur substantielle (VS)</td></tr>
<tr><td class="k">Rendement</td><td>L’avenir : ce que l’entreprise rapportera</td><td>La valeur de rendement (VR), le DCF</td></tr>
<tr><td class="k">Marché</td><td>Ce que d’autres acheteurs ont payé pour des entreprises comparables</td><td>Les multiples (VE/EBITDA, PER)</td></tr>
<tr><td class="k">Combinée</td><td>La substance et le rendement ensemble</td><td>La méthode des praticiens</td></tr>
</table>
<p class="small" style="margin-top:.6em">Chaque méthode répond à une autre question. C’est pourquoi elles donnent des chiffres différents, et pourquoi un rapport en présente plusieurs.</p>""",
  'Ne pas s’attarder : chaque ligne a ensuite sa propre diapositive.',
  ['Il existe trois familles de méthodes, plus une combinaison. Les méthodes patrimoniales regardent le bilan d’aujourd’hui : ce que valent les actifs, moins les dettes. Les méthodes de rendement regardent l’avenir : ce que l’entreprise va rapporter. Les méthodes de marché regardent ce que d’autres acheteurs ont payé pour des entreprises semblables. Et la méthode des praticiens, très utilisée en Suisse pour les PME, combine la substance et le rendement.',
   'Ces méthodes ne répondent pas à la même question, donc elles ne donnent pas le même chiffre. Ce n’est pas une erreur : c’est la raison pour laquelle un rapport en présente plusieurs et explique les écarts.'])

S('7.1', '2 · La valeur substantielle', 'La valeur substantielle : les fonds propres aux valeurs réelles, moins l’impôt qui frappera les réserves latentes', """
<div class="formula"><small>La valeur substantielle (VS)</small>VS = fonds propres comptables + réserves latentes − impôts latents</div>
<p class="def"><b>Une réserve latente :</b> la différence entre la valeur réelle d’un poste et sa valeur au bilan. Un stock sous-évalué par l’abattement fiscal, un immeuble amorti depuis trente ans, un ducroire trop prudent.</p>
<ul class="pts">
<li>Une réserve latente peut être <b>négative</b> : une machine au bilan pour 300'000 qui n’en vaut que 240'000 réduit la VS de 60'000.</li>
<li>Dissoute, une réserve latente devient un bénéfice imposé. On retire donc les <b>impôts latents</b>, au taux d’impôt sur le bénéfice (20 à 25 % selon le canton).</li>
</ul>""",
  'L’erreur la plus fréquente à l’examen : oublier les impôts latents, ce qui gonfle la VS de 20 % des réserves latentes. Elle revient dans le cas 3 (l’expert l’a faite).',
  ['La valeur substantielle, VS, c’est le capital propre de l’entreprise si on remplace chaque valeur comptable par sa valeur réelle. On part des fonds propres du bilan, le capital-actions et les réserves. On y ajoute les réserves latentes.',
   'Une réserve latente, c’est l’écart entre ce que vaut vraiment un poste et ce qui est écrit au bilan. Trois exemples classiques en Suisse : le stock, que le droit fiscal permet de sous-évaluer d’un tiers ; un immeuble acheté il y a trente ans et largement amorti, alors qu’il vaut plus aujourd’hui ; un ducroire, la provision pour clients qui ne paieront pas, calculé trop largement. Attention, une réserve latente peut être négative : une machine inscrite à 300\'000 qui ne vaut plus que 240\'000, c’est moins 60\'000.',
   'Et le point que l’examen teste à chaque fois : si l’on dissout une réserve latente, par exemple en vendant l’immeuble à sa vraie valeur, la société fait un bénéfice et paie un impôt dessus. Cet impôt n’est pas encore payé, il est latent, mais l’acheteur le paiera un jour. On le retire donc de la VS, au taux d’impôt sur le bénéfice de la société, entre 20 et 25 % selon le canton. Oublier les impôts latents, c’est gonfler la VS de 20 % des réserves latentes. C’est l’erreur numéro un.'])

S('7.1', '2 · La valeur substantielle', 'La valeur substantielle de liquidation est presque toujours plus basse que celle de reproduction ; c’est le plancher de la négociation', """
<div class="two">
<div class="box"><div class="tag">L’entreprise continue</div><h3>VS de reproduction</h3><p>Chaque actif vaut ce qu’il coûterait à <b>remplacer</b> dans une entreprise qui poursuit son activité (going concern).</p></div>
<div class="box"><div class="tag">L’entreprise s’arrête</div><h3>VS de liquidation</h3><p>Chaque actif vaut ce qu’il rapporterait <b>vendu un par un</b>, en vente forcée, moins les frais de liquidation et les impôts sur les réserves latentes réalisées.</p></div>
</div>
<p style="margin-top:.6em">Au-dessous de la VS de liquidation, le vendeur a intérêt à liquider plutôt qu’à vendre : c’est le <b>plancher absolu</b>.</p>""",
  'Lien avec la séance 6 : la liquidation de Corboz et de Duboux, c’était exactement cette valeur, réalisée.',
  ['On distingue deux valeurs substantielles. La VS de reproduction suppose que l’entreprise continue : chaque machine vaut ce qu’il faudrait payer pour la remplacer par une machine équivalente. La VS de liquidation suppose que l’entreprise s’arrête : chaque actif vaut ce qu’on en tirerait en le vendant seul, souvent vite et donc mal, moins les frais de liquidation et les impôts sur les réserves réalisées. Vous l’avez fait la semaine dernière avec Corboz et Duboux.',
   'La VS de liquidation est presque toujours plus basse. Elle sert de plancher : si quelqu’un vous offre moins que ce que vous obtiendriez en liquidant, vous liquidez.'])

S('7.1', '3 · La valeur de rendement', 'La valeur de rendement traite l’entreprise comme une rente : un bénéfice durable, divisé par le rendement exigé', """
<div class="formula"><small>La valeur de rendement (VR)</small>VR = bénéfice durable ÷ taux de capitalisation</div>
<p>Le <b>bénéfice durable</b> n’est pas le dernier bénéfice. On prend les trois à cinq derniers exercices et on corrige ce qui ne se reproduira pas :</p>
<table class="t">
<tr><th>Correction</th><th>Effet sur le bénéfice</th></tr>
<tr><td class="k">Patron-actionnaire payé sous le marché</td><td>On le ramène au salaire de marché : le bénéfice <b>baisse</b></td></tr>
<tr><td class="k">Charge extraordinaire (sinistre non assuré)</td><td>On la retire : le bénéfice <b>monte</b></td></tr>
<tr><td class="k">Amortissement sur la valeur réelle réévaluée</td><td>Plus élevé que l’amortissement comptable : le bénéfice <b>baisse</b></td></tr>
</table>
<p class="small" style="margin-top:.5em">Chaque correction se prend <b>après impôt</b>, × (1 − taux d’impôt). Puis une moyenne, simple ou pondérée vers les années récentes.</p>""",
  'Le « après impôt » est la source d’erreur : un salaire 60\'000 trop bas, à 20 % d’impôt, réduit le bénéfice durable de 48\'000, pas de 60\'000 (question 9 du quiz).',
  ['Deuxième méthode : la valeur de rendement, VR. L’idée est de traiter l’entreprise comme une rente perpétuelle. Elle vous rapporte un bénéfice chaque année, pour toujours. Combien payer pour cette rente ? Le bénéfice divisé par le rendement que vous exigez pour le risque que vous prenez. Un bénéfice de 100 à 10 % vaut 1\'000.',
   'Le bénéfice qu’on divise s’appelle le bénéfice durable : c’est le bénéfice qu’on peut raisonnablement attendre chaque année à l’avenir. Ce n’est pas le dernier bénéfice comptable. On prend trois à cinq exercices et on corrige trois choses. Premièrement, le patron-actionnaire qui se verse un salaire trop bas : un nouvel acheteur devra payer un directeur au prix du marché, donc on remplace le salaire réel par le salaire de marché, et le bénéfice baisse. Deuxièmement, une charge extraordinaire, par exemple un sinistre non assuré : elle ne se reproduira pas, on la retire, le bénéfice monte. Troisièmement, si l’on a réévalué les immobilisations à leur valeur réelle dans la VS, l’amortissement sur cette valeur plus élevée est plus élevé aussi : le bénéfice baisse.',
   'Et chaque correction se prend après impôt. Le bénéfice que l’on corrige est un bénéfice après impôt ; une charge de 60\'000 en moins fait monter le bénéfice avant impôt de 60\'000, et le bénéfice après impôt, à 20 %, de 48\'000 seulement. Ensuite on fait la moyenne des années corrigées.'])

S('7.1', '3 · La valeur de rendement', 'Le taux de capitalisation se construit par primes, et un point de taux déplace la valeur d’environ 10 %', """
<div class="formula"><small>La méthode « build-up » : un exemple de taux</small>1,5 % taux sans risque + 7 % prime de risque du marché + 1 % prime d’illiquidité + 0,5 % prime de taille = 10 %</div>
<ul class="pts">
<li>Le <b>taux sans risque</b> : le rendement des obligations de la Confédération à dix ans.</li>
<li>La <b>prime d’illiquidité</b> : les actions d’une PME ne se vendent pas en un clic. La <b>prime de taille</b> : une petite entreprise dépend souvent d’une personne.</li>
</ul>
<table class="t" style="margin-top:.3em">
<tr><th>Un bénéfice durable de 200'000, capitalisé à</th><th>9 %</th><th>10 %</th><th>11 %</th></tr>
<tr><td class="k">Valeur de rendement, en CHF</td><td class="n">2'222'222</td><td class="n">2'000'000</td><td class="n">1'818'182</td></tr>
</table>""",
  'Exemple de la diapositive : 200\'000 n’est pas un chiffre des cas. Insister : le rapport montre toujours la valeur à ± 1 point.',
  ['Le taux par lequel on divise s’appelle le taux de capitalisation. C’est le rendement que les propriétaires exigent, donc un coût des fonds propres. Il n’est pas fixé par convention : on le construit en additionnant des primes, c’est la méthode build-up. On part du taux sans risque, le rendement des obligations de la Confédération à dix ans. On ajoute une prime de risque du marché, ce que les investisseurs exigent en plus pour détenir des actions. On ajoute une prime d’illiquidité, parce qu’une action de PME ne se revend pas en un clic en bourse. Et une prime de taille ou de dépendance, parce qu’une petite entreprise dépend souvent de son patron. 1,5 plus 7 plus 1 plus 0,5 font 10 %. Chaque prime doit être justifiée dans le rapport.',
   'Regardez le tableau. Le taux est au dénominateur. Un bénéfice durable de 200\'000 vaut 2 millions à 10 %, 2\'222\'000 à 9 %, 1\'818\'000 à 11 %. Un seul point de taux déplace la valeur d’environ 10 %. C’est pourquoi un évaluateur montre toujours la valeur à plus ou moins un point.',
   'Le piège associé : capitaliser le dernier bénéfice comptable, sans correction et sans moyenne. Après une bonne année, on surévalue ; après un sinistre, on sous-évalue.'])

S('7.1', '4 · La méthode des praticiens et le goodwill', 'La méthode des praticiens compte le rendement deux fois et la substance une fois ; la différence avec la substance est le goodwill', """
<div class="formula"><small>La méthode des praticiens, la méthode suisse des PME</small>Valeur = (2 × VR + VS) ÷ 3 &nbsp;&nbsp;·&nbsp;&nbsp; Goodwill = valeur − VS</div>
<ul class="pts">
<li>Le rendement compte deux fois parce qu’une entreprise qui continue vaut surtout par ce qu’elle rapportera ; la substance sert de plancher prudent.</li>
<li>La <b>circulaire 28 de la Conférence suisse des impôts</b> prescrit cette pondération pour estimer les actions non cotées dans l’impôt sur la fortune.</li>
<li>Le <b>goodwill</b> paie ce qui n’est pas au bilan : la clientèle, le savoir-faire, la réputation, l’équipe.</li>
<li>Un goodwill <b>négatif</b> (VR sous la VS) : l’entreprise vaut moins en exploitation que ses actifs. Le bon prix est la substance, et la question devient « faut-il continuer ? ».</li>
</ul>""",
  'Circulaire 28 : question 11 du quiz et une ligne du contrôle 1.',
  ['La méthode des praticiens est la méthode suisse pour les PME. On prend deux fois la valeur de rendement, une fois la valeur substantielle, et on divise par trois. Pourquoi deux fois le rendement ? Parce qu’une entreprise qui continue son activité vaut surtout par ce qu’elle va rapporter. La substance compte une fois, comme un plancher de prudence.',
   'Ce n’est pas seulement une habitude de praticiens : la circulaire 28 de la Conférence suisse des impôts prescrit exactement cette pondération pour estimer les actions non cotées dans l’impôt sur la fortune. Si vous avez une PME et que le fisc l’estime, c’est cette formule.',
   'La différence entre cette valeur et la valeur substantielle s’appelle le goodwill. Il rémunère tout ce qui ne figure pas au bilan : les clients fidèles, le savoir-faire, la réputation, l’équipe. Si la valeur de rendement est plus basse que la substance, le goodwill est négatif : l’entreprise vaut moins en fonctionnant que ses actifs vendus. Le bon prix est alors la substance, et la vraie question pour les propriétaires est de savoir s’il faut continuer.'])

S('7.1', '4 · La méthode des praticiens et le goodwill', 'On s’écarte de la pondération 2 : 1 quand la valeur vient surtout des actifs, ou surtout des flux', """
<div class="two">
<div class="box"><div class="tag">La valeur, ce sont les actifs</div><h3>Substance seule, ou 1 : 1</h3><p>Une société immobilière, une holding, une société de participations, une entreprise en liquidation.</p></div>
<div class="box"><div class="tag">La valeur, ce sont les flux</div><h3>Rendement seul, ou DCF</h3><p>Une entreprise presque sans actifs (conseil, logiciel), ou dont les flux changent (forte croissance, restructuration) : un bénéfice « durable » n’a alors pas de sens.</p></div>
</div>
<p style="margin-top:.6em">La pondération est elle-même une <b>hypothèse</b>, et le rapport la justifie.</p>""",
  'Ce point est entraîné au contrôle 3 (section 7.4), huit entreprises à classer.',
  ['La pondération deux pour un n’est pas une loi. Si la valeur d’une société, ce sont ses actifs, par exemple une société immobilière qui loue trois immeubles, ou une holding qui ne détient que des participations, on retient la substance seule, ou au plus un pour un. Si au contraire l’entreprise n’a presque pas d’actifs, un cabinet de conseil ou un éditeur de logiciel, la substance ne dit rien, et on retient le rendement seul ou un DCF. Même chose pour une entreprise en forte croissance ou en restructuration : son passé ne dit rien de son bénéfice futur, donc on ne peut pas calculer un bénéfice durable à partir des années passées.',
   'Retenez que la pondération est une hypothèse comme une autre, et que le rapport doit la justifier. Vous vous entraînerez à ce choix au contrôle 3, après la pause.'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'Le DCF remplace le bénéfice durable par les flux de trésorerie disponibles, prévus année par année', """
<div class="formula"><small>Le flux de trésorerie disponible (free cash flow, FCF)</small>FCF = EBIT × (1 − taux d’impôt) + amortissements − investissements − augmentation du besoin en fonds de roulement</div>
<ul class="pts">
<li>Le FCF est l’argent qui reste <b>pour tous les bailleurs de fonds</b>, actionnaires et prêteurs, après l’impôt, les investissements et la variation du besoin en fonds de roulement.</li>
<li>L’<b>EBIT</b> : le résultat d’exploitation, avant intérêts et impôts. On le prend après impôt, sans déduire les intérêts : le financement vient plus tard, dans le taux.</li>
<li>Les amortissements reviennent parce qu’ils ne sortent pas de la caisse ; les investissements et le besoin en fonds de roulement, eux, en sortent.</li>
</ul>""",
  'Faire calculer à voix haute la question 6 du quiz comme exemple seulement si la classe hésite : 500\'000 × 0,8 + 80\'000 − 120\'000 − 30\'000 = 330\'000.',
  ['Quatrième méthode, la plus utilisée dans les grandes transactions : le DCF, discounted cash flow, l’actualisation des flux de trésorerie. Au lieu d’un bénéfice durable unique, on prévoit année par année l’argent que l’entreprise va dégager, puis on ajoute une valeur pour toutes les années après le plan.',
   'L’argent dégagé s’appelle le flux de trésorerie disponible, free cash flow. On part de l’EBIT, le résultat d’exploitation avant intérêts et impôts. On retire l’impôt sur cet EBIT. On rajoute les amortissements, parce qu’ils sont une charge mais ne sortent pas de la caisse. On retire les investissements de l’année, qui eux sortent de la caisse. Et on retire l’augmentation du besoin en fonds de roulement : si les stocks et les débiteurs augmentent plus que les fournisseurs, de l’argent est immobilisé.',
   'Remarquez qu’on ne déduit pas les intérêts. Ce flux revient à tous ceux qui financent l’entreprise, les actionnaires et les banques. Le coût du financement entre ailleurs : dans le taux d’actualisation, le WACC, sur la diapositive suivante.'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'Les flux s’actualisent au WACC, et le coût des fonds propres qui y entre vient du CAPM', """
<div class="formula"><small>Le coût moyen pondéré du capital (WACC)</small>WACC = part des fonds propres × ke + part des dettes × kd × (1 − taux d’impôt)</div>
<div class="formula"><small>Le coût des fonds propres selon le CAPM</small>ke = taux sans risque + β × prime de risque du marché</div>
<ul class="pts">
<li>Les parts suivent la <b>structure de financement cible</b>, à la valeur de marché, pas au bilan.</li>
<li>Le coût de la dette <b>kd</b> entre après impôt, parce que les intérêts sont déductibles.</li>
<li>Le <b>bêta</b> (β) mesure le risque de l’entreprise par rapport au marché : β = 1, aussi risquée que le marché ; β = 1,5, une fois et demie plus sensible.</li>
</ul>""",
  'Exemple oral (contrôle 2, t1 et t2) : 2 + 1,3 × 6 = 9,8 % ; 0,5 × 9,8 + 0,5 × 4 × 0,8 = 6,5 %. Le dire seulement après le contrôle.',
  ['Le taux d’actualisation du DCF est le WACC, weighted average cost of capital, le coût moyen pondéré du capital. Puisque le flux revient aux actionnaires et aux prêteurs, on actualise au rendement moyen qu’ils exigent, pondéré par la part de chacun dans le financement. On prend la structure cible, celle que l’entreprise vise durablement, et à la valeur de marché, pas les chiffres du bilan.',
   'Pour la dette, on prend le taux d’intérêt multiplié par un moins le taux d’impôt, parce que les intérêts réduisent l’impôt. Une dette à 6 % avec un impôt de 25 % coûte en réalité 4,5 %.',
   'Pour les fonds propres, on utilise le CAPM, le modèle d’évaluation des actifs financiers. Le coût des fonds propres est égal au taux sans risque, plus le bêta multiplié par la prime de risque du marché. Le bêta mesure à quel point l’action réagit aux mouvements du marché. Bêta 1 : elle bouge comme le marché. Bêta 1,5 : elle bouge une fois et demie plus, donc les actionnaires exigent une prime une fois et demie plus grande. Un taux sans risque de 1,5 %, un bêta de 1,4 et une prime de 7,5 % donnent 1,5 plus 10,5, soit 12 %. Vous retrouverez ce calcul dans le cas 1.'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'Le taux de capitalisation et le ke du CAPM mesurent le même coût des fonds propres de deux façons', """
<table class="t">
<tr><th></th><th>Par primes (build-up)</th><th>Par le CAPM</th></tr>
<tr><td class="k">La formule</td><td>taux sans risque + prime de risque du marché + illiquidité + taille</td><td>taux sans risque + β × prime de risque du marché</td></tr>
<tr><td class="k">Le risque</td><td>la prime du marché une fois (β = 1), plus des primes de PME</td><td>le bêta de sociétés cotées comparables</td></tr>
<tr><td class="k">L’investisseur supposé</td><td>un propriétaire de PME, peu diversifié, qui ne peut pas vendre vite</td><td>un investisseur diversifié qui vend en bourse</td></tr>
<tr><td class="k">Où on l’utilise</td><td>la valeur de rendement, les praticiens</td><td>le WACC du DCF</td></tr>
</table>
<p class="small" style="margin-top:.5em">À l’examen, appliquez la méthode dont l’énoncé donne les données. Un bêta et aucune prime (cas 1) : le taux de capitalisation est le ke du CAPM.</p>""",
  'Question attendue : « lequel est le bon ? » Réponse : les deux mesurent k_e ; on choisit selon l’usage et les données. Ormonts : 10 % par primes, 12 % par le CAPM, même prime de marché 7 %.',
  ['Vous avez maintenant vu deux formules pour le rendement qu’exigent les propriétaires. Le taux de capitalisation, construit par primes, et le ke du CAPM. Ce n’est pas une contradiction : les deux mesurent le coût des fonds propres. Ils mesurent le risque différemment.',
   'La méthode par primes met la prime de risque du marché une seule fois, comme si l’entreprise était aussi risquée que le marché, puis elle ajoute ce qui rend une PME plus risquée : on ne peut pas revendre ses actions vite, elle est petite, elle dépend de son patron. Elle pense à un propriétaire qui a mis une grande partie de sa fortune dans une seule entreprise.',
   'Le CAPM pense à un investisseur diversifié, qui peut vendre ses actions en bourse demain. Pour lui, seul compte le risque qu’il ne peut pas diversifier, mesuré par le bêta. Il n’ajoute donc ni prime d’illiquidité ni prime de taille. En pratique, beaucoup d’évaluateurs de PME ajoutent quand même une prime au CAPM, et le rapport doit le dire.',
   'La règle pour ce soir et pour l’examen : appliquez la méthode dont l’énoncé donne les données. Dans le cas 1, on vous donne un bêta et aucune prime : le taux de capitalisation est le ke du CAPM. Dans le cas 2, la fromagerie a les deux : 10 % par primes, 12 % par le CAPM, avec la même prime de marché de 7 %. Le bêta de 1,5 la juge plus risquée que les primes ne le disent.'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'La valeur terminale capitalise le flux de l’année qui suit le plan, et elle pèse souvent 70 à 85 % de la valeur', """
<div class="formula"><small>La valeur terminale, à la fin de l’année n</small>VT = FCF<sub>n</sub> × (1 + g) ÷ (WACC − g)</div>
<div class="formula"><small>La valeur de l’entreprise (VE)</small>VE = Σ FCF<sub>t</sub> ÷ (1 + WACC)<sup>t</sup> + VT ÷ (1 + WACC)<sup>n</sup></div>
<ul class="pts">
<li><b>g</b> est une croissance perpétuelle modeste, inférieure à la croissance de l’économie.</li>
<li>La VT se trouve à la fin de l’année n : elle s’actualise sur <b>n</b> années, comme le dernier flux.</li>
<li>Elle est l’hypothèse la plus lourde du rapport, et la première qu’un lecteur critique teste.</li>
</ul>""",
  'Montrer la mécanique avec le contrôle t3 seulement après : 500\'000 × 1,02 ÷ 0,06 = 8\'500\'000.',
  ['Le plan d’affaires couvre en général trois à cinq ans. Après, on ne prévoit plus année par année : on suppose que le flux croît d’un petit taux constant g, pour toujours, et on capitalise. C’est la valeur terminale. On prend le flux de la dernière année du plan, on le fait croître une fois pour obtenir le flux de l’année suivante, et on divise par WACC moins g. Le taux g doit rester modeste : une entreprise ne peut pas croître éternellement plus vite que l’économie.',
   'La valeur terminale obtenue est une valeur à la fin de la dernière année du plan. Il faut encore la ramener à aujourd’hui, en la divisant par un plus le WACC à la puissance n, exactement comme le dernier flux. La valeur de l’entreprise est la somme des flux actualisés plus la valeur terminale actualisée.',
   'Dans les cas de ce soir, la valeur terminale représente environ 80 % de la valeur totale. C’est l’hypothèse la plus lourde de tout le rapport, et c’est la première qu’un lecteur critique va tester.'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'Pour les actionnaires, on retire de la VE les seules dettes financières nettes', """
<div class="formula"><small>De la valeur de l’entreprise à la valeur par action</small>Fonds propres = VE − dettes financières nettes &nbsp;&nbsp;·&nbsp;&nbsp; Par action = fonds propres ÷ nombre d’actions</div>
<ul class="pts">
<li><b>Dettes financières nettes</b> = dettes qui portent intérêt − liquidités excédentaires.</li>
<li>Les <b>dettes d’exploitation</b> (fournisseurs, charges à payer) ne se retirent pas : elles sont déjà dans le besoin en fonds de roulement.</li>
<li>L’approche <b>equity</b> actualise les flux des seuls actionnaires (après intérêts et remboursements) au coût des fonds propres ke : elle donne directement les fonds propres. L’approche <b>entity</b>, celle de ce soir, sépare la décision d’exploitation de la décision de financement.</li>
</ul>""",
  'Ormonts : 900\'000 de dette bancaire − 180\'000 de liquidités = 720\'000 ; les 540\'000 de fournisseurs ne se retirent pas. Ne pas le dire avant le cas.',
  ['Le DCF que nous faisons s’appelle entity : il donne la valeur de toute l’entreprise, la VE, celle qui revient aux actionnaires et aux prêteurs ensemble. Pour obtenir la valeur des actions, on retire ce qui revient aux prêteurs : les dettes financières nettes, c’est-à-dire les dettes qui portent intérêt, moins les liquidités dont l’entreprise n’a pas besoin pour fonctionner. Puis on divise par le nombre d’actions.',
   'Attention : on ne retire pas les dettes d’exploitation, les fournisseurs et les charges à payer. Elles ne coûtent pas d’intérêt et elles sont déjà prises en compte dans le besoin en fonds de roulement du flux. Les retirer une deuxième fois, c’est compter la même dette deux fois.',
   'L’autre approche, equity, actualise directement les flux qui reviennent aux actionnaires seuls, après les intérêts et les remboursements, au coût des fonds propres. Si les hypothèses sont cohérentes, les deux approches donnent le même résultat. On utilise surtout l’approche entity, parce qu’elle sépare la question « l’exploitation est-elle bonne ? » de la question « comment est-elle financée ? ».'])

S('7.1', '5 · Le DCF entity : les flux, le WACC, la valeur terminale', 'Quatre erreurs reviennent à chaque examen sur le DCF', """
<ol class="steps">
<li>Capitaliser le flux de l’année <b>n</b> au lieu du flux de l’année <b>n + 1</b> dans la valeur terminale.</li>
<li>Oublier d’<b>actualiser</b> la valeur terminale : elle est à la fin de l’année n, pas aujourd’hui.</li>
<li>Retirer les <b>dettes d’exploitation</b> au lieu des seules dettes financières nettes.</li>
<li>Quand l’énoncé donne directement le flux <b>« de l’an prochain »</b> avec une croissance constante : VE = ce flux ÷ (WACC − g), sans plan et sans facteur (1 + g).</li>
</ol>""",
  'Le piège 4 est le contrôle t5 : 900\'000 ÷ (7,5 % − 1,5 %) = 15\'000\'000 − 4\'000\'000 = 11\'000\'000.',
  ['Quatre erreurs que je retrouve à chaque examen. Une : dans la valeur terminale, diviser le flux de la dernière année au lieu du flux de l’année suivante. Il manque le facteur un plus g. Deux : oublier d’actualiser la valeur terminale, comme si elle était disponible aujourd’hui. Trois : retirer les fournisseurs en plus des dettes financières. Quatre, l’inverse de la première : si l’énoncé vous donne directement le flux de l’an prochain, ce flux est déjà celui de l’année suivante, et vous ne le multipliez pas par un plus g. Lisez donc l’énoncé mot à mot : « le flux de la dernière année » ou « le flux de l’an prochain ».'])

S('7.1', 'Contrôle 1 · classez · Contrôle 2 · cinq calculs de théorie', 'À vous : les deux contrôles en bas de la section 7.1, seul·e', """
<div class="go">Section 7.1 · en bas de la page</div>
<ol class="steps">
<li><b>Contrôle 1 :</b> dix phrases. Pour chacune, cliquez la méthode ou l’ingrédient qu’elle décrit : substantielle, rendement, praticiens, DCF, EVA ou multiples.</li>
<li><b>Contrôle 2 :</b> cinq calculs avec les formules seulement, sans données d’entreprise : un CAPM, un WACC, une valeur terminale, l’effet de deux points de taux, le DCF le plus court.</li>
<li>Entrez chaque résultat ; la page le vérifie. Une indication apparaît après une réponse fausse.</li>
</ol>""",
  'Contrôle 1 : VS, VR, P, D, D, E, M, D, VS, P. Contrôle 2 : t1 9,8 % ; t2 6,5 % ; t3 8\'500\'000 ; t4 600\'000 ; t5 11\'000\'000.',
  ['Les deux contrôles de la section 7.1, maintenant, seuls. Le contrôle 1 : dix phrases, vous cliquez pour chacune la méthode qu’elle décrit. Le contrôle 2 : cinq petits calculs qui n’utilisent que les formules que je viens de présenter. La page vérifie chaque réponse. Quand vous avez fini, passez directement au cas 1 sans attendre les autres.'],
  key=KEY('Les réponses', [('Contrôle 1', 'VS · VR · praticiens · DCF (FCF) · DCF (CAPM) · EVA · multiples · DCF (VT) · VS de liquidation · praticiens'),
                           ('t1 CAPM', '2 + 1,3 × 6 = 9,8 %'), ('t2 WACC', '0,5 × 9,8 + 0,5 × 4 × 0,8 = 6,5 %'),
                           ('t3 VT', '500\'000 × 1,02 ÷ 0,06 = 8\'500\'000'), ('t4 VR', '240\'000 ÷ 8 % − 240\'000 ÷ 10 % = 600\'000'),
                           ('t5 fonds propres', '900\'000 ÷ 0,06 − 4\'000\'000 = 11\'000\'000')]),
  cue='Environ dix minutes. Ceux qui ont fini enchaînent sur le cas 1 : la classe se disperse, c’est voulu.', cls='todo')

# ======================================================================== 7.2
PART('Partie 1 · section 7.2 · cas 1, seul·e')
R('part', '<div class="num">Partie 1 · section 7.2 de la page</div><h2>Cas 1, seul·e : Alpibois SA et Menuiserie du Jorat SA</h2><p>Deux évaluations complètes et un rapport d’échange. Seize montants, puis une fourchette écrite.</p>',
  'Les étudiants travaillent seuls. Ne pas corriger au fil de l’eau ; répondre aux questions individuelles par le chat.',
  'Cas 1, seul·e : Alpibois SA et Menuiserie du Jorat SA',
  ['Cas 1. Alpibois et Menuiserie du Jorat, les deux sociétés que vous avez fusionnées à la séance 3. Ce soir, on calcule ce qu’elles valent, et donc combien d’actions Alpibois un actionnaire de Jorat devrait recevoir pour une de ses actions. Vous travaillez seuls, avec un tableur. Toutes les données sont sur la page.'])

S('7.2', 'Les données · CHF', 'Les données du cas 1 : deux sociétés qui veulent se rapprocher, avec des valeurs déjà « true and fair »', """
<table class="t">
<tr><th>En CHF</th><th>Alpibois SA</th><th>Menuiserie du Jorat SA</th></tr>
<tr><td class="k">Valeur substantielle</td><td class="n">3'600'000</td><td class="n">2'100'000</td></tr>
<tr><td class="k">Bénéfice futur durable</td><td class="n">570'000</td><td class="n">324'000</td></tr>
<tr><td class="k">Taux sans risque · bêta · prime</td><td class="n">1,5 % · 1,0 · 8,5 %</td><td class="n">1,5 % · 1,4 · 7,5 %</td></tr>
<tr><td class="k">Nombre d’actions</td><td class="n">5'000</td><td class="n">2'000</td></tr>
<tr><td class="k">NOPAT · capital investi · WACC</td><td class="n">640'000 · 6'000'000 · 8 %</td><td></td></tr>
<tr><td class="k">FCF prévus 2027, 2028, 2029</td><td></td><td class="n">260'000 · 280'000 · 300'000</td></tr>
<tr><td class="k">Croissance · dettes financières nettes</td><td></td><td class="n">1 % · 600'000</td></tr>
<tr><td class="k">Structure · dette · impôt</td><td></td><td class="n">60/40 · 6 % · 25 %</td></tr>
</table>
<p class="small" style="margin-top:.4em">Le cas donne un bêta et aucune prime : le taux de capitalisation des praticiens est le coût des fonds propres selon le CAPM. « True and fair » : les réserves latentes sont déjà dissoutes et les impôts latents déjà déduits.</p>""",
  'Rien à ajouter aux données. Préciser « true and fair » si on vous le demande.',
  ['Les données. Les valeurs substantielles sont déjà « true and fair », c’est-à-dire que les réserves latentes sont dissoutes et les impôts latents déduits : vous n’avez pas à les recalculer. Le point nouveau par rapport à la séance 3 : le taux de capitalisation n’est plus donné. Vous le dérivez du CAPM pour chaque société, avec son propre bêta. Pour Jorat, vous avez en plus un plan de flux sur trois ans pour faire un DCF, et une structure de financement pour calculer un WACC.'])

S('7.2', 'Alpibois SA · Menuiserie du Jorat SA · Jorat · un point de WACC en plus, et le rapport d’échange', 'À vous : seize montants dans l’ordre de la page, puis votre fourchette pour une action de Jorat', """
<div class="go">Section 7.2 · trois blocs de calculs</div>
<ol class="steps">
<li><b>Alpibois :</b> le coût des fonds propres par le CAPM, la valeur de rendement, la valeur des praticiens, la valeur par action, l’EVA 2026.</li>
<li><b>Jorat :</b> le CAPM, la valeur de rendement, les praticiens et par action ; le coût de la dette après impôt, le WACC ; la valeur terminale, la valeur d’entreprise, les fonds propres.</li>
<li><b>Jorat à un WACC de 10 % :</b> la valeur terminale, la VE, la valeur par action ; puis le rapport d’échange.</li>
<li>Dans le champ ✍, écrivez votre <b>fourchette</b> pour une action de Jorat et la valeur que vous défendriez comme expert indépendant.</li>
</ol>""",
  'va0 10 % · va1 5\'700\'000 · va2 5\'000\'000 · va3 1\'000 · va4 160\'000 · vb0 12 % · vb1 2\'700\'000 · vb2 2\'500\'000 · vb3 1\'250 · wx1 4,5 % · wx2 9 % · vb4 3\'787\'500 · vb5 3\'630\'502 · vb6 3\'030\'502 · wx3 3\'366\'667 · wx4 3\'222\'590 · wx5 1\'311 · wx6 1,25.',
  ['Les seize montants s’enchaînent dans l’ordre de la page. Alpibois d’abord : le CAPM vous donne le taux, le taux vous donne la valeur de rendement, puis les praticiens, la valeur par action et l’EVA. Pour l’EVA, regardez la ligne NOPAT, capital investi et WACC du tableau ; la théorie complète de l’EVA vient après la pause, mais la formule est simple : le NOPAT moins le WACC multiplié par le capital investi.',
   'Puis Jorat : les praticiens comme pour Alpibois, puis le DCF. Pour le DCF, calculez d’abord le coût de la dette après impôt, puis le WACC, puis la valeur terminale, la valeur d’entreprise et la valeur des fonds propres. Ensuite, la page vous demande de refaire le DCF avec un point de WACC en plus : vous verrez combien la valeur bouge. Enfin, le rapport d’échange.',
   'Le curseur « Faites varier » vous montre comment le rapport d’échange se déplace quand on change les taux. Et le champ en bas : votre fourchette pour une action de Jorat, de combien à combien, et la valeur que vous défendriez si les deux conseils d’administration vous avaient mandaté ensemble.'],
  key=KEY('Le corrigé du cas 1', [('Alpibois', 'ke 1,5 + 1,0 × 8,5 = 10 % · VR 5\'700\'000 · praticiens 5\'000\'000 (goodwill 1\'400\'000) · 1\'000 par action · EVA 640\'000 − 480\'000 = 160\'000'),
                                  ('Jorat, praticiens', 'ke 1,5 + 1,4 × 7,5 = 12 % · VR 2\'700\'000 · praticiens 2\'500\'000 (goodwill 400\'000) · 1\'250 par action'),
                                  ('Jorat, WACC', 'kd 6 × 0,75 = 4,5 % · WACC 0,6 × 12 + 0,4 × 4,5 = 9,0 %'),
                                  ('Jorat, DCF à 9 %', 'VT 303\'000 ÷ 0,08 = 3\'787\'500 · flux actualisés 238\'532 + 235\'670 + 231\'655 = 705\'858 · VT actualisée 2\'924\'645 (81 %) · VE 3\'630\'502 · fonds propres 3\'030\'502 = 1\'515 par action'),
                                  ('Jorat, DCF à 10 %', 'VT 3\'366\'667 · VE 3\'222\'590 · 1\'311 par action (−13 %)'),
                                  ('Rapport d’échange', '1\'250 ÷ 1\'000 = 1,25 action Alpibois pour chaque action Jorat remise, soit 5 actions Alpibois pour 4 actions Jorat. Même méthode pour les deux sociétés : avec le DCF de Jorat (1\'515) face aux praticiens d’Alpibois (1\'000), Jorat obtiendrait 1,515 — c’est son argument, et la réponse d’Alpibois est de demander aussi son propre DCF'),
                                  ('Fourchette attendue', 'environ 1\'250 (praticiens) à 1\'515 (DCF à 9 %), 1\'311 à 10 % ; défendre une valeur dans cette fourchette, avec la raison (le DCF dépend à 81 % de la VT)')]),
  cue='Environ vingt-cinq minutes. Pendant ce temps, suivre « Who did this page » : vb4 et vb5 (la VT et la VE) sont les deux montants les plus souvent manqués. Répondre aux questions par le chat, une indication à la fois.', cls='todo')

# ======================================================================== 7.3
PART('Partie 1 · section 7.3 · cas 2, seul·e')
R('part', '<div class="num">Partie 1 · section 7.3 de la page</div><h2>Cas 2, seul·e : Fromagerie des Ormonts SA, de la comptabilité à la valeur</h2><p>Le cas est au niveau de l’examen : rien n’est pré-calculé. Lisez toutes les données avant de commencer.</p>',
  'Ce cas continue après la pause pour ceux qui n’ont pas fini.',
  'Cas 2, seul·e : Fromagerie des Ormonts SA',
  ['Cas 2, Fromagerie des Ormonts. C’est le format de la section 3 de l’examen : un bilan, une expertise des actifs, trois années de résultats, un plan, des données de marché, et une offre d’achat. Rien n’est pré-calculé. Lisez d’abord toutes les données, en entier, avant de calculer quoi que ce soit. Ceux qui n’ont pas fini à 19h00 le terminent après la pause.'])

S('7.3', 'Les données · CHF', 'Fromagerie des Ormonts SA reçoit une offre de rachat ; son bilan au 31 décembre 2026 totalise 3\'110\'000', """
<div class="two">
<div><table class="t">
<tr><th>Actif, en CHF</th><th></th></tr>
<tr><td>Liquidités</td><td class="n">180'000</td></tr><tr><td>Débiteurs (net d’un ducroire de 60'000)</td><td class="n">420'000</td></tr><tr><td>Stocks</td><td class="n">610'000</td></tr><tr><td>Immeuble</td><td class="n">1'600'000</td></tr><tr><td>Machines et installations</td><td class="n">300'000</td></tr>
<tr class="tot"><td>Total</td><td class="n">3'110'000</td></tr></table></div>
<div><table class="t">
<tr><th>Passif, en CHF</th><th></th></tr>
<tr><td>Dettes d’exploitation</td><td class="n">540'000</td></tr><tr><td>Dette bancaire à long terme</td><td class="n">900'000</td></tr><tr><td>Capital-actions (1'000 actions de 1'000)</td><td class="n">1'000'000</td></tr><tr><td>Réserves</td><td class="n">670'000</td></tr>
<tr class="tot"><td>Total</td><td class="n">3'110'000</td></tr></table></div>
</div>
<p class="small" style="margin-top:.5em">Expertise : les stocks sont sous-évalués de 90'000 ; l’immeuble vaut 2'450'000 ; les machines ne valent que 240'000 ; le ducroire est trop prudent de 30'000. Impôt sur le bénéfice : 20 %.</p>""",
  'Faire repérer la réserve latente négative (machines) et la différence entre dettes d’exploitation et dette bancaire : les deux pièges du cas.',
  ['Le bilan de la fromagerie au 31 décembre 2026, et sous le bilan, l’expertise des actifs. Quatre postes ont une valeur réelle différente de leur valeur comptable : les stocks, l’immeuble, les machines et le ducroire. Regardez le sens de chaque écart : l’un des quatre est négatif. Et regardez le passif : il y a des dettes d’exploitation et une dette bancaire. Elles ne jouent pas le même rôle dans le DCF ; vous vous souvenez de la diapositive sur les dettes financières nettes.'])

S('7.3', 'Les données · CHF', 'Les résultats, le plan 2027–2029, le coût du capital et le marché', """
<ul class="pts">
<li><b>Résultats après impôt :</b> 2024 330'000 · 2025 380'000 · 2026 310'000. En 2026, une charge extraordinaire de 60'000 (sinistre non assuré). Le patron se verse 90'000, un directeur coûterait 150'000. L’amortissement sur la valeur réelle de l’immeuble serait de 10'000 plus élevé par an. Bénéfice durable = moyenne simple des trois années corrigées.</li>
<li><b>Taux de capitalisation :</b> 1,5 % + 7 % de prime de risque du marché + 1 % d’illiquidité + 0,5 % de taille.</li>
<li><b>Plan :</b> EBIT 460'000 · 480'000 · 500'000 ; amortissements 120'000 ; investissements 150'000 · 140'000 · 130'000 ; hausse du besoin en fonds de roulement 20'000 · 10'000 · 10'000 ; croissance ensuite 1 %.</li>
<li><b>Coût du capital :</b> taux sans risque 1,5 %, bêta 1,5, prime 7 % ; dette à 5 % avant impôt ; structure cible 75 % fonds propres.</li>
<li><b>Marché :</b> EBITDA 2026 560'000 ; EBIT 2026 440'000 ; VE/EBITDA 6 ; PER 10. <b>L’offre : 3'200 par action</b> pour 100 % des actions.</li>
</ul>""",
  'La correction du salaire s’applique aux TROIS années, le sinistre seulement à 2026, l’amortissement aux trois années.',
  ['La suite des données. Les trois résultats, avec trois corrections à faire. Lisez bien à quelles années chaque correction s’applique : le sinistre ne touche qu’une année, le salaire et l’amortissement touchent les trois. Et chaque correction après impôt, à 20 %.',
   'Le taux de capitalisation, construit par primes. Le plan sur trois ans pour le DCF. Le coût du capital pour le CAPM et le WACC. Et les données de marché : un multiple d’EBITDA, un PER, et l’offre reçue, 3\'200 francs par action. Le but final du cas : dire au conseil s’il faut accepter cette offre.'])

S('7.3', 'A · substance et rendement · B · le DCF entity · C · multiples, l’offre lue à l’envers, l’EVA', 'À vous : vingt et un montants en trois blocs, puis votre recommandation au conseil', """
<div class="go">Section 7.3 · blocs A, B et C</div>
<ol class="steps">
<li><b>A, substance et rendement :</b> les réserves latentes, les impôts latents, la VS ; le résultat 2026 corrigé, le bénéfice durable, le taux, la VR ; les praticiens, par action, le goodwill.</li>
<li><b>B, le DCF entity :</b> le CAPM, le WACC, le FCF 2027, la valeur terminale, la VE, la valeur par action.</li>
<li><b>C, le marché et l’offre :</b> la valeur par action par VE/EBITDA et par le PER ; le goodwill que l’acheteur paie ; le multiple implicite de l’offre ; l’EVA 2026.</li>
<li>Dans le champ ✍ : les quatre valeurs par action, l’offre située dans la fourchette, et votre <b>recommandation</b> en deux phrases.</li>
</ol>""",
  'o1 910\'000 · o2 182\'000 · o3 2\'398\'000 · o4 302\'000 · o5 300\'000 · o6 10 % · o7 3\'000\'000 · o8 2\'799\'333 · o9 2\'799 · o10 401\'333 · o11 12 % · o12 10 % · o13 318\'000 · o14 4\'264\'444 · o15 4\'071\'093 · o16 3\'351 · o17 2\'640 · o18 3\'000 · o19 802\'000 · o20 7,0 · o21 95\'000.',
  ['Vingt et un montants, en trois blocs. Le bloc A vous fait passer du bilan à la valeur substantielle, puis des résultats à la valeur de rendement, puis à la méthode des praticiens. Le bloc B, c’est le DCF entity depuis le plan. Le bloc C confronte vos valeurs au marché, puis lit l’offre à l’envers : combien de goodwill l’acheteur paie-t-il, et quel multiple son prix représente-t-il ?',
   'À la fin, le champ de recommandation. Deux phrases au conseil d’administration : accepter, négocier à partir de quel chiffre, ou refuser, et l’hypothèse qui pèse le plus dans votre conclusion. Vous réutiliserez ces chiffres dans le cas 3 après la pause, donc gardez votre tableur.'],
  key=KEY('Le corrigé du cas 2', [('A · VS', 'réserves latentes +90\'000 + 850\'000 − 60\'000 + 30\'000 = 910\'000 · impôts latents 182\'000 · VS 1\'670\'000 + 910\'000 − 182\'000 = 2\'398\'000'),
                                  ('A · bénéfice durable', '2024 : 330 − 48 − 8 = 274\'000 · 2025 : 380 − 48 − 8 = 324\'000 · 2026 : 310 + 48 − 48 − 8 = 302\'000 · moyenne 300\'000'),
                                  ('A · VR et praticiens', 'taux 10 % · VR 3\'000\'000 · praticiens 2\'799\'333 = 2\'799 par action · goodwill 401\'333'),
                                  ('B · taux', 'ke 1,5 + 1,5 × 7 = 12 % · WACC 0,75 × 12 + 0,25 × 5 × 0,8 = 10 %'),
                                  ('B · flux', 'FCF 2027 460\'000 × 0,8 + 120\'000 − 150\'000 − 20\'000 = 318\'000 · 2028 354\'000 · 2029 380\'000'),
                                  ('B · DCF', 'VT 383\'800 ÷ 0,09 = 4\'264\'444 · flux actualisés 289\'091 + 292\'562 + 285\'500 = 867\'153 · VT actualisée 3\'203\'940 (79 %) · VE 4\'071\'093 · − 720\'000 = 3\'351 par action'),
                                  ('C · marché', 'VE/EBITDA 3\'360\'000 − 720\'000 = 2\'640 par action · PER 3\'000 par action (rien à retirer)'),
                                  ('C · l’offre', 'goodwill payé 3\'200\'000 − 2\'398\'000 = 802\'000 · multiple implicite (3\'200\'000 + 720\'000) ÷ 560\'000 = 7,0 · EVA 352\'000 − 257\'000 = 95\'000'),
                                  ('Recommandation attendue', 'fourchette 2\'640 (VE/EBITDA) à 3\'351 (DCF) ; l’offre à 3\'200 est dans le haut ; accepter, ou négocier vers le DCF en partageant la prime (multiple 7 contre 6) ; l’hypothèse qui pèse : la VT, 79 % du DCF')]),
  cue='Jusqu’à 19h00, puis pause jusqu’à 19h15. Le dire à 18h55 : « ceux qui n’ont pas fini le terminent pendant le cas 3 ». Pièges à surveiller dans « Who did this page » : o3 (impôts latents oubliés : 2\'580\'000), o5 (correction du salaire appliquée à 2026 seulement), o16 (fournisseurs retirés).', cls='todo')

# ======================================================================== 7.4
PART('Partie 2 · section 7.4 · théorie II')
R('part', '<div class="num">Partie 2 · section 7.4 de la page</div><h2>Créer de la valeur, comparer au marché, écrire un rapport qui tient</h2><p>L’exposé est écrit en entier dans la section 7.4. Deux contrôles la terminent.</p>',
  'Exposé d’environ vingt-cinq minutes.',
  'Créer de la valeur, comparer au marché, écrire un rapport qui tient',
  ['Bon retour. Deuxième exposé, section 7.4 : trois sujets. L’EVA, qui dit si une entreprise crée de la valeur ; les multiples, qui disent ce que le marché paie ; et le rapport d’évaluation, ce qu’il contient et ce qu’il ne fait jamais. Le rapport, c’est ce que vous allez contrôler dans le cas 3, juste après.'])

S('7.4', '6 · L’EVA et la MVA', 'Une entreprise crée de la valeur quand elle rapporte plus que ce que ses bailleurs de fonds exigent', """
<div class="formula"><small>L’economic value added (EVA)</small>EVA = NOPAT − WACC × capital investi &nbsp;&nbsp;·&nbsp;&nbsp; NOPAT = EBIT × (1 − taux d’impôt)</div>
<ul class="pts">
<li>Le <b>NOPAT</b> : le résultat d’exploitation après impôt, avant toute rémunération des financeurs.</li>
<li>Le <b>capital investi</b> : fonds propres + dettes financières, soit le total du bilan moins les dettes d’exploitation (qui ne coûtent pas d’intérêt).</li>
<li>Une EVA positive mesure la valeur créée dans l’année. La somme des EVA futures actualisées est la <b>MVA</b> (market value added), qui est aussi le goodwill d’une évaluation par les flux.</li>
</ul>""",
  'Le lien à faire : goodwill et EVA sont la même idée, un bénéfice au-delà du coût du capital.',
  ['L’EVA, economic value added. Une entreprise peut faire un bénéfice et pourtant détruire de la valeur. Pourquoi ? Parce que l’argent que les actionnaires et les banques lui ont confié a un coût : le WACC. L’EVA compare ce que l’exploitation rapporte avec ce que les financeurs exigent.',
   'Ce que l’exploitation rapporte, c’est le NOPAT : l’EBIT après impôt, avant les intérêts. Ce que les financeurs exigent, c’est le WACC multiplié par le capital investi. Le capital investi, ce sont les fonds propres et les dettes financières ; on peut aussi le calculer comme le total du bilan moins les dettes d’exploitation, puisque les fournisseurs ne coûtent pas d’intérêt.',
   'Si l’EVA est positive, l’entreprise a créé de la valeur cette année. Si l’on additionne toutes les EVA futures actualisées, on obtient la MVA, et la MVA, c’est le goodwill : ce que l’entreprise vaut au-delà du capital qu’on y a mis. Le goodwill des praticiens et l’EVA mesurent donc la même chose, de deux façons.'])

S('7.4', '6 · L’EVA et la MVA', 'Un bénéfice positif n’est pas une EVA positive', """
<table class="t">
<tr><th>Un NOPAT de 352'000, un capital investi de 2'570'000</th><th>WACC 10 %</th><th>WACC 14 %</th></tr>
<tr><td class="k">Charge du capital</td><td class="n">257'000</td><td class="n">359'800</td></tr>
<tr class="tot"><td>EVA</td><td class="n">+95'000</td><td class="n">−7'800</td></tr>
</table>
<p style="margin-top:.7em">À 14 %, l’entreprise est <b>bénéficiaire</b> et elle <b>détruit</b> environ 8'000 de valeur par an : ses financeurs exigent plus que ce qu’elle rapporte.</p>""",
  'Ce chiffre est écrit dans la théorie de la page (le piège de 7.4). Question 8 du quiz : NOPAT 900\'000, capital 10 millions, WACC 10 % → −100\'000.',
  ['Un exemple, celui de la page. Une entreprise gagne 352\'000 après impôt sur son exploitation, avec 2\'570\'000 de capital investi. Si ses financeurs exigent 10 %, la charge du capital est de 257\'000 et l’EVA de 95\'000 : elle crée de la valeur. Si le risque est plus élevé et qu’ils exigent 14 %, la charge passe à environ 360\'000, et l’EVA devient négative, moins 8\'000 environ. Même bénéfice, mais cette fois l’entreprise rapporte moins que ce que son argent coûte. Un actionnaire ferait mieux de placer ailleurs.'])

S('7.4', '7 · Les multiples', 'Chaque multiple s’applique à une grandeur précise et donne soit la valeur de l’entreprise, soit celle des fonds propres', """
<table class="t">
<tr><th>Multiple</th><th>Il s’applique à</th><th>Il donne</th><th>Donc</th></tr>
<tr><td class="k">VE/EBITDA</td><td>l’EBITDA</td><td>la valeur de l’entreprise</td><td>on retire les dettes financières nettes</td></tr>
<tr><td class="k">VE/EBIT</td><td>l’EBIT</td><td>la valeur de l’entreprise</td><td>on retire les dettes financières nettes</td></tr>
<tr><td class="k">PER</td><td>le bénéfice net</td><td>la valeur des fonds propres</td><td>rien à retirer</td></tr>
<tr><td class="k">Price-to-book</td><td>les fonds propres comptables</td><td>la valeur des fonds propres</td><td>rien à retirer</td></tr>
</table>
<p class="small" style="margin-top:.5em"><b>EBITDA</b> : le résultat avant intérêts, impôts et amortissements. <b>PER</b> (price-earnings ratio) : le cours divisé par le bénéfice net.</p>""",
  'L’erreur testée au cas 3 : retirer les dettes après un PER.',
  ['Les multiples. Un multiple, c’est le rapport entre le prix payé pour des entreprises comparables et l’une de leurs grandeurs comptables. Si des fromageries se sont vendues six fois leur EBITDA, on applique six à l’EBITDA de la nôtre.',
   'La règle à retenir tient dans la colonne « il donne ». Un multiple construit sur l’EBITDA ou l’EBIT, qui sont des résultats avant intérêts, donne la valeur de toute l’entreprise, dettes comprises : il faut ensuite retirer les dettes financières nettes pour arriver aux actionnaires. Un PER est construit sur le bénéfice net, après intérêts : il donne directement la valeur des fonds propres, et il n’y a rien à retirer. Si vous retirez les dettes après un PER, vous les comptez deux fois.'])

S('7.4', '7 · Les multiples', 'Un multiple est rapide, mais il dépend des comparables, du moment, et de ce que le prix contenait', """
<ul class="pts">
<li><b>Les comparables :</b> même secteur, même taille, même croissance.</li>
<li><b>Le moment :</b> les multiples montent avec la conjoncture et baissent quand les taux d’intérêt montent. Un multiple de 2025 tient-il encore ?</li>
<li><b>Un multiple de transaction</b> contient souvent une <b>prime de contrôle</b> : une participation minoritaire ne la vaut pas, d’où une <b>décote de minorité</b>.</li>
<li><b>Un multiple boursier</b> contient une liquidité que la PME n’a pas, d’où une <b>décote d’illiquidité</b>, à chiffrer et à justifier.</li>
</ul>
<p style="margin-top:.4em"><b>Lire un prix à l’envers</b> : calculer le multiple et le goodwill qu’une offre implique. C’est le test le plus simple d’une offre.</p>""",
  'Ormonts : l’offre implique 7 × l’EBITDA contre 6 observés, et un goodwill double de celui des praticiens. Ne pas le dire, c’est o19 et o20.',
  ['Un multiple est rapide et il a l’air objectif, puisqu’il vient du marché. Mais il dépend de trois choix. Les comparables : une fromagerie industrielle n’est pas une fromagerie artisanale. Le moment : les multiples montent en période de croissance et baissent quand les taux d’intérêt montent ; un multiple observé en 2025 n’est peut-être plus valable aujourd’hui. Et ce que le prix contenait : quand un acheteur achète 100 % d’une société, il paie souvent une prime pour obtenir le contrôle. Si vous évaluez une participation de 10 %, elle ne vaut pas cette prime : on applique une décote de minorité. De même, un multiple tiré de la bourse contient la facilité de revendre ; une action de PME ne l’a pas, donc on applique une décote d’illiquidité.',
   'Et un outil simple : lire un prix à l’envers. Au lieu de calculer une valeur et de la comparer à l’offre, on prend l’offre et on calcule quel multiple et quel goodwill elle représente. Si le multiple implicite est plus élevé que le marché, l’acheteur paie une prime, et le vendeur peut chercher à la partager.'])

S('7.4', '8 · Le rapport d’évaluation', 'Un rapport d’évaluation suit toujours la même structure en six parties', """
<ol class="steps">
<li><b>Le mandat :</b> qui demande, pour quelle décision, à quelle date.</li>
<li><b>Les bases :</b> comptes révisés, expertises, plan d’affaires ; ce qui a été vérifié, et ce qui ne l’a pas été.</li>
<li><b>Les méthodes</b> retenues, et pourquoi celles-là.</li>
<li><b>Les hypothèses</b>, chiffrées et justifiées : taux, primes, bêta, croissance, corrections du bénéfice, impôts latents.</li>
<li><b>Les résultats</b> par méthode et la <b>sensibilité</b> : ± 1 point de taux, ± 0,5 point de croissance.</li>
<li><b>La fourchette</b>, la valeur recommandée pour la décision en cause, et les <b>réserves</b> : ce qui pourrait changer la conclusion.</li>
</ol>""",
  'C’est le plan du champ « votre rapport en cinq lignes » du cas 3.',
  ['Le rapport d’évaluation a une structure fixe en six parties. Un, le mandat : qui vous a demandé l’évaluation, pour quelle décision, à quelle date. Deux, les bases : sur quels documents vous vous appuyez, et ce que vous avez vérifié ou pas. Trois, les méthodes choisies et la raison du choix. Quatre, les hypothèses, toutes chiffrées et justifiées. Cinq, les résultats de chaque méthode et leur sensibilité : que devient la valeur avec un point de taux en plus ou en moins. Six, la fourchette, la valeur que vous recommandez pour cette décision-là, et vos réserves.',
   'Un rapport est objectif non pas parce qu’il donne un chiffre « neutre », mais parce que l’acheteur et le vendeur peuvent lire les mêmes hypothèses et les contester une par une.'])

S('7.4', '8 · Le rapport d’évaluation', 'Ce qu’un rapport d’évaluation ne fait jamais', """
<ul class="pts">
<li>Prendre la <b>moyenne</b> des méthodes : elle mélange des hypothèses différentes.</li>
<li>Retenir la valeur la plus haute parce que le client vend.</li>
<li>Cacher le poids de la <b>valeur terminale</b>.</li>
<li>Appliquer un multiple de 2025 sans dire s’il tient encore.</li>
<li>Oublier les <b>impôts latents</b>.</li>
<li>Présenter <b>un seul chiffre</b>.</li>
</ul>""",
  'Le rapport de l’expert du cas 3 contient trois de ces fautes.',
  ['Et six choses qu’un rapport ne fait jamais. Il ne fait pas la moyenne des méthodes : une moyenne mélange un taux, un multiple et une substance qui reposent sur des hypothèses différentes, et ne correspond à aucune hypothèse cohérente. Il ne choisit pas la valeur la plus haute parce que son client vend. Il ne cache pas que la valeur terminale représente 80 % du DCF. Il n’applique pas un vieux multiple sans le discuter. Il n’oublie pas les impôts latents. Et il ne présente jamais un seul chiffre. Gardez cette liste en tête : le rapport de l’expert, dans le cas 3, en contient plusieurs.'])

S('7.4', 'Contrôle 3 · classez · Contrôle 4 · vrai ou faux', 'À vous : les deux contrôles en bas de la section 7.4, seul·e', """
<div class="go">Section 7.4 · en bas de la page</div>
<ol class="steps">
<li><b>Contrôle 3 :</b> huit entreprises. Pour chacune, choisissez la pondération : substance seule ou 1 : 1, praticiens 2 : 1, ou rendement et DCF.</li>
<li><b>Contrôle 4 :</b> huit affirmations sur le rapport et les multiples, vraies ou fausses.</li>
<li>Chaque réponse est expliquée tout de suite. Puis passez au cas 3.</li>
</ol>""",
  'Contrôle 3 : S, P, R, R, S, P, S, R. Contrôle 4 : F, V, V, F, V, V, V, F.',
  ['Les deux contrôles de la section 7.4. Le contrôle 3 : huit entreprises, vous choisissez pour chacune la pondération qui convient. Le contrôle 4 : huit affirmations sur le rapport et les multiples, vraies ou fausses. Puis le cas 3, directement.'],
  key=KEY('Les réponses', [('Contrôle 3', 'immobilière S · menuiserie P · conseil R · start-up R · holding S · garage P · fromagerie à goodwill négatif S · restructuration R'),
                           ('Contrôle 4', 'moyenne F · VE/EBITDA moins dettes V · PER V · VT 80 % inutilisable F · prime de contrôle V · impôts latents V · acheteur bas / vendeur haut V · ke plus bas que kd F')]),
  cue='Environ dix minutes. Ceux qui terminent Ormonts le font maintenant, avant le cas 3.', cls='todo')

# ======================================================================== 7.5
PART('Partie 2 · section 7.5 · cas 3, seul·e')
S('7.5', 'Vrai ou faux · Votre rapport', 'Cas 3, seul·e : le rapport d’un expert sur Fromagerie des Ormonts SA contient des erreurs ; trouvez-les', """
<div class="go">Section 7.5 · avec vos résultats du cas 2</div>
<ol class="steps">
<li>Un expert <b>mandaté par l’acheteur</b> a rendu un rapport. La page en cite dix affirmations.</li>
<li>Pour chacune, décidez : <b>juste</b>, ou <b>erreur</b> de méthode ou de calcul. Contrôlez avec vos propres chiffres du cas 2.</li>
<li>Lisez l’explication après chaque réponse.</li>
<li>Dans le champ ✍, écrivez <b>votre rapport en cinq lignes</b> au conseil : la fourchette, la méthode qui la borne en bas et celle qui la borne en haut, l’hypothèse qui explique l’écart, le prix à partir duquel accepter, et votre réserve.</li>
</ol>""",
  'Juste : 2, 5, 6, 9. Erreur : 1 (impôts latents), 3 (flux de 2029 au lieu de 2030), 4 (dettes retirées après un PER), 7 (EVA ≠ bénéfice), 8 (moyenne), 10 (la moins-value augmente la VS).',
  ['Le cas 3. Un expert mandaté par l’acheteur a rendu un rapport sur la fromagerie. Notez bien qui l’a mandaté : un expert payé par l’acheteur a intérêt, consciemment ou non, à une valeur basse. La page cite dix affirmations de son rapport. Vous avez vos propres chiffres du cas 2 : comparez, et décidez pour chacune si elle est juste ou si elle contient une erreur. Lisez l’explication après chaque réponse.',
   'Puis, dans le champ en bas, votre rapport en cinq lignes au conseil de la fromagerie. Suivez le plan du rapport, la diapositive 31 : la fourchette de tant à tant, la méthode qui donne le bas et celle qui donne le haut, l’hypothèse qui explique l’écart, le prix à partir duquel vous recommandez d’accepter, et la réserve que vous formulez.'],
  key=KEY('Les dix affirmations', [('1 · VS 2\'580\'000', 'Erreur : impôts latents oubliés (− 182\'000 = 2\'398\'000)'), ('2 · bénéfice durable 300\'000', 'Juste'),
                                   ('3 · VT 380\'000 ÷ 9 %', 'Erreur : flux de 2030, 383\'800 → 4\'264\'444 (− 42\'222 à fin 2029)'),
                                   ('4 · PER moins les dettes', 'Erreur : le PER donne les fonds propres, 3\'000 par action'),
                                   ('5 · WACC 11 % → 2\'938', 'Juste (VT 3\'838\'000, VE 3\'657\'966)'), ('6 · goodwill payé ≈ double', 'Juste (802\'000 contre 401\'333)'),
                                   ('7 · EVA prouve le bénéfice', 'Erreur : elle prouve que le NOPAT dépasse la charge du capital'),
                                   ('8 · moyenne 2\'948', 'Erreur : une moyenne n’est pas une valeur'), ('9 · multiple implicite 7', 'Juste'),
                                   ('10 · machines −60\'000 augmentent la VS', 'Erreur : elles la diminuent, de 48\'000 nets'),
                                   ('Le rapport attendu', '2\'640 (VE/EBITDA) à 3\'351 (DCF) ; l’écart vient surtout de la VT (79 % du DCF) et du multiple de 2025–2026 ; accepter à partir d’environ 3\'000–3\'200 ; réserve : le plan 2027–2029 n’est pas vérifié, et à 11 % de WACC le DCF tombe à 2\'938')]),
  cue='Environ trente minutes, Ormonts compris pour les retardataires. Lire deux ou trois rapports en cinq lignes dans « Who did this page » pour la correction.', cls='todo')

# ======================================================================== 7.6 · correction · 7.7
PART('Partie 2 · section 7.6 · le quiz, puis la correction')
S('7.6', 'Quiz de la séance', 'Le quiz de la séance 7 : onze questions, lancé pour tout le monde en même temps', """
<ol class="steps">
<li>Ouvrez la <b>section 7.6</b>. La page reste verrouillée jusqu’à ce que l’enseignant lance le quiz ; elle se déverrouille toute seule.</li>
<li>Onze questions à choix unique, au format Inspera : les praticiens, le CAPM, la VS, le WACC, la valeur terminale, le FCF, un multiple, l’EVA, le salaire du patron, le rapport, la circulaire 28.</li>
<li>Une seule tentative par question ; chaque réponse est expliquée tout de suite.</li>
</ol>
<p class="small">Seul·e, sans assistant, calculatrice autorisée.</p>""",
  'Réponses : 4\'200\'000 · 8,2 % · 1\'575\'000 · 7 % · 3\'400\'000 · 330\'000 · 4\'000\'000 · −100\'000 · −48\'000 · une fourchette argumentée · la méthode des praticiens.',
  ['Le quiz. Ouvrez la section 7.6 ; elle se déverrouille dès que je le lance. Onze questions à choix unique, comme à l’examen sur Inspera, et une seule tentative par question. Calculatrice autorisée, pas d’assistant.'],
  key=KEY('Les réponses, dans l’ordre', [('1', '4\'200\'000 (VR 5\'000\'000)'), ('2', '8,2 %'), ('3', '1\'575\'000'), ('4', '7 %'), ('5', '3\'400\'000'), ('6', '330\'000'),
                                        ('7', '4\'000\'000'), ('8', '−100\'000'), ('9', '−48\'000'), ('10', 'Une fourchette argumentée, avec une recommandation'),
                                        ('11', 'La méthode des praticiens, rendement pondéré deux fois')]),
  cue='Lancer depuis la vue enseignant (bouton dans la section 7.6). Environ dix minutes.', cls='todo')

S(None, None, 'La correction porte sur ce que la classe a manqué, montant par montant', """
<ol class="steps">
<li>Les montants que <b>peu d’entre vous</b> ont trouvés, dans les cas 1 et 2 : nous les refaisons ensemble, à l’écran.</li>
<li>Les affirmations de l’expert que <b>beaucoup</b> ont jugées justes à tort.</li>
<li>Deux ou trois <b>rapports en cinq lignes</b>, lus sans nom : ce qui tient, et ce qui manque.</li>
</ol>
<p class="small" style="margin-top:.5em">Gardez votre page ouverte : corrigez vos montants pendant la correction ; la page les vérifie à nouveau.</p>""",
  'Choisir dans « Who did this page ». Les plus probables : o3 (2\'580\'000 sans impôts latents), o5 (300\'000), vb4/o14 (VT avec le flux de n + 1), o16 (720\'000 seulement), affirmations 3, 4 et 10 de l’expert.',
  ['La correction. Je ne refais pas tout, je reprends ce que ma page me montre : les montants que peu d’entre vous ont trouvés, et les affirmations de l’expert que beaucoup ont crues justes. Ensuite je lis deux ou trois de vos rapports en cinq lignes, sans les noms, et nous regardons ce qui tient.',
   'Si c’est la valeur substantielle d’Ormonts : 1\'670\'000 de fonds propres, plus 910\'000 de réserves latentes, moins 182\'000 d’impôts latents, 2\'398\'000. Si vous avez 2\'580\'000, ce sont les impôts latents. Si c’est le bénéfice durable : la correction de salaire, moins 48\'000 après impôt, s’applique aux trois années, et le sinistre, plus 48\'000, à 2026 seulement ; on obtient 274\'000, 324\'000 et 302\'000, moyenne 300\'000. Si c’est la valeur terminale : le flux de 2030, 380\'000 fois 1,01, soit 383\'800, divisé par 9 %, 4\'264\'444, actualisé sur trois ans. Si c’est la valeur par action du DCF : on retire 720\'000, la dette bancaire moins les liquidités, et pas les 540\'000 de fournisseurs.'],
  cue='Environ trente minutes. Ne lire que ce qui a été manqué ; les montants trouvés par presque tous ne se reprennent pas.')

S('7.7', 'Pour la suite', 'Fin de la séance : ce qui reste flou, l’EEA, et ce qu’il faut faire avant mardi 8 décembre', """
<ol class="steps">
<li><b>Section 7.7 :</b> écrivez ce qui reste flou, une notion ou un calcul. L’enseignant lit ce champ avant la séance 8.</li>
<li><b>L’EEA :</b> la section 6 (évaluation) est faisable dès ce soir. Les sections 1 à 6 sont à terminer avant la séance 8 ; les questions passent par le fil de messages du site.</li>
<li><b>Avant la séance 8, mardi 8 décembre, 17h30 :</b> lire <i>Comptes consolidés</i>, chapitres 10, 11 et 13, exercices faits.</li>
<li><b>Refaire le cas 2</b> de mémoire, sans la page, puis vérifier : c’est le format de la section 3 de l’examen.</li>
</ol>""",
  'Rappeler la remise de l’EEA sur OpenOLAT avant le lundi 14 décembre 2026, 23h59.',
  ['Pour finir, quatre choses. Un : la section 7.7, le champ « ce qui reste flou ». Écrivez-y une notion ou un calcul qui n’est pas clair ; je le lis avant mardi prochain. Deux : l’exercice d’étude autonome. La section 6, l’évaluation, est faisable dès ce soir avec les deux exposés et les trois cas. Terminez les sections 1 à 6 avant la séance 8 ; la remise se fait sur OpenOLAT avant le lundi 14 décembre à 23h59. Trois : pour la séance 8, mardi 8 décembre, lisez Comptes consolidés, chapitres 10, 11 et 13 ; nous commençons la consolidation. Quatre : refaites Ormonts de mémoire, sans la page, puis vérifiez. C’est exactement le format de la section 3 de l’examen.',
   'Pour vous entraîner encore : refaites le DCF de Jorat avec une croissance de 2 %, puis de 0 %, et regardez de combien la valeur par action bouge. Et recalculez la VS d’Ormonts avec un impôt latent de 25 %. Merci, et à mardi.'],
  cue='Remercier. Laisser la page ouverte : les champs restent modifiables après la séance.', cls='todo')

# ======================================================================== write the deck
# A slide taller than the screen (a 4:3 projector, a small laptop) is shrunk to fit, never below 0.7.
# Screen only: print (the PDF, 1280×720) clears the zoom first.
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

io.open(os.path.join(ROOT, 'seance7-slides.html'), 'w', encoding='utf-8').write(d.html(
    'Séance 7 · Diapositives · FL III',
    'Financial Leadership III, séance 7 — les diapositives : la valeur substantielle, la valeur de rendement, la méthode des praticiens, le DCF, l’EVA, les multiples et le rapport d’évaluation, puis les trois cas à résoudre seul·e. Chaque diapositive indique la section de la page de la séance où se trouve le même texte.').replace('</body>', FIT, 1))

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
<title>Séance 7 · Transcript · FL III</title>
<meta name="description" content="Financial Leadership III, séance 7 — le texte à dire, diapositive par diapositive, pour l’enseignant. Les réponses des cas y figurent.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0B4F58">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📒</text></svg>">
<!-- GENERATED by _build/slides_s7.py together with seance7-slides.html — edit the generator, not this file. -->
<style>%s</style>
</head>
<body>
<div class="wrap">

<div class="head">
  <div class="kick">Financial Leadership III · séance 7 · mardi 1er décembre 2026 · 17h30–21h00 · Zoom</div>
  <h1>Le transcript de la séance 7, diapositive par diapositive</h1>
  <p>Le texte à dire pour chacune des %d diapositives de <a href="seance7-slides.html">seance7-slides.html</a>, avec le corrigé de chaque cas, de chaque contrôle et du quiz. À garder ouvert à côté du deck. Les étudiants ont la page <a href="seance7.html">seance7.html</a> ; la bande en haut de chaque diapositive leur dit où lire le même texte.</p>
</div>

<div class="how">
  <h2>Comment l’utiliser</h2>
  <p><b>Le rythme.</b> Partie 1 de 17h30 à 19h00 : l’exposé 7.1 (diapositives 3 à 17) jusqu’à 18h00 environ, les contrôles 1 et 2 (diapositive 18), puis les cas 1 et 2 seuls jusqu’à 19h00. Pause. Partie 2 de 19h15 à 21h00 : l’exposé 7.4 (diapositives 26 à 32) jusqu’à 19h40, les contrôles 3 et 4 (diapositive 33), le cas 3 jusqu’à 20h20 environ (Ormonts terminé en même temps), le quiz, puis la correction jusqu’à 20h55.</p>
  <p><b>Les cas se font seuls.</b> C’est ce que la classe a demandé le 24 novembre. Vous ne corrigez pas pendant les cas ; vous répondez aux questions individuelles par le chat, une indication à la fois. Les montants sont dans les encadrés jaunes de ce transcript et dans les notes du deck (touche S), jamais sur une diapositive : le PDF des diapositives va aux étudiants.</p>
  <p><b>La correction.</b> Le bouton « Who did this page », en bas à gauche de la page de la séance sur votre appareil, compte pour chaque montant combien d’étudiants l’ont trouvé. Ne reprenez que ce qui a été manqué. La diapositive 36 donne les explications des quatre montants les plus souvent manqués.</p>
</div>

%s

<div class="foot">Séance 7 · <a href="seance7.html">la page</a> · <a href="seance7-slides.html">les diapositives</a> · <a href="files/seance7-slides.pdf">le PDF</a></div>

</div>
</body>
</html>
""" % (CSS_T, N, '\n\n'.join(body))
io.open(os.path.join(ROOT, 'seance7-transcript.html'), 'w', encoding='utf-8').write(html)
print('seance7-slides.html', N, 'slides · seance7-transcript.html', words, 'words')
