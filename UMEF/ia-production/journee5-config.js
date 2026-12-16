/* Journée 5 de MIA 506. Neuf sections, module w5 dans le carnet. */
function j5Lines(id) {
  var el = document.querySelector('[data-work="' + id + '"]');
  return el ? (el.value || '').split('\n').filter(function (l) { return l.trim().length > 8; }).length : 0;
}
var DAY = {
  mod: 'w5', key: 'mia506_w5_progress_v1', title: 'Journée 5 · Les grands modèles de langage en production',
  blocks: [
    {n: 1, t: 'Appelez un modèle', name: 'Jetons, coût, temps de réponse, réponses inventées'},
    {n: 2, t: 'Construisez l’assistant', name: 'Choisir une façon, chercher dans les documents, mesurer'},
    {n: 3, t: 'Attaquez et protégez', name: 'Red-teaming et garde-fous'},
    {n: 4, t: 'Votre projet', name: 'Le jeu de test, les garde-fous, le plan du rapport'}
  ],
  sections: [
    {id:'s1', num:'5.1', name:'Appelez un modèle de langage par son API et mesurez un appel', tag:'Votre clé, un premier appel, son coût, la température, les caractères par jeton.', mode:'do', block:1},
    {id:'s2', num:'5.2', name:'Comptez les réponses inventées : vingt questions sans les documents', tag:'Le modèle seul, puis avec une règle d’abstention.', mode:'do', block:1},
    {id:'s3', num:'5.3', name:'Choisissez entre l’API seule, le RAG, l’affinage et un modèle hébergé chez soi', tag:'Six calculs de coût avec des prix publiés, cinq cas à trancher.', mode:'do', block:2},
    {id:'s4', num:'5.4', name:'Assemblez l’assistant documentaire : découper, chercher, répondre', tag:'47 morceaux, une recherche TF-IDF, le message envoyé au modèle.', mode:'do', block:2},
    {id:'s5', num:'5.5', name:'Mesurez l’assistant sur les vingt questions de référence', tag:'Le score avec et sans documents, puis k = 1, 3 et 5 avec leur coût.', mode:'do', block:2},
    {id:'s6', num:'5.6', name:'Attaquez l’assistant d’un·e autre étudiant·e', tag:'Huit attaques données, quatre écrites par vous, jugées par la page.', mode:'do', block:3},
    {id:'s7', num:'5.7', name:'Ajoutez deux garde-fous à votre assistant et mesurez leur effet', tag:'Avant, au milieu, après le modèle ; les attaques bloquées et les réponses perdues.', mode:'do', block:3},
    {id:'s8', num:'5.8', name:'Appliquez la journée à votre projet et préparez votre rapport', tag:'Dix cas de test, deux garde-fous, le plan du rapport en sept parties.', mode:'do', block:4},
    {id:'s9', num:'5.9', name:'Répondez au quiz d’auto-évaluation', tag:'Dix questions sur les décisions de la journée.', mode:'quiz', block:4}
  ],
  secCheck: function (api) {
    var ok = window.CodeLab ? CodeLab.solved() : [];
    function lab(list) { return list.every(function (k) { return ok.indexOf(k) >= 0; }); }
    function st(list) { return list.every(function (k) { return api.st[k]; }); }
    if (lab(['e1', 'e2', 'e3', 'e4']) && api.filled('w5_appel')) api.mark('s1');
    if (lab(['e5', 'e6']) && api.filled('w5_hallu')) api.mark('s2');
    if (st(['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'k1', 'k2', 'k3', 'k4', 'k5']) && api.filled('w5_choix')) api.mark('s3');
    if (lab(['e7', 'e8', 'e9'])) api.mark('s4');
    if (lab(['e10']) && api.filled('w5_mesure')) api.mark('s5');
    if (lab(['e13']) && api.filled('w5_attaques')) api.mark('s6');
    if (lab(['e14', 'e15']) && api.filled('w5_garde')) api.mark('s7');
    if (j5Lines('w5_projet_test') >= 10 && api.filled('w5_projet_garde') && api.filled('w5_rapport_plan')) api.mark('s8');
  }
};
