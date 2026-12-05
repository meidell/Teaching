#!/usr/bin/env python3
"""MPM 503 · journée 2 · les diapositives de l'après-midi (le projet du CAMJ, sections 2.9 à 2.12), en français.

Même gabarit que le matin : les styles, les raccourcis et render() viennent de j2_slides.py.
Écrit trois fichiers :
  _private/journee2-apres-midi-slides.html            avec les diapositives « Solution » (exemples pour l'enseignant)
  journee2-apres-midi-slides-enseignant.html          la même, publique mais liée nulle part
  journee2-apres-midi-slides.html                     sans les diapositives « Solution », liée depuis la page et le hub
⚠ Aucune réponse cachée du client (fiche _private/camj-client-enseignant.md) ne va dans ce jeu :
la version enseignant est publique. Le contenu suit journee2.html, sections p1 à p4.
    python3 _build/j2pm_slides.py
"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from j2_slides import S, PART, T, ITEMS, CHIPS, render, ROOT  # noqa: E402

LETTER = ('<div class="letter"><div class="from">De : Marc Ducret, directeur du CAMJ · À : votre équipe · Objet : une plateforme de formation pour nos apprenti·e·s</div>'
          '<p>Bonjour,</p>'
          '<p>Le CAMJ, Centre d’Apprentissage des Montagnes Jurassiennes, forme des apprenti·e·s en mécanique et en microtechnique, dans huit métiers, à La Chaux-de-Fonds et à Couvet. '
          'Nos apprenti·e·s passent leurs premières années dans nos ateliers, puis rejoignent l’une de nos 44 entreprises partenaires.</p>'
          '<p>Aujourd’hui, nos formateurs envoient leurs cours en PDF par e-mail, les tests se font sur papier, et les entreprises ne savent pas ce que leur apprenti·e a appris chez nous. '
          'Il nous faut une plateforme de formation en ligne, simple, qui marche sur le téléphone des apprenti·e·s. Je voudrais la présenter à notre conseil de fondation le samedi 16 janvier.</p>'
          '<p>Pouvez-vous venir en parler avec moi samedi ?</p><p>Marc Ducret</p></div>')

SLIDES = [
    {"k": "title", "title": "Un client vous demande une plateforme de formation en ligne : l’entretien, le Product Backlog et le sprint 1",
     "ps": "MPM 503 · Gestion de projet agile et méthodes hybrides<br>Journée 2 · samedi 5 décembre 2026 · l’après-midi"},
    S("info", "", "Le projet jusqu’au 16 janvier 2027 : une vraie plateforme de formation, construite par vous et mise en ligne",
      '<ul><li>La classe conduit un vrai projet avec Scrum : la plateforme de formation en ligne (LMS) d’un centre de formation d’apprentis, le CAMJ.</li>'
      '<li>Une plateforme de formation en ligne, en anglais <i>learning management system</i> (LMS), est un site où les apprenti·e·s suivent des cours et font des quiz, et où leurs formateurs voient qui a fait quoi.</li>'
      '<li>La classe forme <b>deux équipes Scrum de quatre</b>. Chaque équipe a un Product Owner, un Scrum Master et deux Developers, et construit sa propre version de la plateforme.</li>'
      '<li>Chaque équipe construit sa plateforme elle-même avec ses assistants d’IA garde son code sur GitHub et le met en ligne sur Render, à sa propre adresse.</li>'
      '<li>La plateforme doit être <b>terminée le samedi 16 janvier 2027</b>, quand le client la présente à son conseil de fondation : cinq sprints d’ici là.</li>'
      '<li>L’enseignant joue seulement les personnes extérieures à l’équipe : le client, les apprenti·e·s, les formateurs, les entreprises partenaires.</li>'
      '<li>Votre note de projet dépend de la façon dont vous menez ce travail, pas de la qualité de votre code.</li></ul>'),
    S("info", "", "Ce que vous écrivez cet après-midi, section par section",
      T(["Section", "Ce que vous écrivez", "À quoi cela sert"], [
          ["2.9", "Au moins douze questions pour le client, sous cinq titres.", "Ne rien oublier pendant l’entretien."],
          ["2.10", "Les réponses du client et la liste des parties prenantes.", "La matière du Product Backlog."],
          ["2.11", "L’objectif de produit, le Product Backlog ordonné et la définition de « terminé ».", "Le cap des cinq sprints et la règle de qualité."],
          ["2.12", "L’objectif du sprint 1, les éléments et leurs critères, le plan des tâches, l’adresse de la plateforme.", "La première version en ligne aujourd’hui."],
          ["2.13", "En devoir : l’organisation, le bilan des sprints 1 et 2, l’amélioration choisie.", "Deux sprints complets d’ici au 12 décembre."]])),

    PART("Bloc 3 · 13h30–15h00", "Préparer, puis mener l’entretien de découverte avec le client", "Sections 2.9 et 2.10"),
    S("info", "2.9", "Le message que le client vous a envoyé", LETTER, True),
    S("info", "2.9", "Le CAMJ est inventé ; une démonstration montre ce qu’une plateforme de formation peut offrir",
      '<ul><li>Le CAMJ et toutes les personnes du projet sont inventés. Le centre ressemble aux vrais centres de formation de l’Arc jurassien : mêmes métiers, mêmes villes, même calendrier.</li>'
      '<li>La <b>démonstration</b> (lien dans la section 2.9 : caaj-demo.onrender.com) est une plateforme de formation pour un centre d’apprentissage de ce genre.</li>'
      '<li>Elle montre ce qu’une telle plateforme offre à chaque sorte d’utilisateur : l’apprenti·e, le formateur, l’entreprise partenaire, la direction.</li>'
      '<li>Ne la recopiez pas : votre plateforme part de ce que <b>votre</b> client vous dira.</li></ul>'
      '<p>Un <b>entretien de découverte</b> est la première conversation avec un client, où l’équipe cherche à comprendre son besoin avant de proposer quoi que ce soit. Un bon entretien vous évite de construire pendant six semaines une plateforme dont le client ne voulait pas.</p>'),
    S("do", "2.9", "Formez deux équipes de quatre et répartissez les responsabilités",
      T(["Qui", "Ce que cette personne fait dans le projet"], [
          ["Product Owner (une personne)", "Parle au client. Décide de l’ordre du Product Backlog. Accepte ou refuse chaque élément livré."],
          ["Scrum Master (une personne)", "Tient les événements. Fait lever les obstacles. Ouvre chaque sprint dans Jira."],
          ["Developers (deux personnes)", "Écrivent les textes, font écrire le code par leur assistant d’IA, testent sur téléphone et sur ordinateur."],
          ["L’intégrateur (l’un des deux Developers)", "Le seul de l’équipe qui fusionne le travail dans <code>main</code> sur GitHub ; Render publie alors tout seul."],
          ["Les parties prenantes (l’enseignant)", "Le directeur, les apprenti·e·s, les formateurs, les entreprises : ils vous écrivent pendant les sprints."]])),
    S("do", "2.9", "Parcourez la démonstration, chacun une vue différente",
      '<ol><li>Ouvrez la démonstration depuis la section 2.9.</li>'
      '<li>Chaque membre de l’équipe prend une vue différente :</li></ol>'
      + CHIPS(["Apprenti·e", "Formateur", "Entreprise partenaire", "Direction"])
      + '<ol start="3"><li>Chacun note deux choses que cette personne fait sur la plateforme, et une question à poser au client à ce sujet. Exemple : « Un formateur voit les résultats de sa classe. Question : qui fait passer les tests aujourd’hui, et comment ? »</li>'
      '<li>Mettez vos notes en commun : elles vous donnent des idées de questions pour le client.</li></ol>'),
    S("do", "2.9", "Écrivez au moins douze questions pour le client, sous cinq titres",
      T(["Titre", "Ce que vous cherchez à savoir"], [
          ["Le but", "Pourquoi une plateforme maintenant, et ce qu’elle doit changer pour le centre."],
          ["Les utilisateurs", "Qui se sert de la plateforme, sur quel appareil, et pour faire quoi."],
          ["Le contenu", "Quels cours et quels tests mettre sur la plateforme, et qui les fournit."],
          ["Les contraintes", "Les dates, la langue, les règles à respecter, ce qui est interdit."],
          ["Le succès", "À quoi le client verra, en janvier, que le projet a réussi."]])
      + '<p>Écrivez les questions dans la première case de la section 2.9.</p>'),
    S("keep", "2.9", "Une question ouverte apprend plus qu’une question fermée",
      '<p>Une <b>question fermée</b> se répond par oui ou par non. Une <b>question ouverte</b> oblige le client à raconter, et il dit alors des choses auxquelles vous n’aviez pas pensé.</p>'
      + T(["Question fermée", "Question ouverte"], [
          ["« Voulez-vous des quiz ? »", "« Racontez-moi comment un formateur fait passer un test aujourd’hui. »"],
          ["« La plateforme doit-elle être moderne ? »", "« Montrez-moi un outil en ligne que vos formateurs aiment, et dites-moi ce qui leur plaît dedans. »"],
          ["« Avez-vous beaucoup d’apprentis ? »", "« Combien d’apprenti·e·s et de formateurs utiliseraient la plateforme, et dans quels métiers ? »"]])
      + '<p>Demandez des exemples et des chiffres. Le client ne dit pas tout spontanément : certaines informations n’arrivent que si vous posez la bonne question.</p>'),
    S("sol", "2.9", "Exemples de questions, deux par titre",
      T(["Titre", "Exemples"], [
          ["Le but", "Qu’est-ce qui ne va pas avec les PDF et les tests sur papier ? Que doit pouvoir faire un·e apprenti·e en priorité ?"],
          ["Les utilisateurs", "Qui se servira de la plateforme, et sur quel appareil ? Que doit voir un formateur ? Et une entreprise partenaire ?"],
          ["Le contenu", "Quel cours mettre en premier ? Qui écrit les cours et les questions des tests ?"],
          ["Les contraintes", "Quelles dates comptent pour vous ? Qui a le droit de voir les résultats d’un·e apprenti·e ? Tutoie-t-on les apprenti·e·s ?"],
          ["Le succès", "À quel chiffre verrez-vous que la plateforme marche ? Que voulez-vous pouvoir montrer au conseil de fondation ?"]], sm=True), True),
    S("do", "2.10", "Menez l’entretien avec le directeur du CAMJ",
      '<ol><li><b>Les deux équipes rencontrent le client ensemble. Les deux Product Owners mènent l’entretien</b> et posent leurs questions à tour de rôle ; les autres membres posent une question chacun. Un Scrum Master annonce quand il reste dix minutes.</li>'
      '<li><b>Dans chaque équipe, un Developer prend des notes</b> dans la case « réponses » de la section 2.10. Il cite les mots exacts du client quand ils comptent, par exemple « un apprenti doit pouvoir faire le test sur son téléphone ».</li>'
      '<li><b>Reformulez avant de partir.</b> Chaque Product Owner résume en trois phrases ce que son équipe a compris et demande au client : « Est-ce juste ? Qu’avons-nous oublié ? »</li>'
      '<li><b>Notez les parties prenantes</b> : toutes les personnes citées pendant l’entretien, avec ce que chacune veut trouver ou faire sur la plateforme. L’enseignant les jouera pendant les six semaines.</li></ol>'
      '<p>Ce que vous ne notez pas aujourd’hui, vous devrez le redemander, et le client s’en souviendra.</p>', True),
    S("keep", "2.10", "Vérifiez vos notes : quelqu’un d’absent doit pouvoir répondre à cinq questions",
      ITEMS(["Qui sont les utilisateurs les plus importants de la plateforme ?",
             "Que doivent-ils pouvoir faire sur la plateforme ?",
             "Quelle date compte pour le client, et pourquoi ?",
             "Qui fournit les cours et les questions des tests ?",
             "À quoi le client verra-t-il que le projet a réussi ?"])
      + '<p>Si une réponse manque, envoyez une question écrite au client par la messagerie du cours.</p>'),

    PART("Bloc 4 · 15h15–16h45", "Transformer l’entretien en artefacts, planifier le sprint 1 et mettre la plateforme en ligne", "Sections 2.11 à 2.13"),
    S("info", "2.11", "Avant de planifier, l’équipe écrit deux artefacts et un engagement",
      '<p>Vous transformez maintenant les notes de l’entretien en trois textes. Ils guident les cinq sprints et forment la base de votre dossier de projet.</p>'
      + T(["Ce que vous écrivez", "Ce que c’est (vu ce matin)"], [
          ["L’objectif de produit", "L’état que la plateforme doit atteindre le 16 janvier. C’est l’engagement du Product Backlog."],
          ["Le Product Backlog", "La liste ordonnée de tout ce qui pourrait améliorer la plateforme."],
          ["La définition de « terminé »", "Les conditions qu’un élément doit remplir avant d’être annoncé comme terminé. C’est l’engagement de l’incrément."]])),
    S("do", "2.11", "Écrivez l’objectif de produit en une ou deux phrases",
      '<ul><li>Il décrit l’état de la plateforme le <b>16 janvier 2027</b>, quand le client la présente.</li>'
      '<li>Il contient un résultat que l’on peut <b>constater</b> : quelqu’un peut vérifier s’il est atteint ou non.</li>'
      '<li>Il part de ce que <b>votre</b> client a dit pendant l’entretien.</li></ul>'
      '<p>Exemple, à ne pas recopier : « Un·e apprenti·e de première année suit un cours sur son téléphone et fait le test qui le termine, et son formateur voit le résultat sans papier. »</p>'
      + T(["Objectif qu’on ne peut pas vérifier", "Objectif qu’on peut vérifier"], [
          ["« Une plateforme moderne et facile. »", "« Un formateur voit en une minute qui, dans sa classe, a réussi le test de sécurité. »"]])),
    S("do", "2.11", "Écrivez dix à quinze éléments de Product Backlog, chacun avec sa vérification",
      '<p>Chaque élément dit <b>qui peut faire quoi</b> sur la plateforme, puis, après un tiret, <b>comment on vérifie</b> que c’est fait.</p>'
      '<p>Exemple : « Un formateur voit les résultats du quiz de sécurité de sa classe — un tableau donne, pour chaque apprenti·e, le score et la date. »</p>'
      + T(["Élément qui nomme une page", "Élément qui dit ce qu’une personne peut faire"], [
          ["<span class=\"bad\">« Page des cours »</span>", "<span class=\"good\">« Un·e apprenti·e voit la liste des cours de son métier et ceux qu’il lui reste à faire — la liste tient sur un écran de téléphone, les cours terminés sont cochés. »</span>"],
          ["<span class=\"bad\">« Quiz »</span>", "<span class=\"good\">« Un·e apprenti·e répond au quiz de sécurité et voit son score — cinq questions à choix multiple, le score s’affiche dès la validation et reste enregistré. »</span>"]], sm=True)
      + '<p>En journée 3, vous apprendrez à écrire ces éléments sous forme de récits utilisateur.</p>', True),
    S("do", "2.11", "Ordonnez le Product Backlog et montrez l’ordre au client",
      '<ol><li>Le Product Owner place en haut ce qui rapproche le plus de l’objectif de produit.</li>'
      '<li>Il place aussi en haut ce que le client a présenté comme urgent.</li>'
      '<li>Chaque élément a une place différente : deux éléments ne peuvent pas être « aussi importants ».</li>'
      '<li>Le Product Owner montre l’ordre au client et note s’il le change.</li></ol>'
      '<p>Seuls les éléments du haut doivent être précis ce soir. Ceux du bas peuvent rester vagues : vous les préciserez pendant l’affinage des semaines suivantes.</p>'),
    S("do", "2.11", "Écrivez la définition de « terminé » de la plateforme : quatre à six conditions",
      '<p>Chaque condition vaut pour <b>tous</b> les éléments de la plateforme. Pensez à :</p>'
      '<ul><li>le téléphone : l’élément fonctionne-t-il sur un petit écran ?</li><li>la langue : le texte est-il relu, sans faute, dans le bon ton ?</li>'
      '<li>les liens : chaque lien mène-t-il au bon endroit ?</li><li>les données : toutes les personnes d’exemple sont-elles inventées ?</li><li>ce qui marchait avant : rien n’est-il cassé ?</li></ul>'
      '<p>Une condition par ligne, dans la troisième case de la section 2.11.</p>'),
    S("sol", "2.11", "Une définition de « terminé » possible",
      ITEMS(["L’élément est en ligne à l’adresse de la plateforme.",
             "Il fonctionne sur un téléphone de 390 pixels de large et sur un ordinateur.",
             "Ses textes sont relus par un autre membre de l’équipe, sans faute, en tutoyant les apprenti·e·s et en vouvoyant les entreprises (si le client l’a demandé).",
             "Il n’utilise que des personnes et des notes inventées.",
             "Chaque lien et chaque bouton de l’élément mène au bon endroit.",
             "Ses critères d’acceptation sont vérifiés et notés dans Jira.",
             "Ce qui marchait avant la livraison marche encore."]), True),
    S("do", "2.11", "Reportez les trois textes dans Jira",
      T(["Ce que vous avez écrit", "Où le mettre dans Jira"], [
          ["L’objectif de produit", "La description du projet."],
          ["Le Product Backlog", "La vue « Backlog » : un ticket par élément, dans l’ordre du Product Owner. La vérification va dans la description du ticket."],
          ["La définition de « terminé »", "La description du projet, sous l’objectif de produit."]])),
    S("info", "2.12", "Les cinq sprints du projet : la plateforme est terminée le 16 janvier 2027",
      T(["Sprint", "Dates", "Planifié", "Examiné à la revue"], [
          ["Sprint 1", "Samedi 5 → mercredi 9 décembre, 20h00", "Aujourd’hui, en classe", "Par écrit : le client répond jeudi 10 décembre à midi"],
          ["Sprint 2", "Jeudi 10 → vendredi 11 décembre, au soir", "Jeudi soir, en ligne", "Journée 3, samedi 12 décembre"],
          ["Sprint 3", "12 → 19 décembre 2026", "Journée 3", "Journée 4, samedi 19 décembre"],
          ["Sprint 4", "19 décembre 2026 → 9 janvier 2027, vacances comprises", "Journée 4", "Journée 5, samedi 9 janvier"],
          ["Sprint 5", "9 → 16 janvier 2027", "Journée 5", "Journée 6, samedi 16 janvier : la plateforme terminée, présentée au client"]], sm=True)
      + '<p>Deux sprints courts cette semaine : deux cycles complets avant la journée 3 vous apprennent Scrum plus vite qu’un seul.</p>', True),
    S("info", "2.12", "Comment une équipe de quatre construit sa plateforme",
      T(["Qui", "Ce que cette personne fait"], [
          ["Product Owner", "Parle au client. Ordonne le Product Backlog. Vérifie chaque élément livré avec ses critères d’acceptation et dit s’il l’accepte."],
          ["Scrum Master", "Tient le Daily Scrum, la rétrospective et la planification. Fait lever les obstacles. Renvoie au Product Owner toute demande qui arrive directement à un Developer."],
          ["Les deux Developers", "Chacun prend un élément : il écrit les textes, demande le code à son assistant d’IA, teste la page sur téléphone, puis passe à l’élément suivant."],
          ["L’intégrateur (l’un des deux Developers)", "Crée le dépôt GitHub et le site sur Render. Relit chaque pull request et la fusionne dans <code>main</code> ; Render publie alors tout seul. Il est le seul de l’équipe à fusionner."]])
      + '<p>Dans une équipe de quatre, le Product Owner et le Scrum Master aident aussi à écrire les textes et à tester. L’équipe s’organise elle-même : cette organisation est une proposition, qu’elle peut changer.</p>'),
    S("keep", "2.12", "Quatre règles pour construire la plateforme à quatre avec des assistants d’IA",
      '<ol><li><b>Une page = un fichier</b> : <code>index.html</code>, <code>cours.html</code>, <code>module.html</code>, <code>formateur.html</code>… Les données d’exemple, inventées, sont dans un seul fichier, <code>donnees.js</code>. Deux personnes ne modifient jamais le même fichier en même temps.</li>'
      '<li><b>Un même bloc de style</b>, écrit une fois et collé dans chaque demande à l’assistant, pour que toutes les pages se ressemblent.</li>'
      '<li><b>Les cours et les quiz viennent de vous</b>, à partir de ce que le client a dit. Relisez chaque texte que l’assistant propose. Ce que vous ne savez pas s’écrit « contenu à fournir » et devient une question pour le client.</li>'
      '<li><b>Seul l’intégrateur fusionne</b> : chacun travaille dans sa branche et ouvre une pull request ; l’intégrateur la fusionne dans <code>main</code>, et Render met la plateforme en ligne. Les scores des quiz vont dans une base de données Supabase, que le formateur lit depuis son ordinateur.</li></ol>'),
    S("do", "2.12", "Tenez la planification du sprint 1 : trois questions",
      T(["Question", "Ce que vous écrivez sur la page"], [
          ["1. Pourquoi ce sprint ?", "L’objectif du sprint 1 en une phrase : ce qu’un utilisateur pourra faire sur la plateforme mercredi soir. Le sprint dure quatre jours : visez petit et visible, par exemple choisir son profil et suivre un premier cours avec son quiz, sur téléphone."],
          ["2. Quoi ?", "Les éléments que les Developers peuvent <b>terminer</b> d’ici mercredi, avec leurs critères d’acceptation. Les Developers décident de la quantité : comptez les heures que chacun peut donner."],
          ["3. Comment ?", "Des tâches d’un jour ou moins, chacune avec un nom et un jour, dans Jira : le sprint 1, son objectif, sa fin mercredi 9 décembre à 20h00."]])),
    S("keep", "2.12", "Un élément que l’on peut vérifier, et une demande que l’assistant peut construire",
      T(["Trop vague", "Précis"], [
          ["<span class=\"bad\">« Une belle page de cours. »</span>", "<span class=\"good\">« Un·e apprenti·e répond aux cinq questions du quiz sur son téléphone et voit son score. »</span>"],
          ["<span class=\"bad\">« Fais une page de quiz. »</span>", "<span class=\"good\">« Écris module.html : le cours ci-dessous, puis ces cinq questions à choix multiple ; à la validation, affiche le score et ajoute-le à la table resultats de Supabase ; le style ci-dessous. »</span>"]], sm=True)
      + '<p>Le Product Owner doit pouvoir dire oui ou non à chaque élément. L’assistant doit recevoir les textes exacts : sinon il en invente.</p>'),
    S("do", "2.12", "Mettez la première version en ligne avant la fin du cours",
      '<ol><li>Dans chaque équipe, l’intégrateur crée le dépôt GitHub et le site sur Render, et y publie une première page, même simple. Les étapes : la page « Les outils du projet » du cours.</li>'
      '<li>Il écrit l’adresse dans la quatrième case de la section 2.12 et la donne à son équipe.</li>'
      '<li>Le Scrum Master ouvre le sprint 1 dans Jira, avec son objectif et sa fin : mercredi 9 décembre, 20h00.</li>'
      '<li>Le Product Owner envoie l’adresse au client par la messagerie du cours.</li>'
      '<li>L’équipe fixe l’heure et le canal du Daily Scrum de la semaine.</li></ol>'),
    S("info", "2.13", "Les devoirs : deux sprints complets d’ici au samedi 12 décembre",
      T(["Quand", "Ce que l’équipe fait"], [
          ["Chaque jour, dimanche à vendredi", "Un Daily Scrum de 15 minutes, en ligne, à l’heure fixée aujourd’hui. Le tableau Jira est à jour le jour même."],
          ["Mercredi 9 décembre, 20h00", "Fin du sprint 1. Chaque Product Owner envoie au client l’adresse de sa plateforme, ce qui est terminé et ce qui ne l’est pas. Rétrospective en ligne, une demi-heure au plus : une amélioration."],
          ["Jeudi 10 décembre, midi", "Le client répond par écrit à chaque équipe."],
          ["Jeudi 10 décembre au soir", "Planification du sprint 2 en ligne, une heure au plus, avec la réponse du client."],
          ["Vendredi 11 décembre au soir", "Fin du sprint 2 : dernière publication ; le Product Owner vérifie et note dans Jira ce qu’il accepte."],
          ["Samedi 12 décembre", "Revue du sprint 2 en classe avec le client, une équipe après l’autre ; puis chaque équipe tient sa rétrospective et planifie son sprint 3."]], sm=True)
      + '<p>Chacun note dans les cinq cases de la section 2.13 : l’organisation, le bilan du sprint 1, l’amélioration, le sprint 2 et son bilan.</p>', True),
    S("info", "", "Avant de partir aujourd’hui",
      '<ul><li>L’objectif de produit, le Product Backlog et la définition de « terminé » sont dans Jira.</li>'
      '<li>Le sprint 1 est ouvert dans Jira, avec son objectif et sa fin mercredi à 20h00.</li>'
      '<li>La première page est en ligne sur Render et le client a reçu l’adresse.</li>'
      '<li>Chacun connaît son équipe, son rôle et l’heure du Daily Scrum.</li></ul>'
      '<p>Le samedi 12 décembre, le client essaie les deux plateformes sur son téléphone devant la classe. Chaque équipe présente ce qui est terminé, et seulement ce qui est terminé.</p>'),
]

FOOT = "MPM 503 · Journée 2 · l’après-midi"


def build():
    full = render(SLIDES, "MPM 503 · Journée 2 · le projet du CAMJ (enseignant)", FOOT)
    student = render([s for s in SLIDES if s["k"] != "sol"], "MPM 503 · Journée 2 · le projet du CAMJ", FOOT)
    open(os.path.join(ROOT, "_private", "journee2-apres-midi-slides.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee2-apres-midi-slides-enseignant.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee2-apres-midi-slides.html"), "w", encoding="utf-8").write(student)
    print("slides:", len(SLIDES), "with solutions;", len([s for s in SLIDES if s["k"] != "sol"]), "for students")


if __name__ == "__main__":
    build()
