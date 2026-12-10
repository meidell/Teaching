/* Journée 4 : les calculs à la main, le lien entre les fenêtres de code et la progression, le quiz. */

/* ---- les fenêtres de code vérifiées comptent dans la progression ---- */
var LAB = ['e2', 'e3', 'e6', 'e7', 'e9'];
LAB.forEach(function (k) { need('lab_' + k); });
function syncLab() {
  var ok = window.CodeLab ? CodeLab.solved() : [];
  LAB.forEach(function (k) { if (ok.indexOf(k) >= 0) markStep('lab_' + k); });
  secCheck();
}
document.addEventListener('codelab:solved', syncLab);
window.addEventListener('DOMContentLoaded', function () { setTimeout(syncLab, 600); });

/* ---- 4.1 · lire le tableau ---- */
buildNum('numS1', [
  {id: 'a1', q: '<b>1.</b> Dans quelle semaine la part des paiements marchands s’éloigne-t-elle le plus de celle d’octobre ? Écrivez le numéro de la semaine.', a: 2, unit: 'numéro de la semaine',
    w: 'En semaine 2, 45,4 % des opérations sont des paiements marchands, contre 29,8 % en octobre. Le montant médian baisse en même temps, de 9 450 à 8 150 FCFA, parce qu’un paiement marchand est plus petit qu’un envoi.',
    hint: 'Lisez la colonne part_marchand_pct de haut en bas et cherchez la ligne qui s’écarte de celle d’octobre.'},
  {id: 'a2', q: '<b>2.</b> Dans quelle semaine la part des opérations faites depuis un nouvel appareil change-t-elle ? Écrivez le numéro de la semaine.', a: 3, unit: 'numéro de la semaine',
    w: 'En semaine 3. Les quatre autres semaines restent autour de 3 %, comme octobre.',
    hint: 'Lisez la colonne part_nouvel_appareil_pct.'},
  {id: 'a3', q: '<b>3.</b> Cette semaine-là, quelle est la part des opérations faites depuis un nouvel appareil, en pourcentage ? (une décimale)', a: 28.3, tol: 0.006, unit: '%',
    w: '28,3 %, contre 3,0 % en octobre : presque dix fois plus.',
    hint: 'C’est la valeur de la colonne part_nouvel_appareil_pct sur la ligne de cette semaine.'}
]);

/* ---- 4.2 · le PSI à la main ---- */
buildNum('numS2', [
  {id: 'p1', q: '<b>À vous, à la calculatrice.</b> Une colonne a deux valeurs. La première représente 30 % des opérations pendant la période de référence et 45 % pendant la période courante. La seconde représente donc 70 %, puis 55 %. Calculez le PSI. Écrivez votre résultat avec deux décimales, par exemple 0,25.', a: 0.097, tol: 0.06, unit: '',
    w: 'Première valeur : (0,45 − 0,30) × ln(0,45 ÷ 0,30) = 0,15 × 0,405 = 0,061. Seconde valeur : (0,55 − 0,70) × ln(0,55 ÷ 0,70) = −0,15 × −0,241 = 0,036. Somme : 0,097, soit 0,10. Ce sont à peu près les chiffres du type d’opération en semaine 2 : juste au seuil de 0,1.',
    hint: 'Faites une ligne par valeur, comme dans le tableau : différence, puis ln du rapport, puis produit. Additionnez les deux produits. Écrivez deux décimales seulement.'}
]);

/* ---- 4.4 · la boucle de rétroaction ---- */
buildNum('numS4', [
  {id: 'f1', q: '<b>1.</b> Les opérations bloquées ne reçoivent jamais d’étiquette. Combien de fraudes de cette semaine recevront une étiquette ?', a: 50, unit: 'fraudes',
    w: '64 fraudes − 14 fraudes bloquées = 50 fraudes passées, donc 50 étiquettes « fraude ». Les 14 fraudes que le modèle a arrêtées disparaissent des données de réentraînement : ce sont justement celles qu’il sait reconnaître.',
    hint: 'Fraudes de la semaine, moins les fraudes que le modèle a bloquées.'},
  {id: 'f2', q: '<b>2.</b> Parmi les opérations non bloquées, quelle part est une fraude, en pourcentage ? (deux décimales) Le taux réel de la semaine est 64 ÷ 5 600 = 1,14 %.', a: 0.91, tol: 0.012, unit: '%',
    w: '5 600 − 102 = 5 498 opérations non bloquées, dont 50 fraudes : 50 ÷ 5 498 = 0,91 %. Les données étiquetées montrent moins de fraude qu’il n’y en a eu : 0,91 % au lieu de 1,14 %.',
    hint: 'Opérations non bloquées = 5 600 − 102. Divisez les fraudes étiquetées par ce nombre, puis multipliez par 100.'}
]);

