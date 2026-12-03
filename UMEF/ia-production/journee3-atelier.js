/* Maquette de secours. Les quatre lignes correspondent aux lots de simulation.py. */
(function () {
  var scenarios = {
    reference: ['Référence', '0%', '44 ms', '20 000 FCFA', 'Aucun seuil dépassé.'],
    incident: ['Incident', '30%', '457 ms', '20 000 FCFA', 'Les alertes de taux d’erreurs et de latence s’ouvrent.'],
    reprise: ['Reprise', '0%', '44 ms', '20 000 FCFA', 'Les alertes de taux d’erreurs et de latence se ferment.'],
    derive: ['Dérive', '0%', '44 ms', '40 000 FCFA', 'Le montant médian a doublé. L’alerte sur les montants s’ouvre.']
  };
  document.getElementById('j3-scenarios').addEventListener('click', function (event) {
    var button = event.target.closest('[data-scene]');
    if (!button) return;
    var sortie = document.getElementById('j3-indicators');
    if (!filled('w3_prediction')) {
      sortie.textContent = 'Écrivez d’abord votre prédiction dans la case au-dessus.';
      document.getElementById('w3_prediction').focus();
      return;
    }
    var scene = scenarios[button.dataset.scene];
    sortie.textContent = scene[0] + '. Sur 40 appels, le taux d’erreurs serveur atteint ' + scene[1] +
      '. Le p95 vaut ' + scene[2] + ' et le montant médian vaut ' + scene[3] + '. ' + scene[4];
  });

  window.addEventListener('DOMContentLoaded', function () {
    var bouton = document.getElementById('j3-connect');
    function actualiser() {
      bouton.hidden = !!window.CourseLogin?.current() || !!window.AdminGate?.isUnlocked();
    }
    bouton.addEventListener('click', function () { window.CourseLogin?.open(); });
    actualiser();
    window.addEventListener('statstrack:named', actualiser);
  });
})();

buildQuiz([
  {q:'Une ligne CSV et une requête contiennent chacune un montant de 0 FCFA. Quel contrôle les relie ?',
    opts:['La même règle de contrat rejette les deux entrées', 'Le tableau de bord corrige les deux entrées', 'Le modèle apprend que zéro signifie fraude'], a:0,
    w:'L’import convertit les types du CSV, puis appelle le même contrat que FastAPI.'},
  {q:'Un identifiant du lot importé existe déjà dans PostgreSQL. Quel résultat attendez-vous en relançant cet import ?',
    opts:['Une seconde ligne avec le même identifiant', 'Le même total de lignes', 'Une remise à zéro de la table'], a:1,
    w:'La clé primaire représente une opération et l’import ignore une clé déjà présente.'},
  {q:'Un service d’atelier reçoit une opération dont le champ nouvel_appareil manque. Quel statut le contrat v3 attend-il ?',
    opts:['200', '500', '422'], a:2,
    w:'422 signifie que le service a refusé une entrée qui ne respecte pas les champs attendus.'},
  {q:'Après une correction, un test échoue encore sur GitHub. Quelle révision doit répondre sur Render avec le réglage de l’atelier ?',
    opts:['La révision précédemment déployée', 'La nouvelle révision rouge', 'Une version choisie par le modèle'], a:0,
    w:'La condition de déploiement attend des contrôles réussis pour la révision candidate.'},
  {q:'Vous voyez une prédiction en base mais vous ignorez quel artefact a répondu. Quelle information devez-vous ajouter au journal ?',
    opts:['La marque de l’ordinateur', 'Le numéro de version du modèle', 'Le mot de passe PostgreSQL'], a:1,
    w:'La version permet de remonter au registre de la journée 2. Le mot de passe reste dans la configuration privée.'},
  {q:'Jàppo Pay observe 12 réponses 5xx sur 40 appels. Quel est le taux d’erreurs serveur ?',
    opts:['12%', '40%', '30%'], a:2,
    w:'12 ÷ 40 = 0,30. Les refus 422 sont comptés séparément.'},
  {q:'Un hôpital suit 100 réponses de son outil. La 95e durée classée est de 270 ms. Que signifie ce résultat ?',
    opts:['Le p95 vaut 270 ms', 'La moyenne vaut 270 ms', 'Les 100 réponses ont pris 270 ms chacune'], a:0,
    w:'Le p95 désigne un rang parmi les durées classées.'},
  {q:'Dans un entrepôt, le poids médian des colis passe de 2 kg à 3 kg. Les temps de réponse sont stables. Quel indicateur décrit ce changement ?',
    opts:['Le taux d’erreurs augmente de moitié', 'Le poids médian augmente de 50%', 'Le p95 baisse de 1 kg'], a:1,
    w:'(3 − 2) ÷ 2 = 50%. Le changement touche les données entrantes.'},
  {q:'Une bibliothèque automatise ses suggestions. Les recherches changent et le serveur répond normalement. Que faut-il observer pour juger si les suggestions sont devenues moins utiles ?',
    opts:['Seulement le nombre de processeurs', 'La valeur du code de réponse 200', 'Des résultats observés, par exemple les documents effectivement trouvés'], a:2,
    w:'La dérive signale un changement des entrées. Pour évaluer la qualité des réponses, il faut des résultats observés.'},
  {q:'Après la correction de l’incident de Jàppo Pay, quelle preuve permet de clore l’alerte ?',
    opts:['Une fenêtre de reprise suffisante, sous les seuils, et l’état d’alerte fermé', 'Une capture du code corrigé', 'Le même message d’erreur qu’avant'], a:0,
    w:'La reprise se vérifie sur de nouveaux événements, avec un volume suffisant et les mêmes seuils.'}
], 's8', ['Vous avez expliqué la plupart des décisions.', 'Relisez les explications des questions manquées.', 'Reprenez les sections sur les tests, le stockage et les alertes.']);

bootDay();
if (/^#s[1-8]$/.test(location.hash)) show(location.hash.slice(1));
