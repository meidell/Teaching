#!/usr/bin/env python3
"""MPM 503 · journée 4 · les diapositives qui expliquent les règles du jeu Scrum (scrum-jeu.html), en français.

Même gabarit que la journée 2 : les styles, les raccourcis et render() viennent de j2_slides.py.
Écrit scrum-jeu-slides.html (liée depuis scrum-jeu.html et la journée 4).
⚠ Les chiffres suivent scrum-jeu.js (SJ.ITEMS, SJ.NEWS, le calcul du score) : changez le modèle, changez ces diapositives.
    python3 _build/scrum_slides.py
"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from j2_slides import S, T, ITEMS, render, ROOT  # noqa: E402

SLIDES = [
    {"k": "title", "title": "Le jeu Scrum : huit sprints pour la plateforme de rendez-vous d’une clinique de Dakar",
     "ps": "MPM 503 · Gestion de projet agile et méthodes hybrides<br>Journée 4 · samedi 19 décembre 2026 · les règles du jeu"},

    S("info", "", "Pourquoi ce jeu : chaque rôle de Scrum décide seul, mais les conséquences touchent toute l’équipe",
      '<ul><li>Dans votre projet CAMJ, chaque équipe compte quatre personnes, et chacun fait un peu de tout.</li>'
      '<li>Dans ce jeu, chaque étudiant tient <b>un seul rôle</b> d’une même équipe Scrum, ou le siège d’une partie prenante.</li>'
      '<li>Une <b>partie prenante</b> est une personne qui n’est pas dans l’équipe Scrum mais que le produit touche : ici la directrice de la clinique, le médecin-chef et la déléguée à la protection des données.</li>'
      '<li>Chaque décision change ce que les autres peuvent faire. Le jeu montre pourquoi Scrum fixe qui décide quoi, et ce qui arrive quand un rôle joue seul.</li>'
      '<li>À la fin, vous reliez ce que vous avez vu à votre sprint 4 du CAMJ, qui commence aujourd’hui.</li></ul>'),

    S("info", "", "Le client : la Clinique Baobab, une petite clinique privée de Dakar, inventée pour le jeu",
      T(["Ce qu’il faut savoir", "Les chiffres du jeu"], [
          ["Le personnel", "8 médecins et 4 dentistes."],
          ["Le problème", "Les patients réservent par téléphone, et 30 % d’entre eux ne viennent pas au rendez-vous. Un rendez-vous manqué est une heure de cabinet payée pour rien."],
          ["Le budget", "40 millions de francs CFA, environ 61 000 € (1 € = 655,957 FCFA, un taux fixe). Un sprint coûte environ 4 millions de FCFA."],
          ["La durée", "Huit sprints de deux semaines, du 4 janvier au 23 avril 2027."],
          ["Ce qui est inventé", "La clinique, les personnes, les chiffres et les événements."]])),

    S("info", "", "La plateforme permet à un patient de réserver, de payer un acompte et de recevoir un rappel",
      '<ul><li>Un patient choisit une consultation, réserve un créneau libre chez un médecin ou un dentiste, et paie un <b>acompte</b> (une avance sur le prix) par Wave ou Orange Money, les deux services de paiement par téléphone les plus utilisés au Sénégal.</li>'
      '<li>Il reçoit un rappel par SMS la veille du rendez-vous.</li>'
      '<li>Les praticiens ouvrent leurs créneaux dans un agenda et tiennent le <b>dossier médical</b> du patient : allergies, antécédents, traitements.</li>'
      '<li>Un dossier médical contient des <b>données de santé</b>. Au Sénégal, la loi n° 2008-12 protège les données personnelles, et la Commission de protection des données personnelles (CDP) la fait respecter.</li>'
      '<li>Les données de santé sont des données sensibles : il faut le consentement du patient, des accès limités et une trace de chaque consultation du dossier. Le jeu simplifie ces règles.</li></ul>'),

    S("info", "", "Une seule équipe joue, et chaque étudiant prend l’un des huit rôles",
      T(["Rôle", "Ce que vous décidez à chaque sprint"], [
          ["Product Owner", "Quels éléments entrent dans le sprint, et dans quel ordre. S’il faut accepter une demande de la directrice en plein sprint."],
          ["Scrum Master", "Si le sprint est protégé. Ce que l’équipe change après la rétrospective."],
          ["Développeur·se front-end", "Le rythme de travail et la part du temps passée à réduire la dette technique."],
          ["Développeur·se back-end", "Les mêmes choix, plus l’hébergement de la plateforme."],
          ["Testeur·se", "La façon de tester et une définition de « terminé » stricte ou non."],
          ["Délégué·e à la protection des données", "Le niveau de protection, et si les éléments avec des données de santé peuvent être mis en ligne."],
          ["Directrice de la clinique (la cliente)", "Une demande urgente en plein sprint, le budget du sprint, sa venue à la revue."],
          ["Médecin-chef", "Sa venue à la revue, l’élément qu’il ou elle réclame, la formation des praticiens."]], sm=True)
      + '<p>Un rôle que personne ne prend joue chaque sprint la décision la plus prudente.</p>', True),

    S("info", "", "Votre décision change ce que les autres rôles peuvent faire",
      T(["Si…", "alors…"], [
          ["le Product Owner met plus d’éléments que la capacité dans le sprint", "l’équipe s’épuise et le moral baisse."],
          ["les développeurs travaillent vite ou font des heures supplémentaires", "ils terminent plus de points, mais créent des défauts pour le testeur et de la dette pour tous les sprints suivants."],
          ["la déléguée refuse la mise en ligne des données de santé", "les éléments terminés attendent hors ligne et ne rapportent rien au Product Owner."],
          ["la directrice demande un ajout en plein sprint sans que le Scrum Master protège le sprint", "l’équipe perd un quart de sa capacité si le Product Owner accepte."],
          ["personne ne vient à la revue du sprint", "l’équipe construit sans avis du client, et tout ce qui sort ensuite rapporte moins."],
          ["le back-end héberge la plateforme dans la clinique", "elle s’arrête pendant les coupures de courant du sprint 3."]], sm=True), True),

    S("do", "", "Un sprint du jeu se déroule en six étapes",
      ITEMS([
          "L’écran de la salle affiche l’événement du sprint et lance le compte à rebours : dix minutes au sprint 1, sept minutes ensuite.",
          "Le Product Owner, le Scrum Master et les deux développeurs tiennent ensemble le Sprint Planning : ils choisissent les éléments et la façon de travailler.",
          "Les parties prenantes peuvent faire pression : la directrice, le médecin-chef et la déléguée disent ce qu’ils veulent, à voix haute.",
          "Chacun choisit sa décision sur son propre ordinateur et appuie sur « Envoyer ma décision ». Vous pouvez la changer et la renvoyer jusqu’à la fin du temps ; la dernière compte.",
          "L’enseignant clôt le sprint. Le jeu calcule ce que l’équipe a terminé, mis en ligne, raté, et ce que chacun en pense.",
          "L’écran montre les résultats. Lisez ensemble « Qui a décidé quoi », comme dans une revue du sprint, puis décidez ce que vous changez, comme dans une rétrospective."])),

    S("info", "", "Le Product Backlog : seize éléments, 96 de valeur au total",
      T(["Élément", "Ce que l’utilisateur obtient", "Points", "Valeur", "Remarque"], [
          ["B1", "Catalogue des consultations et des tarifs", "3", "5", ""],
          ["B2", "Compte patient avec un code reçu par SMS", "5", "6", "demande l’accord de la déléguée"],
          ["B3", "Prise de rendez-vous en ligne", "8", "13", "ne rapporte rien sans B5"],
          ["B4", "Rappel par SMS 24 heures avant", "3", "5", "ne rapporte rien sans B3"],
          ["B5", "Agenda des praticiens", "5", "8", ""],
          ["B6", "Acompte par Wave ou Orange Money", "8", "9", "ne rapporte rien sans B3"],
          ["B7", "Dossier médical du patient", "8", "8", "demande l’accord de la déléguée"],
          ["B8", "Consentement et page sur l’usage des données", "3", "3", ""],
          ["B9", "Chiffrement et journal de chaque accès", "5", "3", ""],
          ["B10–B16", "Annulation, wolof, téléconsultation, tableau de bord, ordonnance PDF, version légère, sauvegarde", "3 à 13", "3 à 8", "sont détaillés sur la page du jeu"]], sm=True)
      + '<p>Les <b>points</b> mesurent la taille d’un élément ; la <b>valeur</b> mesure ce qu’il apporte une fois en ligne.</p>', True),

    S("info", "", "Trois mots du jeu : la capacité, la dette technique et le défaut",
      '<ul><li>La <b>capacité</b> est le nombre de points que l’équipe peut terminer en un sprint : environ 20 au départ. Elle baisse avec la dette, avec un moral bas et quand une demande entre en plein sprint.</li>'
      '<li>La <b>dette technique</b> est le code écrit vite qu’il faudra reprendre. Plus elle monte, plus chaque sprint suivant avance lentement. Les développeurs la réduisent en y passant 10 % ou 20 % de leur temps.</li>'
      '<li>Un <b>défaut</b> est une erreur du logiciel. S’il passe les tests, un patient ou un praticien le trouve, et sa satisfaction baisse. Le corriger au sprint suivant coûte 1,5 point.</li>'
      '<li>Avec une <b>définition de « terminé » stricte</b>, un élément avec un défaut reste hors ligne et repart en correction : l’équipe livre moins, mais les utilisateurs ne voient pas le défaut.</li>'
      '<li>Un élément commencé mais pas terminé garde le travail fait : il finira au sprint suivant.</li></ul>'),

    S("info", "", "Une demande de la directrice en plein sprint a trois issues possibles",
      T(["Le Scrum Master protège-t-il le sprint ?", "Le Product Owner…", "Ce qui arrive"], [
          ["Oui", "accepte", "La demande va dans le Product Backlog pour un prochain sprint. La directrice accepte d’attendre."],
          ["Oui", "refuse", "La capacité reste entière, mais la directrice se sent peu écoutée."],
          ["Non", "accepte", "La demande entre dans ce sprint : la directrice est contente, l’équipe perd un quart de sa capacité et le moral baisse."],
          ["Non", "refuse", "La discussion coûte du temps et la directrice est mécontente."]])
      + '<p>Au sprint 5, la directrice peut demander d’exporter la liste de tous les patients dans un tableur. Sans protection stricte des données, ce fichier fait chuter la conformité.</p>', True),

    S("info", "", "La déléguée à la protection des données décide du niveau de protection et de la mise en ligne",
      T(["Choix", "Ce que cela coûte", "Ce que cela rapporte"], [
          ["Protection stricte", "30 % de travail en plus sur les éléments avec des données de santé.", "La conformité monte, le risque d’incident baisse."],
          ["Protection standard", "10 % de travail en plus.", "La conformité monte un peu."],
          ["Protection minimale", "Pas de travail en plus.", "La conformité baisse dès que des données sont en ligne, et les incidents sont plus fréquents."],
          ["Refuser la mise en ligne", "Les éléments terminés avec des données de santé attendent hors ligne.", "Rien n’est exposé, mais rien ne rapporte de valeur."]], sm=True)
      + '<p>Le développeur back-end choisit l’hébergement au sprint 1 : un serveur dans la clinique (bon marché, s’arrête pendant les coupures), un service cloud hors du Sénégal (il faut l’autorisation de la CDP) ou un centre de données au Sénégal. En changer ensuite coûte 2 millions de FCFA et 4 points.</p>', True),

    S("info", "", "Chaque sprint apporte un événement qui met une décision à l’épreuve",
      T(["Sprint", "L’événement", "Ce qu’il met à l’épreuve"], [
          ["1", "Lancement du projet.", "L’ordre du Product Backlog et le choix de l’hébergement."],
          ["2", "Les dentistes demandent un acompte en ligne.", "La priorité donnée au paiement (B6)."],
          ["3", "Coupures de courant pendant trois jours.", "Un serveur dans la clinique sans sauvegarde testée (B16) perd des rendez-vous."],
          ["4", "La presse annonce la réservation en ligne pour le 1er mars.", "Le jalon : B3 et B5 en ligne à la fin du sprint, sinon la satisfaction de la direction chute."],
          ["5", "La CDP contrôle la clinique.", "Si la conformité est sous 60, la clinique paie 5 millions de FCFA d’amende."],
          ["6", "Une développeuse est malade une semaine.", "La capacité baisse de 20 %, sauf si la directrice paie un renfort."],
          ["7", "Une campagne gratuite de dépistage triple les connexions.", "La version légère (B15) ou un hébergement solide."],
          ["8", "La revue finale devant le conseil d’administration.", "Tout le reste : valeur, conformité, budget, praticiens."]], sm=True), True),

    S("info", "", "Votre score personnel dépend d’abord du score de l’équipe",
      '<p>Le <b>score de l’équipe</b>, sur 100, additionne six mesures :</p>'
      + T(["Mesure", "Part du score"], [
          ["La valeur livrée (en % du total de 96)", "35 %"],
          ["La satisfaction de la direction", "15 %"],
          ["La satisfaction des praticiens", "15 %"],
          ["La conformité des données de santé", "15 %"],
          ["Le moral de l’équipe", "10 %"],
          ["Le budget (un budget dépassé fait chuter cette part)", "10 %"]], sm=True)
      + '<p>Votre <b>score personnel</b> vaut 60 % du score de l’équipe et 40 % de la mesure de votre rôle (par exemple la conformité pour la déléguée, les défauts évités pour le testeur). Un rôle qui gagne seul en faisant perdre l’équipe perd donc aussi.</p>', True),

    S("do", "", "Prenez votre rôle maintenant, sur votre propre ordinateur",
      ITEMS([
          "Ouvrez la page du jeu : janerikmeidell.com/UMEF/gestion-agile/scrum-jeu.html (le lien est en haut de la journée 4).",
          "Connectez-vous avec votre nom et votre mot de passe du cours, avec le bouton en bas à droite.",
          "À l’étape 1 de la page, choisissez le rôle que l’enseignant vous a attribué et écrivez votre prénom, puis appuyez sur « Prendre ce rôle ».",
          "Vérifiez que votre rôle apparaît sur l’écran de la salle.",
          "Lisez sur la page la partie qui décrit votre rôle et le Product Backlog pendant que les autres s’inscrivent."])),

    S("info", "", "Après chaque sprint, l’écran et votre page montrent les mêmes résultats",
      '<ul><li>Neuf indicateurs de l’équipe, avec leur variation pendant le sprint : score de l’équipe, valeur livrée, satisfaction de la direction et des praticiens, conformité, moral, budget restant, dette technique, défauts ouverts.</li>'
      '<li>Ce qui est arrivé pendant le sprint, en phrases.</li>'
      '<li>Le travail du sprint : la capacité réelle, les éléments terminés, mis en ligne, bloqués par les tests, en attente de la déléguée, et commencés.</li>'
      '<li>Qui a décidé quoi : la décision de chaque rôle, en une phrase.</li>'
      '<li>Une courbe des indicateurs, sprint après sprint, et le classement des joueurs.</li></ul>'
      '<p>Sur votre page, vous voyez aussi votre score personnel et comment il est calculé.</p>'),

    S("do", "", "Le bilan après le huitième sprint : cinq questions, à l’oral",
      ITEMS([
          "Quel sprint a fait le plus baisser le score de l’équipe ? Quel rôle a décidé ce qui l’a causé, et quel autre rôle aurait pu l’empêcher ?",
          "Le Scrum Master a-t-il protégé les sprints ? Comparez la capacité, le moral et la satisfaction de la directrice avec et sans protection.",
          "Les parties prenantes sont-elles venues aux revues ? Qu’est-ce que cela a changé pour la valeur livrée ?",
          "Le jalon du sprint 4 a-t-il été tenu ? Quel ordre du Product Backlog l’a rendu possible ou impossible ?",
          "Dans votre projet CAMJ, quelle décision de ce jeu correspond à une situation réelle de votre équipe ? Que ferez-vous autrement au sprint 4 ?"])
      + '<p>Notez une phrase par question pour le dossier de votre projet.</p>'),
]

FOOT = "MPM 503 · Journée 4 · le jeu Scrum"


def build():
    html = render(SLIDES, "MPM 503 · Journée 4 · les règles du jeu Scrum", FOOT)
    open(os.path.join(ROOT, "scrum-jeu-slides.html"), "w", encoding="utf-8").write(html)
    print("slides:", len(SLIDES))


if __name__ == "__main__":
    build()