/* ---- 4.6 · le budget d'erreur ---- */
buildNum('numS6', [
  {id: 'o1', q: '<b>1.</b> L’objectif est une disponibilité de 99,5 % sur 30 jours. Pendant combien de minutes le service peut-il être arrêté sur ces 30 jours sans manquer l’objectif ?', a: 216, unit: 'minutes',
    w: '30 jours × 24 heures × 60 minutes = 43 200 minutes. 0,5 % de 43 200 = 216 minutes, soit 3 heures 36 minutes par mois.',
    hint: 'Comptez les minutes de 30 jours, puis prenez-en 0,5 %.'},
  {id: 'o2', q: '<b>2.</b> L’objectif est 99,9 % d’appels sans erreur du serveur sur un mois de 54 000 000 d’appels. Combien d’appels en erreur le budget autorise-t-il ?', a: 54000, unit: 'appels',
    w: '0,1 % de 54 000 000 = 54 000 appels en erreur par mois.',
    hint: '100 % − 99,9 % = 0,1 %. Prenez 0,1 % du nombre d’appels.'},
  {id: 'o3', q: '<b>3.</b> Un incident comme celui de la journée 3 survient à l’heure de pointe : 50 appels par seconde, 30 % d’erreurs du serveur, pendant 10 minutes. Quelle part du budget du calcul 2 cet incident dépense-t-il, en pourcentage ? (une décimale)', a: 16.7, tol: 0.01, unit: '% du budget',
    w: '50 appels × 600 secondes = 30 000 appels, dont 30 % en erreur : 9 000. 9 000 ÷ 54 000 = 16,7 %. Dix minutes d’incident dépensent un sixième du budget du mois : six incidents de ce genre, et l’objectif est manqué.',
    hint: 'Appels pendant l’incident = 50 × 600. Erreurs = 30 % de ce nombre. Divisez par le budget du calcul 2.'}
]);

/* ---- 4.8 · le compteur de lignes des deux listes d'indicateurs ---- */
(function () {
  function peindre() {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var n = j4Lines(el.getAttribute('data-count'));
      el.textContent = n >= 5 ? '✓ ' + n + ' lignes écrites.' : n + ' ligne' + (n > 1 ? 's' : '') + ' écrite' + (n > 1 ? 's' : '') + ' sur 5.';
      el.classList.toggle('ok', n >= 5);
    });
  }
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-work]')) peindre(); });
  window.addEventListener('DOMContentLoaded', function () { peindre(); setTimeout(peindre, 1200); });
})();

/* ---- le bouton de connexion du menu ---- */
window.addEventListener('DOMContentLoaded', function () {
  var bouton = document.getElementById('j4-connect');
  function actualiser() {
    bouton.hidden = !!(window.CourseLogin && CourseLogin.current && CourseLogin.current()) || !!(window.AdminGate && AdminGate.isUnlocked());
  }
  bouton.addEventListener('click', function () { if (window.CourseLogin) CourseLogin.open(); });
  actualiser();
  window.addEventListener('statstrack:named', actualiser);
});

