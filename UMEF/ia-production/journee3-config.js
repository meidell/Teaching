/* Journée 3 de MIA 506. Les huit sections gardent le même module dans le carnet. */
var DAY = {
  mod: 'w3', key: 'mia506_w3_progress_v1', title: 'Journée 3 · Testez, déployez et surveillez Jàppo Pay',
  blocks: [
    {n: 1, t: 'Vérifiez les entrées', name: 'Du CSV au test automatisé'},
    {n: 2, t: 'Vérifiez la mise en ligne', name: 'Du service du binôme au déploiement'},
    {n: 3, t: 'Suivez le service', name: 'De PostgreSQL aux alertes'}
  ],
  sections: [
    {id:'s1', num:'3.1', name:'Vérifiez les nouvelles opérations', tag:'Auditez un lot fictif avant l’import.', mode:'do', block:1},
    {id:'s2', num:'3.2', name:'Transformez un défaut en test pytest', tag:'Faites passer un test du rouge au vert.', mode:'do', block:1},
    {id:'s3', num:'3.3', name:'Vérifiez le service de votre binôme', tag:'Comparez trois réponses au contrat.', mode:'do', block:2},
    {id:'s4', num:'3.4', name:'Déployez lorsque les tests passent', tag:'Suivez la même révision dans GitHub et Render.', mode:'do', block:2},
    {id:'s5', num:'3.5', name:'Importez dans Supabase et gardez les prédictions', tag:'Vérifiez les tables avec deux requêtes SQL.', mode:'do', block:3},
    {id:'s6', num:'3.6', name:'Lisez les mesures dans Streamlit', tag:'Comparez les appels et la référence.', mode:'do', block:3},
    {id:'s7', num:'3.7', name:'Simulez un incident, une reprise et une dérive', tag:'Expliquez ce qui déclenche et clôt une alerte.', mode:'do', block:3},
    {id:'s8', num:'3.8', name:'Répondez au quiz d’auto-évaluation', tag:'Revoyez les décisions et les calculs de l’atelier.', mode:'quiz', block:3}
  ],
  secCheck: function (api) {
    ['contrat', 'pytest', 'pair', 'ci', 'bdd', 'tableau'].forEach(function (key, index) {
      if (api.filled('w3_' + key)) api.mark('s' + (index + 1));
    });
    if (api.all(['w3_prediction', 'w3_incident'])) api.mark('s7');
  }
};
