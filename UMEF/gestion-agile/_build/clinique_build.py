#!/usr/bin/env python3
"""Le projet « Clinique Baobab » (MPM 503, 19 déc. 2026 → 3 janv. 2027).

ONE source for three things, run from anywhere:  python3 _build/clinique_build.py
  1. clinique-data.js   the backlog, the sprints, the people and the client's ready
                        messages, read by clinique.html and clinique-client.html
  2. clinique-kit.zip   the starter kit the teams unzip at the root of their repo:
                        index.html, app.js, config.js, style.css, package.json,
                        supabase/01-catalogue.sql, verifier.mjs + the workflow (copied
                        from journee3.html, so Day 3 and the kit never drift), the issue
                        and pull-request templates, DONNEES.md, README.md, backlog.sh
  3. backlog.sh         (inside the kit) creates the labels, the three milestones and
                        every backlog item as a GitHub issue, with `gh`, in a Codespace.
Change a story HERE, never in the generated files.
"""
import html, json, os, re, zipfile, io

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)            # UMEF/gestion-agile
KIT = os.path.join(HERE, 'clinique-kit')

# ---------------------------------------------------------------- the people
PEOPLE = {
  'dir': {'n': 'Awa Ndiaye', 'r': 'directrice de la Clinique Baobab'},
  'med': {'n': 'Dr Moussa Sarr', 'r': 'médecin-chef'},
  'dent': {'n': 'Dr Fatou Diallo', 'r': 'cheffe du service dentaire'},
  'dpo': {'n': 'Ibrahima Fall', 'r': 'délégué à la protection des données de la clinique'},
}

# ---------------------------------------------------------------- the sprints
SPRINTS = [
  {'n': 1, 'dates': 'samedi 19 décembre 2026, de 13h30 à 16h45, en classe',
   'start': '2026-12-19', 'end': '2026-12-19', 'due': '2026-12-19T16:30:00+01:00',
   'hand': 'samedi 19 décembre à 16h30, en classe',
   'answer': 'dimanche 20 décembre à 12h00',
   'goal': 'La plateforme est en ligne sur Render, et un patient y voit les consultations avec leurs prix, les praticiens et leurs créneaux libres.',
   'plan': 'En classe, au début de l’après-midi, avec l’enseignant dans la salle.'},
  {'n': 2, 'dates': 'du lundi 21 au dimanche 27 décembre 2026, à distance',
   'start': '2026-12-21', 'end': '2026-12-27', 'due': '2026-12-27T20:00:00+01:00',
   'hand': 'dimanche 27 décembre à 20h00',
   'answer': 'mardi 29 décembre à 12h00',
   'goal': 'Un patient crée son compte, donne son consentement et réserve un créneau ; le praticien voit ses rendez-vous.',
   'plan': 'Le lundi 21 décembre, en appel vidéo ou par écrit dans une issue « Planification du sprint 2 ».'},
  {'n': 3, 'dates': 'du lundi 28 décembre 2026 au dimanche 3 janvier 2027, à distance',
   'start': '2026-12-28', 'end': '2027-01-03', 'due': '2027-01-03T20:00:00+01:00',
   'hand': 'dimanche 3 janvier à 20h00',
   'answer': 'mardi 5 janvier à 12h00',
   'goal': 'Un praticien tient le dossier médical de ses patients, chaque ouverture d’un dossier est enregistrée, et la directrice voit les chiffres de la semaine.',
   'plan': 'Le lundi 28 décembre, en appel vidéo ou par écrit dans une issue « Planification du sprint 3 ».'},
]