/* ---- 4.9 · le quiz ---- */
buildQuiz([
  {q: 'Le PSI de la colonne « type d’opération » passe à 0,11 pendant une semaine. Le modèle bloque le même nombre d’opérations que d’habitude. Que concluez-vous ?',
    opts: ['Le modèle doit être réentraîné le jour même', 'Les données ont changé, et ce changement n’a pas d’effet visible sur les décisions du modèle', 'Le PSI est faux, car il aurait dû rester à 0'], a: 1,
    w: 'Une mesure de dérive dit que les entrées ont changé. Il faut une deuxième mesure, comme la part des opérations bloquées, pour savoir si le modèle en souffre.'},
  {q: 'Une colonne a deux valeurs. En référence : 50 % et 50 %. Cette semaine : 50 % et 50 %. Combien vaut le PSI ?',
    opts: ['0', '0,5', '1'], a: 0,
    w: 'Les différences valent 0 et ln(1) vaut 0 : chaque produit est nul. Le PSI vaut 0 quand les parts sont identiques.'},
  {q: 'Une clinique utilise un modèle qui trie les radios. Un nouvel appareil de radiographie est installé, et les images sont plus claires qu’avant. Comment s’appelle ce changement ?',
    opts: ['Une dérive de concept', 'Une boucle de rétroaction', 'Une dérive des données'], a: 2,
    w: 'Ce sont les entrées qui changent : les images. Ce que signifie une image malade n’a pas changé.'},
  {q: 'Un site de vente utilise un modèle qui repère les faux avis. Les auteurs de faux avis se mettent à écrire comme des clients ordinaires. La longueur et le vocabulaire des avis reçus ne changent pas. Quel indicateur montrera le problème ?',
    opts: ['Le PSI des entrées', 'La part des faux avis repérés, mesurée quand des personnes ont vérifié les avis', 'Le temps de réponse p95'], a: 1,
    w: 'C’est une dérive de concept : les entrées se ressemblent, leur sens a changé. Seules des réponses vérifiées, les étiquettes, la montrent.'},
  {q: 'Le délai des étiquettes est de 7 jours. Une nouvelle fraude commence le 22 novembre. À partir de quelle date le rappel de la semaine du 22 au 28 novembre est-il mesurable en entier ?',
    opts: ['Le 22 novembre', 'Le 29 novembre', 'Le 5 décembre'], a: 2,
    w: 'L’étiquette de la dernière opération de la semaine, le 28 novembre, arrive 7 jours plus tard : le 5 décembre.'},
  {q: 'Un modèle bloque 100 opérations, dont 20 fraudes. La semaine contient 80 fraudes. Combien de fraudes recevront une étiquette si les opérations bloquées n’en reçoivent jamais ?',
    opts: ['60', '80', '20'], a: 0,
    w: '80 − 20 = 60. Les fraudes bloquées n’ont pas eu lieu : personne ne s’en plaint.'},
  {q: 'L’objectif est 99 % de réponses sans erreur sur 200 000 appels par mois. Combien d’appels en erreur le budget autorise-t-il ?',
    opts: ['200', '2 000', '20 000'], a: 1,
    w: '1 % de 200 000 = 2 000 appels.'},
  {q: 'Une alerte se déclenche trois fois par semaine sans qu’il y ait rien à faire. Quel est le risque principal ?',
    opts: ['Le serveur ralentit', 'Le modèle dérive plus vite', 'Les personnes prévenues cessent de la lire, y compris le jour où elle est justifiée'], a: 2,
    w: 'Une alerte sert si elle demande une action. On relève le seuil, on allonge la fenêtre, ou on la remplace par une mesure plus proche du dégât.'},
  {q: 'Vous réentraînez un modèle chaque 1er du mois. Une nouvelle fraude est apparue le 25, et le délai des étiquettes est de 10 jours. Que contient l’entraînement du 1er ?',
    opts: ['Aucune étiquette de la nouvelle fraude', 'Toutes les étiquettes de la nouvelle fraude', 'Seulement les étiquettes de la nouvelle fraude'], a: 0,
    w: 'Les premières étiquettes arrivent le 5 du mois suivant. Le réentraînement du 1er ne peut pas apprendre ce qu’il n’a pas encore reçu.'},
  {q: 'Un nouveau modèle bloque 94 fraudes et 236 clients honnêtes sur une semaine. L’ancien bloque 9 fraudes et 80 clients honnêtes sur la même semaine. Que faut-il pour décider lequel mettre en service ?',
    opts: ['Rien : le nouveau bloque plus de fraudes', 'Le coût d’une fraude manquée et le coût d’un client honnête bloqué, pour comparer les deux résultats', 'Le temps d’entraînement de chaque modèle'], a: 1,
    w: 'Le nouveau modèle arrête 85 fraudes de plus et bloque 156 clients honnêtes de plus. Le choix dépend de ce que coûte chacune des deux erreurs à l’entreprise.'}
], 's9', ['Vous avez expliqué la plupart des décisions.', 'Relisez les explications des questions manquées.', 'Reprenez les sections 4.3, 4.4 et 4.7.']);

bootDay();
if (/^#s[1-9]$/.test(location.hash)) show(location.hash.slice(1));
