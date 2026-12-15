/* Séance 11 · part B — l’évaluation d’entreprise (séance 7) + exercice B (checkB.py). */
module.exports = [
{
  type: 'divider', sec: 'Partie 2 · séance 7',
  title: 'L’évaluation d’entreprise',
  sub: 'Quatre façons de donner une valeur à une entreprise, et comment les présenter dans un rapport · 20 points à l’examen',
  say: `Nous passons à la deuxième partie : l’évaluation d’entreprise, la séance 7. À l’examen, elle vaut 20 points sur 120. C’est la plus petite partie, mais ce sont souvent les points les plus faciles à prendre, parce que les calculs suivent toujours les mêmes formules.

Dans cette partie, je reprends d’abord la question de fond : pourquoi évalue-t-on une entreprise, et pourquoi plusieurs méthodes donnent plusieurs valeurs. Ensuite je reprends les méthodes une par une : la valeur substantielle, la valeur de rendement, la méthode des praticiens, le DCF avec le WACC, puis l’EVA et les multiples. Je termine par le rapport d’évaluation. Et vous aurez un exercice : une imprimerie que vous évaluerez par toutes les méthodes.`
},
{
  type: 'points', sec: 'Séance 7 · Pourquoi évaluer',
  title: 'Une valeur sert une décision, un prix résulte d’une négociation',
  points: [
    ['Pour une décision', 'Acheter ou vendre, fusionner (le rapport d’échange de la séance 3), faire entrer un investisseur, partager une succession, l’impôt sur la fortune.'],
    ['Les méthodes patrimoniales', 'Elles regardent le bilan d’aujourd’hui : les actifs à leur valeur réelle moins les dettes. C’est la valeur substantielle.'],
    ['Les méthodes de rendement', 'Elles regardent l’avenir : ce que l’entreprise rapportera. Valeur de rendement et DCF.'],
    ['Les méthodes de marché', 'Elles regardent ce que d’autres ont payé pour des entreprises comparables : les multiples.'],
    ['Le résultat', 'Une fourchette de valeurs, chaque hypothèse documentée, et la valeur recommandée pour la décision en cause.']
  ],
  say: `Première idée de la séance 7 : une valeur n’est pas une propriété de l’entreprise, comme son chiffre d’affaires. Elle dépend de qui évalue, pour quelle décision, et des hypothèses que l’on pose sur l’avenir.

On évalue une entreprise parce qu’il faut prendre une décision : l’acheter ou la vendre, fusionner avec une autre, et vous avez vu à la séance 3 que le rapport d’échange d’une fusion se calcule à partir des valeurs des deux sociétés, faire entrer un nouvel investisseur, partager une succession, ou calculer l’impôt sur la fortune d’un actionnaire qui détient des actions non cotées.

Le prix, lui, est ce qu’un acheteur et un vendeur finissent par accepter. Il contient la négociation, la rareté, parfois une prime de contrôle, c’est-à-dire un supplément que l’acheteur paie pour obtenir la majorité.

Il existe trois familles de méthodes. Les méthodes patrimoniales regardent le bilan d’aujourd’hui : ce que valent les actifs, moins les dettes. Les méthodes de rendement regardent l’avenir : ce que l’entreprise rapportera. Les méthodes de marché regardent ce que d’autres acheteurs ont payé pour des entreprises comparables. Chaque famille répond à une autre question : c’est pourquoi elles donnent des chiffres différents.

Un évaluateur sérieux livre donc une fourchette de valeurs, documente chaque hypothèse et dit quelle valeur il recommande pour la décision en cause. À l’examen, une question rédigée peut vous demander exactement cela : pourquoi deux méthodes donnent deux valeurs, ou laquelle retenir.`
},
{
  type: 'formula', sec: 'Séance 7 · La valeur substantielle',
  title: 'La valeur substantielle est le capital propre aux valeurs réelles, après impôts latents',
  formula: 'VS = fonds propres comptables + réserves latentes − impôts latents',
  lines: [
    ['Réserve latente', 'Valeur réelle d’un poste moins sa valeur au bilan ; elle peut être négative'],
    ['Impôt latent', 'Réserves latentes × taux d’impôt sur le bénéfice (20 à 25 %)'],
    ['VS de reproduction', 'Ce que coûterait le remplacement des actifs, si l’entreprise continue'],
    ['VS de liquidation', 'La vente forcée, un actif après l’autre : le plancher d’une négociation']
  ],
  example: 'Fonds propres 1’000, stock sous-évalué de 150, machine surévaluée de 50 : réserves latentes 100, impôts latents 20 % = 20, VS = 1’080.',
  say: `La première méthode est la valeur substantielle, que l’on écrit VS. C’est le capital propre de l’entreprise, mais aux valeurs réelles et non aux valeurs comptables.

On part des fonds propres du bilan, puis on ajoute les réserves latentes. Une réserve latente est la différence entre la valeur réelle d’un poste et sa valeur au bilan : un stock que l’on a sous-évalué pour des raisons fiscales, un immeuble amorti depuis trente ans qui vaut bien plus que sa valeur comptable. Une réserve latente peut être négative : une machine au bilan pour 300 qui n’en vaut que 240 réduit la valeur de 60.

Ensuite on retire les impôts latents. Pourquoi ? Parce que le jour où la réserve latente se réalise, par exemple quand on vend l’immeuble, elle devient un bénéfice imposé. L’acheteur hérite de cet impôt futur. On retire donc les réserves latentes multipliées par le taux d’impôt sur le bénéfice de la société, en Suisse entre 20 et 25 % selon le canton.

Regardez l’exemple sur la diapositive. Fonds propres comptables 1’000. Le stock vaut 150 de plus que sa valeur au bilan, la machine vaut 50 de moins : les réserves latentes nettes sont 100. Les impôts latents sont 20 % de 100, soit 20. La valeur substantielle est 1’000 plus 100 moins 20, soit 1’080.

Oublier les impôts latents est l’erreur la plus fréquente à l’examen : elle gonfle la valeur substantielle de 20 % des réserves latentes.

Une dernière distinction. La valeur substantielle de reproduction suppose que l’entreprise continue. La valeur de liquidation suppose que l’on vend tout, en vente forcée : elle est presque toujours plus basse, et c’est le plancher absolu d’une négociation. En dessous, le vendeur a intérêt à liquider.`
},
{
  type: 'formula', sec: 'Séance 7 · La valeur de rendement',
  title: 'La valeur de rendement divise le bénéfice durable corrigé par un taux de capitalisation',
  formula: 'VR = bénéfice durable ÷ taux de capitalisation',
  lines: [
    ['Bénéfice durable', 'Moyenne des trois à cinq derniers bénéfices, corrigés de ce qui ne se reproduira pas'],
    ['Correction', 'Toujours après impôt : écart × (1 − taux d’impôt)'],
    ['Salaire du patron', 'Sous le prix du marché : on le ramène au marché, le bénéfice baisse'],
    ['Taux (méthode des primes)', 'Sans risque + prime de marché + prime d’illiquidité + prime de taille']
  ],
  example: 'Bénéfice durable 200 à 10 % : VR = 2’000. À 9 % : 2’222. À 11 % : 1’818. Un point de taux déplace la valeur d’environ 10 %.',
  say: `La deuxième méthode est la valeur de rendement, VR. Elle traite l’entreprise comme une rente perpétuelle : un bénéfice que l’on recevra chaque année, pour toujours, divisé par le rendement que l’on exige pour le risque pris.

Le numérateur est le bénéfice durable. Ce n’est pas le dernier bénéfice comptable. On prend les bénéfices des trois à cinq derniers exercices et on les corrige de ce qui ne se reproduira pas ou de ce qui n’est pas à son vrai niveau. Exemple typique d’examen : le patron, qui est aussi l’actionnaire, se paie un salaire inférieur au marché. Un acheteur devra payer un directeur au prix du marché : on corrige donc le bénéfice vers le bas. Autre exemple : une charge extraordinaire, un sinistre non assuré, que l’on retire, et le bénéfice monte. Chaque correction se fait après impôt : on multiplie l’écart par un moins le taux d’impôt, puisque le bénéfice est lui-même après impôt. Ensuite on fait la moyenne.

Le dénominateur est le taux de capitalisation. C’est le rendement que les propriétaires exigent : un coût des fonds propres. Pour une PME, on le construit en additionnant des primes. Le taux sans risque, celui des obligations de la Confédération à dix ans. Plus la prime de risque du marché. Plus une prime d’illiquidité, parce que les actions d’une PME ne se vendent pas en un clic. Plus une prime de taille ou de dépendance à une personne.

Et attention : le taux est au dénominateur. Avec un bénéfice durable de 200, à 10 % la valeur est 2’000 ; à 9 %, elle monte à 2’222 ; à 11 %, elle tombe à 1’818. Un point de taux déplace la valeur d’environ 10 %. C’est pourquoi un rapport montre toujours la valeur à plus ou moins un point.`
},
{
  type: 'compare', sec: 'Séance 7 · Le coût des fonds propres',
  title: 'Le même coût des fonds propres se mesure par des primes ou par le CAPM',
  left: { h: 'Par primes (« build-up »)', items: [
    'Sans risque + prime de marché + prime d’illiquidité + prime de taille',
    'La prime de marché entre une fois, comme si l’entreprise était aussi risquée que le marché',
    'Investisseur supposé : un propriétaire de PME, peu diversifié',
    'Utilisé pour la valeur de rendement et la méthode des praticiens'
  ] },
  right: { h: 'Par le CAPM', items: [
    'k(e) = taux sans risque + β × prime de risque du marché',
    'Le bêta mesure le risque de l’entreprise par rapport au marché (β = 1 : autant que le marché)',
    'Investisseur supposé : un portefeuille diversifié et liquide',
    'Utilisé pour le WACC du DCF'
  ] },
  say: `Ce point a posé des questions pendant la séance 7, je le reprends donc clairement. Le taux de capitalisation et le coût des fonds propres du CAPM répondent à la même question : quel rendement les propriétaires exigent-ils ? Ils mesurent le risque de deux façons différentes.

À gauche, la méthode des primes, que l’on appelle aussi « build-up ». On additionne le taux sans risque, la prime de risque du marché, une prime d’illiquidité et une prime de taille. La prime de risque du marché entre une seule fois, comme si l’entreprise était exactement aussi risquée que le marché. Les primes ajoutées mesurent ce qui rend une PME plus risquée qu’une grande société cotée. On l’utilise pour la valeur de rendement et pour la méthode des praticiens.

À droite, le CAPM, le modèle d’évaluation des actifs financiers. Le coût des fonds propres, que l’on note k indice e, est égal au taux sans risque plus bêta fois la prime de risque du marché. Le bêta mesure la sensibilité de l’entreprise au marché. Un bêta de 1 : aussi risquée que le marché. Un bêta de 1,5 : une fois et demie plus sensible. Le CAPM suppose un investisseur diversifié qui peut vendre ses actions en bourse : il n’ajoute donc ni prime d’illiquidité ni prime de taille. On l’utilise pour le WACC du DCF.

La règle pour l’examen : appliquez la méthode dont l’énoncé vous donne les données. Si l’énoncé donne des primes, additionnez-les. Si l’énoncé donne un bêta et aucune prime, le taux est le k e du CAPM. Les deux peuvent donner des taux différents pour la même entreprise, et ce n’est pas une erreur : ce sont deux hypothèses sur l’investisseur.`
},
{
  type: 'formula', sec: 'Séance 7 · La méthode des praticiens',
  title: 'La méthode des praticiens compte deux fois le rendement et une fois la substance',
  formula: 'Valeur = (2 × VR + VS) ÷ 3      Goodwill = valeur − VS',
  lines: [
    ['Pourquoi 2 : 1', 'Une entreprise qui continue vaut par ce qu’elle rapportera ; la substance est un plancher'],
    ['Circulaire 28 CSI', 'La méthode fiscale suisse pour les actions non cotées (impôt sur la fortune)'],
    ['Goodwill', 'Clientèle, savoir-faire, réputation, équipe : ce qui n’est pas au bilan'],
    ['Goodwill négatif', 'VR sous la VS : le bon prix est la substance, la question est « faut-il continuer ? »'],
    ['Autre pondération', 'Holding ou immobilière : substance seule ou 1 : 1 ; société de conseil : rendement ou DCF']
  ],
  example: 'VR 2’000 et VS 1’080 : valeur = (4’000 + 1’080) ÷ 3 = 1’693 ; goodwill = 1’693 − 1’080 = 613.',
  say: `La troisième méthode est la méthode des praticiens, la méthode suisse des PME. On prend deux fois la valeur de rendement, une fois la valeur substantielle, et on divise par trois.

Pourquoi deux fois le rendement ? Parce qu’une entreprise qui continue son activité vaut avant tout par ce qu’elle rapportera. La substance compte une fois, comme un plancher de prudence. C’est aussi la méthode que la circulaire 28 de la Conférence suisse des impôts prescrit pour estimer les actions non cotées dans l’impôt sur la fortune.

Le goodwill est la différence entre la valeur et la valeur substantielle. Il rémunère ce qui n’est pas au bilan : la clientèle, le savoir-faire, la réputation, l’équipe. Reprenons nos exemples : une valeur de rendement de 2’000 et une valeur substantielle de 1’080. La valeur des praticiens est 2 fois 2’000 plus 1’080, soit 5’080, divisé par 3 : 1’693. Le goodwill est 1’693 moins 1’080 : 613.

Si la valeur de rendement est inférieure à la valeur substantielle, le goodwill est négatif. Cela signifie que l’entreprise vaut moins en exploitation que ses actifs pris un par un. Le bon prix est alors la substance, et la vraie question devient : faut-il continuer l’activité ?

Enfin, la pondération deux pour un est elle-même une hypothèse. Pour une société dont les actifs sont la valeur, une holding ou une société immobilière, on prend la substance seule ou un pour un. Pour une entreprise sans actifs importants, une société de conseil ou de logiciels, on prend le rendement seul ou le DCF. À l’examen, une question vous demande parfois de choisir la pondération et de la justifier en une phrase.`
},
{
  type: 'steps', sec: 'Séance 7 · Le DCF',
  title: 'Le DCF actualise les flux de trésorerie disponibles au WACC, puis retire la dette nette',
  steps: [
    ['Le flux disponible', 'FCF = EBIT × (1 − impôt) + amortissements − investissements − hausse du fonds de roulement'],
    ['Le WACC', 'Part des fonds propres × k(e) + part des dettes × k(d) × (1 − impôt)'],
    ['La valeur terminale', 'VT = FCF(n) × (1 + g) ÷ (WACC − g), à la fin de l’année n'],
    ['Actualiser', 'VE = somme des FCF actualisés + VT ÷ (1 + WACC) puissance n'],
    ['Aux actionnaires', 'Fonds propres = VE − dettes financières nettes ; par action = ÷ nombre d’actions']
  ],
  say: `La quatrième méthode est le DCF, l’actualisation des flux de trésorerie. Je la reprends en cinq étapes.

Première étape : le flux de trésorerie disponible, le free cash flow, FCF. C’est l’argent qui reste pour tous les bailleurs de fonds, actionnaires et prêteurs, après l’impôt, les investissements et la hausse du fonds de roulement. On part de l’EBIT, le résultat d’exploitation avant intérêts et impôts, on le multiplie par un moins le taux d’impôt, on ajoute les amortissements, parce qu’ils ne sortent pas de la caisse, et on retire les investissements et la hausse du besoin en fonds de roulement.

Deuxième étape : le WACC, le coût moyen pondéré du capital. Comme les flux reviennent aux actionnaires et aux prêteurs, on les actualise à la moyenne de ce que les uns et les autres exigent, pondérée par la structure de financement. Le coût de la dette entre après impôt, parce que les intérêts sont déductibles.

Troisième étape : la valeur terminale, pour les années après le plan. On prend le flux de l’année qui suit la dernière année du plan, donc le flux de l’année n multiplié par un plus g, la croissance perpétuelle, et on le divise par WACC moins g. Elle pèse souvent 70 à 85 % de la valeur totale.

Quatrième étape : on actualise chaque flux et la valeur terminale. Attention, la valeur terminale se trouve à la fin de l’année n : il faut l’actualiser sur n années.

Cinquième étape : le résultat est la valeur de l’entreprise, dettes comprises. Pour les actionnaires, on retire les dettes financières nettes, c’est-à-dire les dettes qui portent intérêt moins les liquidités excédentaires. On ne retire pas les fournisseurs : ils sont déjà dans le fonds de roulement.

Un cas fréquent à l’examen : l’énoncé donne directement le flux de l’année prochaine et une croissance constante. Alors la valeur de l’entreprise est simplement ce flux divisé par WACC moins g, sans plan et sans multiplier encore par un plus g.`
},
{
  type: 'table', sec: 'Séance 7 · Les multiples',
  title: 'Chaque multiple donne soit la valeur de l’entreprise, soit celle des fonds propres',
  head: ['Multiple', 'S’applique à', 'Donne', 'Ensuite'],
  rows: [
    ['VE / EBITDA', 'l’EBITDA', 'la valeur de l’entreprise', 'retirer la dette financière nette'],
    ['VE / EBIT', 'l’EBIT', 'la valeur de l’entreprise', 'retirer la dette financière nette'],
    ['PER (cours ÷ bénéfice)', 'le bénéfice net', 'la valeur des fonds propres', 'rien à retirer'],
    ['Cours ÷ fonds propres', 'les fonds propres comptables', 'la valeur des fonds propres', 'rien à retirer']
  ],
  note: 'Exemple : EBITDA 500, multiple 6, dette financière nette 900 → VE 3’000, fonds propres 2’100. Un PER de 10 sur un bénéfice de 250 → fonds propres 2’500.',
  say: `Les méthodes de marché utilisent des multiples : ce que le marché paie pour des entreprises comparables, exprimé en nombre de fois une grandeur de l’entreprise.

Le point qui coûte des points à l’examen est le suivant : chaque multiple s’applique à une grandeur précise, et il donne soit la valeur de l’entreprise, dettes comprises, soit directement la valeur des fonds propres.

Le multiple VE sur EBITDA s’applique à l’EBITDA, le résultat avant intérêts, impôts et amortissements. Il donne la valeur de l’entreprise. Il faut donc ensuite retirer la dette financière nette pour obtenir la valeur des fonds propres. Même chose pour le multiple VE sur EBIT.

Le PER, le rapport entre le cours et le bénéfice, s’applique au bénéfice net, qui est déjà après les intérêts. Il donne directement la valeur des fonds propres : il n’y a rien à retirer. Même chose pour le rapport entre le cours et les fonds propres comptables.

Regardez l’exemple sous le tableau. Un EBITDA de 500 avec un multiple de 6 donne une valeur d’entreprise de 3’000. Avec une dette financière nette de 900, les fonds propres valent 2’100. Un PER de 10 appliqué à un bénéfice net de 250 donne directement 2’500 de fonds propres.

Deux remarques. Un multiple dépend du choix des entreprises comparables et du moment : les multiples montent avec la conjoncture. Et un multiple de transaction contient souvent une prime de contrôle, alors qu’un multiple boursier contient une liquidité que la PME n’a pas. Enfin, un test simple d’une offre consiste à la lire à l’envers : calculer le multiple qu’elle implique et le goodwill qu’elle paie.`
},
{
  type: 'formula', sec: 'Séance 7 · L’EVA et le rapport',
  title: 'L’EVA mesure la valeur créée au-delà du coût du capital ; le rapport livre une fourchette',
  formula: 'EVA = NOPAT − WACC × capital investi',
  lines: [
    ['NOPAT', 'EBIT × (1 − taux d’impôt) : ce que l’exploitation rapporte après impôt'],
    ['Capital investi', 'Fonds propres + dettes financières = total du bilan − dettes d’exploitation'],
    ['MVA', 'La somme des EVA futures actualisées ; c’est le goodwill d’une évaluation par les flux'],
    ['Le rapport', 'Mandat, bases, méthodes, hypothèses, résultats et sensibilité, fourchette et réserves']
  ],
  example: 'NOPAT 352, capital investi 2’570 : à un WACC de 10 %, EVA = +95 ; à 14 %, EVA = −8, bien que l’entreprise soit bénéficiaire.',
  say: `Deux derniers outils de la séance 7.

L’EVA, la valeur économique ajoutée. Une entreprise crée de la valeur quand elle rapporte plus que ce que ses bailleurs de fonds exigent. Le NOPAT est le résultat d’exploitation après impôt : l’EBIT multiplié par un moins le taux d’impôt. Le capital investi est ce que les financeurs ont mis à disposition : les fonds propres plus les dettes financières, autrement dit le total du bilan moins les dettes d’exploitation, qui ne coûtent pas d’intérêt. L’EVA est le NOPAT moins le WACC multiplié par le capital investi.

Le piège : un bénéfice positif n’est pas une EVA positive. Dans l’exemple de la séance 7, une entreprise gagne 352 avec 2’570 de capital investi. À un WACC de 10 %, la charge du capital est 257 et l’EVA est de plus 95. À un WACC de 14 %, la charge est 360 et l’EVA est de moins 8 : l’entreprise détruit de la valeur, alors qu’elle est bénéficiaire. La somme des EVA futures actualisées s’appelle la MVA : c’est la même idée que le goodwill.

Enfin, le rapport d’évaluation. Sa structure est fixe : le mandat, c’est-à-dire qui demande, pour quelle décision et à quelle date ; les bases utilisées ; les méthodes retenues et pourquoi ; les hypothèses chiffrées ; les résultats par méthode et leur sensibilité ; et la fourchette avec la valeur recommandée et les réserves.

Ce qu’un rapport ne fait jamais : prendre la moyenne des méthodes, parce qu’elle mélange des hypothèses différentes ; retenir la valeur la plus haute parce que le client vend ; cacher le poids de la valeur terminale ; oublier les impôts latents ; présenter un seul chiffre. Une question rédigée de l’examen vous demande souvent de repérer une de ces erreurs.`
},
{
  type: 'exercise', sec: 'Exercice B · à vous',
  title: 'Évaluez l’Imprimerie du Nozon SA par les quatre méthodes du cours',
  intro: 'Montants en KCHF. 1’000 actions. Taux d’impôt sur le bénéfice 20 %. Faites les six calculs dans l’ordre, sur papier.',
  data: { head: ['Donnée', 'Montant'], rows: [
    ['Fonds propres comptables · réserves latentes', '1’900 · 500'],
    ['Bénéfices nets des trois derniers exercices', '260 · 300 · 340'],
    ['Salaire du directeur sous le marché, par an', '50, avant impôt'],
    ['Primes : sans risque, marché, illiq., taille', '1,5 · 6,5 · 1,5 · 0,5 %'],
    ['β · coût de la dette avant impôt', '1,0 · 5 %'],
    ['Fonds propres / dettes (structure cible)', '80 % / 20 %'],
    ['FCF de l’an prochain · croissance g', '210 · 1,2 %'],
    ['Dette nette · EBIT · capital investi', '600 · 400 · 3’000']
  ] },
  tasks: [
    '1. La valeur substantielle, après impôts latents',
    '2. Le bénéfice durable corrigé, puis la valeur de rendement au taux des primes',
    '3. La valeur des praticiens et le goodwill',
    '4. Le k(e) du CAPM et le WACC',
    '5. La valeur de l’entreprise par le DCF, les fonds propres et la valeur par action',
    '6. L’EVA de l’an prochain, au WACC du point 4'
  ],
  say: `Voici l’exercice B. Vous évaluez l’Imprimerie du Nozon SA, une entreprise que vous ne connaissez pas, par les quatre méthodes du cours. Les montants sont en milliers de francs. Il y a 1’000 actions, et le taux d’impôt sur le bénéfice est de 20 %.

Les données sont dans le tableau. Les fonds propres comptables sont de 1’900. Il y a 500 de réserves latentes, dans l’immeuble et dans le stock. Les bénéfices nets des trois derniers exercices sont 260, 300 et 340. Le directeur, qui est aussi l’actionnaire, se paie 50 de moins par an que le prix du marché, avant impôt. Pour le taux de capitalisation, vous avez quatre primes : 1,5 % de taux sans risque, 6,5 % de prime de marché, 1,5 % de prime d’illiquidité, 0,5 % de prime de taille. Pour le DCF, le bêta est de 1, le coût de la dette est de 5 % avant impôt, et la structure cible est de 80 % de fonds propres et 20 % de dettes. Le flux disponible de l’an prochain est de 210, la croissance perpétuelle de 1,2 %, la dette financière nette de 600. Pour l’EVA, l’EBIT est de 400 et le capital investi de 3’000.

Faites les six calculs dans l’ordre. Écrivez chaque formule avant le chiffre : à l’examen, une formule juste avec une faute de calcul rapporte encore des points.

Mettez maintenant la vidéo en pause. Reprenez-la quand vous avez vos six réponses.`,
  cue: 'Laisser la diapositive affichée quelques secondes après la dernière phrase, pour que la vidéo s’arrête sur elle.'
},
{
  type: 'table', sec: 'Exercice B · correction',
  title: 'Imprimerie du Nozon : valeur substantielle 2’300, de rendement 2’600, des praticiens 2’500',
  head: ['Calcul', 'Détail', 'Résultat'],
  rows: [
    ['1. Impôts latents', '500 × 20 %', '100'],
    ['   Valeur substantielle', '1’900 + 500 − 100', '2’300'],
    ['2. Correction du salaire', '50 × (1 − 20 %), à retirer', '40'],
    ['   Bénéfice durable', '(260 + 300 + 340) ÷ 3 − 40', '260'],
    ['   Taux · valeur de rendement', '1,5 + 6,5 + 1,5 + 0,5 = 10 % · 260 ÷ 10 %', '2’600'],
    ['3. Praticiens', '(2 × 2’600 + 2’300) ÷ 3', '2’500'],
    ['   Goodwill', '2’500 − 2’300', '200']
  ],
  note: 'Sensibilité : à 9 %, la valeur de rendement est 2’889 ; à 11 %, 2’364.',
  say: `Voici la correction des trois premiers calculs.

Premier calcul : la valeur substantielle. Les impôts latents sont 20 % des 500 de réserves latentes, soit 100. La valeur substantielle est 1’900 plus 500 moins 100 : 2’300. Si vous avez trouvé 2’400, vous avez oublié les impôts latents : c’est l’erreur la plus fréquente.

Deuxième calcul : le bénéfice durable. La moyenne des trois bénéfices est 260 plus 300 plus 340, soit 900, divisé par 3 : 300. Le directeur est payé 50 de moins que le marché. Un acheteur devra payer un directeur au prix du marché : le bénéfice baisse. La correction se fait après impôt : 50 fois 0,8, soit 40. Le bénéfice durable est 300 moins 40 : 260. Si vous avez retiré 50, vous avez oublié l’impôt ; si vous avez ajouté, vous avez pris le mauvais sens.

Le taux de capitalisation est la somme des primes : 1,5 plus 6,5 plus 1,5 plus 0,5, soit 10 %. La valeur de rendement est 260 divisé par 10 %, soit 2’600. Pour la sensibilité : à 9 %, elle serait de 2’889, à 11 % de 2’364.

Troisième calcul : la méthode des praticiens. Deux fois 2’600, soit 5’200, plus 2’300, soit 7’500, divisé par 3 : 2’500. Le goodwill est 2’500 moins 2’300 : 200. Il est positif : l’entreprise vaut un peu plus en exploitation que ses actifs.`
},
{
  type: 'table', sec: 'Exercice B · correction',
  title: 'Imprimerie du Nozon : WACC 7,2 %, fonds propres DCF 2’900, soit 2’900 francs par action',
  head: ['Calcul', 'Détail', 'Résultat'],
  rows: [
    ['4. k(e) par le CAPM', '1,5 % + 1,0 × 6,5 %', '8 %'],
    ['   WACC', '80 % × 8 % + 20 % × 5 % × (1 − 20 %)', '7,2 %'],
    ['5. Valeur de l’entreprise', '210 ÷ (7,2 % − 1,2 %)', '3’500'],
    ['   Fonds propres', '3’500 − 600', '2’900'],
    ['   Par action', '2’900’000 CHF ÷ 1’000 actions', '2’900 CHF'],
    ['6. NOPAT', '400 × (1 − 20 %)', '320'],
    ['   EVA', '320 − 7,2 % × 3’000', '104']
  ],
  note: 'Le k(e) du CAPM (8 %) est plus bas que le taux des primes (10 %) : le bêta de 1 n’ajoute ni illiquidité ni taille.',
  say: `Voici la suite de la correction.

Quatrième calcul : le coût des fonds propres par le CAPM. Le taux sans risque de 1,5 % plus le bêta de 1 fois la prime de marché de 6,5 % : 8 %. Remarquez qu’il est plus bas que le taux de 10 % obtenu par les primes. Ce n’est pas une erreur : avec un bêta de 1, le CAPM juge l’entreprise aussi risquée que le marché et il n’ajoute ni prime d’illiquidité ni prime de taille. Les deux points d’écart sont exactement ces deux primes.

Le WACC : 80 % fois 8 %, soit 6,4 %, plus 20 % fois 5 % fois 0,8, soit 0,8 %. Le WACC est de 7,2 %. Si vous avez trouvé 7,4 %, vous avez oublié de prendre le coût de la dette après impôt.

Cinquième calcul : la valeur de l’entreprise. L’énoncé donne le flux de l’an prochain et une croissance constante : la valeur est ce flux divisé par WACC moins g. 210 divisé par 7,2 % moins 1,2 %, c’est-à-dire 210 divisé par 6 % : 3’500. On ne multiplie pas encore par un plus g, puisque le flux est déjà celui de l’an prochain. Les fonds propres valent 3’500 moins la dette financière nette de 600 : 2’900, soit 2’900’000 francs, et 2’900 francs par action.

Sixième calcul : l’EVA. Le NOPAT est 400 fois 0,8 : 320. La charge du capital est 7,2 % de 3’000 : 216. L’EVA est 320 moins 216 : 104. L’entreprise crée de la valeur.

Dernière remarque : le DCF donne 2’900 et les praticiens 2’500. Un rapport ne ferait pas la moyenne : il présenterait la fourchette et dirait pourquoi les deux méthodes diffèrent, ici surtout parce que les taux ne sont pas les mêmes.`
},
{
  type: 'pause', sec: 'Pause',
  title: 'Deuxième pause avant les comptes consolidés',
  sub: 'Reprenez la vidéo quand vous êtes prêts. La dernière partie porte sur les comptes consolidés : 50 points à l’examen.',
  say: `Nous avons terminé l’évaluation d’entreprise. Avant la dernière partie, qui est la plus longue et qui vaut 50 points à l’examen, faites une vraie pause. Levez-vous, buvez quelque chose, et reprenez la vidéo quand vous êtes prêts.`
}
];