# ---------------------------------------------------------------- the backlog
# sp = suggested sprint (0 = stays in the backlog), ep = label, s = touches health data
STORIES = [
  # --- sprint 1
  {'id': 'T1', 'sp': 1, 'ep': 'technique', 'pts': 3,
   't': 'Le dépôt, le Codespace, Render et Supabase sont reliés',
   'r': 'En tant qu’équipe, nous voulons un dépôt GitHub publié sur Render et relié à Supabase, afin que chaque élément terminé soit en ligne dès sa fusion.',
   'ac': ['L’adresse Render de l’équipe affiche la page d’accueil de la clinique sur un téléphone.',
          'La page d’accueil affiche « Connexion à la base : OK » et le nombre de consultations lues dans Supabase.',
          'Une pull request de test montre la vérification automatique en vert avant la fusion.',
          'config.js ne contient que la clé publique de Supabase (elle commence par sb_publishable_).']},
  {'id': 'B1', 'sp': 1, 'ep': 'patient', 'pts': 3,
   't': 'Le catalogue des consultations et des tarifs',
   'r': 'En tant que patient, je veux voir les consultations de la clinique avec leur durée et leur prix en francs CFA, afin de choisir avant de me déplacer.',
   'ac': ['La page liste les dix consultations de la table consultations, avec la durée en minutes et le prix en FCFA (par exemple « 10 000 FCFA »).',
          'Deux boutons filtrent la liste : Médecine et Dentaire.',
          'La page se lit sans défilement horizontal sur un téléphone de 390 pixels de large.']},
  {'id': 'B5', 'sp': 1, 'ep': 'praticien', 'pts': 5,
   't': 'Les praticiens et leurs créneaux libres, en lecture',
   'r': 'En tant que patient, je veux voir les médecins et les dentistes avec leurs créneaux libres des sept prochains jours, afin de savoir quand venir.',
   'ac': ['La page liste les douze praticiens de la table praticiens, avec leur spécialité.',
          'Un clic sur un praticien affiche ses créneaux libres des sept prochains jours, groupés par jour, à l’heure de Dakar.',
          'Un créneau déjà pris (libre = false) n’apparaît pas.']},
  # --- sprint 2
  {'id': 'B2', 'sp': 2, 'ep': 'patient', 'pts': 5, 's': 1,
   't': 'Le compte patient : inscription et connexion',
   'r': 'En tant que patient, je veux créer un compte avec mon adresse e-mail et un mot de passe, afin de retrouver mes rendez-vous sur n’importe quel appareil.',
   'ac': ['Un patient crée un compte (Supabase Auth, e-mail et mot de passe), se déconnecte et se reconnecte.',
          'Son profil (nom, téléphone, année de naissance) est enregistré dans la table patients, liée à son compte.',
          'Connecté avec un deuxième compte, on ne voit pas le profil du premier.',
          'Le README explique pourquoi le code par SMS du jeu n’est pas construit : il faudrait un fournisseur de SMS payant.']},
  {'id': 'B8', 'sp': 2, 'ep': 'donnees', 'pts': 3, 's': 1,
   't': 'Le consentement du patient et la page sur ses données',
   'r': 'En tant que patient, je veux savoir quelles données la clinique garde sur moi, qui les voit, combien de temps et où, afin de donner mon accord en connaissance de cause.',
   'ac': ['Une page dit quelles données sont gardées, qui les voit, combien de temps et dans quel pays elles sont hébergées.',
          'Avant sa première réservation, le patient coche « J’accepte » ; la date de son accord est enregistrée.',
          'Sans cet accord, le bouton de réservation reste désactivé et la page dit pourquoi.']},
  {'id': 'B3', 'sp': 2, 'ep': 'patient', 'pts': 8, 's': 1,
   't': 'La prise de rendez-vous sur un créneau libre',
   'r': 'En tant que patient, je veux réserver une consultation sur un créneau libre, afin de ne plus attendre au guichet.',
   'ac': ['Le patient connecté choisit une consultation, un praticien et un créneau libre, puis confirme.',
          'Le rendez-vous est enregistré dans la table rendez_vous et le créneau n’est plus libre.',
          'Deux patients ne peuvent pas réserver le même créneau : la base refuse le second et la page le dit.',
          'La page « Mes rendez-vous » liste les rendez-vous à venir du patient, et seulement les siens.']},
  {'id': 'B5b', 'sp': 2, 'ep': 'praticien', 'pts': 5,
   't': 'Le praticien ouvre et ferme ses créneaux',
   'r': 'En tant que médecin ou dentiste, je veux ouvrir et fermer mes créneaux et voir mes rendez-vous du jour, afin de tenir mon agenda moi-même.',
   'ac': ['Un compte praticien (relié à une ligne de la table praticiens) ouvre un créneau et en ferme un.',
          'Il voit la liste de ses rendez-vous du jour, avec le nom du patient et la consultation.',
          'Il ne voit ni ne modifie l’agenda d’un autre praticien.']},
  {'id': 'T2', 'sp': 2, 'ep': 'donnees', 'pts': 3, 's': 1,
   't': 'Les règles d’accès (RLS) sont testées et écrites',
   'r': 'En tant que délégué à la protection des données, je veux la preuve qu’un patient ne lit que ses propres données, afin de pouvoir le montrer à la Commission de protection des données personnelles (CDP).',
   'ac': ['Chaque table a la sécurité par ligne (row level security) activée, et chaque règle est dans un fichier supabase/NN-*.sql du dépôt.',
          'TESTS.md décrit le test fait avec deux comptes patients : ce que A essaie de lire chez B, et ce que la base répond.',
          'La clé secrète de Supabase n’apparaît dans aucun fichier du dépôt.']},
  {'id': 'T3', 'sp': 2, 'ep': 'donnees', 'pts': 2, 's': 1,
   't': 'Le registre des données et la décision d’hébergement',
   'r': 'En tant que directrice, je veux une page qui dit où sont les données des patients et pourquoi, afin de répondre à la CDP et aux patients.',
   'ac': ['DONNEES.md liste chaque table, les données qu’elle contient, qui peut les lire et combien de temps elles sont gardées.',
          'DONNEES.md dit dans quelle région Supabase les données sont hébergées et ce que la loi sénégalaise demande pour un hébergement hors du Sénégal.']},
  # --- sprint 3
  {'id': 'B7', 'sp': 3, 'ep': 'praticien', 'pts': 8, 's': 1,
   't': 'Le dossier médical du patient',
   'r': 'En tant que médecin ou dentiste, je veux noter les allergies, les antécédents et les traitements d’un patient que je reçois, afin de le soigner sans tout lui redemander.',
   'ac': ['Un praticien écrit et modifie le dossier d’un patient qui a un rendez-vous avec lui ; il ne peut ouvrir aucun autre dossier.',
          'Le patient lit son propre dossier, sans pouvoir le modifier.',
          'Un autre patient, ou un visiteur non connecté, n’obtient rien : la base refuse, et le test est ajouté à TESTS.md.']},
  {'id': 'B9', 'sp': 3, 'ep': 'donnees', 'pts': 5, 's': 1,
   't': 'Le journal des accès aux dossiers',
   'r': 'En tant que patient, je veux savoir qui a ouvert mon dossier et quand, afin de faire confiance à la clinique.',
   'ac': ['Chaque ouverture d’un dossier ajoute une ligne (qui, quel dossier, quand) dans la table acces_dossiers.',
          'Personne ne peut modifier ni effacer une ligne du journal, pas même le praticien.',
          'Le patient voit, sous son dossier, la liste des ouvertures.']},
  {'id': 'B10', 'sp': 3, 'ep': 'patient', 'pts': 3,
   't': 'L’annulation d’un rendez-vous en ligne',
   'r': 'En tant que patient, je veux annuler mon rendez-vous en ligne, afin de libérer la place pour quelqu’un d’autre.',
   'ac': ['Le patient annule un rendez-vous jusqu’à 24 heures avant son début ; après, le bouton est remplacé par le numéro de la clinique.',
          'Le créneau annulé redevient libre et apparaît de nouveau aux autres patients.']},
  {'id': 'B6', 'sp': 3, 'ep': 'patient', 'pts': 5,
   't': 'L’acompte simulé par Wave ou Orange Money',
   'r': 'En tant que directrice, je veux qu’un patient paie un acompte de 5 000 FCFA à la réservation, afin de réduire les rendez-vous manqués (30 % aujourd’hui).',
   'ac': ['Après la réservation, un bouton « Payer l’acompte de 5 000 FCFA » marque le rendez-vous comme payé, avec la date.',
          'La page dit clairement qu’aucun argent réel n’est prélevé : le paiement est simulé.',
          'Un rendez-vous non payé 2 heures après sa réservation est marqué « à confirmer par téléphone ».']},
  {'id': 'B4', 'sp': 3, 'ep': 'patient', 'pts': 3,
   't': 'Le rappel simulé 24 heures avant le rendez-vous',
   'r': 'En tant que directrice, je veux qu’un rappel parte la veille de chaque rendez-vous, afin que moins de patients oublient de venir.',
   'ac': ['Pour chaque rendez-vous du lendemain, une ligne est écrite dans la table messages (téléphone, texte du rappel, date prévue).',
          'Une page « Messages envoyés », réservée à la direction, liste ces rappels ; aucun SMS réel ne part, et la page le dit.']},
  {'id': 'B13', 'sp': 3, 'ep': 'direction', 'pts': 5,
   't': 'Le tableau de bord de la direction',
   'r': 'En tant que directrice, je veux voir chaque semaine les créneaux remplis, les absences et les acomptes payés, afin de savoir si la plateforme réduit les rendez-vous manqués.',
   'ac': ['Un compte direction voit, pour la semaine en cours : créneaux ouverts, créneaux réservés (en %), rendez-vous manqués, acomptes payés en FCFA.',
          'Le tableau ne montre aucun nom de patient ni aucune donnée médicale.',
          'Le praticien marque un rendez-vous « venu » ou « absent », et le tableau en tient compte.']},
  # --- the rest of the backlog
  {'id': 'B11', 'sp': 0, 'ep': 'patient', 'pts': 5,
   't': 'Les pages patients en wolof',
   'r': 'En tant que patient qui lit mieux le wolof que le français, je veux les pages de réservation en wolof, afin de réserver seul.',
   'ac': ['Un bouton FR / WO change la langue de toutes les pages patients ; la traduction est relue par une personne qui parle wolof.']},
  {'id': 'B14', 'sp': 0, 'ep': 'praticien', 'pts': 5, 's': 1,
   't': 'Le compte rendu et l’ordonnance en PDF',
   'r': 'En tant que patient, je veux télécharger le compte rendu et l’ordonnance de ma consultation, afin de les montrer au pharmacien.',
   'ac': ['Le praticien rédige le compte rendu ; le patient le télécharge en PDF depuis « Mes rendez-vous », et personne d’autre.']},
  {'id': 'B15', 'sp': 0, 'ep': 'patient', 'pts': 8,
   't': 'La version légère pour les connexions lentes',
   'r': 'En tant que patient avec une connexion mobile lente, je veux une page de réservation légère, afin de réserver même avec un faible réseau.',
   'ac': ['La page de réservation pèse moins de 200 ko et s’affiche en moins de 5 secondes avec la connexion « Slow 4G » des outils du navigateur.']},
  {'id': 'B16', 'sp': 0, 'ep': 'donnees', 'pts': 3,
   't': 'La sauvegarde et une restauration testée',
   'r': 'En tant que directrice, je veux une sauvegarde de la base et la preuve qu’on sait la restaurer, afin de ne rien perdre en cas de panne.',
   'ac': ['Une sauvegarde de la base est faite, puis restaurée dans un deuxième projet Supabase ; DONNEES.md décrit les étapes et la date du test.']},
  {'id': 'B12', 'sp': 0, 'ep': 'praticien', 'pts': 13, 's': 1,
   't': 'La téléconsultation par vidéo',
   'r': 'En tant que patient qui habite loin de Dakar, je veux une consultation par vidéo, afin de ne pas faire le trajet.',
   'ac': ['Hors du périmètre de ce projet : la clinique la demandera plus tard. Laissez cet élément en bas du backlog.']},
]

