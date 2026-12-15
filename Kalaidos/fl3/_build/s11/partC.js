/* Séance 11 · part C — comptes consolidés (séances 8 and 10) + exercice C.
   Figures of the course examples: seance8.html (Alpibois thresholds, Chevalley 75 %),
   seance10.html (Charpente Muller 80 %, Scierie du Gros-de-Vaud 30 %).
   Exercice C (Fonderie Liardet SA / Tôlerie Pochon SA) is asserted in checkC.py. */
module.exports = [
{
  type: 'divider', sec: 'Partie 3 · séances 8 et 10',
  title: 'Les comptes consolidés : le groupe présenté comme une seule entreprise',
  sub: 'Séances 8 et 10 : l’obligation, le périmètre, la consolidation du capital, les éliminations, la mise en équivalence.',
  say: `Nous arrivons à la troisième partie de cette révision : les comptes consolidés. C’est la partie qui pèse le plus lourd à l’examen du 25 janvier, puisque la deuxième partie de l’examen, sur les comptes consolidés, vaut 50 points sur 120.

Je vais suivre l’ordre dans lequel on établit réellement des comptes consolidés. D’abord, la question juridique : quand une société est-elle obligée de consolider, selon les articles 963, 963a et 963b du Code des obligations ? Ensuite, le périmètre : quelles sociétés entrent dans les comptes consolidés, et avec quelle méthode ?

Viendront ensuite la consolidation du capital, avec le goodwill et les minoritaires, puis les quatre familles d’éliminations : les créances et dettes, les charges et produits, les bénéfices intermédiaires et les dividendes internes. Je terminerai par la feuille de consolidation avec ses trois contrôles, et par la mise en équivalence.

Les exemples sont ceux du cours : Alpibois SA, la mère du groupe, sa filiale Charpente Muller SA détenue à 80 % et la Ferblanterie Chevalley SA de la séance 8. Tous les montants sont en milliers de francs, en KCHF. À la fin de cette partie, l’exercice C vous attend, avec un groupe que vous ne connaissez pas encore.`,
  cue: 'Ton posé : c’est la partie la plus technique. Rappeler les 50 points.'
},
{
  type: 'points', sec: 'Séance 8 · Le groupe',
  title: 'Un groupe est un ensemble de sociétés autonomes placées sous une direction unique',
  points: [
    ['Le groupe', 'Plusieurs sociétés juridiquement autonomes, chacune avec ses propres comptes, dirigées par une société mère.'],
    ['Les comptes consolidés', 'Ils présentent le groupe comme s’il était une seule entreprise : un bilan, un compte de résultat.'],
    ['Erreur 1 du simple cumul', 'Les fonds propres de la fille sont comptés deux fois : chez la fille, et dans la participation de la mère.'],
    ['Erreur 2 du simple cumul', 'Les prêts, ventes et intérêts entre sociétés du groupe restent dans les chiffres.'],
    ['Erreur 3 du simple cumul', 'Les marges gagnées sur des ventes internes restent dans le bénéfice, alors que rien n’est vendu au dehors.']
  ],
  say: `Commençons par la définition. Un groupe, c’est un ensemble de sociétés qui sont juridiquement autonomes, mais qui sont placées sous une direction unique. Chaque société publie ses propres comptes, les comptes individuels. Les comptes consolidés présentent le groupe comme s’il était une seule entreprise.

Pourquoi ne suffit-il pas d’additionner les bilans des sociétés ? La diapositive donne trois raisons, et il faut les connaître, car l’examen pose souvent la question en question ouverte.

Première raison : les fonds propres de la fille seraient comptés deux fois. La mère a payé sa participation, qui figure à son actif ; cette participation représente justement les fonds propres de la fille, qui figurent aussi au passif de la fille. Additionner les deux, c’est compter deux fois la même richesse.

Deuxième raison : les opérations internes resteraient dans les chiffres. Si la mère a prêté 200 à sa fille, le cumul montre une créance de 200 et une dette de 200, alors que le groupe ne se doit rien à lui-même.

Troisième raison : les bénéfices internes non réalisés resteraient dans le résultat. Si la mère vend à sa fille avec une marge, et que la marchandise est encore en stock chez la fille au 31 décembre, le groupe n’a rien gagné : la marge n’est réalisée que lorsqu’un client extérieur achète.`
},
{
  type: 'table', sec: 'Séance 8 · Le droit',
  title: 'Les articles 963, 963a et 963b CO disent qui doit consolider et selon quelles règles',
  head: ['Article', 'Ce qu’il dit'],
  rows: [
    ['963 CO', 'Qui contrôle doit consolider'],
    ['963 CO · le contrôle', 'Majorité des voix, nommer le CA, contrat'],
    ['963a al. 1 ch. 1', 'Dispense : 2 des 3 seuils non dépassés, 2 ans'],
    ['Les trois seuils', 'Bilan 20 mio · CA 40 mio · 250 emplois'],
    ['963a al. 1 ch. 2 et 3', 'Sous-groupe dispensé si sa mère consolide'],
    ['963a al. 2', '10 % du capital peuvent l’exiger'],
    ['963b CO', 'Sociétés cotées : norme reconnue (RPC, IFRS)'],
    ['963b al. 4', '20 % du capital peuvent exiger une norme']
  ],
  note: 'Les seuils se calculent sur les chiffres additionnés de la mère et de ses filiales, sans aucune élimination.',
  say: `Passons au droit. L’article 963 du Code des obligations pose la règle : une entreprise tenue de tenir une comptabilité qui contrôle une ou plusieurs autres entreprises doit établir des comptes consolidés. L’article donne trois façons de contrôler : détenir directement ou indirectement la majorité des voix, avoir le droit de nommer ou de révoquer la majorité du conseil d’administration, ou exercer une influence dominante en vertu des statuts ou d’un contrat. Retenez bien ceci : le contrôle est un pouvoir, pas un pourcentage du capital.

L’article 963a prévoit des dispenses. La plus importante est celle des petits groupes : un groupe est dispensé si, pendant deux exercices consécutifs, il ne dépasse pas deux des trois seuils suivants : un total du bilan de 20 millions de francs, un chiffre d’affaires de 40 millions, et 250 emplois à plein temps en moyenne annuelle. Attention au piège : ces chiffres se calculent en additionnant la mère et ses filiales, sans aucune élimination.

Un sous-groupe est aussi dispensé lorsque sa propre mère consolide selon une norme reconnue et publie ses comptes. L’alinéa 2 permet à des associés qui détiennent 10 % du capital d’exiger des comptes consolidés malgré la dispense.

Enfin, l’article 963b dit selon quelles règles consolider. Une société cotée en bourse doit appliquer une norme comptable reconnue : Swiss GAAP RPC, avec sa recommandation 30 sur les comptes consolidés, les IFRS, les US GAAP ou les IPSAS.`
},
{
  type: 'table', sec: 'Séance 8 · Les seuils',
  title: 'Alpibois Holding doit consolider dès 2026, après deux années au-dessus des seuils',
  head: ['Exercice', 'Bilan (mio)', 'CA (mio)', 'Emplois', 'Seuils dépassés'],
  rows: [
    ['2024', '18', '42', '230', '1 sur 3'],
    ['2025', '21', '44', '245', '2 sur 3'],
    ['2026', '22', '46', '260', '3 sur 3'],
    ['2027', '19', '39', '262', '1 sur 3']
  ],
  note: 'Seuils de l’art. 963a CO : bilan 20 mio, chiffre d’affaires 40 mio, 250 emplois à plein temps. Chiffres de la mère et des filiales additionnés.',
  say: `Voici le cas de la séance 8 qui applique ces seuils : Alpibois Holding, sur quatre exercices.

Lisons ligne par ligne. En 2024, le bilan de 18 millions reste sous les 20 millions, les 230 emplois restent sous les 250, et seul le chiffre d’affaires de 42 millions dépasse les 40 millions : un seuil dépassé sur trois. En 2025, le bilan de 21 millions et le chiffre d’affaires de 44 millions dépassent leur seuil : deux seuils sur trois. En 2026, les trois seuils sont dépassés. En 2027, seul le nombre d’emplois, 262, dépasse son seuil.

Quand naît l’obligation ? La dispense tombe lorsque deux des trois seuils sont dépassés pendant deux exercices consécutifs. 2025 est la première année avec deux seuils dépassés, et 2026 la deuxième : l’obligation de consolider vaut donc pour les comptes 2026. En 2027, un seul seuil est dépassé. Cela ne suffit pas pour retrouver la dispense : il faut à nouveau deux années consécutives sous les seuils. Si 2028 reste aussi sous deux des trois seuils, le groupe est dispensé à nouveau à partir de 2028.

À l’examen, ce type de question se fait en trois gestes. Un : pour chaque année, comptez les seuils dépassés. Deux : cherchez la première paire d’années consécutives avec au moins deux seuils dépassés. Trois : rappelez qu’on additionne les chiffres sans élimination.`
},
{
  type: 'table', sec: 'Séance 8 · Le périmètre',
  title: 'Le degré d’influence décide de la méthode avec laquelle une société entre dans les comptes',
  head: ['Relation', 'Influence', 'Méthode'],
  rows: [
    ['Filiale', 'Contrôle', 'Intégration globale'],
    ['Coentreprise', 'Contrôle conjoint', 'Proportionnelle ou mise en équivalence'],
    ['Société associée', 'Influence notable, env. 20 à 50 %', 'Mise en équivalence'],
    ['Simple placement', 'Pas d’influence, moins de 20 %', 'Coût d’acquisition ou valeur actuelle']
  ],
  note: 'Les pourcentages sont des indications. Ce qui décide est le pouvoir réel : contrôle, contrôle partagé, influence notable ou aucune influence.',
  say: `Une fois que l’on sait qu’il faut consolider, il faut définir le périmètre de consolidation, c’est-à-dire la liste des sociétés qui entrent dans les comptes consolidés, et la méthode appliquée à chacune.

Première ligne : la filiale, une société que la mère contrôle. On applique l’intégration globale : on reprend cent pour cent de ses actifs, de ses dettes, de ses charges et de ses produits, même si la mère ne détient que 80 % du capital. La part qui appartient aux autres actionnaires, les minoritaires, apparaît alors sur une ligne séparée des fonds propres et sur une ligne séparée du résultat.

Deuxième ligne : la coentreprise, une société que la mère contrôle à égalité avec un ou plusieurs partenaires, par exemple à 50 et 50. On peut appliquer l’intégration proportionnelle, qui reprend chaque actif, chaque dette, chaque produit et chaque charge à hauteur de la part détenue, ou la mise en équivalence.

Troisième ligne : la société associée, sur laquelle la mère exerce une influence notable sans la contrôler, en règle générale avec 20 % à 50 % des voix. On applique la mise en équivalence.

Quatrième ligne : le simple placement, en dessous de 20 %, sans influence. La participation reste au coût d’acquisition, ou à la valeur actuelle si elle est cotée.

Le piège d’examen est de raisonner seulement en pourcentages. Une participation de 40 % avec le droit de nommer la majorité du conseil est une filiale, et se consolide par intégration globale.`
},
{
  type: 'steps', sec: 'Séance 8 · La méthode',
  title: 'Les comptes consolidés s’établissent en quatre étapes, du BC 1 à la colonne consolidée',
  steps: [
    ['BC 1', 'Les comptes individuels publiés de chaque société, avec leurs réserves latentes.'],
    ['BC 2', 'Les mêmes comptes après apurement : à leur valeur réelle et selon les règles du groupe.'],
    ['Cumul', 'On additionne ligne par ligne les BC 2 de la mère et des filiales.'],
    ['Consolidation', 'Capital, créances et dettes, charges et produits, bénéfices intermédiaires, dividendes.']
  ],
  say: `La diapositive montre les quatre étapes que l’on suit chaque fois que l’on établit des comptes consolidés.

Première étape : le BC 1, le bilan commercial 1. Ce sont les comptes individuels que chaque société publie selon le Code des obligations. Ils peuvent contenir des réserves latentes, c’est-à-dire des actifs inscrits en dessous de leur valeur réelle ou des provisions trop élevées, parce que le Code des obligations fixe des valeurs maximales et permet la prudence.

Deuxième étape : le BC 2, le bilan commercial 2. Ce sont les mêmes comptes après apurement. Apurer veut dire deux choses : dissoudre les réserves latentes pour montrer les valeurs réelles, et appliquer à toutes les sociétés les mêmes règles d’évaluation, celles du groupe. Attention à un piège classique de vrai ou faux : la phrase « les RPC doivent respecter les valeurs maximales du Code des obligations » est fausse. Les RPC demandent la valeur réelle, et cette valeur peut être plus haute que ce que le Code des obligations permet dans les comptes individuels.

Troisième étape : le cumul. On additionne, ligne par ligne, les BC 2 de la mère et de chaque filiale intégrée.

Quatrième étape : les écritures de consolidation, qui corrigent ces erreurs. On élimine la participation contre les fonds propres de la fille, c’est la consolidation du capital. Puis on élimine les autres opérations internes. Elles existent seulement dans la feuille de consolidation.`
},
{
  type: 'points', sec: 'Séance 8 · L’apurement',
  title: 'L’apurement montre chaque actif et chaque dette de la fille à sa valeur réelle',
  points: [
    ['Stock sous-évalué', 'Inscrit aux ¾ ou aux ⅔ de sa valeur : on rajoute la différence au stock.'],
    ['Immeuble réévalué', 'Porté à sa valeur actuelle ; le bâtiment est amorti sur sa durée de vie, le terrain jamais.'],
    ['Immatériel non inscrit', 'Un brevet ou une marque de valeur, absent du BC 1, est porté à l’actif et amorti.'],
    ['Provision excessive', 'La part qui ne correspond à aucun risque réel est dissoute.'],
    ['La date compte', 'Ce qui existe à l’acquisition va aux réserves issues du capital ; ce qui naît après, au bénéfice.']
  ],
  say: `L’apurement est le passage du BC 1 au BC 2. La diapositive donne les quatre cas habituels.

Premier cas : un stock sous-évalué. Beaucoup de sociétés suisses inscrivent leur stock aux trois quarts, voire aux deux tiers, de sa valeur. Si le stock du BC 1 vaut 90 et qu’il représente les trois quarts de la valeur, la valeur réelle est 120 : on ajoute 30 au stock.

Deuxième cas : un immeuble réévalué. On le porte à sa valeur actuelle. La partie bâtiment est ensuite amortie sur sa durée de vie économique, par exemple 40 ans, ce qui crée chaque année un amortissement supplémentaire dans le BC 2. La partie terrain n’est jamais amortie.

Troisième cas : un actif immatériel qui n’est pas inscrit, par exemple un brevet développé en interne. Dans le BC 2, on le porte à l’actif à sa valeur, et on l’amortit sur sa durée d’utilisation. Quatrième cas : la part d’une provision qui ne correspond à aucun risque réel est dissoute.

Le cinquième point de la diapositive est celui qui fait le plus d’erreurs à l’examen : la date. Les fonds propres du BC 2 se divisent en deux. Les réserves issues du capital, ce sont les réserves ouvertes au jour de l’acquisition, plus les réserves latentes dissoutes à ce jour-là, moins les impôts différés sur ces réserves latentes. C’est ce que la mère a acheté. Les réserves issues du bénéfice, ce sont les bénéfices accumulés entre l’acquisition et le début de l’exercice. Et ce qui se passe pendant l’exercice en cours, par exemple l’amortissement supplémentaire de l’année, passe par le résultat de l’année.`
},
{
  type: 'formula', sec: 'Séance 8 · Les impôts différés',
  title: 'Dissoudre une réserve latente crée un impôt différé au passif du BC 2',
  formula: 'Impôts différés = réserves latentes dissoutes × taux d’impôt',
  lines: [
    ['Réserve latente', 'Écart entre la valeur réelle et la valeur du BC 1'],
    ['Taux d’impôt', 'Le taux de la société qui détient l’actif'],
    ['FP BC 2', 'FP BC 1 + réserves latentes − impôts différés'],
    ['Chaque année', 'L’impôt différé diminue avec l’amortissement supplémentaire']
  ],
  example: 'Chevalley : réserves latentes 340, taux 20 % → impôts différés 68 ; FP BC 2 = 900 + 340 − 68 = 1’172.',
  say: `Une réserve latente dissoute dans le BC 2 n’a jamais été imposée. Le BC 2 doit donc montrer cette dette future d’impôt : c’est l’impôt différé, inscrit au passif. Il se calcule comme le montre la formule.

Prenons l’exemple de la séance 8, la Ferblanterie Chevalley SA. Ses fonds propres au BC 1 sont de 900 : un capital-actions de 600 et des réserves de 300. Il y a trois réserves latentes : 100 sur le terrain, 200 sur le bâtiment, qui reste à amortir sur 20 ans, et 40 sur les machines, à amortir sur 4 ans. Au total 340. Le taux d’impôt est de 20 %. Les impôts différés valent donc 20 % de 340, soit 68.

Les fonds propres du BC 2 se calculent comme la troisième ligne de la diapositive : 900 plus 340 moins 68, soit 1’172.

Retenez que les impôts différés diminuent les réserves issues du capital, donc les fonds propres achetés, donc ils augmentent le goodwill.

Et les années suivantes ? L’amortissement supplémentaire du BC 2 réduit chaque année la réserve latente encore présente. L’impôt différé diminue dans la même proportion. Chez Chevalley, en 2027, le bâtiment donne 10 d’amortissement supplémentaire et les machines 10 : 20 en tout. L’impôt différé diminue de 20 % de 20, soit 4, et cette dissolution augmente le bénéfice BC 2. C’est pourquoi le bénéfice BC 2 de Chevalley en 2027 vaut 120 moins 20 plus 4, soit 104.`
},
{
  type: 'formula', sec: 'Séance 8 · La consolidation du capital',
  title: 'Le goodwill est la part du prix payé au-delà des fonds propres BC 2 achetés',
  formula: 'Goodwill = prix payé − part de la mère × FP BC 2',
  lines: [
    ['PMC', 'Part des minoritaires au capital = part des tiers × FP BC 2'],
    ['PMB', 'Part des minoritaires au bénéfice = part des tiers × bénéfice BC 2'],
    ['Badwill', 'Goodwill négatif : une provision dissoute en produit'],
    ['Réserves après l’achat', 'Ne sont pas éliminées : la part du groupe reste au groupe']
  ],
  example: 'Chevalley, 75 % pour 1’050 : 1’050 − 0,75 × 1’172 = 171 ; PMC 25 % × 1’172 = 293 ; PMB 2027 25 % × 104 = 26.',
  say: `Voici le cœur de la séance 8 : la consolidation du capital selon la méthode de l’acquisition. Dans le cumul, la participation de la mère et les fonds propres de la fille représentent la même chose : on les élimine l’une contre les autres.

Si le prix payé dépasse la part de la mère dans les fonds propres BC 2 achetés, la différence est le goodwill : le montant que la mère a payé pour des choses qui ne sont pas au bilan, comme une clientèle, une équipe ou une position sur le marché. La formule est sur la diapositive. Pour Chevalley, achetée à 75 % pour 1’050 : 75 % de 1’172 font 879, et 1’050 moins 879 donne un goodwill de 171.

Les 25 % de fonds propres qui ne sont pas à la mère appartiennent aux minoritaires. Ils restent dans les fonds propres consolidés, mais sur une ligne séparée : la part des minoritaires au capital, la PMC. Pour Chevalley : 25 % de 1’172, soit 293. Et chaque année, les minoritaires reçoivent leur part du bénéfice BC 2 : la part des minoritaires au bénéfice, la PMB. En 2027, 25 % de 104, soit 26. À la fin de 2027, la PMC vaut donc 293 plus 26, soit 319.

Si le prix est inférieur à la part des fonds propres achetés, la différence est négative : c’est un badwill. On l’inscrit comme une provision, que l’on dissout ensuite en produit.`
},
{
  type: 'entries', sec: 'Séance 8 · Les écritures',
  title: 'Charpente Muller, 80 % pour 400 : cinq écritures éliminent la participation',
  rows: [
    ['Capital-actions', 'Participation', '80', '80 % du capital de 100'],
    ['Capital-actions', 'Minoritaires', '20', '20 % du capital de 100'],
    ['Réserves', 'Participation', '176', '80 % des réserves BC 2 de 220'],
    ['Réserves', 'Minoritaires', '44', '20 % des réserves BC 2 de 220'],
    ['Goodwill', 'Participation', '144', '400 − 80 % × 320']
  ],
  note: 'Après ces écritures, la participation de 400 est à zéro, le goodwill vaut 144 et les minoritaires 64. Les réserves de 220 comprennent 210 de réserve latente sur le terrain.',
  say: `Voici le cas principal de la séance 10 : Alpibois SA, la mère, a acheté le 1er janvier 2027 80 % de Charpente Muller SA, la fille, pour 400. Au jour de l’achat, les fonds propres BC 2 de la fille sont de 320 : un capital-actions de 100 et des réserves de 220, dont 210 proviennent d’une réserve latente sur le terrain, dissoute dans le BC 2.

Le goodwill se calcule comme tout à l’heure : 400 moins 80 % de 320, c’est-à-dire 400 moins 256, soit 144.

Les écritures sont sur la diapositive. On élimine le capital-actions de 100 : 80 contre la participation, puisque c’est la part que la mère a achetée, et 20 contre le compte Minoritaires, puisque cette part appartient aux autres actionnaires. On fait la même chose pour les réserves de 220 : 176 contre la participation, 44 contre les minoritaires. Il reste 400 moins 80 moins 176, soit 144 dans la participation : la dernière écriture le transfère au compte Goodwill.

Vérifions. La participation est à zéro : 80 plus 176 plus 144 font 400. Les minoritaires valent 20 plus 44, soit 64, c’est-à-dire 20 % de 320.

Ces montants ne changent jamais : chaque année, on refait les mêmes écritures de consolidation du capital, avec les fonds propres du jour de l’acquisition et le goodwill calculé une fois pour toutes. Ce qui change chaque année, ce sont les réserves constituées depuis, les amortissements du goodwill, et la part des minoritaires au bénéfice de l’année.`
},
{
  type: 'table', sec: 'Séance 8 · Le goodwill',
  title: 'Selon RPC 30, le goodwill est activé et amorti, ou compensé avec les fonds propres',
  head: ['', 'RPC 30 : activer', 'RPC 30 : compenser', 'IFRS 3 et IAS 36'],
  rows: [
    ['Au bilan', 'À l’actif, puis amorti', 'Déduit des fonds propres', 'À l’actif, pas amorti'],
    ['Durée', 'En général 5 ans, 20 ans au plus', 'Aucune', 'Aucune'],
    ['Compte de résultat', 'Amortissement chaque année', 'Aucune charge', 'Dépréciation si le test échoue'],
    ['Annexe', 'Tableau du goodwill', 'Activation théorique « comme si »', 'Test de dépréciation annuel'],
    ['ROE de Chevalley', '14,0 %', '15,86 %', '—']
  ],
  note: 'ROE = bénéfice ÷ fonds propres. Compenser donne un bénéfice plus élevé et des fonds propres plus bas, donc un ROE plus élevé.',
  say: `Que fait-on du goodwill après l’acquisition ? La recommandation RPC 30 laisse deux possibilités, et les IFRS en ont une troisième.

Première possibilité selon RPC 30 : activer le goodwill. On l’inscrit à l’actif et on l’amortit, en général sur cinq ans, au maximum sur vingt ans. Pour Chevalley, 171 sur cinq ans donnent un amortissement de 34,2 par an.

Deuxième possibilité selon RPC 30 : compenser le goodwill avec les fonds propres le jour de l’acquisition. Le goodwill n’apparaît jamais à l’actif, et il n’y a jamais d’amortissement. En contrepartie, les fonds propres consolidés sont plus bas dès le premier jour.

Troisième possibilité, selon les IFRS : le goodwill reste à l’actif, il n’est pas amorti, mais il est soumis chaque année à un test de dépréciation.

La dernière ligne montre pourquoi le choix compte. Le rendement des fonds propres, le ROE, est le bénéfice divisé par les fonds propres. Dans le cas de la séance 8, avec l’activation, le groupe Chevalley a un bénéfice de 420, après l’amortissement de 34,2, et des fonds propres de 3’000 : le ROE est de 14,0 %. Avec la compensation, le bénéfice est de 454,2 et les fonds propres de 3’000 moins 171 plus 34,2, soit 2’863,2 : le ROE monte à 15,86 %. Le groupe n’a pas mieux travaillé : seule la présentation a changé. C’est une question rédigée classique : expliquez pourquoi deux groupes identiques affichent deux ROE différents.`
},
{
  type: 'table', sec: 'Séance 10 · Les éliminations',
  title: 'Quatre familles d’opérations internes sont éliminées, deux changent le résultat',
  head: ['Opération interne', 'Écriture type', 'Le résultat change ?'],
  rows: [
    ['Créances et dettes', 'Dette intragroupe à Créance intragroupe', 'Non : bilan contre bilan'],
    ['Charges et produits', 'Ventes à Charges de marchandises', 'Non : même montant des deux côtés'],
    ['Bénéfice intermédiaire', 'Charges de marchandises à Stocks', 'Oui, pour la variation de l’année'],
    ['Dividende interne', 'Produits financiers à Réserves', 'Oui : un produit de la mère disparaît']
  ],
  note: 'Une écriture qui touche le résultat se passe une seule fois : la feuille reprend au bilan le bénéfice du compte de résultat.',
  say: `Nous passons à la séance 10. Après le cumul et la consolidation du capital, la feuille contient encore tout ce que les sociétés du groupe ont fait entre elles. Il y a quatre familles d’opérations internes, et pour chacune il faut savoir répondre à une question : le résultat consolidé change-t-il ?

Première famille : les créances et les dettes internes. On élimine la dette de l’une contre la créance de l’autre. C’est du bilan contre du bilan : le résultat ne change pas.

Deuxième famille : les charges et produits internes. On élimine le produit de l’une contre la charge de l’autre. Comme le montant est le même des deux côtés, le résultat ne change pas.

Troisième famille : les bénéfices intermédiaires, c’est-à-dire les marges sur des biens vendus à l’intérieur du groupe qui sont encore dans le groupe. Ici, le résultat change, pour la variation de l’année.

Quatrième famille : les dividendes internes. Le dividende que la mère reçoit de sa fille disparaît de ses produits financiers. Le résultat change.

Dans le cas de Charpente Muller en 2028, la mère a prêté 200 à sa fille à 4 % le 1er juillet 2027. On élimine le prêt de 200, les intérêts courus de 4, et la charge d’intérêts de 2028, qui vaut 8 : 4 pour janvier à juin, payés le 30 juin, et 4 courus de juillet à décembre.`
},
{
  type: 'table', sec: 'Séance 10 · Le bénéfice intermédiaire',
  title: 'Seule la variation du stock interne touche le résultat de l’année',
  head: ['Stock chez l’acheteuse', 'Prix interne', 'Coût pour le groupe', 'Marge (25 %)', 'Écriture'],
  rows: [
    ['1er janvier', '40', '30', '10', 'Réserves à Stocks 10'],
    ['31 décembre', '60', '45', '15', 'Stock du bilan − 15'],
    ['Variation', '+ 20', '+ 15', '+ 5', 'Ch. de marchandises à Stocks 5']
  ],
  note: 'La marge s’exprime en % du prix de vente. Une marge de 25 % du prix de vente vaut 33 % du prix de revient.',
  say: `Voici le bénéfice intermédiaire sur stocks, pas à pas, avec les chiffres de la séance 10. Une société du groupe vend des marchandises à une autre avec une marge de 25 % du prix de vente. Tant que la marchandise est en stock chez l’acheteuse, la marge n’est pas réalisée.

Le tableau donne le stock que l’acheteuse a reçu du groupe. Au 1er janvier, il vaut 40 au prix interne ; le groupe l’a produit pour 30 ; la marge est de 10. Au 31 décembre, il vaut 60 ; le coût est de 45 ; la marge est de 15. Au bilan consolidé, le stock doit donc être diminué de 15.

Il faut deux écritures. La marge de 10 du stock de début a déjà été éliminée l’année précédente, et elle a déjà diminué le bénéfice consolidé de l’année précédente, qui est aujourd’hui dans les réserves. On la passe donc contre les réserves : Réserves à Stocks 10. Seule la variation de l’année, 15 moins 10, soit 5, touche le résultat de l’année : Charges de marchandises à Stocks 5.

Deux pièges. Premier piège : éliminer tout le stock interne, 60, au lieu de la seule marge, 15. Deuxième piège : la marge en pour-cent du prix de revient. Une marge de 25 % sur le coût vaut 20 % du prix de vente.`
},
{
  type: 'compare', sec: 'Séance 10 · Qui supporte l’élimination',
  title: 'Le sens de la livraison décide si les minoritaires supportent une part de l’élimination',
  left: { h: 'Downstream : la mère livre à la fille', items: [
    'La marge a été gagnée par la mère.',
    'Le groupe supporte toute l’élimination.',
    'Les minoritaires de la fille ne sont pas touchés.',
    'Charpente Muller : stock 5 → tout au groupe.'
  ] },
  right: { h: 'Upstream : la fille livre à la mère', items: [
    'La marge a été gagnée par la fille, donc par tous ses actionnaires.',
    'L’élimination se partage selon les parts.',
    'Stock de début : réserves du groupe et PMC.',
    'Variation : résultat du groupe et PMB.'
  ] },
  say: `Quand la filiale a des minoritaires, une question de plus se pose : qui supporte l’élimination du bénéfice intermédiaire ? La réponse dépend du sens de la livraison, et la diapositive compare les deux cas.

À gauche, la livraison descendante, en anglais downstream : la mère livre à sa fille. La marge a été gagnée par la mère, dont tous les actionnaires sont dans le groupe. L’élimination est donc entièrement à la charge du groupe, même si la fille a des minoritaires.

À droite, la livraison montante, en anglais upstream : la fille livre à sa mère. La marge a été gagnée par la fille, donc par ses actionnaires, le groupe et les minoritaires, dans la proportion de leurs parts. L’élimination se partage dans la même proportion. Pour le stock de début, la part du groupe va contre les réserves consolidées, et la part des minoritaires contre la PMC.

Reprenons les mêmes chiffres en upstream, dans le cas 1 de la séance 10 : Charpente Muller, à 80 %, livre à sa mère. La marge du stock de début, 10, se partage en 8 pour le groupe et 2 pour les minoritaires. La variation, 5, se partage en 4 et 1.

Le piège d’examen est de faire supporter aux minoritaires une marge réalisée par la mère.`
},
{
  type: 'points', sec: 'Séance 10 · Machine et dividendes',
  title: 'Une marge sur une machine revient par l’amortissement ; un dividende interne disparaît',
  points: [
    ['Le gain de cession', 'Vendue 90, valeur comptable 60 : le gain de 30 est éliminé l’année de la vente.'],
    ['L’amortissement', 'L’acheteuse amortit 90 sur 5 ans, soit 18 ; le groupe 60, soit 12 : on corrige 6 par an.'],
    ['L’effet la première année', '− 30 + 6 = − 24 ; en upstream à 80 %, − 19,2 pour le groupe et − 4,8 pour les minoritaires.'],
    ['Le dividende interne', 'La fille verse 30, la mère en reçoit 24 : Produits financiers à Réserves 24.'],
    ['La part des minoritaires', 'Les 6 versés aux minoritaires sortent vraiment du groupe : rien à éliminer.']
  ],
  say: `D’abord la machine, avec les chiffres du cas 1 de la séance 10. Le 1er janvier 2028, Charpente Muller vend à sa mère une machine pour 90 ; sa valeur comptable chez la fille était de 60. La fille inscrit un gain de cession de 30. Pour le groupe, la machine n’a pas changé de valeur. On élimine donc le gain en entier l’année de la vente, et la machine revient à 60.

Ce gain revient ensuite peu à peu, par l’amortissement. La mère amortit le prix qu’elle a payé, 90, sur 5 ans, soit 18 par an. Le groupe, lui, ne doit amortir que 60, soit 12 par an. Chaque année, on corrige donc 6 d’amortissement en trop : Machines à Amortissements 6. Sur 5 ans, les corrections rendent les 30 éliminés.

L’effet sur le résultat de l’année de la vente est donc moins 30 plus 6, soit moins 24. Comme ici la fille a vendu, c’est une livraison montante : le groupe supporte 80 %, soit 19,2, et les minoritaires 20 %, soit 4,8.

Ensuite le dividende interne. En 2028, Charpente Muller verse un dividende de 30 ; la mère en reçoit 80 %, soit 24, inscrits dans ses produits financiers. Pour le groupe, ce n’est pas un produit : ce bénéfice a déjà été consolidé en 2027, l’année où la fille l’a gagné. On passe Produits financiers à Réserves 24, et le résultat consolidé baisse de 24. Les 6 versés aux minoritaires, eux, sortent réellement du groupe. Il n’y a rien à éliminer.`
},
{
  type: 'table', sec: 'Séance 10 · Le goodwill dans le temps',
  title: 'Le goodwill de 144 amorti sur cinq ans diminue de 28,8 par an',
  head: ['', 'Activé et amorti', 'Compensé'],
  rows: [
    ['À l’actif fin 2027', '115,2', '0'],
    ['À l’actif fin 2028', '86,4', '0'],
    ['À l’actif fin 2029', '57,6', '0'],
    ['Charge par an', '28,8', 'Aucune'],
    ['Années passées', 'Réserves à Goodwill', 'Réserves à Participation, une fois'],
    ['Année en cours', 'Amortissement du goodwill à Goodwill', 'Aucune écriture']
  ],
  note: 'Charpente Muller, acquise le 1.1.2027. En 2028, l’amortissement de 2027 va contre les réserves, celui de 2028 contre le résultat.',
  say: `Revenons au goodwill de Charpente Muller, 144, et suivons-le dans le temps.

S’il est activé et amorti sur cinq ans, l’amortissement annuel est de 144 divisé par 5, soit 28,8. Le goodwill vaut donc 115,2 à la fin de 2027, 86,4 à la fin de 2028, et 57,6 à la fin de 2029.

Le point délicat est l’écriture dans la feuille de consolidation. Rappelez-vous que la feuille repart chaque année des comptes individuels, où le goodwill n’existe pas. Il faut donc refaire chaque année tous les amortissements passés. Dans la feuille de 2028, il y a deux écritures. L’amortissement de 2027 a déjà réduit le bénéfice consolidé de 2027, qui est aujourd’hui dans les réserves : on passe Réserves à Goodwill 28,8. L’amortissement de 2028, lui, est une charge de l’année : Amortissement du goodwill à Goodwill 28,8. Le piège classique est de passer les deux amortissements contre le résultat de 2028, ce qui diminue le bénéfice de 2028 de 57,6 au lieu de 28,8.

Si le goodwill est compensé avec les fonds propres, l’écriture est passée une seule fois, à l’acquisition : Réserves à Participation 144. Il n’y a jamais d’amortissement, et les fonds propres du groupe sont plus bas de 144 dès le premier jour. L’annexe montre le tableau théorique : le goodwill, son amortissement, le résultat et les fonds propres comme s’il avait été activé.`
},
{
  type: 'steps', sec: 'Séance 10 · La feuille de consolidation',
  title: 'La feuille de consolidation suit toujours le même ordre d’écritures',
  steps: [
    ['Le capital', 'Participation éliminée contre les FP BC 2 de l’acquisition ; goodwill et PMC.'],
    ['Réserves et goodwill passés', 'Part des tiers aux réserves constituées depuis ; amortissements passés aux réserves.'],
    ['Goodwill et PMB de l’année', 'Amortissement de l’année en charge ; part des minoritaires au bénéfice.'],
    ['Créances et dettes', 'Prêts, comptes courants, intérêts courus entre sociétés du groupe.'],
    ['Charges et produits', 'Ventes, intérêts, loyers internes : même montant des deux côtés.'],
    ['Marges et dividendes', 'Bénéfices intermédiaires (réserves, puis variation), puis dividendes internes.']
  ],
  say: `La feuille de consolidation rassemble tout ce que nous venons de voir. Elle a une colonne par société, avec les BC 2 ; une colonne Cumul ; une colonne pour les écritures de consolidation ; et la colonne Consolidé, qui donne le bilan et le compte de résultat du groupe. L’ordre des écritures vous évite d’en oublier. Le cours en donne huit, que la diapositive regroupe en six étapes.

Première étape, le capital : on élimine la participation contre le capital et les réserves de la fille au jour de l’acquisition ; on fait apparaître le goodwill et la part des minoritaires au capital.

Deuxième étape, ce qui vient des années passées : 20 % des réserves que la fille a constituées depuis l’acquisition vont aux minoritaires. Pour Charpente Muller, les réserves sont passées de 220 à 240, et l’on passe Réserves à Minoritaires 4. Les amortissements passés du goodwill vont contre les réserves.

Troisième étape, l’exercice en cours : l’amortissement du goodwill de l’année en charge, et la part des minoritaires au bénéfice de l’année, ici 20 % de 60, soit 12.

Quatrième et cinquième étapes : les créances et dettes, puis les charges et produits internes. Elles ne changent pas le résultat.

Sixième étape : les bénéfices intermédiaires, d’abord le stock de début contre les réserves, puis la variation contre le résultat, et enfin les dividendes internes. L’ordre va du permanent au variable.`
},
{
  type: 'points', sec: 'Séance 10 · Les trois contrôles',
  title: 'Trois chiffres doivent tomber juste à la fin de la feuille de consolidation',
  points: [
    ['1 · La participation', 'Elle doit être à zéro dans la colonne Consolidé.'],
    ['2 · Les minoritaires', 'Part des tiers × (capital + réserves + bénéfice BC 2 de la fille) : 20 % × (100 + 240 + 60) = 80.'],
    ['3 · Le bénéfice du groupe', 'Bénéfices BC 2 − dividende interne − goodwill − variation des marges − PMB.'],
    ['Le calcul pour 2028', '444 + 60 − 24 − 28,8 − 5 − 12 = 434,2'],
    ['Si un contrôle échoue', 'Cherchez une écriture oubliée, passée deux fois, ou passée contre le mauvais compte.']
  ],
  say: `Une feuille de consolidation se termine toujours par trois contrôles. Voici la feuille de 2028 de Charpente Muller.

Premier contrôle : la participation doit être à zéro dans la colonne Consolidé.

Deuxième contrôle : la part des minoritaires au bilan. Elle doit être égale à la part des tiers multipliée par les fonds propres BC 2 de la fille à la fin de l’année, c’est-à-dire son capital, ses réserves et son bénéfice, corrigée des éliminations qui touchent les minoritaires. Pour Charpente Muller : 20 % de 100 plus 240 plus 60, soit 20 % de 400, soit 80.

Troisième contrôle : le bénéfice consolidé, part du groupe. On part des bénéfices BC 2 additionnés, 444 pour la mère et 60 pour la fille. On retire le dividende interne, 24. On retire l’amortissement du goodwill de l’année, 28,8. On retire la variation des bénéfices intermédiaires, 5. On retire la part des minoritaires au bénéfice, 12. Le résultat est 434,2. Les prêts, les intérêts et les ventes internes n’y sont pas : ils ne changent pas le résultat.

Le cinquième point de la diapositive est une méthode de recherche d’erreur. Si un contrôle échoue, la cause est presque toujours une de ces trois : une écriture oubliée, une écriture passée deux fois, une fois dans le résultat et une fois au bilan, ou une écriture passée contre le mauvais compte, par exemple l’amortissement de l’année passée contre le résultat.`
},
{
  type: 'formula', sec: 'Séance 10 · La mise en équivalence',
  title: 'La valeur mise en équivalence suit les fonds propres de la société associée',
  formula: 'Valeur fin = valeur début + quote-part − dividendes − goodwill',
  lines: [
    ['Valeur début', 'Le prix payé, la première année'],
    ['Quote-part', 'Part détenue × bénéfice BC 2 de l’associée'],
    ['Dividendes', 'La part reçue par l’investisseur : elle diminue la valeur'],
    ['Goodwill', 'Compris dans le prix, amorti selon RPC 30']
  ],
  example: 'Scierie du Gros-de-Vaud, 30 % pour 450, FP 1’200 : goodwill 90 sur 5 ans ; 450 + 45 − 18 − 18 = 459 au 31.12.2027.',
  say: `Nous arrivons à la dernière méthode du périmètre, la mise en équivalence, pour les sociétés associées, celles sur lesquelles le groupe exerce une influence notable sans les contrôler. On ne reprend ni les actifs, ni les dettes, ni le chiffre d’affaires de l’associée. On montre une seule ligne au bilan, la participation, et une seule ligne au compte de résultat.

La formule est sur la diapositive. Le 1er janvier 2027, Alpibois achète 30 % de la Scierie du Gros-de-Vaud SA pour 450. Les fonds propres de la scierie, à leur valeur réelle, sont de 1’200. Alpibois achète donc 30 % de 1’200, soit 360 de fonds propres, et paie 90 de plus : c’est le goodwill compris dans le prix. Selon RPC 30, il est amorti comme le goodwill d’une filiale, sur 5 ans, soit 18 par an.

En 2027, la scierie gagne 150. La quote-part d’Alpibois est de 30 % de 150, soit 45 : la valeur augmente de 45. La scierie verse aussi un dividende de 60 ; Alpibois en reçoit 30 %, soit 18. La valeur diminue de 18. Enfin l’amortissement du goodwill retire 18.

La valeur au 31 décembre 2027 est donc 450 plus 45 moins 18 moins 18, soit 459. Retenez que les deux 18 n’ont rien à voir l’un avec l’autre : l’un est le dividende reçu, 30 % de 60 ; l’autre est l’amortissement du goodwill, 90 divisé par 5. Ils sont égaux par hasard.`
},
{
  type: 'points', sec: 'Séance 10 · La mise en équivalence',
  title: 'Au compte de résultat, la société associée occupe une seule ligne',
  points: [
    ['Le résultat des associées', 'Quote-part 45 − goodwill 18 = 27. Le dividende reçu n’est pas un produit consolidé.'],
    ['Une marge avec l’associée', 'On élimine seulement la part du groupe : 30 % de 10 = 3, d’où une valeur de 456.'],
    ['Une année de perte', 'La quote-part est négative : la valeur mise en équivalence diminue.'],
    ['BC 2, toujours', 'La quote-part se calcule sur le résultat à la valeur réelle, pas sur le résultat publié.'],
    ['Les comptes individuels', 'L’investisseur y garde la participation au coût, sauf perte durable.']
  ],
  say: `Première précision : le compte de résultat consolidé. Il contient une ligne « résultat des sociétés associées ». Dans le cas de la scierie, elle vaut la quote-part au bénéfice, 45, moins l’amortissement du goodwill, 18, soit 27. Le dividende reçu de 18 n’y figure pas.

Deuxième précision : le bénéfice intermédiaire avec une associée. En 2027, Alpibois vend du bois à la scierie avec une marge de 25 % du prix de vente, et 40 de ce bois est encore en stock chez la scierie à la fin de l’année. La marge totale est de 25 % de 40, soit 10. Comme les actifs de l’associée ne sont pas repris dans les comptes consolidés, on n’élimine que la part du groupe dans cette marge : 30 % de 10, soit 3. On la retire de la valeur mise en équivalence et du résultat des associées. La valeur devient 459 moins 3, soit 456.

Troisième précision : une année de perte. Si l’associée perd de l’argent, la quote-part est négative, et la valeur mise en équivalence diminue.

Quatrième précision : la quote-part se calcule toujours sur le résultat BC 2, à la valeur réelle.

Cinquième précision : dans les comptes individuels de l’investisseur, la participation reste au coût d’acquisition, tant qu’aucune perte durable n’oblige à la déprécier. Seule la valeur consolidée suit les fonds propres de l’associée.`
},
{
  type: 'points', sec: 'Séances 8 et 10 · Les pièges',
  title: 'Six erreurs reviennent dans les copies sur les comptes consolidés',
  points: [
    ['Le contrôle', 'Raisonner en pourcentage du capital au lieu du pouvoir de diriger.'],
    ['Les impôts différés', 'Les oublier sur les réserves latentes : le goodwill est alors trop petit.'],
    ['Le stock interne', 'Éliminer tout le stock interne au lieu de la seule marge.'],
    ['Le goodwill passé', 'Passer l’amortissement des années passées contre le résultat de l’année.'],
    ['Les minoritaires', 'Leur faire supporter une marge réalisée par la mère, ou oublier leur part en upstream.']
  ],
  say: `Avant l’exercice, voici les erreurs que l’on voit le plus souvent dans les copies sur les comptes consolidés.

Première erreur : raisonner sur le contrôle en pourcentage du capital. Le contrôle est un pouvoir : la majorité des voix, le droit de nommer le conseil, ou un contrat.

Deuxième erreur : oublier les impôts différés sur les réserves latentes. Les fonds propres BC 2 sont alors trop élevés, et le goodwill trop petit. Chez Chevalley, oublier les 68 d’impôts différés donne un goodwill de 120 au lieu de 171, puisque 75 % de 68 font 51.

Troisième erreur : éliminer tout le stock interne.

Quatrième erreur : passer l’amortissement du goodwill des années passées contre le résultat de l’année. Les années passées vont contre les réserves ; seule l’année en cours est une charge.

Cinquième erreur : se tromper sur les minoritaires. En downstream, la mère a gagné la marge et le groupe supporte tout. En upstream, la fille a gagné la marge, et les minoritaires en supportent leur part.

La sixième erreur, que j’ajoute : traiter le dividende interne comme un produit du groupe. Le bénéfice distribué a déjà été consolidé l’année où la fille l’a gagné ; le compter une deuxième fois gonfle le résultat consolidé. Et, dans la même famille, en mise en équivalence : ajouter le dividende reçu à la valeur au lieu de le retirer.`
},
{
  type: 'exercise', sec: 'Exercice C',
  title: 'Exercice C : consolider Tôlerie Pochon SA, filiale à 70 % de Fonderie Liardet SA',
  intro: 'Montants en KCHF. Fonderie Liardet SA (la mère) achète une part de Tôlerie Pochon SA (la fille). Vous consolidez à l’acquisition, puis l’exercice 2028.',
  facts: [
    '1.1.2027 : Fonderie Liardet SA achète 70 % de Tôlerie Pochon SA pour 700.',
    'Pochon au 1.1.2027 (BC 1) : capital-actions 400, réserves 300. Terrain sous-évalué de 150, non amorti.',
    'Taux d’impôt de Pochon : 20 %. Goodwill activé selon RPC 30, amorti sur 5 ans.',
    'Bénéfice BC 2 de Pochon : 100 en 2027, 120 en 2028. Dividende de 50 versé en 2028, pris sur 2027.',
    '2028 : Pochon vend à Liardet pour 300, marge 25 % du prix de vente ; 80 en stock chez Liardet au 31.12.',
    'Bénéfice BC 2 de Liardet en 2028 : 400, dividende reçu de Pochon compris. Aucun stock interne au 1.1.2028.'
  ],
  tasks: [
    'Calculez les impôts différés, les réserves BC 2 et les fonds propres BC 2 de Pochon au 1.1.2027.',
    'Calculez le goodwill et la part des minoritaires au capital (PMC) au 1.1.2027.',
    'Donnez les deux écritures du goodwill dans la feuille 2028 et sa valeur au 31.12.2028.',
    'Calculez le bénéfice intermédiaire au 31.12.2028 et dites qui le supporte, pour combien.',
    'Passez les écritures 2028 des ventes internes, de la marge, du dividende et des minoritaires.',
    'Calculez la PMB 2028, la PMC au 31.12.2028 et le bénéfice consolidé 2028, part du groupe.'
  ],
  say: `Voici l’exercice C. Les montants sont en milliers de francs.

La mère s’appelle Fonderie Liardet SA. Le 1er janvier 2027, elle achète 70 % de Tôlerie Pochon SA, la fille, pour 700. À cette date, le bilan publié de Pochon, son BC 1, montre un capital-actions de 400 et des réserves de 300. Son terrain est sous-évalué de 150 ; comme c’est un terrain, cette réserve latente n’est pas amortie. Le taux d’impôt de Pochon est de 20 %. Le groupe applique RPC 30 et active le goodwill, qu’il amortit sur cinq ans.

Ensuite, les deux années. Le bénéfice BC 2 de Pochon est de 100 en 2027 et de 120 en 2028. En 2028, Pochon verse un dividende de 50, pris sur son bénéfice 2027. En 2028 aussi, Pochon vend des marchandises à sa mère pour 300, avec une marge de 25 % du prix de vente. Au 31 décembre 2028, il reste chez Liardet 80 de ces marchandises, au prix payé à Pochon ; au 1er janvier 2028, il n’en restait aucune. Enfin, le bénéfice BC 2 de la mère en 2028 est de 400, et ce montant comprend le dividende reçu de Pochon.

Les six tâches sont sur la diapositive. Les deux premières portent sur l’acquisition, les quatre suivantes sur l’exercice 2028.

Un conseil avant de commencer : demandez-vous d’abord dans quel sens vont les marchandises, et quelle société a gagné la marge. Et terminez par le contrôle du bénéfice du groupe. Mettez maintenant la vidéo en pause, et faites l’exercice seuls, avec vos documents, comme à l’examen.`,
  cue: 'Laisser la diapositive à l’écran quelques secondes avant de couper.'
},
{
  type: 'table', sec: 'Exercice C · Correction',
  title: 'À l’acquisition, Pochon a 820 de fonds propres BC 2, un goodwill de 126 et une PMC de 246',
  head: ['Montant', 'Calcul', 'KCHF'],
  rows: [
    ['Impôts différés', '20 % × 150', '30'],
    ['Réserves BC 2', '300 + 150 − 30', '420'],
    ['Fonds propres BC 2', '400 + 420', '820'],
    ['Part de la mère', '70 % × 820', '574'],
    ['Goodwill', '700 − 574', '126'],
    ['PMC à l’acquisition', '30 % × 820', '246'],
    ['Amortissement du goodwill', '126 ÷ 5', '25,2 par an'],
    ['Goodwill au 31.12.2028', '126 − 2 × 25,2', '75,6']
  ],
  note: 'Élimination du capital : capital 280 et réserves 294 contre la participation, 120 et 126 contre les minoritaires ; 280 + 294 + 126 = 700.',
  say: `Reprenons ensemble.

Les impôts différés d’abord. Le terrain contient une réserve latente de 150, qui n’a jamais été imposée. Au taux de 20 %, l’impôt différé est de 30. Les réserves BC 2 de Pochon au jour de l’acquisition sont donc les réserves publiées, 300, plus la réserve latente, 150, moins l’impôt différé, 30 : soit 420. Avec le capital-actions de 400, les fonds propres BC 2 sont de 820.

Le goodwill ensuite. La mère achète 70 % de 820, soit 574 de fonds propres, et paie 700. Le goodwill est de 700 moins 574, soit 126. Si vous avez oublié les impôts différés, vous avez trouvé 850 de fonds propres et un goodwill de 105 : c’est la deuxième erreur de la liste.

Les minoritaires détiennent 30 % : leur part au capital, la PMC, est de 30 % de 820, soit 246.

La note de la diapositive donne les écritures du capital : 280 plus 294 plus 126 font 700, et la participation est à zéro.

Le goodwill de 126 sur cinq ans donne 25,2 par an. Dans la feuille de 2028, il y a deux écritures, c’est la tâche 3 : Réserves à Goodwill 25,2 pour l’amortissement de 2027, déjà passé l’année dernière dans le résultat consolidé et donc aujourd’hui dans les réserves ; et Amortissement du goodwill à Goodwill 25,2 pour l’année 2028. Au 31 décembre 2028, il reste 126 moins deux fois 25,2, soit 75,6 de goodwill à l’actif.`
},
{
  type: 'entries', sec: 'Exercice C · Correction',
  title: 'En 2028, la PMB vaut 30, la PMC 291 et le bénéfice du groupe 409,8',
  rows: [
    ['Ventes', 'Charges de marchandises', '300', 'Ventes internes de Pochon à Liardet'],
    ['Charges de marchandises', 'Stocks', '20', 'Marge : 25 % × 80, upstream, 14 groupe et 6 tiers'],
    ['Produits financiers', 'Réserves', '35', 'Dividende reçu : 70 % × 50'],
    ['Réserves', 'Minoritaires', '15', '30 % des réserves constituées depuis : 100 − 50'],
    ['Part minoritaires au bénéfice', 'Minoritaires', '30', '30 % × (120 − 20)'],
    ['Réserves', 'Goodwill', '25,2', 'Amortissement 2027'],
    ['Amortissement du goodwill', 'Goodwill', '25,2', 'Amortissement 2028']
  ],
  note: 'PMC au 31.12.2028 : 246 + 15 + 30 = 291, soit 30 % × 990 − 6. Bénéfice du groupe : 400 + 120 − 35 − 25,2 − 20 − 30 = 409,8.',
  say: `Les ventes internes d’abord : Pochon a vendu pour 300 à sa mère. On passe Ventes à Charges de marchandises 300.

La marge ensuite, la tâche 4. Il reste 80 de marchandises chez Liardet au prix interne ; la marge est de 25 % de 80, soit 20. Le stock de début était nul : toute la marge de 20 est une variation de l’année, et l’on passe Charges de marchandises à Stocks 20. Qui la supporte ? Pochon, la fille, a vendu : c’est une livraison montante, en upstream. Le groupe en supporte 70 %, soit 14, et les minoritaires 30 %, soit 6.

Le dividende : Pochon a versé 50, la mère en a reçu 70 %, soit 35. On passe Produits financiers à Réserves 35. Les 15 versés aux minoritaires sont sortis du groupe ; il n’y a rien à éliminer.

Les minoritaires : depuis l’acquisition, Pochon a gagné 100 en 2027 et en a distribué 50 ; les réserves constituées depuis sont de 50, et les minoritaires en reçoivent 30 %, soit 15. Leur part au bénéfice 2028 est de 30 % du bénéfice de Pochon après la marge qu’ils supportent : 30 % de 120 moins 20, soit 30. Si vous avez trouvé 36, vous avez oublié leur part de la marge.

La PMC au 31 décembre 2028 est donc 246 plus 15 plus 30, soit 291. Contrôle : les fonds propres BC 2 de Pochon à la fin de 2028 sont 820 plus 100 moins 50 plus 120, soit 990 ; 30 % de 990 font 297, moins leur part de la marge, 6 : 291.

Enfin le bénéfice du groupe : 400 plus 120, moins le dividende interne 35, moins le goodwill 25,2, moins la marge 20, moins la PMB 30 : 409,8.`
}
];
