/* Journée 4 de MIA 506. Neuf sections, module w4 dans le carnet. */
function j4Lines(id) {
  var el = document.querySelector('[data-work="' + id + '"]');
  return el ? (el.value || '').split('\n').filter(function (l) { return l.trim().length > 8; }).length : 0;
}
var DAY = {
  mod: 'w4', key: 'mia506_w4_progress_v1', title: 'Journée 4 · Surveiller et piloter un modèle en production',
  blocks: [
    {n: 1, t: 'Regardez les données', name: 'Cinq semaines comparées à octobre'},
    {n: 2, t: 'Regardez le modèle', name: 'Ce qu’il bloque, ce qu’il manque'},
    {n: 3, t: 'Décidez', name: 'Objectifs, alertes, réentraînement'},
    {n: 4, t: 'Votre projet', name: 'Le tableau de bord et le point d’étape'}
  ],
  sections: [
    {id:'s1', num:'4.1', name:'Comparez à la main cinq semaines à octobre', tag:'Trois chiffres par semaine : montant médian, paiements marchands, nouveaux appareils.', mode:'do', block:1},
    {id:'s2', num:'4.2', name:'Mesurez l’écart avec l’indice de stabilité (PSI)', tag:'Le calcul à la main, puis votre fonction, puis sept colonnes sur cinq semaines.', mode:'do', block:1},
    {id:'s3', num:'4.3', name:'Comptez ce que le modèle a bloqué chaque semaine', tag:'Une dérive sans effet, une dérive qui bloque des clients honnêtes.', mode:'do', block:2},
    {id:'s4', num:'4.4', name:'Comptez les fraudes manquées quand la vérité arrive', tag:'Le délai des étiquettes, la dérive de concept, la boucle de rétroaction.', mode:'do', block:2},
    {id:'s5', num:'4.5', name:'Produisez le rapport de dérive avec Evidently', tag:'Six actions dans le codespace de votre dépôt.', mode:'do', block:2},
    {id:'s6', num:'4.6', name:'Fixez un objectif de niveau de service et des alertes', tag:'Trois calculs de budget d’erreur, deux alertes à compléter.', mode:'do', block:3},
    {id:'s7', num:'4.7', name:'Comparez quatre façons de réentraîner le modèle', tag:'Quatre modèles jugés sur la même semaine, puis la règle de Jàppo Pay.', mode:'do', block:3},
    {id:'s8', num:'4.8', name:'Écrivez le tableau de bord de votre projet', tag:'Cinq indicateurs techniques, cinq indicateurs métier, la règle de réentraînement, le point d’étape.', mode:'do', block:4},
    {id:'s9', num:'4.9', name:'Répondez au quiz d’auto-évaluation', tag:'Dix questions sur les décisions de la journée.', mode:'quiz', block:4}
  ],
  secCheck: function (api) {
    var ok = window.CodeLab ? CodeLab.solved() : [];
    function lab(k) { return ok.indexOf(k) >= 0; }
    function st(list) { return list.every(function (k) { return api.st[k]; }); }
    if (lab('e2') && st(['a1', 'a2', 'a3']) && api.filled('w4_constat')) api.mark('s1');
    if (lab('e3') && st(['p1']) && api.filled('w4_psi')) api.mark('s2');
    if (lab('e6') && api.filled('w4_bloque')) api.mark('s3');
    if (lab('e7') && st(['f1', 'f2']) && api.filled('w4_concept')) api.mark('s4');
    if (api.filled('w4_evidently')) api.mark('s5');
    if (st(['o1', 'o2', 'o3']) && api.filled('w4_alertes')) api.mark('s6');
    if (lab('e9') && api.filled('w4_politique')) api.mark('s7');
    if (j4Lines('w4_projet_tech') >= 5 && j4Lines('w4_projet_metier') >= 5 && api.filled('w4_projet_politique')) api.mark('s8');
  }
};