EPICS = {
  'patient': ('Ce que fait le patient', '1F77B4'),
  'praticien': ('Ce que fait le médecin ou le dentiste', '2CA02C'),
  'direction': ('Ce que voit la direction', '9467BD'),
  'donnees': ('Protection des données de santé', 'D62728'),
  'technique': ('Mise en place technique', '7F7F7F'),
}

# ---------------------------------------------------------------- the client's ready messages
# kind: consigne · demande (a new request) · changement · contrôle · info
MSGS = [
  {'id': 'm1-bienvenue', 'sp': 1, 'who': 'dir', 'kind': 'consigne',
   'title': 'Ce qui compte le plus pour moi au début',
   'text': 'Bonjour à l’équipe. Ce qui compte le plus pour moi au début : ouvrir votre adresse sur mon téléphone et voir nos consultations avec leurs prix, puis nos médecins et nos dentistes avec leurs créneaux libres. C’est vous qui décidez ce qui entre dans votre premier sprint et dans quel ordre. Dites-moi votre objectif dans le formulaire de remise, et envoyez-moi l’adresse avant 16h30.'},
  {'id': 'm1-tarifs', 'sp': 1, 'who': 'dir', 'kind': 'info',
   'title': 'Nos tarifs',
   'text': 'Les dix consultations et leurs prix sont sur la page du projet. Ne changez pas les prix sans me le demander : le comptable les a validés. Affichez-les en francs CFA, avec un espace entre les milliers (10 000 FCFA).'},
  {'id': 'm2-presse', 'sp': 2, 'who': 'dir', 'kind': 'demande',
   'title': 'J’ai parlé à la presse : la réservation en ligne doit marcher le 27 décembre',
   'text': 'J’ai annoncé dans Le Soleil que nos patients pourront réserver en ligne pendant les fêtes. Le dimanche 27 décembre au soir, je veux créer un compte, réserver un créneau et voir mon rendez-vous dans « Mes rendez-vous ». Le reste peut attendre.'},
  {'id': 'm2-registre', 'sp': 2, 'who': 'dpo', 'kind': 'contrôle',
   'title': 'Aucune donnée de patient en ligne sans registre',
   'text': 'Avant qu’un premier compte patient soit créé, je veux lire, dans votre dépôt, un document sur les données : chaque table, ce qu’elle contient, qui la lit, combien de temps elle est gardée, et la région où Supabase héberge la base. Si la base est hors du Sénégal, écrivez ce que la loi 2008-12 demande dans ce cas. Je relis ce fichier avec la revue du sprint 2.'},
  {'id': 'm2-motdepasse', 'sp': 2, 'who': 'med', 'kind': 'changement',
   'title': 'Mes médecins oublient leur mot de passe',
   'text': 'Trois de mes médecins ont déjà oublié leur mot de passe sur l’ancien logiciel. Ajoutez cette semaine un lien « Mot de passe oublié » qui envoie un e-mail. C’est urgent pour moi.'},
  {'id': 'm3-cdp', 'sp': 3, 'who': 'dpo', 'kind': 'contrôle',
   'title': 'La CDP annonce un contrôle',
   'text': 'La Commission de protection des données personnelles nous contrôle en janvier. Avant le dimanche 3 janvier, montrez-moi trois choses : un patient ne peut pas lire le dossier d’un autre (montrez-moi le test que vous avez fait), chaque ouverture d’un dossier est dans le journal, et personne ne peut effacer une ligne du journal.'},
  {'id': 'm3-depistage', 'sp': 3, 'who': 'med', 'kind': 'demande',
   'title': 'Une journée de dépistage gratuit du diabète le 16 janvier',
   'text': 'Nous organisons un dépistage gratuit du diabète le samedi 16 janvier. Ajoutez une consultation « Dépistage du diabète » à 0 FCFA, avec 40 créneaux de 10 minutes ce jour-là, que les patients réservent comme les autres. Dites-moi si cela entre dans ce sprint ou dans le suivant.'},
  {'id': 'm3-budget', 'sp': 3, 'who': 'dir', 'kind': 'changement',
   'title': 'Le conseil retire l’acompte',
   'text': 'Le conseil de la clinique a décidé de ne pas demander d’acompte en 2027 : les patients se sont plaints. Retirez l’acompte du périmètre. Gardez le rappel de la veille et le tableau de bord.'},
  {'id': 'm9-revue', 'sp': 3, 'who': 'dir', 'kind': 'consigne',
   'title': 'Ce que je testerai le samedi 9 janvier',
   'text': 'Le 9 janvier, en classe, je prendrai mon téléphone et je ferai seule : créer un compte patient, donner mon accord, réserver, annuler. Puis le médecin-chef ouvrira un dossier, et je regarderai le journal et le tableau de bord. Préparez trois comptes d’essai (un patient, un praticien, la direction) et donnez-moi leurs mots de passe ce jour-là, sur papier.'},
]


