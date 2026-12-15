/* Séance 11 · part 4 — the exam method, the traps, the last checklist, goodbye. */
module.exports = [
{
  type: 'steps', sec: 'La méthode pour l’examen',
  title: 'À l’examen, lisez tout, commencez par ce que vous savez et écrivez chaque calcul',
  steps: [
    ['Lire tout l’examen', 'Repérez les trois parties, les points de chaque question et les données communes à plusieurs questions.'],
    ['Un point par minute', '120 points en 120 minutes : le temps d’une question suit ses points. Bloqué·e ? Passez à la suite.'],
    ['Commencer par le sûr', 'Faites d’abord les questions que vous savez faire ; revenez ensuite aux plus longues.'],
    ['Écrire le calcul', 'La formule, puis les chiffres, puis le résultat : une formule juste rapporte des points.'],
    ['Contrôler', 'Bilan équilibré, compte de passage soldé à zéro, signe de chaque correction vérifié.']
  ],
  say: `Nous arrivons à la fin. Avant de vous quitter, je vous donne une méthode pour le jour de l’examen, en cinq étapes.

Première étape : lisez tout l’examen avant d’écrire. Repérez les trois parties, les points de chaque question, et les données qui servent à plusieurs questions. Dans un cas de consolidation, par exemple, les données de la première question servent souvent à la troisième.

Deuxième étape : gérez le temps. L’examen compte 120 points en 120 minutes, soit un point par minute. Une question de 10 points mérite environ 10 minutes. Si vous êtes bloqués après ce temps, notez où vous en êtes et passez à la suite.

Troisième étape : commencez par ce que vous savez faire. Les questions à choix multiple, les vrai ou faux et les écritures courtes rapportent vite des points et vous mettent en confiance. Revenez ensuite aux longues questions.

Quatrième étape : écrivez chaque calcul. La formule d’abord, puis les chiffres, puis le résultat. Si vous faites une faute de calcul, le correcteur voit que votre méthode est juste, et vous gardez une partie des points. Un chiffre seul, faux, ne rapporte rien.

Cinquième étape : contrôlez. Un bilan doit être équilibré. Un compte de passage, le compte Fusion, le compte Assainissement ou le compte Liquidation, doit être soldé à zéro à la fin. Une correction du bénéfice durable doit avoir le bon signe et être après impôt. Un tableau de consolidation doit tomber sur les trois contrôles que nous avons vus à la séance 10.`
},
{
  type: 'table', sec: 'Les pièges les plus fréquents',
  title: 'Dix erreurs coûtent le plus de points dans les copies : vérifiez-les une à une',
  head: ['Thème', 'L’erreur', 'Ce qu’il faut faire'],
  rows: [
    ['Fondation, augmentation', 'Agio au capital-actions', 'L’agio va à la réserve issue du capital'],
    ['Transformation, fusion', 'Valeurs comptables', 'Valeurs réelles, réserves latentes, goodwill'],
    ['Assainissement', '725c hors du seuil', 'La réévaluation compte dans le seuil 725a'],
    ['Liquidation', 'Impôt anticipé sur tout', '35 % sur l’excédent : nominal et RLC exclus'],
    ['Évaluation', 'Impôts latents oubliés', 'VS = FP + réserves latentes − impôts latents'],
    ['DCF', 'Valeur terminale non actualisée', 'VT en fin d’année n : actualiser sur n ans'],
    ['Consolidation', 'Apurement après l’achat', 'Réserves latentes à la date d’acquisition'],
    ['Éliminations', 'Bénéfice intermédiaire à 100 %', 'Vente de la fille : groupe et minoritaires']
  ],
  note: 'Deux autres erreurs fréquentes : un multiple VE/EBITDA sans retirer la dette nette, et une écriture de consolidation qui touche le bénéfice comptée deux fois.',
  say: `Voici les erreurs qui coûtent le plus de points dans les copies. Je les ai rangées dans l’ordre du cours. Avant l’examen, vérifiez que vous savez corriger chacune.

Pour la fondation et l’augmentation de capital : l’agio, la différence entre le prix d’émission et la valeur nominale, ne va pas au capital-actions. Il va à la réserve légale issue du capital.

Pour la transformation et la fusion : on travaille aux valeurs réelles, pas aux valeurs comptables. Les réserves latentes sont dissoutes, et un goodwill peut être reconnu.

Pour l’assainissement : le montant de la réévaluation de l’article 725c est inscrit dans la réserve légale issue du bénéfice. Il compte donc dans le seuil de l’article 725a.

Pour la liquidation : l’impôt anticipé de 35 % ne frappe pas tout ce que reçoivent les actionnaires. Il frappe l’excédent au-delà du capital nominal et des réserves issues d’apports de capital confirmées par l’Administration fédérale des contributions.

Pour l’évaluation : n’oubliez pas les impôts latents dans la valeur substantielle. Dans le DCF, actualisez la valeur terminale sur n années. Avec un multiple de la valeur d’entreprise, retirez la dette financière nette.

Pour la consolidation : l’apurement se fait avec les réserves latentes à la date d’acquisition, jamais avec celles d’aujourd’hui. Et une écriture qui touche le bénéfice ne se compte qu’une fois.

Pour les éliminations : quand la fille vend à la mère, le bénéfice intermédiaire se partage entre le groupe et les minoritaires. Quand la mère vend à la fille, il est entièrement à la charge du groupe.`
},
{
  type: 'steps', sec: 'D’ici au 25 janvier',
  title: 'Quatre choses à faire d’ici au 25 janvier 2027 pour être prêts',
  steps: [
    ['Refaire l’examen blanc', 'La séance 9 reste ouverte : refaites l’examen en 120 minutes, autant de fois que vous voulez.'],
    ['Les cartes d’examen', 'Les 22 cartes du site suivent l’ordre de l’examen : une carte par type de question.'],
    ['Les thèmes faibles', 'Pour chaque écart noté dans cette vidéo, rouvrez la séance et refaites son cas, seul·e.'],
    ['Préparer les documents', 'Classez vos notes par partie de l’examen, avec un index des articles et des formules.']
  ],
  say: `Voici ce que je vous propose de faire d’ici au lundi 25 janvier 2027.

Premièrement, refaites l’examen blanc de la séance 9. La page reste ouverte, vous pouvez recommencer l’examen autant de fois que vous voulez, et chaque essai a son propre compte à rebours de 120 minutes. Faites-le au moins une fois dans les conditions réelles : en une seule fois, avec vos documents, sans regarder le corrigé avant la fin.

Deuxièmement, travaillez les cartes d’examen sur la page d’accueil du cours. Il y en a 22, dans l’ordre de l’examen : douze sur les cas particuliers, sept sur la consolidation, trois sur l’évaluation. Chacune correspond à un type de question de l’examen, avec un indice et une solution détaillée.

Troisièmement, reprenez vos thèmes faibles. Pendant cette vidéo, vous avez noté vos écarts dans les trois exercices. Pour chacun, rouvrez la séance du thème, relisez la théorie et refaites le cas, seuls, avant de regarder la solution.

Quatrièmement, préparez vos documents. L’examen est à livre ouvert, mais vous n’aurez pas le temps de chercher dans des centaines de pages. Classez vos notes par partie de l’examen, et faites-vous un index d’une page : les articles de loi principaux, les formules d’évaluation, les écritures types de consolidation.`
},
{
  type: 'title', sec: 'Financial Leadership III · fin de la séance 11',
  title: 'Bonne préparation, et bonne chance pour l’examen du 25 janvier 2027',
  sub: 'Vos questions : écrivez-les par le bouton Messages du site du cours',
  say: `C’est la fin de cette dernière séance, et la fin du cours.

En dix séances, vous avez suivi la vie juridique d’une entreprise, de sa fondation à sa liquidation, en passant par la transformation, la fusion, la scission et l’assainissement. Vous avez appris à donner une valeur à une entreprise, par la substance, par le rendement, par les flux de trésorerie et par le marché. Et vous avez appris à établir les comptes d’un groupe, de l’apurement du bilan de la fille jusqu’aux éliminations et à la mise en équivalence. C’est beaucoup de matière, et beaucoup d’entre vous ont travaillé sérieusement, avec des questions précises pendant les séances.

Si une question vous vient en préparant l’examen, écrivez-moi par le bouton « Messages » du site du cours. Posez la question avec le numéro de la séance et de la section, et votre calcul : je pourrai vous répondre plus vite.

Je vous souhaite une bonne préparation, de bonnes fêtes de fin d’année, et bonne chance pour l’examen du lundi 25 janvier 2027.`,
  cue: 'Laisser quelques secondes de silence sur cette diapositive avant d’arrêter l’enregistrement.'
}
];
