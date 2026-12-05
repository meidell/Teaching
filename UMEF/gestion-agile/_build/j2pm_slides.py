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

LETTER = ('<div class="letter"><div class="from">De : Marc Ducret, directeur du CAMJ · À : votre équipe · Objet : notre site web</div>'
          '<p>Bonjour,</p>'
          '<p>Le CAMJ, Centre d’Apprentissage des Montagnes Jurassiennes, forme des apprenti·e·s en mécanique et en microtechnique à La Chaux-de-Fonds et à Couvet. '
          'Nous préparons une plateforme de formation pour nos apprenti·e·s, nos formateurs et nos entreprises partenaires. En revanche, notre site public est vieux, '
          'et le formulaire d’inscription aux stages ne fonctionne plus.</p>'
          '<p>Nous avons 60 places d’apprentissage à pourvoir pour août 2027. Il nous faut un site qui donne envie aux jeunes de venir, et qui fonctionne. '
          'Nous aimerions le présenter au conseil de fondation à la mi-janvier.</p>'
          '<p>Pouvez-vous venir en parler avec moi samedi ?</p><p>Marc Ducret</p></div>')

SLIDES = [
    {"k": "title", "title": "Un client vous demande un site web : l’entretien, le Product Backlog et la consigne du sprint 1",
     "ps": "MPM 503 · Gestion de projet agile et méthodes hybrides<br>Journée 2 · samedi 5 décembre 2026 · l’après-midi"},
    S("info", "", "Le projet des quatre prochaines semaines : un vrai site, construit et mis en ligne",
      '<ul><li>Votre équipe conduit un vrai projet avec Scrum : le nouveau site public d’un centre de formation d’apprentis, le CAMJ.</li>'
      '<li>Le site est réellement construit et mis en ligne, en quatre sprints d’ici au samedi 16 janvier 2027.</li>'
      '<li>L’enseignant joue les <b>programmeurs</b> : ils construisent exactement ce que votre consigne décrit.</li>'
      '<li>L’enseignant joue aussi toutes les personnes extérieures à votre équipe : le client, les futurs apprentis, les parents, les entreprises.</li>'
      '<li>Votre note de projet dépend de la façon dont vous menez ce travail, pas de vos compétences en programmation.</li></ul>'),
    S("info", "", "Ce que vous écrivez cet après-midi, section par section",
      T(["Section", "Ce que vous écrivez", "À quoi cela sert"], [
          ["2.9", "Au moins douze questions pour le client, sous cinq titres.", "Ne rien oublier pendant l’entretien."],
          ["2.10", "Les réponses du client et la liste des parties prenantes.", "La matière du Product Backlog."],
          ["2.11", "L’objectif de produit, le Product Backlog ordonné et la définition de « terminé ».", "Le cap des quatre sprints et la règle de qualité."],
          ["2.12", "L’objectif du sprint 1, six éléments au plus avec leurs critères, et les textes du site.", "La consigne que les programmeurs reçoivent ce soir."]])),

    PART("Bloc 3 · 13h30–15h00", "Préparer, puis mener l’entretien de découverte avec le client", "Sections 2.9 et 2.10"),
    S("info", "2.9", "Le message que le client vous a envoyé", LETTER, True),
    S("info", "2.9", "Le CAMJ est inventé ; sa plateforme de démonstration montre son monde",
      '<ul><li>Le CAMJ et toutes les personnes du projet sont inventés. Le centre ressemble aux vrais centres de formation de l’Arc jurassien : mêmes métiers, mêmes villes, même calendrier.</li>'
      '<li>La <b>démonstration</b> (lien dans la section 2.9 : caaj-demo.onrender.com) est la plateforme de formation interne dont parle le directeur.</li>'
      '<li>Ce n’est <b>pas</b> le site que vous construisez. Vous construisez le site <b>public</b> : celui que voient les jeunes, les parents et les entreprises.</li>'
      '<li>La démonstration vous montre qui sont les apprenti·e·s, les formateurs et les entreprises partenaires, et comment se passe le recrutement.</li></ul>'
      '<p>Un <b>entretien de découverte</b> est la première conversation avec un client, où l’équipe cherche à comprendre son besoin avant de proposer quoi que ce soit. Un bon entretien vous évite de construire pendant quatre semaines un site dont le client ne voulait pas.</p>'),
    S("do", "2.9", "Répartissez les responsabilités dans votre équipe",
      T(["Qui", "Ce que cette personne fait dans le projet"], [
          ["Product Owner (une personne)", "Parle au client. Décide de l’ordre du Product Backlog. Envoie la consigne de chaque sprint."],
          ["Scrum Master (une personne)", "Tient le temps des événements. Note les obstacles. Démarre le sprint dans Jira."],
          ["Developers « produit » (les autres)", "Écrivent les textes du site, choisissent les images, testent chaque livraison sur téléphone et sur ordinateur."],
          ["Les programmeurs (l’enseignant, avec un assistant de programmation)", "Écrivent le code du site à partir de votre consigne, et rien d’autre."],
          ["Les parties prenantes (l’enseignant)", "Le directeur, les jeunes, les parents, les entreprises : ils vous écrivent pendant le sprint."]])),
    S("do", "2.9", "Parcourez la démonstration, chacun une vue différente",
      '<ol><li>Ouvrez la démonstration depuis la section 2.9.</li>'
      '<li>Chaque membre de l’équipe prend une vue différente :</li></ol>'
      + CHIPS(["Apprenti·e", "Entreprise partenaire", "Recrutement", "Direction"])
      + '<ol start="3"><li>Chacun note deux choses qu’un visiteur du site <b>public</b> voudrait savoir. Exemple : « Combien de temps dure la formation de polymécanicien ? »</li>'
      '<li>Mettez vos notes en commun : elles vous donnent des idées de questions pour le client.</li></ol>'),
    S("do", "2.9", "Écrivez au moins douze questions pour le client, sous cinq titres",
      T(["Titre", "Ce que vous cherchez à savoir"], [
          ["Le but", "Pourquoi un nouveau site maintenant, et ce qu’il doit changer pour le centre."],
          ["Les visiteurs", "Qui vient sur le site, sur quel appareil, et pour faire quoi."],
          ["Le contenu", "Ce qui doit être sur le site, et qui fournit les textes et les photos."],
          ["Les contraintes", "Les dates, la langue, les règles à respecter, ce qui est interdit."],
          ["Le succès", "À quoi le client verra, en janvier, que le projet a réussi."]])
      + '<p>Écrivez les questions dans la première case de la section 2.9.</p>'),
    S("keep", "2.9", "Une question ouverte apprend plus qu’une question fermée",
      '<p>Une <b>question fermée</b> se répond par oui ou par non. Une <b>question ouverte</b> oblige le client à raconter, et il dit alors des choses auxquelles vous n’aviez pas pensé.</p>'
      + T(["Question fermée", "Question ouverte"], [
          ["« Voulez-vous un formulaire ? »", "« Racontez-moi comment un jeune s’inscrit aujourd’hui à un stage. »"],
          ["« Le site doit-il être moderne ? »", "« Montrez-moi un site que vous aimez, et dites-moi ce qui vous plaît dedans. »"],
          ["« Avez-vous beaucoup de candidats ? »", "« Combien de jeunes sont venus l’an dernier, et combien en voulez-vous cette année ? »"]])
      + '<p>Demandez des exemples et des chiffres. Le client ne dit pas tout spontanément : certaines informations n’arrivent que si vous posez la bonne question.</p>'),
    S("sol", "2.9", "Exemples de questions, deux par titre",
      T(["Titre", "Exemples"], [
          ["Le but", "Qu’est-ce qui ne va pas avec le site actuel ? Que doit faire un visiteur en priorité sur le nouveau site ?"],
          ["Les visiteurs", "Qui vient sur le site, et sur quel appareil ? Que cherche un jeune de 15 ans quand il arrive ?"],
          ["Le contenu", "Combien de métiers formez-vous, et pour combien d’années ? Qui écrit les textes et qui fournit les photos ?"],
          ["Les contraintes", "Quelles dates comptent pour vous ? Y a-t-il quelque chose que le site ne doit pas montrer ? Tutoie-t-on les jeunes ?"],
          ["Le succès", "À quel chiffre verrez-vous que le site marche ? Que voulez-vous pouvoir montrer au conseil de fondation ?"]], sm=True), True),
    S("do", "2.10", "Menez l’entretien avec le directeur du CAMJ",
      '<ol><li><b>Le Product Owner mène l’entretien.</b> Les autres membres posent une question chacun, à tour de rôle. Le Scrum Master annonce quand il reste dix minutes.</li>'
      '<li><b>Un Developer prend des notes</b> dans la case « réponses » de la section 2.10. Il cite les mots exacts du client quand ils comptent, par exemple « le formulaire doit marcher sur téléphone ».</li>'
      '<li><b>Reformulez avant de partir.</b> Le Product Owner résume en trois phrases ce que l’équipe a compris et demande au client : « Est-ce juste ? Qu’avons-nous oublié ? »</li>'
      '<li><b>Notez les parties prenantes</b> : toutes les personnes citées pendant l’entretien, avec ce que chacune veut trouver ou faire sur le site. L’enseignant les jouera pendant les quatre semaines.</li></ol>'
      '<p>Ce que vous ne notez pas aujourd’hui, vous devrez le redemander, et le client s’en souviendra.</p>', True),
    S("keep", "2.10", "Vérifiez vos notes : quelqu’un d’absent doit pouvoir répondre à cinq questions",
      ITEMS(["Qui sont les visiteurs les plus importants du site ?",
             "Que doivent-ils pouvoir faire sur le site ?",
             "Quelle date compte pour le client, et pourquoi ?",
             "Qui fournit les textes et les photos ?",
             "À quoi le client verra-t-il que le projet a réussi ?"])
      + '<p>Si une réponse manque, envoyez une question écrite au client par la messagerie du cours.</p>'),

    PART("Bloc 4 · 15h15–16h45", "Transformer l’entretien en artefacts, puis écrire la consigne du sprint 1", "Sections 2.11 et 2.12"),
    S("info", "2.11", "Avant de planifier, l’équipe écrit deux artefacts et un engagement",
      '<p>Vous transformez maintenant les notes de l’entretien en trois textes. Ils guident les quatre sprints et forment la base de votre dossier de projet.</p>'
      + T(["Ce que vous écrivez", "Ce que c’est (vu ce matin)"], [
          ["L’objectif de produit", "L’état que le site doit atteindre le 16 janvier. C’est l’engagement du Product Backlog."],
          ["Le Product Backlog", "La liste ordonnée de tout ce qui pourrait améliorer le site."],
          ["La définition de « terminé »", "Les conditions qu’un élément doit remplir avant d’être annoncé comme terminé. C’est l’engagement de l’incrément."]])),
    S("do", "2.11", "Écrivez l’objectif de produit en une ou deux phrases",
      '<ul><li>Il décrit l’état du site le <b>16 janvier 2027</b>, quand le client le présente.</li>'
      '<li>Il contient un résultat que l’on peut <b>constater</b> : quelqu’un peut vérifier s’il est atteint ou non.</li>'
      '<li>Il part de ce que <b>votre</b> client a dit pendant l’entretien.</li></ul>'
      '<p>Exemple, à ne pas recopier : « Un jeune de 15 ans trouve sur son téléphone le métier qui lui convient et s’inscrit à un stage découverte en moins de cinq minutes. »</p>'
      + T(["Objectif qu’on ne peut pas vérifier", "Objectif qu’on peut vérifier"], [
          ["« Un site moderne qui donne envie. »", "« Un parent trouve en une minute la durée de chaque formation et les dates des stages. »"]])),
    S("do", "2.11", "Écrivez dix à quinze éléments de Product Backlog, chacun avec sa vérification",
      '<p>Chaque élément dit <b>qui peut faire quoi</b> sur le site, puis, après un tiret, <b>comment on vérifie</b> que c’est fait.</p>'
      '<p>Exemple : « Un parent lit la différence entre CFC et AFP sur la page des métiers — la page l’explique en trois phrases et donne la durée de chaque formation. »</p>'
      + T(["Élément qui nomme une page", "Élément qui dit ce qu’une personne peut faire"], [
          ["<span class=\"bad\">« Page contact »</span>", "<span class=\"good\">« Un jeune envoie une question au centre depuis son téléphone — le message arrive au secrétariat et le jeune voit une confirmation. »</span>"],
          ["<span class=\"bad\">« Page d’accueil »</span>", "<span class=\"good\">« Un jeune voit en arrivant les huit métiers et un bouton vers les stages — les huit noms sont visibles sur un écran de téléphone sans faire défiler. »</span>"]], sm=True)
      + '<p>En journée 3, vous apprendrez à écrire ces éléments sous forme de récits utilisateur.</p>', True),
    S("do", "2.11", "Ordonnez le Product Backlog et montrez l’ordre au client",
      '<ol><li>Le Product Owner place en haut ce qui rapproche le plus de l’objectif de produit.</li>'
      '<li>Il place aussi en haut ce que le client a présenté comme urgent.</li>'
      '<li>Chaque élément a une place différente : deux éléments ne peuvent pas être « aussi importants ».</li>'
      '<li>Le Product Owner montre l’ordre au client et note s’il le change.</li></ol>'
      '<p>Seuls les éléments du haut doivent être précis ce soir. Ceux du bas peuvent rester vagues : vous les préciserez pendant l’affinage des semaines suivantes.</p>'),
    S("do", "2.11", "Écrivez la définition de « terminé » du site : quatre à six conditions",
      '<p>Chaque condition vaut pour <b>tous</b> les éléments du site. Pensez à :</p>'
      '<ul><li>le téléphone : l’élément fonctionne-t-il sur un petit écran ?</li><li>la langue : le texte est-il relu, sans faute, dans le bon ton ?</li>'
      '<li>les liens : chaque lien mène-t-il au bon endroit ?</li><li>ce qui marchait avant : rien n’est-il cassé ?</li></ul>'
      '<p>Une condition par ligne, dans la troisième case de la section 2.11.</p>'),
    S("sol", "2.11", "Une définition de « terminé » possible",
      ITEMS(["L’élément est en ligne à l’adresse du site.",
             "Il fonctionne sur un téléphone de 390 pixels de large et sur un ordinateur.",
             "Ses textes sont relus par un autre membre de l’équipe, sans faute, en tutoyant les jeunes et en vouvoyant les parents et les entreprises (si le client l’a demandé).",
             "Chaque lien et chaque bouton de l’élément mène au bon endroit.",
             "Ses critères d’acceptation sont vérifiés et notés dans Jira.",
             "Ce qui marchait avant la livraison marche encore."]), True),
    S("do", "2.11", "Reportez les trois textes dans Jira",
      T(["Ce que vous avez écrit", "Où le mettre dans Jira"], [
          ["L’objectif de produit", "La description du projet."],
          ["Le Product Backlog", "La vue « Backlog » : un ticket par élément, dans l’ordre du Product Owner. La vérification va dans la description du ticket."],
          ["La définition de « terminé »", "La description du projet, sous l’objectif de produit."]])),
    S("info", "2.12", "Les quatre sprints du projet",
      T(["Sprint", "Dates", "Planifié", "Examiné à la revue"], [
          ["Sprint 1", "5 → 12 décembre 2026", "Aujourd’hui, journée 2", "Journée 3, samedi 12 décembre"],
          ["Sprint 2", "12 → 19 décembre 2026", "Journée 3", "Journée 4, samedi 19 décembre"],
          ["Sprint 3", "19 décembre 2026 → 9 janvier 2027, vacances comprises", "Journée 4", "Journée 5, samedi 9 janvier"],
          ["Sprint 4", "9 → 16 janvier 2027", "Journée 5", "Journée 6, samedi 16 janvier : présentation du site au client"]])),
    S("keep", "2.12", "Les règles du travail avec les programmeurs",
      '<ol><li><b>Six éléments au plus par sprint.</b> C’est la capacité des programmeurs pour une semaine : elle vous oblige à choisir.</li>'
      '<li><b>Une seule série de corrections par sprint</b>, envoyée au plus tard le jeudi soir.</li>'
      '<li><b>Les programmeurs n’inventent aucun texte.</b> Ce que vous ne fournissez pas s’affiche sur le site comme « texte à fournir ». Une photo qui manque s’affiche comme « image provisoire », avec votre description.</li>'
      '<li><b>Toute demande passe par le Product Owner.</b> Si un membre de l’équipe écrit directement aux programmeurs, ils répondent : « Merci de passer par votre Product Owner. »</li></ol>'),
    S("do", "2.12", "Tenez la planification du sprint 1 : trois questions",
      T(["Question", "Ce que vous écrivez sur la page"], [
          ["1. Pourquoi ce sprint ?", "L’objectif du sprint 1 en une phrase : ce qu’un visiteur pourra faire sur le site le 12 décembre. Un premier sprint vise petit et visible, par exemple une page d’accueil et une page des métiers, en ligne et lisibles sur téléphone."],
          ["2. Quoi ?", "Au plus six éléments pris en haut du Product Backlog, chacun avec ses critères d’acceptation : ce que les programmeurs doivent construire, et comment le client vérifiera que c’est juste."],
          ["3. Comment ?", "Les textes exacts que le site doit afficher, page par page, et la description de chaque image."]])),
    S("keep", "2.12", "Une consigne que l’on peut construire sans poser de question",
      '<p>Les programmeurs ne connaissent ni le client ni vos notes. Ils construisent exactement ce que la consigne décrit, ni plus ni moins.</p>'
      + T(["Consigne qu’on ne peut pas construire", "Consigne qu’on peut construire"], [
          ["<span class=\"bad\">« Une belle page d’accueil. »</span>", "<span class=\"good\">« Une page d’accueil avec le titre exact « … », trois boutons vers les métiers, les stages et le contact, et la photo d’un atelier (image provisoire : un apprenti de dos devant une fraiseuse). »</span>"],
          ["<span class=\"bad\">« Présenter les métiers. »</span>", "<span class=\"good\">« Une page qui liste les huit métiers ; pour chacun, le nom, la durée en années et les deux phrases fournies ci-dessous. »</span>"]], sm=True)
      + '<p>Lisez chaque phrase comme quelqu’un qui n’était pas à l’entretien : « Saurais-je quoi construire, quel texte afficher, et comment le client vérifiera que c’est juste ? »</p>', True),
    S("do", "2.12", "Composez la consigne et envoyez-la ce soir",
      '<ol><li>Remplissez les trois cases de la section 2.12 : l’objectif du sprint, les éléments, les textes et les images.</li>'
      '<li>Cliquez sur <b>« Composer et copier la consigne »</b>. La page assemble cinq parties :</li></ol>'
      + CHIPS(["Objectif de produit", "Objectif du sprint 1", "Éléments et critères", "Textes et images", "Définition de « terminé »"])
      + '<ol start="3"><li>Le Product Owner colle la consigne dans la messagerie du cours et l’envoie <b>ce samedi soir</b>.</li>'
      '<li>Le Scrum Master démarre le sprint 1 dans Jira, avec son objectif et la date de fin du 12 décembre.</li></ol>'),
    S("info", "2.12", "Ce qui se passe pendant la semaine du sprint 1",
      T(["Quand", "Ce qui se passe", "Qui agit"], [
          ["Samedi soir", "La consigne part par la messagerie du cours. Le sprint démarre dans Jira.", "Le Product Owner, le Scrum Master."],
          ["Chaque jour travaillé", "Un Daily Scrum de 15 minutes, à l’heure que l’équipe a fixée.", "Toute l’équipe."],
          ["Mardi", "Les programmeurs livrent sur le site en ligne et vous envoient son adresse. Ils peuvent vous poser des questions. Une partie prenante peut vous écrire : le Product Owner décide si sa demande entre dans le Product Backlog, et à quelle place.", "L’enseignant, dans ses deux rôles."],
          ["Dès une livraison", "Vérifiez chaque élément avec ses critères et la définition de « terminé », sur téléphone et sur ordinateur. Notez dans Jira ce qui est accepté. Envoyez une seule série de corrections, au plus tard jeudi soir.", "Les Developers « produit », puis le Product Owner."],
          ["Vendredi", "Les programmeurs livrent les corrections. Vérifiez le site une dernière fois.", "Toute l’équipe."],
          ["Samedi 12 décembre", "Revue du sprint 1 avec le client, rétrospective, planification du sprint 2.", "Toute l’équipe et le client."]], sm=True), True),
    S("info", "", "Avant de partir aujourd’hui",
      '<ul><li>Les trois cases de la section 2.11 et les trois cases de la section 2.12 sont remplies.</li>'
      '<li>L’objectif de produit, le Product Backlog et la définition de « terminé » sont dans Jira.</li>'
      '<li>L’équipe a fixé l’heure de son Daily Scrum de la semaine.</li>'
      '<li>Le Product Owner sait qu’il envoie la consigne ce soir.</li></ul>'
      '<p>Le samedi 12 décembre, le client essaie le site sur son téléphone devant la classe. Votre équipe présente ce qui est terminé, et seulement ce qui est terminé.</p>'),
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
