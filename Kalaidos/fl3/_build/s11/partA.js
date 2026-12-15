/* Séance 11 · part A — les cas particuliers, séances 1 à 6, and exercise A (figures in checkA.py). */
module.exports = [
{
  type: 'divider', sec: 'Partie 1 · séances 1 à 6',
  title: 'Les cas particuliers : de la fondation à la liquidation d’une société',
  sub: 'Séances 1 à 6 · la moitié des points de l’examen · un exercice à la fin',
  say: `Nous commençons par la première partie du cours : les cas particuliers de la vie d’une société. C’est le nom que le manuel donne aux opérations qui ne reviennent pas chaque année : on fonde une société une fois, on la transforme une fois, on la fusionne, on la scinde, on l’assainit quand elle va mal, et on la liquide à la fin.

Cette partie compte beaucoup à l’examen : cinquante points sur cent vingt, soit plus de deux cinquièmes de la note écrite. Les questions sont presque toujours de trois sortes. D’abord des écritures comptables : quel compte au débit, quel compte au crédit, quel montant. Ensuite des calculs : une valeur intrinsèque, un rapport d’échange, un agio, un seuil de perte de capital, un excédent de liquidation. Enfin des questions de droit : quel article, quelle majorité, quel délai, à quel moment l’opération produit ses effets.

Je vais suivre l’ordre des séances. Pour chaque thème, je vous donne la règle, l’article, l’écriture type et un petit exemple chiffré. À la fin de cette partie, vous ferez un exercice qui combine une fusion et un test de perte de capital, avec une entreprise nouvelle. Gardez vos documents à portée de main.`,
  cue: 'Diapositive de séparation : marquer un temps avant de commencer.'
},
{
  type: 'compare', sec: 'Séance 1 · Fondation',
  title: 'La SA et la Sàrl n’ont pas le même capital minimum ni les mêmes règles de libération',
  left: { h: 'Société anonyme (SA)', items: [
    'Capital-actions minimum : **100’000 CHF** (art. 621 CO).',
    'Libération : au moins **20 %** de chaque action et au moins **50’000 CHF** en tout (art. 632 CO).',
    'Le solde non libéré reste une créance de la société sur l’actionnaire.',
    'La société acquiert la personnalité juridique à l’inscription au registre du commerce (art. 643 CO).'
  ] },
  right: { h: 'Société à responsabilité limitée (Sàrl)', items: [
    'Capital social minimum : **20’000 CHF** (art. 773 CO).',
    'Libération : chaque part sociale est **entièrement libérée** dès la fondation (art. 777c CO).',
    'Les associés sont inscrits au registre du commerce avec leurs parts.',
    'Même règle : la Sàrl existe dès son inscription au registre du commerce.'
  ] },
  say: `Commençons par la fondation, le thème de la séance 1. Deux formes de société de capitaux reviennent dans le cours : la société anonyme, la SA, et la société à responsabilité limitée, la Sàrl.

Première différence : le capital minimum. Une SA doit avoir un capital-actions d’au moins 100’000 francs, selon l’article 621 du Code des obligations. Une Sàrl se contente de 20’000 francs de capital social, article 773.

Deuxième différence, et c’est celle qui fait les écritures : la libération. Libérer une action, c’est verser à la société l’argent ou l’apport promis. Dans une SA, il suffit de libérer au moins 20 % de chaque action, et au moins 50’000 francs en tout, selon l’article 632. Prenons un capital de 200’000 francs : 20 % feraient 40’000 francs, mais le minimum absolu est de 50’000 francs, donc il faut verser au moins 50’000 francs. Le solde non libéré reste au bilan comme une créance de la société sur les actionnaires. Dans une Sàrl, au contraire, chaque part sociale doit être entièrement libérée dès la fondation, article 777c. Il n’y a donc jamais de capital non libéré dans une Sàrl.

Troisième point, commun aux deux : la société n’existe comme personne juridique qu’à partir de son inscription au registre du commerce, article 643 pour la SA. Avant l’inscription, ce sont les fondateurs qui s’engagent personnellement.`
},
{
  type: 'entries', sec: 'Séance 1 · Fondation',
  title: 'Fonder une SA de 200’000 CHF avec un apport en nature et une libération partielle',
  rows: [
    ['Actionnaires', 'Capital-actions', '200’000', 'Souscription de 200 actions de 1’000 CHF'],
    ['Machines', 'Actionnaires', '60’000', 'Apport en nature d’une machine'],
    ['Banque', 'Actionnaires', '90’000', 'Versement en espèces sur le compte de consignation'],
    ['Capital-actions non libéré', 'Actionnaires', '50’000', 'Solde que les actionnaires n’ont pas encore versé'],
    ['Frais de fondation', 'Banque', '6’000', 'Notaire, registre du commerce : une charge']
  ],
  note: 'Exemple de la diapositive. Libéré : 60’000 + 90’000 = 150’000 CHF, soit 75 % du capital, plus que 20 % et plus que 50’000 CHF.',
  say: `Voici les écritures types d’une fondation, sur un petit exemple inventé pour la diapositive. Une SA est fondée avec 200 actions de 1’000 francs, donc un capital-actions de 200’000 francs.

Première écriture : la souscription. Les actionnaires promettent de payer. On débite le compte Actionnaires, qui est une créance sur les souscripteurs, et on crédite le Capital-actions pour 200’000 francs.

Deuxième écriture : un actionnaire apporte une machine au lieu d’argent. C’est un apport en nature. On débite Machines et on crédite Actionnaires pour 60’000 francs. Troisième écriture : les autres versent 90’000 francs en espèces sur un compte bancaire bloqué, le compte de consignation. On débite Banque, on crédite Actionnaires.

Il reste 50’000 francs que personne n’a encore versés. On les sort du compte Actionnaires pour les passer au compte Capital-actions non libéré. Ce compte figure à l’actif ; c’est un montant que la société pourra appeler plus tard. Contrôlons la règle de l’article 632 : 150’000 francs sont libérés, soit 75 % du capital. C’est plus que 20 %, et plus que 50’000 francs. La fondation est valable.

Dernière écriture : les frais de fondation, le notaire et le registre du commerce, 6’000 francs. Ce sont des charges de l’exercice. On ne les active pas au bilan. C’est un point qui revient souvent à l’examen.`,
  cue: 'Montrer la ligne 4 : le compte Capital-actions non libéré est un actif.'
},
{
  type: 'points', sec: 'Séance 1 · Fondation',
  title: 'L’apport en nature, l’agio et la société en nom collectif : trois règles à connaître',
  points: [
    ['Apport en nature', 'Prévu dans les statuts, décrit dans un rapport de fondation (art. 635 CO), vérifié par un réviseur agréé (art. 635a CO).'],
    ['Responsabilité', 'Les fondateurs répondent d’un apport surévalué (art. 753 CO) ; le réviseur répond de son attestation (art. 755 CO).'],
    ['Dette reprise', 'Si la société reprend une hypothèque sur l’immeuble apporté, l’apport net = valeur de l’immeuble − dette reprise.'],
    ['Agio', 'Une action émise au-dessus du nominal : la différence va à la réserve légale issue du capital (art. 671 CO).'],
    ['Société en nom collectif', 'Pas de capital minimum (art. 552 ss CO) ; un compte capital et un compte privé par associé.']
  ],
  say: `Trois compléments sur la fondation.

D’abord l’apport en nature. Quand un fondateur apporte une machine, un immeuble ou une entreprise au lieu d’argent, le risque est qu’il surévalue ce qu’il apporte. La loi exige donc trois choses : l’apport est prévu dans les statuts ; les fondateurs le décrivent et le justifient dans un rapport de fondation, article 635 ; et un réviseur agréé atteste que ce rapport est complet et exact, article 635a. Si l’apport est surévalué, les fondateurs en répondent personnellement envers la société et les créanciers, article 753, et le réviseur répond de son attestation, article 755.

Deuxième cas fréquent : l’immeuble apporté porte une hypothèque que la société reprend. Exemple : un immeuble de 420’000 francs, une hypothèque de 170’000 francs reprise par la société. L’apport net, celui qui libère les actions, est de 250’000 francs, et non de 420’000.

Troisième règle : l’agio. Si une action de 1’000 francs est émise à 1’300 francs, la société reçoit 300 francs de plus que le nominal. Pour 100 actions, cela fait 30’000 francs. Ce surplus ne va pas au capital-actions : il va à la réserve légale issue du capital, article 671.

Enfin, la société en nom collectif, une société de personnes : pas de capital minimum. Chaque associé a son compte capital, pour son apport, et son compte privé, pour ses prélèvements et sa part de bénéfice.`
},
{
  type: 'points', sec: 'Séance 2 · Transformation',
  title: 'Une transformation change la forme juridique sans liquider la société',
  points: [
    ['Définition', 'Même société, même patrimoine, autre forme : pas de liquidation, pas de transfert des actifs (art. 53 LFus).'],
    ['Formes possibles', 'L’art. 54 LFus énumère les passages permis, par exemple Sàrl → SA ou SNC → SA.'],
    ['Entreprise individuelle', 'Elle ne peut pas être transformée : elle n’est pas une société. On fonde une SA par apport en nature.'],
    ['Autre voie', 'L’entrepreneur peut aussi transférer son patrimoine à une SA par un transfert de patrimoine (art. 69 LFus).'],
    ['Sàrl → SA', 'Le capital doit atteindre 100’000 CHF : on convertit des réserves en capital (art. 652d CO).']
  ],
  say: `Passons à la séance 2 : la transformation. Une transformation, au sens de la loi sur la fusion, la LFus, c’est un changement de forme juridique. La société reste la même personne : même patrimoine, mêmes contrats, mêmes dettes. Elle change seulement d’habit. Il n’y a ni liquidation ni transfert d’actifs, article 53 LFus.

L’article 54 donne la liste des passages permis. Une Sàrl peut devenir une SA, une société en nom collectif peut devenir une SA ou une Sàrl, et ainsi de suite.

Attention au piège classique : l’entreprise individuelle. Elle ne figure pas dans l’article 54, parce qu’elle n’est pas une société : c’est une personne qui exerce une activité commerciale. On ne peut donc pas la transformer. Pour passer d’une entreprise individuelle à une SA, il y a deux chemins. Le premier : fonder une SA nouvelle, et l’entrepreneur y apporte son entreprise comme apport en nature, avec rapport de fondation et attestation du réviseur. Le second : fonder la SA et lui transférer le patrimoine de l’entreprise par un transfert de patrimoine, article 69 LFus. Dans les deux cas, on parle couramment de transformation, mais juridiquement ce n’en est pas une.

Dernier point : quand une Sàrl devient une SA, le capital doit passer de 20’000 francs au moins à 100’000 francs au moins. On peut le faire avec de l’argent frais, ou en convertissant des réserves en capital, article 652d du Code des obligations.`
},
{
  type: 'entries', sec: 'Séance 2 · Transformation',
  title: 'Une Sàrl de 20’000 CHF devient une SA de 100’000 CHF par conversion de réserves',
  rows: [
    ['Capital social', 'Capital-actions', '20’000', 'Les parts sociales deviennent des actions'],
    ['Réserves facultatives', 'Capital-actions', '80’000', 'Conversion de réserves en capital (art. 652d CO)']
  ],
  note: 'Bilan de la Sàrl : capital social 20’000, réserve légale issue du bénéfice 10’000, réserves facultatives 80’000. Après : capital-actions 100’000.',
  say: `Voici l’écriture d’une transformation de Sàrl en SA, avec les chiffres de Charpente Muller Sàrl de la séance 2. La Sàrl a un capital social de 20’000 francs, une réserve légale issue du bénéfice de 10’000 francs et des réserves facultatives de 80’000 francs.

Pour devenir une SA, il faut un capital-actions d’au moins 100’000 francs. Il manque 80’000 francs. La société peut les trouver dans ses propres réserves : elle convertit les réserves facultatives en capital-actions, ce que permet l’article 652d. Aucun argent ne circule.

Première écriture : le capital social de la Sàrl change simplement de nom. On débite Capital social, on crédite Capital-actions, 20’000 francs. Deuxième écriture : la conversion. On débite Réserves facultatives, on crédite Capital-actions, 80’000 francs. Le capital-actions atteint 100’000 francs. La réserve légale issue du bénéfice, 10’000 francs, ne bouge pas.

Remarquez ce qui ne change pas : les actifs et les dettes. Une transformation ne réévalue rien. La réserve latente sur le stock, 14’000 francs dans le cas Muller, reste latente : on n’y touche pas, puisque la société ne fait que changer de forme.

Un point de fiscalité de la séance 2 : si la Sàrl distribue d’abord une partie de ses réserves en dividende, ce dividende est soumis à l’impôt anticipé de 35 %. Sur un dividende de 18’000 francs, la société retient 6’300 francs, les verse à l’Administration fédérale des contributions, et les associés reçoivent 11’700 francs.`
},
{
  type: 'table', sec: 'Séance 2 · Transformation',
  title: 'Le bilan de transformation reprend chaque poste à sa valeur économique',
  head: ['Poste', 'Comptable', 'Transformation', 'Effet sur les fonds propres'],
  rows: [
    ['Capital propre de l’entreprise', '300’000', '', 'point de départ'],
    ['Stock (réserve fiscale d’un tiers)', '90’000', '135’000', '+ 45’000'],
    ['Ducroire forfaitaire → risque réel', '6’000', '2’000', '+ 4’000'],
    ['Machines à la valeur économique', '80’000', '110’000', '+ 30’000'],
    ['Goodwill reconnu', '0', '50’000', '+ 50’000'],
    ['Voiture reprise par l’entrepreneur', '20’000', '0', '− 20’000'],
    ['Capital propre de transformation', '', '', '409’000']
  ],
  note: 'Exemple de la diapositive, en CHF. Le stock est porté à 3/2 de sa valeur comptable : la réserve fiscale d’un tiers est dissoute.',
  say: `L’exercice typique de la séance 2, c’est le bilan de transformation d’une entreprise individuelle en SA. L’idée : la SA reprend l’entreprise. Il faut donc établir ce que l’entreprise vaut vraiment, poste par poste, et non ce que disent ses livres. Je prends un exemple inventé pour la diapositive.

On part du capital propre comptable : 300’000 francs.

Le stock figure à 90’000 francs. En Suisse, le fisc admet qu’on inscrive le stock un tiers sous sa valeur ; c’est la réserve fiscale d’un tiers. La valeur comptable représente donc deux tiers de la valeur réelle. On remonte à la valeur réelle en multipliant par trois demis : 90’000 fois 1,5 égale 135’000. Les fonds propres augmentent de 45’000.

Le ducroire, la correction de valeur sur débiteurs, était forfaitaire : 6’000 francs. Le risque réel n’est que de 2’000 francs. On ramène le ducroire à 2’000, ce qui ajoute 4’000.

Les machines valent économiquement 110’000 francs, pas 80’000 : plus 30’000. Si les parties conviennent d’un goodwill, la valeur de la clientèle et du nom, il entre au bilan : ici 50’000 francs.

Enfin, l’entrepreneur garde sa voiture pour lui : elle ne passe pas dans la SA. Moins 20’000.

Total : 409’000 francs. C’est le capital propre de transformation. Retenez la forme du tableau : à l’examen, chaque ligne est une question, et la somme est la dernière.`
},
{
  type: 'formula', sec: 'Séance 2 · Transformation',
  title: 'Le capital propre de transformation se calcule en cinq termes',
  formula: 'CPT = CP + RL dissoutes + goodwill − prélèvements − actifs privés',
  lines: [
    ['CP', 'capital propre comptable de l’entreprise individuelle'],
    ['RL dissoutes', 'réserves latentes rendues visibles (stock, ducroire, machines)'],
    ['goodwill', 'seulement s’il est reconnu par les parties'],
    ['prélèvements', 'argent que l’entrepreneur retire avant la reprise'],
    ['actifs privés', 'biens qui passent dans sa fortune privée']
  ],
  example: '300’000 + 79’000 + 50’000 − 0 − 20’000 = 409’000 CHF → par exemple 400 actions de 1’000 et 9’000 de réserve légale issue du capital.',
  say: `Voici la même chose en une formule. Le capital propre de transformation est égal au capital propre comptable, plus les réserves latentes dissoutes, plus le goodwill reconnu, moins les prélèvements privés, moins les actifs qui passent dans la fortune privée de l’entrepreneur.

Dans notre exemple : 300’000, plus 79’000 de réserves latentes, c’est-à-dire 45’000 sur le stock, 4’000 sur le ducroire et 30’000 sur les machines, plus 50’000 de goodwill, moins 20’000 pour la voiture. Total 409’000 francs. Dans le cours, Carrosserie Berney passait de 483’000 francs à 629’000 francs par le même calcul.

Que fait-on de ces 409’000 francs ? Ils libèrent les actions de la nouvelle SA. Par exemple 400 actions de 1’000 francs, soit 400’000 francs de capital-actions, et les 9’000 francs restants vont à la réserve légale issue du capital, comme un agio.

Reste la question fiscale, qui revient souvent en question rédigée. Le passage d’une entreprise individuelle à une SA peut se faire sans impôt, si l’entrepreneur reprend les valeurs comptables et ne vend pas ses actions pendant cinq ans : c’est le délai de blocage de l’article 19 de la loi sur l’impôt fédéral direct. En revanche, les réserves latentes qu’il rend visibles, comme ici, sont en principe imposables chez lui comme revenu de son activité. Le choix des valeurs a donc un prix fiscal : une valeur plus élevée donne plus de capital, mais aussi plus d’impôt.`
},
{
  type: 'steps', sec: 'Séance 3 · Fusion',
  title: 'Une fusion suit six étapes et produit ses effets à l’inscription au registre du commerce',
  steps: [
    ['Bilan de fusion', 'Chaque société établit un bilan de six mois au plus (art. 11 LFus).'],
    ['Contrat de fusion', 'Les conseils d’administration le concluent par écrit (art. 12–13 LFus).'],
    ['Rapport et vérification', 'Un rapport expliqué (art. 14) et vérifié par un expert (art. 15), sauf renonciation des PME.'],
    ['Consultation', 'Les actionnaires consultent les documents pendant 30 jours (art. 16 LFus).'],
    ['Assemblée générale', 'Deux tiers des voix et la majorité du nominal (art. 18 LFus), en acte authentique (art. 20).'],
    ['Registre du commerce', 'La fusion produit ses effets à l’inscription (art. 21–22 LFus).']
  ],
  say: `Séance 3 : la fusion. Une fusion réunit deux sociétés en une seule. Dans la fusion par absorption, l’une reprend l’autre, qui disparaît, article 3 alinéa 1 lettre a. Dans la fusion par combinaison, les deux disparaissent dans une société nouvelle, lettre b. Dans les deux cas, la société qui reste reprend tout le patrimoine de l’autre en un seul acte : c’est la succession universelle. Il n’y a pas de liquidation.

La procédure compte six étapes. Un : chaque société établit un bilan de fusion, qui ne doit pas dater de plus de six mois, article 11. Deux : les conseils d’administration concluent un contrat de fusion écrit, articles 12 et 13. Trois : ils rédigent un rapport qui explique la fusion et le rapport d’échange, article 14, et un expert-réviseur le vérifie, article 15. Les petites et moyennes entreprises peuvent renoncer au rapport et à la vérification si tous les actionnaires sont d’accord. Une PME, au sens de l’article 2, est une société qui ne dépasse pas deux de ces trois seuils : 20 millions de total du bilan, 40 millions de chiffre d’affaires, 250 emplois. Quatre : les actionnaires peuvent consulter les documents pendant 30 jours, article 16. Cinq : l’assemblée générale décide, avec deux tiers des voix représentées et la majorité absolue du nominal, article 18, en acte authentique, article 20. Six : l’inscription au registre du commerce.

Le piège : la fusion produit ses effets à l’inscription au registre, pas au jour de l’assemblée. Et les créanciers demandent des sûretés dans les trois mois qui suivent cette inscription, article 25 : après la fusion, pas avant.`
},
{
  type: 'formula', sec: 'Séance 3 · Fusion',
  title: 'Le rapport d’échange compare la valeur intrinsèque d’une action de chaque société',
  formula: 'Rapport = VI d’une action absorbée ÷ VI d’une action absorbante',
  lines: [
    ['VI', 'valeur intrinsèque : capital + réserves ± pertes + réserves latentes'],
    ['VI par action', 'VI de la société ÷ nombre d’actions'],
    ['Actions nouvelles', 'actions échangées × rapport d’échange'],
    ['Agio de fusion', 'actif net repris − augmentation nominale − soulte']
  ],
  example: '600 ÷ 400 = 1,5 : trois actions nouvelles pour deux anciennes. 1’000 actions → 1’500 actions de 100 = 150’000 ; actif net 600’000 → agio 450’000.',
  say: `Le cœur chiffré de la fusion, c’est le rapport d’échange : combien d’actions de la société absorbante reçoit l’actionnaire de la société absorbée pour chacune de ses actions.

Première étape : la valeur intrinsèque de chaque société. C’est la valeur de sa substance : le capital, plus les réserves, moins les pertes reportées, plus les réserves latentes, c’est-à-dire la différence entre la valeur réelle des actifs et leur valeur comptable. On divise par le nombre d’actions pour avoir la valeur intrinsèque d’une action.

Deuxième étape : le rapport d’échange est la valeur d’une action absorbée divisée par la valeur d’une action absorbante. Exemple inventé : une action absorbée vaut 600 francs, une action absorbante 400 francs. Le rapport est 1,5 : trois actions nouvelles pour deux anciennes. Si l’absorbée a 1’000 actions, ses actionnaires reçoivent 1’500 actions nouvelles.

Troisième étape : l’augmentation de capital de l’absorbante. 1’500 actions de 100 francs de nominal, cela fait 150’000 francs.

Quatrième étape : l’agio de fusion. L’absorbante reprend un actif net de 600’000 francs, soit 1’000 actions fois 600 francs, et n’émet que 150’000 francs de capital nominal. La différence, 450’000 francs, est l’agio. Il va à la réserve légale issue du capital, article 671 alinéa 2. S’il y a une soulte, un paiement en espèces, on la retranche aussi.

Attention : l’actif net repris se calcule aux valeurs intrinsèques. Les réserves latentes de l’absorbée sont donc dissoutes à la reprise ; celles de l’absorbante restent dans ses livres.`
},
{
  type: 'entries', sec: 'Séance 3 · Fusion',
  title: 'Le compte Fusion reçoit les actifs et les dettes, puis se solde par le capital et l’agio',
  rows: [
    ['Actifs repris', 'Fusion', 'valeur intrinsèque', 'Chaque actif de l’absorbée'],
    ['Fusion', 'Dettes reprises', 'valeur nominale', 'Chaque dette de l’absorbée'],
    ['Fusion', 'Capital-actions', 'nominal émis', 'Actions nouvelles remises'],
    ['Fusion', 'Réserve légale issue du capital', 'agio', 'Actif net repris − nominal − soulte'],
    ['Fusion', 'Banque', 'soulte', 'Paiement en espèces, s’il y en a un'],
    ['Charges de fusion', 'Banque', 'frais', 'Notaire, experts : une charge, pas un actif']
  ],
  note: 'Le compte Fusion est un compte de passage : il doit finir à zéro. S’il reste un solde, une écriture manque.',
  say: `Dans les livres de l’absorbante, on passe par un compte de passage, le compte Fusion. Un compte de passage ne reste jamais au bilan : il sert à réunir les mouvements d’une opération, et il doit finir à zéro.

Première écriture : on reprend chaque actif de l’absorbée, à sa valeur intrinsèque. Débit les actifs, crédit Fusion. Deuxième écriture : on reprend chaque dette, à sa valeur nominale. Débit Fusion, crédit les dettes. À ce stade, le compte Fusion a un solde créditeur égal à l’actif net repris.

Troisième écriture : on remet les actions nouvelles. Débit Fusion, crédit Capital-actions, pour le nominal émis. Quatrième écriture : l’agio. Débit Fusion, crédit Réserve légale issue du capital. S’il y a une soulte, on la paie : débit Fusion, crédit Banque. Après ces écritures, le compte Fusion est à zéro.

Les frais de fusion, le notaire, l’expert-réviseur, le registre du commerce, sont des charges. Ils ne passent pas par le compte Fusion et ne diminuent pas l’agio.

La soulte a une limite : elle ne peut pas dépasser 10 % de la valeur réelle des actions remises, article 7 alinéa 2 LFus. Avec 1’500 actions nouvelles qui valent 400 francs chacune, la soulte maximale serait de 60’000 francs.

Fiscalement, une fusion est neutre si les valeurs comptables sont reprises et si la société reste assujettie en Suisse, article 61 alinéa 1 de la loi sur l’impôt fédéral direct. Le droit de timbre d’émission n’est pas dû sur les actions créées par une fusion.`
},
{
  type: 'points', sec: 'Séance 3 · Fusion',
  title: 'Quatre cas spéciaux de la fusion reviennent dans les questions d’examen',
  points: [
    ['Participation déjà détenue', 'Seules les actions des autres actionnaires sont échangées. La participation sort à sa valeur comptable.'],
    ['Bénéfice ou perte de fusion', 'Part de l’actif net repris pour ces actions − valeur comptable de la participation. Un bénéfice est imposable.'],
    ['Fusion simplifiée', 'L’absorbante détient 100 % des droits de vote : pas de rapport, pas d’expert, pas d’assemblée (art. 23–24 LFus).'],
    ['Société en difficulté', 'Absorber une société en perte de capital exige des fonds propres libres équivalents chez l’autre (art. 6 LFus).']
  ],
  say: `Quatre cas spéciaux, que l’on retrouve souvent à l’examen.

Premier cas : l’absorbante détient déjà une partie des actions de l’absorbée. Elle ne va pas échanger des actions avec elle-même. On n’échange donc que les actions des autres actionnaires, les actions externes. Pour ses propres actions, l’absorbante reçoit une part de l’actif net de l’absorbée, et elle sort de son bilan la participation, à sa valeur comptable. L’écriture est : débit Fusion, crédit Participation.

Deuxième cas, qui en découle : le bénéfice ou la perte de fusion. Si la part de l’actif net qui revient à ces actions dépasse la valeur comptable de la participation, l’absorbante réalise un bénéfice de fusion. Dans le cas inverse, une perte de fusion. Exemple : 100 actions dont la part d’actif net vaut 100’000 francs, inscrites à 130’000 francs : perte de fusion de 30’000 francs. Un bénéfice de fusion est imposable, article 61 alinéa 5 LIFD.

Troisième cas : la fusion simplifiée. Si l’absorbante détient toutes les actions avec droit de vote de l’absorbée, il n’y a personne à protéger. Pas de rapport de fusion, pas de vérification, pas d’assemblée générale, articles 23 et 24. Il n’y a pas non plus d’actions nouvelles.

Quatrième cas : l’article 6. Une société en perte de capital ou surendettée ne peut fusionner que si l’autre société dispose de fonds propres librement disponibles au moins égaux au découvert, ou si des créanciers postposent leurs créances. Un expert-réviseur doit l’attester au registre du commerce.`
},
{
  type: 'formula', sec: 'Séance 3 · Ajustement',
  title: 'Une augmentation de capital sous la valeur crée un droit de souscription',
  formula: 'V = (a × A + n × E) ÷ (a + n)    DPS = A − V',
  lines: [
    ['A', 'valeur d’une action ancienne avant l’opération'],
    ['E', 'prix d’émission d’une action nouvelle'],
    ['a : n', 'actions anciennes pour une action nouvelle (rapport de souscription)'],
    ['V', 'valeur d’une action après l’opération'],
    ['DPS', 'droit de souscription : (A − E) ÷ (a/n + 1)']
  ],
  example: '4 anciennes à 100 et 1 nouvelle à 50 : V = (400 + 50) ÷ 5 = 90 ; DPS = 100 − 90 = 10 = (100 − 50) ÷ (4 + 1).',
  say: `Encore à la séance 3 : l’ajustement de la valeur de l’action avant une fusion. Si les deux actions n’ont pas un rapport d’échange simple, on peut d’abord rapprocher leurs valeurs. Il y a trois leviers : une augmentation de capital à un prix inférieur à la valeur, des actions gratuites, ou une distribution de réserves. Attention, une distribution de réserves issues du bénéfice est soumise à l’impôt anticipé de 35 %. On peut aussi regrouper ou diviser les actions.

Prenons l’augmentation de capital sous la valeur. A est la valeur d’une action ancienne, E le prix d’émission d’une action nouvelle, a sur n le rapport de souscription. Après l’opération, la valeur d’une action, V, est la moyenne pondérée : a fois A plus n fois E, divisé par a plus n.

Exemple de la diapositive : quatre actions anciennes valent 100 francs, une action nouvelle est émise à 50 francs. V égale 400 plus 50, divisé par 5 : 90 francs. L’ancien actionnaire perd 10 francs par action. Ce qui compense cette perte, c’est le droit de souscription : 100 moins 90, 10 francs. La formule directe donne la même chose : 100 moins 50, divisé par 4 plus 1.

On utilise souvent la formule à l’envers : quel prix d’émission donne la valeur V voulue ? E égale V fois a plus n, moins a fois A. Le piège de l’examen : « une action nouvelle pour cinq anciennes » veut dire a égale 5 et n égale 1, donc E égale 6 V moins 5 A.

Le contrôle final : la valeur d’une action de l’absorbante ne doit pas bouger du fait de la fusion.`
},
{
  type: 'compare', sec: 'Séance 4 · Scission',
  title: 'La division fait disparaître la société, la séparation la laisse exister',
  left: { h: 'Scission par division (art. 29 let. a LFus)', items: [
    'La société transfère TOUT son patrimoine à deux sociétés ou plus.',
    'Elle est dissoute et radiée du registre du commerce (art. 52 LFus).',
    'Ses actionnaires reçoivent des actions des sociétés reprenantes.'
  ] },
  right: { h: 'Scission par séparation (art. 29 let. b LFus)', items: [
    'La société transfère UNE PARTIE de son patrimoine à une autre société.',
    'Elle continue d’exister, avec un patrimoine plus petit.',
    'Ses actionnaires reçoivent des actions de la reprenante ; son capital peut être réduit.'
  ] },
  say: `Séance 4 : la scission, l’opération inverse de la fusion. Une société partage son patrimoine entre plusieurs sociétés.

Il y a deux formes. La scission par division, article 29 lettre a : la société transfère tout son patrimoine à deux sociétés ou plus, et elle disparaît. Exemple du cours : une société de design est divisée en une société de mobilier et une société de bureaux, et la société d’origine est radiée. La scission par séparation, lettre b : la société ne transfère qu’une partie de son patrimoine, par exemple une division d’activité, et elle continue d’exister.

Dans les deux cas, ce sont les actionnaires de la société qui se scinde qui reçoivent les actions des sociétés reprenantes. C’est ce qui distingue la scission du transfert de patrimoine, que nous verrons dans un instant.

Deuxième distinction : symétrique ou asymétrique. Dans une scission symétrique, chaque actionnaire reçoit des actions de chaque société reprenante, dans la même proportion qu’avant. S’il avait 30 % de la société d’origine, il a 30 % de chacune des nouvelles. Dans une scission asymétrique, les actionnaires se répartissent les sociétés : l’un prend la société de mobilier, l’autre la société de bureaux. Comme cela change la situation de chacun, la scission asymétrique exige l’accord de 90 % de tous les actionnaires, article 43 alinéa 3.

Enfin, seules les sociétés de capitaux et les coopératives peuvent se scinder, article 30. Une Sàrl le peut, une société en nom collectif non.`
},
{
  type: 'points', sec: 'Séance 4 · Scission',
  title: 'Dans une scission, les créanciers sont protégés avant la décision, pas après',
  points: [
    ['Contrat ou projet', 'Un contrat entre sociétés existantes, un projet si une société nouvelle est créée (art. 36 LFus).'],
    ['Contenu (art. 37 LFus)', 'Inventaire des actifs et dettes transférés, rapport d’échange, soulte, droits spéciaux, dates, emplois.'],
    ['Créanciers', 'Appel publié dans la FOSC et sûretés AVANT la décision de l’assemblée (art. 45–46 LFus).'],
    ['Assemblée et registre', 'Décision de l’assemblée (art. 43), effet à l’inscription au registre du commerce (art. 51 LFus).'],
    ['Écriture', 'Actifs / Scission, Scission / Dettes, Scission / Capital-actions et réserve légale issue du capital.']
  ],
  say: `La procédure de scission ressemble à celle de la fusion, avec deux différences importantes.

D’abord le document de base. Entre des sociétés qui existent déjà, on conclut un contrat de scission. Si la scission crée une société nouvelle, le conseil d’administration établit un projet de scission, article 36. Le contenu est fixé par l’article 37 : l’inventaire, c’est-à-dire la liste précise des actifs, des dettes et des contrats qui passent à chaque société ; le rapport d’échange et une éventuelle soulte ; les droits spéciaux ; la date à partir de laquelle les nouvelles actions donnent droit au bénéfice ; et ce qui arrive aux rapports de travail. Viennent ensuite le rapport, article 39, la vérification, article 40, et une consultation de deux mois, article 41.

Ensuite, et c’est le piège : la protection des créanciers. Dans une fusion, les créanciers demandent des sûretés dans les trois mois après la fusion. Dans une scission, ils sont protégés avant : la société publie un appel aux créanciers dans la Feuille officielle suisse du commerce, et ils peuvent exiger des sûretés avant que l’assemblée ne décide, articles 45 et 46. La raison : une scission peut laisser un créancier face à une société plus pauvre. Si sa créance n’est pas payée, les autres sociétés en répondent à titre subsidiaire, article 47.

Les écritures suivent le schéma de la fusion, avec un compte de passage Scission chez la reprenante : les actifs au débit, les dettes au crédit, puis le capital-actions et l’agio de scission. Exemple de la diapositive de la séance 4 : actif net reçu 500, capital-actions 300, agio 200.`
},
{
  type: 'compare', sec: 'Séance 4 · Transfert de patrimoine',
  title: 'Le transfert de patrimoine paie la société, la scission paie les actionnaires',
  left: { h: 'Transfert de patrimoine (art. 69–77 LFus)', items: [
    'Toute entité inscrite au registre du commerce, y compris une entreprise individuelle.',
    'La contrepartie (argent, actions) va à la SOCIÉTÉ qui transfère.',
    'Un contrat avec inventaire (art. 70–71) ; l’actif doit dépasser les dettes (art. 71 al. 2).',
    'L’ancien débiteur reste solidaire des dettes pendant trois ans (art. 75 LFus).'
  ] },
  right: { h: 'Scission (art. 29–52 LFus)', items: [
    'Seulement les sociétés de capitaux et les coopératives.',
    'La contrepartie (actions) va aux ACTIONNAIRES de la société qui se scinde.',
    'Contrat ou projet de scission (art. 36–37).',
    'Responsabilité subsidiaire des autres sociétés (art. 47 LFus).'
  ] },
  say: `Deuxième thème de la séance 4 : le transfert de patrimoine. C’est une manière de transférer en un seul acte une partie ou la totalité d’un patrimoine, avec ses actifs, ses dettes et ses contrats, sans devoir céder chaque élément séparément.

La différence avec la scission tient en une question : qui reçoit la contrepartie ? Dans un transfert de patrimoine, c’est la société qui transfère. Elle vend, en quelque sorte, un bloc de son patrimoine, et elle reçoit de l’argent ou des actions. Dans une scission, ce sont les actionnaires de la société qui se scinde qui reçoivent les actions des reprenantes.

Deuxième différence : qui peut le faire. Le transfert de patrimoine est ouvert à toute entité inscrite au registre du commerce, y compris une entreprise individuelle. C’est pourquoi il est l’une des deux voies pour passer d’une entreprise individuelle à une SA.

Les règles à connaître : un contrat écrit avec un inventaire qui désigne clairement chaque actif, chaque dette et chaque contrat, articles 70 et 71. L’inventaire doit présenter un excédent d’actifs : on ne peut pas transférer un bloc dont les dettes dépassent les actifs, article 71 alinéa 2. Le transfert produit ses effets à l’inscription au registre du commerce, article 73. Les contrats de travail passent avec le bloc, article 76. Et l’ancien débiteur reste solidairement responsable des dettes transférées pendant trois ans, article 75. Enfin, la société informe ses actionnaires dans l’annexe des comptes annuels, article 74.`
},
{
  type: 'entries', sec: 'Séance 4 · Transfert de patrimoine',
  title: 'Le transfert de patrimoine se comptabilise comme une vente : le gain passe en résultat',
  rows: [
    ['Transfert de patrimoine', 'Actifs transférés', '800', 'Les actifs sortent à leur valeur comptable'],
    ['Dettes transférées', 'Transfert de patrimoine', '350', 'Les dettes sortent avec le bloc'],
    ['Banque', 'Transfert de patrimoine', '520', 'Le prix reçu par la société'],
    ['Transfert de patrimoine', 'Gain sur transfert de patrimoine', '70', 'Prix 520 − actif net 450']
  ],
  note: 'Exemple de la diapositive, en KCHF : actifs 800 − dettes 350 = actif net 450, vendu 520. Le compte de passage finit à zéro.',
  say: `Voici l’écriture du transfert de patrimoine chez la société qui transfère, avec l’exemple de la diapositive de la séance 4, en milliers de francs.

La société transfère un bloc d’actifs de 800 et de dettes de 350. Son actif net est donc de 450. L’acheteur lui paie 520.

On ouvre un compte de passage, « Transfert de patrimoine ». Première écriture : les actifs sortent du bilan à leur valeur comptable. Débit Transfert de patrimoine, crédit les actifs, 800. Deuxième écriture : les dettes sortent aussi. Débit les dettes, crédit Transfert de patrimoine, 350. Troisième écriture : le prix encaissé. Débit Banque, crédit Transfert de patrimoine, 520.

Faisons le solde du compte de passage : au débit 800, au crédit 350 plus 520, soit 870. Il reste 70 au crédit. C’est le gain sur le transfert : le prix, 520, moins l’actif net, 450. Quatrième écriture : débit Transfert de patrimoine, crédit Gain sur transfert de patrimoine, 70. Le compte de passage est à zéro, et le gain entre dans le compte de résultat.

Si le prix avait été inférieur à l’actif net, on aurait eu une perte, au débit. Chez l’acheteur, l’écriture est le miroir : les actifs au débit à leur valeur réelle, les dettes au crédit, la banque au crédit pour le prix payé, et la différence entre le prix et l’actif net réel est un goodwill.

Retenez le contraste avec la fusion : dans une fusion, l’actif net reçu contre des actions crée un agio, qui va en réserve. Dans un transfert payé en argent, il y a un gain ou une perte, qui va en résultat.`
},
{
  type: 'table', sec: 'Séance 5 · Assainissement',
  title: 'Trois signaux d’alarme imposent trois devoirs au conseil d’administration',
  head: ['Situation', 'Article', 'Test', 'Devoir du conseil'],
  rows: [
    ['Insolvabilité menaçante', 'art. 725 CO', 'la trésorerie ne couvre pas les dettes', 'prendre des mesures, au besoin convoquer l’AG'],
    ['Perte de capital', 'art. 725a CO', 'actifs − dettes < ½ (CA + RLC + RLB)', 'mesures d’assainissement, proposées à l’AG'],
    ['Surendettement', 'art. 725b CO', 'dettes > actifs, aux deux valeurs', 'aviser le tribunal, sauf postposition'],
    ['Réévaluation', 'art. 725c CO', 'immeubles et participations', 'jusqu’à la valeur réelle, dans la RLB']
  ],
  note: 'CA = capital-actions · RLC = réserve légale issue du capital · RLB = réserve légale issue du bénéfice.',
  say: `Séance 5 : l’assainissement. Une société en difficulté doit réagir, et le Code des obligations, révisé en 2023, fixe trois signaux d’alarme.

Premier signal, article 725 : l’insolvabilité menaçante. Le plan de trésorerie montre que la société ne pourra pas payer ses dettes à leur échéance. Le conseil d’administration doit surveiller la trésorerie, prendre des mesures et, au besoin, convoquer l’assemblée générale.

Deuxième signal, article 725a : la perte de capital. Elle existe quand les actifs moins les dettes, c’est-à-dire les fonds propres, ne couvrent plus la moitié de la somme du capital-actions, de la réserve légale issue du capital et de la réserve légale issue du bénéfice. Le conseil doit prendre des mesures d’assainissement et, si elles relèvent de l’assemblée, les lui proposer. Si la société n’a pas d’organe de révision, ses comptes doivent être soumis à une révision restreinte.

Troisième signal, article 725b : le surendettement. Les dettes ne sont plus couvertes par les actifs, ni aux valeurs de continuation, ni aux valeurs de liquidation. On établit pour cela deux bilans intermédiaires, que l’on fait vérifier. Le conseil doit alors aviser le tribunal, sauf si des créanciers postposent leurs créances à hauteur du découvert, ou s’il existe une perspective concrète d’assainissement dans les 90 jours.

Enfin, l’article 725c permet de réévaluer les immeubles et les participations au-dessus de leur coût d’acquisition, jusqu’à leur valeur réelle au plus. Le montant est inscrit séparément dans la réserve légale issue du bénéfice. Nous allons voir que cela a une conséquence sur le seuil.`
},
{
  type: 'stats', sec: 'Séance 5 · Assainissement',
  title: 'Une réévaluation selon l’art. 725c relève aussi le seuil de la perte de capital',
  stats: [
    ['250', 'seuil : ½ × (400 + 60 + 40), en KCHF'],
    ['180', 'fonds propres : actifs 1’200 − dettes 1’020'],
    ['230', 'fonds propres après une réévaluation de 50'],
    ['275', 'seuil après la réévaluation : ½ × (500 + 50)']
  ],
  say: `Faisons le test de l’article 725a sur l’exemple de la diapositive de la séance 5, en milliers de francs. Le capital-actions est de 400, la réserve légale issue du capital de 60, la réserve légale issue du bénéfice de 40. La somme est 500. Le seuil est la moitié : 250.

Les actifs valent 1’200, les dettes 1’020. Les fonds propres sont donc de 180. 180 est inférieur à 250 : la société est en perte de capital. Elle n’est pas surendettée, puisque ses fonds propres sont encore positifs.

Que peut faire le conseil ? L’article 725c lui permet de réévaluer un immeuble dont la valeur réelle dépasse la valeur comptable. Supposons une réévaluation de 50. Les fonds propres passent à 230.

Et voici le piège. La réévaluation est inscrite dans la réserve légale issue du bénéfice. Or cette réserve entre dans le calcul du seuil. Le seuil devient la moitié de 500 plus 50, soit 275. Les fonds propres ont gagné 50, le seuil a gagné 25 : l’écart passe de 70 à 45. La société est toujours en perte de capital.

Retenez la règle : une réévaluation selon l’article 725c réduit l’écart de la moitié de son montant seulement. Ne dites jamais qu’elle « n’entre pas dans le calcul » : elle y entre, des deux côtés. Elle ne se dissout ensuite que par une conversion en capital, une correction de valeur ou la vente de l’actif réévalué, et un réviseur agréé confirme par écrit que les conditions sont remplies.`,
  cue: 'Insister : la réévaluation compte dans le seuil (erreur fréquente dans les anciens manuels).'
},
{
  type: 'points', sec: 'Séance 5 · Assainissement',
  title: 'Les mesures d’assainissement se classent selon qui fait l’effort',
  points: [
    ['Les actionnaires', 'Réduction du capital, souvent suivie d’une augmentation (coup d’accordéon), versement à fonds perdu.'],
    ['Les créanciers', 'Abandon de créance, conversion de la dette en capital, postposition de la créance.'],
    ['La société', 'Compensation des pertes par les réserves, réévaluation selon l’art. 725c, vente d’actifs inutiles.'],
    ['Argent frais avec agio', 'Émission à 120 % : nominal au capital-actions, les 20 % à la réserve légale issue du capital.'],
    ['Postposition', 'Elle évite l’avis au tribunal mais n’assainit rien : la dette et la perte restent au bilan.']
  ],
  say: `Quelles mesures peut prendre une société en perte de capital ? Le plus simple est de les classer selon qui fait l’effort.

Les actionnaires d’abord. Ils peuvent accepter une réduction du capital : la valeur nominale de leurs actions baisse, et le montant libéré sert à éponger les pertes. Souvent, on la combine avec une augmentation de capital immédiate en argent frais : c’est le « coup d’accordéon » de l’article 653q. Ils peuvent aussi faire un versement à fonds perdu, un don à la société sans actions en échange.

Les créanciers ensuite. Un créancier peut abandonner une partie de sa créance. Il peut convertir sa créance en capital : il souscrit des actions nouvelles et les libère par compensation, article 634a. La dette disparaît, le capital augmente, aucun argent ne circule. Il peut enfin postposer sa créance : il accepte de passer après tous les autres créanciers en cas de faillite. Attention : la postposition n’est pas un assainissement. La dette reste au bilan, la perte aussi. Elle évite seulement au conseil d’aviser le tribunal en cas de surendettement.

La société elle-même enfin : elle compense ses pertes avec ses réserves, réévalue selon l’article 725c, vend ce qui ne sert pas, réduit ses coûts.

Un mot sur l’argent frais avec agio. Une émission de 500 de nominal à 120 % rapporte 600. Le capital-actions augmente de 500, la réserve légale issue du capital de 100. L’agio ne passe pas par le compte Assainissement.`
},
{
  type: 'entries', sec: 'Séance 5 · Assainissement',
  title: 'Le compte Assainissement recueille les allégements et élimine la perte reportée',
  rows: [
    ['Capital-actions', 'Assainissement', '300', 'Réduction du nominal de 1’000 à 400 par action'],
    ['Prêt de l’actionnaire', 'Assainissement', '120', 'Abandon de créance'],
    ['Assainissement', 'Stock', '40', 'Correction d’un stock surévalué'],
    ['Assainissement', 'Perte reportée', '380', 'La perte disparaît du bilan'],
    ['Banque', 'Capital-actions', '150', 'Augmentation de capital, nominal'],
    ['Banque', 'Réserve légale issue du capital', '30', 'Agio : émission à 120 %']
  ],
  note: 'Exemple de la diapositive, en KCHF. Au crédit du compte Assainissement : 300 + 120 = 420. Au débit : 40 + 380 = 420.',
  say: `Voici comment on comptabilise un paquet d’assainissement, sur un exemple inventé, en milliers de francs. La société a une perte reportée de 380, un capital-actions de 500 en actions de 1’000 francs, et un stock surévalué de 40.

On ouvre un compte de passage, Assainissement. La règle est simple : tout ce qui allège le passif sans sortie d’argent va au crédit de ce compte ; toutes les corrections d’actifs surévalués vont à son débit ; et le solde sert à éliminer la perte reportée.

Première écriture : l’assemblée réduit le nominal de chaque action de 1’000 à 400 francs. Le capital-actions baisse de 300. Débit Capital-actions, crédit Assainissement, 300. Le capital restant, 200, reste au-dessus du minimum légal de 100. Deuxième écriture : l’actionnaire abandonne 120 de son prêt. Débit Prêt de l’actionnaire, crédit Assainissement, 120. Total au crédit : 420.

Troisième écriture : on corrige le stock. Débit Assainissement, crédit Stock, 40. Quatrième écriture : on élimine la perte reportée. Débit Assainissement, crédit Perte reportée, 380. Total au débit : 420. Le compte Assainissement est soldé. S’il restait un surplus, il servirait à des amortissements supplémentaires.

Enfin, de l’argent frais : 150 de nominal émis à 120 %. Débit Banque 180, dont 150 au crédit du Capital-actions et 30 au crédit de la réserve légale issue du capital. C’est le bilan avant, les mesures, le bilan après : la forme exacte des exercices de la séance 5.`
},
{
  type: 'steps', sec: 'Séance 6 · Liquidation',
  title: 'Une liquidation va de la dissolution à la radiation en six étapes',
  steps: [
    ['Dissolution', 'Décision de l’AG en acte authentique, terme statutaire, faillite ou jugement (art. 736 CO).'],
    ['Liquidateurs', 'Le conseil d’administration, sauf autre désignation, inscrit au registre (art. 740 CO).'],
    ['Appel aux créanciers', 'Bilan d’entrée en liquidation et une publication dans la FOSC (art. 742 CO).'],
    ['Réalisation', 'Encaisser, vendre, payer les dettes ; consigner les montants litigieux (art. 743–744).'],
    ['Répartition', 'Un an après l’appel, ou trois mois avec l’attestation d’un réviseur agréé (art. 745 CO).'],
    ['Radiation', 'Requise par les liquidateurs, après l’accord du fisc (art. 746 CO).']
  ],
  say: `Séance 6 : la liquidation, la fin de la vie d’une société. Elle suit six étapes.

Un : la dissolution. L’assemblée générale la décide en la forme authentique, ou elle résulte d’un terme fixé dans les statuts, d’une faillite ou d’un jugement, article 736. La société garde sa personnalité juridique, mais sa raison sociale prend la mention « en liquidation ».

Deux : les liquidateurs. En principe, c’est le conseil d’administration, sauf si les statuts ou l’assemblée en désignent d’autres. Ils sont inscrits au registre du commerce. Ils terminent les affaires en cours, réalisent les actifs et paient les dettes.

Trois : le bilan d’entrée en liquidation et l’appel aux créanciers. Depuis la révision de 2023, l’appel est publié une seule fois dans la Feuille officielle suisse du commerce, article 742. Les anciens manuels disent trois fois : c’est l’ancien droit. Les créanciers connus sont informés par écrit.

Quatre : la réalisation. On encaisse les créances, on vend les actifs, on paie les dettes. Les montants dus à un créancier inconnu ou contestés sont consignés, article 744 : on les met de côté.

Cinq : la répartition du solde aux actionnaires. Elle ne peut avoir lieu qu’un an après la publication de l’appel aux créanciers, article 745 alinéa 2, ou après trois mois si un expert-réviseur agréé atteste que les dettes sont éteintes, alinéa 3.

Six : la radiation, requise par les liquidateurs. En pratique, le registre attend l’accord des autorités fiscales. Les livres sont conservés dix ans. La Sàrl suit les mêmes règles, par renvoi de l’article 826.`
},
{
  type: 'formula', sec: 'Séance 6 · Liquidation',
  title: 'Ce que les actionnaires reçoivent au-delà du nominal et des apports est imposé à 35 %',
  formula: 'Excédent = liquidités à répartir − nominal − RLC confirmée',
  lines: [
    ['liquidités', 'solde de banque après réalisation et paiement des dettes'],
    ['nominal', 'capital-actions libéré, remboursé sans impôt'],
    ['RLC confirmée', 'réserves issues d’apports de capital confirmées par l’AFC'],
    ['impôt anticipé', '35 % de l’excédent, retenu par la société et versé à l’AFC']
  ],
  example: '537’000 − 300’000 − 45’000 = 192’000 ; impôt anticipé 35 % = 67’200 ; versé aux actionnaires : 537’000 − 67’200 = 469’800 CHF.',
  say: `La dernière question d’une liquidation est fiscale : combien reçoivent les actionnaires, et combien va à l’Administration fédérale des contributions.

Pendant la liquidation, chaque actif vendu sort à sa valeur comptable. La différence avec le prix obtenu est un bénéfice ou une perte de liquidation. Le manuel utilise soit un seul compte Liquidation, soit deux comptes, Perte de liquidation et Bénéfice de liquidation, soldés avec les frais dans un compte de résultat de la période de liquidation. À la fin, le bilan de clôture ne contient plus que les liquidités, face au capital, aux réserves et au résultat de la liquidation.

Prenons les chiffres de Scierie Duboux SA, le cas de la séance 6. Après la réalisation, la banque contient 537’000 francs. Le capital-actions nominal est de 300’000 francs. La société a une réserve légale issue du capital de 45’000 francs, que l’AFC a confirmée comme apport de capital. Ces deux montants sont remboursés sans impôt.

Le reste est l’excédent de liquidation : 537’000 moins 300’000 moins 45’000, soit 192’000 francs. Il est imposé comme un dividende, et la société retient l’impôt anticipé de 35 % : 67’200 francs, qu’elle verse à l’AFC. Les actionnaires reçoivent 469’800 francs.

Deux remarques. Si la société verse le montant net promis et prend l’impôt à sa charge, il faut majorer : l’impôt est alors 35 sur 65 du montant net. Et si la répartition reste en dessous du nominal, il n’y a ni excédent ni impôt anticipé : les actionnaires subissent simplement une perte.`
},
{
  type: 'exercise', sec: 'Exercice A',
  title: 'Exercice A : Tonnellerie Mermoud SA absorbe Distillerie Cavin SA, puis le test 725a',
  intro: 'Tonnellerie Mermoud SA absorbe Distillerie Cavin SA au 1er janvier. Mermoud détient déjà 80 actions Cavin, inscrites à 60’000 CHF. Pas de soulte. Montants en CHF.',
  data: {
    head: ['Donnée', 'Mermoud (absorbante)', 'Cavin (absorbée)'],
    rows: [
      ['Actions et nominal', '600 actions de 1’000', '400 actions de 500'],
      ['Capital + réserves', '600’000 + 300’000', '200’000 + 120’000'],
      ['Perte reportée', '0', '20’000'],
      ['Réserves latentes', '180’000', '60’000 (sur les actifs)'],
      ['Dettes', '', '540’000'],
      ['Un an après : actifs et dettes', '2’400’000 et 1’950’000', ''],
      ['Un an après : RLB', '150’000', '']
    ]
  },
  tasks: [
    'Calculez la valeur intrinsèque d’une action de chaque société et le rapport d’échange.',
    'Calculez le nombre d’actions nouvelles, l’augmentation du capital et l’agio de fusion.',
    'Calculez le bénéfice ou la perte de fusion sur la participation, et la soulte maximale permise.',
    'Passez les écritures du compte Fusion chez Mermoud.',
    'Un an après : la société est-elle en perte de capital ? Et après une réévaluation de 120’000 (art. 725c) ?',
    'Sans réévaluation : quel prêt d’actionnaire convertir en actions au nominal pour sortir de la perte de capital ?'
  ],
  say: `C’est le moment de travailler. Voici l’exercice A. Il combine deux thèmes : la fusion de la séance 3, avec une participation déjà détenue, et le test de perte de capital de la séance 5.

Tonnellerie Mermoud SA absorbe Distillerie Cavin SA. Mermoud a 600 actions de 1’000 francs, un capital de 600’000 francs, des réserves de 300’000 francs et des réserves latentes de 180’000 francs. Cavin a 400 actions de 500 francs, un capital de 200’000 francs, des réserves de 120’000 francs, une perte reportée de 20’000 francs, des réserves latentes de 60’000 francs sur ses actifs, et 540’000 francs de dettes. Mermoud détient déjà 80 actions Cavin, inscrites à son bilan pour 60’000 francs. Il n’y a pas de soulte.

Un an après la fusion, Mermoud a des actifs de 2’400’000 francs et des dettes de 1’950’000 francs. Sa réserve légale issue du bénéfice est de 150’000 francs. Son capital-actions et sa réserve légale issue du capital sont ceux qui résultent de la fusion.

Vous avez six tâches. Calculez les valeurs intrinsèques et le rapport d’échange. Calculez les actions nouvelles, l’augmentation de capital et l’agio. Calculez le bénéfice ou la perte de fusion et la soulte maximale. Passez les écritures du compte Fusion. Faites le test de l’article 725a un an après, puis refaites-le après une réévaluation d’immeuble de 120’000 francs. Enfin, sans réévaluation, cherchez quel montant de prêt d’actionnaire il faudrait convertir en actions au nominal pour sortir de la perte de capital.

Mettez la vidéo en pause maintenant, et faites l’exercice seuls, avec vos documents.`,
  cue: 'Laisser la diapositive affichée quelques secondes avant de couper.'
},
{
  type: 'entries', sec: 'Exercice A · Correction',
  title: 'Correction A, la fusion : 160 actions nouvelles, agio 128’000, bénéfice de fusion 12’000',
  rows: [
    ['Actifs repris', 'Fusion', '900’000', 'Actifs de Cavin : 840’000 + réserves latentes 60’000'],
    ['Fusion', 'Dettes reprises', '540’000', 'Dettes de Cavin'],
    ['Fusion', 'Capital-actions', '160’000', '160 actions nouvelles de 1’000'],
    ['Fusion', 'Réserve légale issue du capital', '128’000', 'Agio : 320 × 900 − 160’000'],
    ['Fusion', 'Participation Cavin', '60’000', 'La participation sort à sa valeur comptable'],
    ['Fusion', 'Bénéfice de fusion', '12’000', '80 × 900 − 60’000']
  ],
  note: 'VI Mermoud 1’080’000 ÷ 600 = 1’800 ; VI Cavin 360’000 ÷ 400 = 900 ; rapport 1 pour 2. Soulte maximale : 10 % × 160 × 1’800 = 28’800.',
  say: `Voici la correction de la partie fusion.

Tâche 1 : la valeur intrinsèque. Mermoud : 600’000 plus 300’000 plus 180’000, soit 1’080’000 francs, divisé par 600 actions : 1’800 francs par action. Cavin : 200’000 plus 120’000, moins la perte reportée de 20’000, plus 60’000 de réserves latentes, soit 360’000 francs, divisé par 400 actions : 900 francs. Le rapport d’échange est 900 divisé par 1’800 : 0,5. Une action Mermoud pour deux actions Cavin.

Tâche 2. Mermoud ne s’échange pas d’actions à elle-même : seules les 320 actions externes sont échangées. 320 fois 0,5 donne 160 actions nouvelles, soit 160’000 francs de capital. L’actif net repris pour ces 320 actions vaut 320 fois 900, soit 288’000 francs. L’agio est 288’000 moins 160’000 : 128’000 francs, à la réserve légale issue du capital.

Tâche 3. Pour ses 80 actions, Mermoud reçoit une part d’actif net de 80 fois 900, soit 72’000 francs, contre une participation inscrite à 60’000 francs. Bénéfice de fusion : 12’000 francs, imposable selon l’article 61 alinéa 5 LIFD. La soulte maximale est de 10 % de la valeur réelle des actions remises : 160 fois 1’800, soit 288’000, et 10 %, 28’800 francs.

Tâche 4, les écritures. Les actifs de Cavin entrent à leur valeur intrinsèque : 300’000 de fonds propres plus 540’000 de dettes donnent 840’000 de valeur comptable, plus 60’000 de réserves latentes : 900’000. Puis les dettes, 540’000, le capital, 160’000, l’agio, 128’000, la participation, 60’000, et le bénéfice de fusion, 12’000. Au crédit du compte Fusion, 900’000 ; au débit, la même somme. Le compte est à zéro.`
},
{
  type: 'table', sec: 'Exercice A · Correction',
  title: 'Correction A, un an après : la réévaluation ne suffit pas, une conversion de 138’000 oui',
  head: ['Calcul', 'Sans mesure', 'Réévaluation 725c', 'Conversion 138’000'],
  rows: [
    ['Capital-actions', '760’000', '760’000', '898’000'],
    ['RLC + RLB', '128’000 + 150’000', '128’000 + 270’000', '128’000 + 150’000'],
    ['Seuil : ½ de la somme', '519’000', '579’000', '588’000'],
    ['Fonds propres', '450’000', '570’000', '588’000'],
    ['Perte de capital ?', 'oui, il manque 69’000', 'oui, il manque 9’000', 'non, seuil atteint']
  ],
  note: 'Fonds propres = actifs 2’400’000 − dettes 1’950’000. Chaque franc converti au nominal ajoute 1 aux fonds propres et ½ au seuil : 69’000 × 2 = 138’000.',
  say: `Deuxième partie de la correction : le test de l’article 725a un an après.

Après la fusion, le capital-actions de Mermoud est de 600’000 plus 160’000, soit 760’000 francs. La réserve légale issue du capital est l’agio, 128’000 francs. La réserve légale issue du bénéfice est de 150’000 francs. La somme fait 1’038’000 francs ; le seuil est la moitié, 519’000 francs. Les fonds propres sont de 2’400’000 moins 1’950’000, soit 450’000 francs. 450’000 est inférieur à 519’000 : Mermoud est en perte de capital. Elle n’est pas surendettée, ses fonds propres restent positifs.

Tâche 5, la réévaluation. L’immeuble est réévalué de 120’000 francs. Les fonds propres passent à 570’000. Mais la réévaluation est inscrite dans la réserve légale issue du bénéfice, qui passe à 270’000. Le seuil devient la moitié de 760’000 plus 128’000 plus 270’000, soit 579’000. Il manque encore 9’000 francs. C’est exactement le piège de tout à l’heure : la réévaluation n’a réduit l’écart que de 60’000, la moitié de son montant.

Tâche 6, la conversion. Un actionnaire convertit une partie de son prêt en actions au nominal. Chaque franc converti ajoute un franc aux fonds propres, puisque la dette disparaît, mais il ajoute aussi un franc au capital-actions, donc un demi-franc au seuil. L’écart de départ est de 69’000 francs. Il faut le combler à raison d’un demi-franc par franc converti : 138’000 francs, soit 138 actions de 1’000. On vérifie : capital 898’000, seuil 588’000, fonds propres 588’000. Le seuil est atteint, la perte de capital est levée.

Si vous avez trouvé 69’000, vous avez oublié que le capital nouveau relève aussi le seuil.`
},
{
  type: 'pause', sec: 'Pause',
  title: 'Première pause avant l’évaluation d’entreprise',
  sub: 'Partie suivante : l’évaluation d’entreprise (séance 7)',
  say: `Nous avons terminé la première partie : les cas particuliers des séances 1 à 6. Faites une pause maintenant. Levez-vous, buvez quelque chose, et revenez quand vous êtes prêts.

Avant de reprendre, regardez votre correction de l’exercice A. Pour chaque écart, notez de quelle séance vient la question : la séance 3 pour la fusion, la séance 5 pour la perte de capital. C’est cette séance que vous relirez en priorité avant l’examen.

Après la pause, nous passons à la deuxième partie : l’évaluation d’entreprise, le thème de la séance 7.`
}
];