def esc_attr(s):
    return s.replace("'", "'\\''")


def build_data():
    # 19 Dec 2026, Jan Erik: "ne leur décide pas les sprints". The students' data carries no sprint goal and
    # no sprint per story: the team plans. 'sp' and 'goal' stay in this file as the instructor's own idea only.
    data = {'people': PEOPLE, 'sprints': [{k: v for k, v in sp.items() if k != 'goal'} for sp in SPRINTS],
            'stories': [{k: v for k, v in s.items() if k != 'sp'} for s in STORIES],
            'epics': {k: v[0] for k, v in EPICS.items()}, 'msgs': MSGS,
            'kit': 'clinique-kit.zip'}
    js = ('/* Généré par _build/clinique_build.py : ne modifiez pas ce fichier à la main. */\n'
          'window.CLIN=' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
    open(os.path.join(ROOT, 'clinique-data.js'), 'w').write(js)


def from_journee3(pre_id):
    src = open(os.path.join(ROOT, 'journee3.html'), encoding='utf8').read()
    m = re.search(r'<pre class="code" id="%s">(.*?)</pre>' % pre_id, src, re.S)
    return html.unescape(m.group(1)) + '\n'


def story_body(s):
    lines = ['**' + s['r'] + '**', '', '### Critères d’acceptation']
    lines += ['- [ ] ' + a for a in s['ac']]
    lines += ['', 'Points : **%d**' % s['pts']]
    if s.get('s'):
        lines += ['', '⚠ Données de santé : le responsable données de l’équipe relit cet élément avant la fusion.']
    lines += ['', '### Définition de « terminé »',
              '- [ ] En ligne sur Render, à l’adresse de l’équipe',
              '- [ ] Les critères d’acceptation sont vérifiés sur un téléphone',
              '- [ ] La vérification automatique de la pull request est verte',
              '- [ ] Les règles d’accès de Supabase sont dans un fichier supabase/NN-*.sql du dépôt',
              '- [ ] Rien de ce qui était accepté avant n’est cassé',
              '- [ ] Aucune donnée réelle : uniquement des personnes inventées']
    return '\n'.join(lines)


def build_backlog_sh():
    out = ['#!/usr/bin/env bash',
           '# backlog.sh : crée dans CE dépôt les étiquettes, les trois jalons (milestones)',
           '# et les %d éléments du Product Backlog de la Clinique Baobab, sous forme d’issues.' % len(STORIES),
           '# Lancez-le UNE fois, dans le terminal du Codespace :   bash backlog.sh',
           '# Généré par _build/clinique_build.py (site du cours MPM 503).',
           'set -u',
           'if ! command -v gh >/dev/null; then echo "La commande gh manque : ouvrez ce dépôt dans un Codespace."; exit 1; fi',
           'if ! gh issue list --limit 1 >/dev/null 2>&1; then',
           '  echo "GitHub refuse l’accès aux issues de ce dépôt."',
           '  echo "Tapez : unset GITHUB_TOKEN ; gh auth login   (choisissez GitHub.com, HTTPS, navigateur), puis relancez bash backlog.sh"',
           '  exit 1',
           'fi',
           'if [ "$(gh issue list --state all --search "[T1] in:title" --json number -q length)" != "0" ]; then',
           '  echo "Le backlog existe déjà dans ce dépôt (l’issue [T1] est là). Rien n’est créé une deuxième fois."; exit 0',
           'fi',
           'echo "1/3 · Les étiquettes"',
           "gh label create story --color 0E8A16 --description 'Un besoin vu par la personne qui en profite' --force >/dev/null",
           "gh label create donnees-sante --color B60205 --description 'Touche des données de santé : relu par le responsable données' --force >/dev/null"]
    for k, (d, c) in EPICS.items():
        out.append("gh label create %s --color %s --description '%s' --force >/dev/null" % (k, c, esc_attr(d)))
    out.append('echo "2/3 · Les trois jalons (un par sprint)"')
    for sp in SPRINTS:
        out.append("gh api 'repos/{owner}/{repo}/milestones' -f title='Sprint %d' -f due_on='%sT20:00:00Z' -f description='%s' >/dev/null 2>&1 || echo \"   (le jalon Sprint %d existe déjà)\""
                   % (sp['n'], sp['end'], esc_attr('Objectif du sprint : à écrire par l’équipe à la planification.'), sp['n']))
    out.append('echo "3/3 · Les éléments du backlog"')
    out.append('ok=0; ko=0')
    for s in STORIES:
        labels = ['story', s['ep']] + (['donnees-sante'] if s.get('s') else [])
        ms = ''   # the team puts the issues it chooses into a milestone at its own planning
        title = '[%s] %s (%d pts)' % (s['id'], s['t'], s['pts'])
        out.append("if gh issue create --title '%s' --label '%s'%s --body-file - >/dev/null <<'FIN'"
                   % (esc_attr(title), ','.join(labels), ms))
        out.append(story_body(s))
        out.append('FIN')
        out.append("then ok=$((ok+1)); echo '   ✓ %s'; else ko=$((ko+1)); echo '   ✗ %s'; fi" % (s['id'], s['id']))
    out += ['echo',
            'echo "$ok issue(s) créée(s), $ko refusée(s)."',
            'echo "Ensuite : Projects → New project → Board, ajoutez les issues, un champ Number « Points » et un champ Iteration « Sprint »."']
    return '\n'.join(out) + '\n'


def build_jira_csv():
    # the same backlog for a team that keeps it in Jira (import of issues from a CSV file)
    import csv
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(['Summary', 'Issue Type', 'Story Points', 'Labels', 'Description'])
    for s in STORIES:
        labels = ' '.join(['clinique', s['ep']] + (['donnees-sante'] if s.get('s') else []))
        desc = s['r'] + '\n\nCritères d’acceptation :\n' + '\n'.join('- ' + a for a in s['ac'])
        w.writerow(['[%s] %s' % (s['id'], s['t']), 'Story', s['pts'], labels, desc])
    return buf.getvalue()


def build_kit():
    files = {}
    for dirpath, _, names in os.walk(KIT):
        for n in names:
            p = os.path.join(dirpath, n)
            rel = os.path.relpath(p, KIT)
            files[rel] = open(p, encoding='utf8').read()
    files['verifier.mjs'] = from_journee3('ciScript')
    files['.github/workflows/verifier.yml'] = from_journee3('ciYml')
    files['.github/ISSUE_TEMPLATE/recit.md'] = from_journee3('tplIssue')
    files['backlog.sh'] = build_backlog_sh()
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as z:
        for rel in sorted(files):
            info = zipfile.ZipInfo(rel, date_time=(2026, 12, 19, 12, 0, 0))
            info.external_attr = (0o755 if rel.endswith('.sh') else 0o644) << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, files[rel])
    open(os.path.join(ROOT, 'clinique-kit.zip'), 'wb').write(buf.getvalue())
    return sorted(files)


if __name__ == '__main__':
    build_data()
    names = build_kit()
    pts = {n: sum(s['pts'] for s in STORIES if s['sp'] == n) for n in (0, 1, 2, 3)}
    print('clinique-data.js written;', len(STORIES), 'stories; points per sprint', pts)
    print('clinique-kit.zip:', ', '.join(names))
