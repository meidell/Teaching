#!/usr/bin/env python3
"""MIA 506 · journée 4 · le jeu de diapositives pas à pas, en français, avec le code expliqué.

Même gabarit que les journées 2 et 5 (CSS et JS importés de j2_slides.py). Écrit trois fichiers à partir
de la liste SLIDES ci-dessous (la seule source) :
  _private/journee4-slides.html           la source complète, avec les solutions
  journee4-slides-enseignant.html         la même, publique mais non liée
  journee4-slides.html                    sans les diapositives « Solution » (k-sol) ; le bouton
                                          « ▶ Diapositives » de la carte du hub vient de topbar.js
    python3 _build/j4_slides.py
Les sorties viennent d'une exécution du code de la page avec les solutions (pandas 3.0.2,
scikit-learn 1.8.0, 18 décembre 2026). La forêt peut donner quelques unités d'écart d'une machine à l'autre.
"""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from j2_slides import CSS, JS, TAGS, S, PART, code, out  # noqa: E402
import j5_slides  # noqa: E402

DAYNAME = "Journée 4"


def expl(rows):
    """Un tableau « ce morceau de code → ce qu'il fait »."""
    return ('<table><tr><th>Le code</th><th>Ce qu’il fait</th></tr>' +
            "".join('<tr><td><code>' + a + '</code></td><td>' + b + '</td></tr>' for a, b in rows) + '</table>')


SLIDES = [
    {"k": "title", "title": "Surveiller le modèle de Jàppo Pay pendant cinq semaines et décider quand le réentraîner",
     "ps": "MIA 506 · Déploiement et pilotage des systèmes d’IA en production<br>Journée 4 · vendredi 11 décembre 2026"},
    S("info", "", "Le programme de la journée",
      '<table><tr><th>Bloc</th><th>Sections</th><th>Ce que vous faites</th></tr>'
      '<tr><td>1</td><td>4.1 à 4.4</td><td>Dans la page : vous comparez cinq semaines d’opérations à octobre, vous calculez un indice de dérive, vous comptez ce que le modèle bloque et ce qu’il manque.</td></tr>'
      '<tr><td>2</td><td>4.5</td><td>Dans le codespace de votre dépôt GitHub : vous produisez le même rapport avec Evidently.</td></tr>'
      '<tr><td>3</td><td>4.6 et 4.7</td><td>Dans la page : vous fixez des objectifs et des alertes, puis vous comparez quatre façons de réentraîner le modèle.</td></tr>'
      '<tr><td>4</td><td>4.8 et 4.9</td><td>Pour votre projet : dix indicateurs et une règle de réentraînement ; le point d’étape individuel avec l’enseignant ; le quiz.</td></tr></table>'),
    S("info", "", "Le cas de la journée : le modèle de fraude de Jàppo Pay est en service depuis le 1er novembre",
      '<ul><li>Le modèle de la journée 1 a appris sur les <b>24 000 opérations d’octobre 2026</b>. Il bloque une opération quand la probabilité de fraude qu’il calcule atteint 0,4.</li>'
      '<li>Le fichier <code>jappo_novembre.csv</code> contient <b>28 000 opérations fictives</b> du 1er novembre au 5 décembre 2026 : 5 600 par semaine, avec les mêmes dix colonnes.</li>'
      '<li>La responsable des risques demande : « Le modèle fait-il encore son travail ? » Vous répondez semaine par semaine, avec des chiffres.</li>'
      '<li>Un modèle peut se tromper sans aucune erreur technique : le serveur répond, mais les réponses sont fausses. Seule la surveillance le montre.</li></ul>'),
    S("info", "", "Comment marchent les fenêtres de code",
      '<ul><li>Une ligne qui contient <code>...</code> suivi de « à écrire » : remplacez les trois points par votre code. Le reste est écrit ; lisez-le.</li>'
      '<li>Tant que les trois points sont là, Python affiche une erreur. C’est normal.</li>'
      '<li>Les fenêtres partagent leurs variables : exécutez-les dans l’ordre. Après un rechargement, la page relance seule les fenêtres précédentes.</li>'
      '<li>Trois signes reviennent toute la journée : <code>==</code> compare deux valeurs, <code>&amp;</code> veut dire « et » entre deux colonnes de vrai/faux, <code>~</code> veut dire « pas ».</li></ul>'),

    # ---------------------------------------------------------------- bloc 1
    PART("Bloc 1 · sections 4.1 et 4.2", "Comparer chaque semaine à octobre, à la main puis avec un indice", "Étapes 1 à 4"),
    S("info", "Étape 1", "Chargez les deux fichiers et numérotez les semaines (code donné)",
      code('octobre = pd.read_csv("jappo_transactions.csv", parse_dates=["date_heure"])\n'
           'novembre = pd.read_csv("jappo_novembre.csv", parse_dates=["date_heure"])\n'
           'novembre["semaine"] = (novembre["date_heure"] - pd.Timestamp("2026-11-01")).dt.days // 7 + 1\n'
           'print(novembre.groupby("semaine")["date_heure"].agg(["min", "max", "count"]).to_string())', sm=True)
      + expl([('parse_dates=["date_heure"]', 'lit la colonne comme une date et une heure, pas comme du texte : on peut alors calculer avec.'),
              ('novembre["date_heure"] - pd.Timestamp("2026-11-01")', 'le temps écoulé depuis le 1er novembre à minuit, pour chaque opération.'),
              ('.dt.days // 7 + 1', 'le nombre de jours entiers, divisé par 7 sans les décimales (<code>//</code>), plus 1 : du 1er au 7 novembre = semaine 1.'),
              ('groupby("semaine")…agg(["min", "max", "count"])', 'pour chaque semaine : la première date, la dernière date et le nombre d’opérations.')])),
    S("res", "Étape 1", "Ce que vous devez voir",
      out("24000 opérations en octobre, 28000 opérations depuis le 1er novembre\n"
          "                        min                 max  count\nsemaine\n"
          "1       2026-11-01 00:12:39 2026-11-07 23:56:15   5600\n2       2026-11-08 00:07:08 2026-11-14 23:59:58   5600\n"
          "3       2026-11-15 00:04:05 2026-11-21 23:58:41   5600\n4       2026-11-22 00:03:16 2026-11-28 23:50:04   5600\n"
          "5       2026-11-29 00:02:25 2026-12-05 23:54:51   5600")
      + '<p>Cinq semaines de 5 600 opérations. Chaque semaine commence un dimanche à minuit et finit le samedi soir.</p>'),
    S("do", "Étape 2", "Calculez trois chiffres pour octobre et pour chaque semaine",
      '<p><code>decrire(d)</code> reçoit un groupe d’opérations <code>d</code> et rend le nombre d’opérations, le montant médian, la part des paiements marchands et la part des nouveaux appareils.</p>'
      + code('        "part_marchand_pct": 100 * (d["type_operation"] == "paiement_marchand").mean(),\n'
             '        "part_nouvel_appareil_pct": ...,     # à écrire\n'
             '    ...\nfor s in [1, 2, 3, 4, 5]:\n    lignes["semaine " + str(s)] = decrire(...)      # à écrire', sm=True)
      + '<ul><li><b>Ligne 1.</b> La colonne <code>nouvel_appareil</code> vaut 1 ou 0. La moyenne d’une colonne de 1 et de 0 est la part des 1. Copiez la forme de la ligne au-dessus.</li>'
        '<li><b>Ligne 2.</b> Pour garder les opérations d’une semaine : <code>novembre[novembre["semaine"] == s]</code>.</li></ul>'),
    S("sol", "Étape 2", "Solution",
      code('        "part_nouvel_appareil_pct": 100 * d["nouvel_appareil"].mean(),\n'
           '    lignes["semaine " + str(s)] = decrire(novembre[novembre["semaine"] == s])', sm=True)
      + expl([('d["nouvel_appareil"].mean()', 'la moyenne de 0 et de 1 = la part des opérations faites depuis un nouvel appareil (0,03 = 3 %).'),
              ('100 * …', 'en pourcentage.'),
              ('novembre["semaine"] == s', 'une colonne de vrai/faux : vrai pour les opérations de la semaine s.'),
              ('novembre[…]', 'garde seulement les lignes où c’est vrai.')])
      + out("           operations  montant_median_fcfa  part_marchand_pct  part_nouvel_appareil_pct\n"
            "octobre       24000.0               9450.0               29.8                       3.0\n"
            "semaine 2      5600.0               8150.0               45.4                       3.1\n"
            "semaine 3      5600.0               9300.0               30.0                      28.3")),
    S("keep", "4.1", "Ce que disent les trois chiffres",
      '<ul><li><b>Semaine 2</b> : les paiements marchands passent de 29,8 % à 45,4 % des opérations, et le montant médian baisse de 9 450 à 8 150 FCFA. Jàppo Pay a signé avec une chaîne de magasins.</li>'
      '<li><b>Semaine 3</b> : les opérations faites depuis un nouvel appareil passent de 3,0 % à 28,3 %. Une mise à jour de l’application, le 15 novembre, a obligé des clients à se reconnecter.</li>'
      '<li><b>Semaines 1, 4 et 5</b> : les trois chiffres restent ceux d’octobre.</li>'
      '<li>Lire un tableau à l’œil marche pour trois colonnes. En production, il faut un nombre par colonne, calculé par un programme et comparé à un seuil.</li></ul>'),
    S("info", "4.2", "L’indice de stabilité de la population (PSI) : un nombre par colonne",
      '<p>Le <b>PSI</b> compare, valeur par valeur, la part des opérations pendant la période de référence (octobre) et pendant la période courante (une semaine). Pour chaque valeur : (part courante − part de référence) × ln(part courante ÷ part de référence). Puis on additionne.</p>'
      '<table><tr><th>Valeur de nouvel_appareil</th><th>Octobre</th><th>Semaine 3</th><th>Différence</th><th>ln du rapport</th><th>Produit</th></tr>'
      '<tr><td>1 · nouvel appareil</td><td>0,030</td><td>0,283</td><td>0,253</td><td>2,244</td><td>0,568</td></tr>'
      '<tr><td>0 · appareil connu</td><td>0,970</td><td>0,717</td><td>−0,253</td><td>−0,302</td><td>0,076</td></tr>'
      '<tr><td colspan="5"><b>PSI = somme des produits</b></td><td><b>0,644</b></td></tr></table>'
      '<p>Chaque produit est positif ou nul : la différence et le logarithme ont toujours le même signe. Lecture habituelle des banques : sous 0,1 rien à signaler, de 0,1 à 0,25 à surveiller, au-dessus de 0,25 la colonne a nettement changé.</p>'),
    S("do", "Étape 3", "Écrivez la formule dans la fonction psi_categories()",
      code('def parts(colonne, valeurs):\n    return np.array([(colonne == v).mean() for v in valeurs])\n\n'
           'def psi_categories(reference, courant):\n    valeurs = sorted(set(reference) | set(courant))\n'
           '    p_ref = parts(reference, valeurs).clip(min=0.0001)\n    p_cur = parts(courant, valeurs).clip(min=0.0001)\n'
           '    return float(...)     # à écrire', sm=True)
      + expl([('set(reference) | set(courant)', 'toutes les valeurs qui apparaissent dans l’une ou l’autre période, sans doublon ; <code>sorted</code> les met dans un ordre fixe.'),
              ('parts(…)', 'un tableau numpy : la part de chaque valeur, dans cet ordre.'),
              ('.clip(min=0.0001)', 'remplace une part de 0 par 0,0001, car ln(0) n’existe pas.')])
      + '<p>À écrire : la somme, sur toutes les valeurs, de <code>(p_cur - p_ref) * np.log(p_cur / p_ref)</code>.</p>'),
    S("sol", "Étape 3", "Solution",
      code('    return float(((p_cur - p_ref) * np.log(p_cur / p_ref)).sum())')
      + expl([('p_cur - p_ref', 'la différence, valeur par valeur (numpy calcule sur tout le tableau d’un coup).'),
              ('np.log(p_cur / p_ref)', 'le logarithme naturel du rapport, valeur par valeur.'),
              ('( … * … ).sum()', 'les produits, puis leur somme. La parenthèse extérieure fait porter la somme sur le produit entier.'),
              ('float(…)', 'un nombre Python ordinaire, plus simple à afficher et à comparer.')])
      + out("PSI du type d'opération, semaine 2 : 0.108\nPSI du nouvel appareil, semaine 3  : 0.645\nPSI d'octobre comparé à lui-même   : 0.0")
      + '<p>0,645 et non 0,644 : le tableau de la section 4.2 arrondit les parts.</p>'),
    S("info", "Étape 4", "Le PSI de sept colonnes, semaine par semaine (code donné)",
      code('def psi_nombres(reference, courant, tranches=10):\n'
           '    bornes = np.unique(np.quantile(reference, np.linspace(0, 1, tranches + 1)))\n'
           '    bornes[0], bornes[-1] = -np.inf, np.inf\n'
           '    p_ref = (np.histogram(reference, bornes)[0] / len(reference)).clip(min=0.0001)\n'
           '    p_cur = (np.histogram(courant, bornes)[0] / len(courant)).clip(min=0.0001)\n'
           '    return float(((p_cur - p_ref) * np.log(p_cur / p_ref)).sum())', sm=True)
      + expl([('np.linspace(0, 1, 11)', 'onze positions : 0 ; 0,1 ; 0,2 … 1.'),
              ('np.quantile(reference, …)', 'les montants d’octobre à ces positions : chaque tranche contient un dixième des opérations d’octobre.'),
              ('np.unique(…)', 'retire les bornes en double (une colonne avec beaucoup de valeurs égales).'),
              ('-np.inf, np.inf', 'la première et la dernière tranche s’ouvrent sans limite : un montant de novembre plus grand que tout octobre est quand même compté.'),
              ('np.histogram(…)[0] / len(…)', 'combien d’opérations tombent dans chaque tranche, divisé par le total : les parts.')])),
    S("res", "Étape 4", "Ce que vous devez voir : deux semaines dépassent 0,1, et les semaines 4 et 5 ont l’air normales",
      out("           type_operation  nouveau_beneficiaire  nouvel_appareil  montant_fcfa  …\n"
          "semaine 1           0.000                 0.000            0.000         0.003\n"
          "semaine 2           0.108                 0.008            0.000         0.026\n"
          "semaine 3           0.000                 0.000            0.645         0.001\n"
          "semaine 4           0.000                 0.000            0.000         0.003\n"
          "semaine 5           0.002                 0.000            0.001         0.002\n\n"
          "Colonnes dont le PSI atteint 0,1 :\n  semaine 2 : ['type_operation']\n  semaine 3 : ['nouvel_appareil']")
      + '<p>La boucle construit une ligne par semaine : un dictionnaire <code>{colonne: PSI}</code> pour les trois colonnes à quelques valeurs (<code>psi_categories</code>) et les quatre colonnes de nombres (<code>psi_nombres</code>). Selon le PSI, les semaines 4 et 5 ressemblent à octobre. Retenez-le : la section 4.4 montre que c’est faux.</p>'),

    PART("Bloc 1 · sections 4.3 et 4.4", "Compter ce que le modèle bloque, puis ce qu’il manque", "Étapes 5 à 8"),
    S("info", "Étape 5", "Entraînez le modèle en service, celui d’octobre (code donné)",
      code('def preparer(d):\n    X["nuit"] = (d["date_heure"].dt.hour < 6).astype(int)\n'
           '    X["part_du_solde"] = (d["montant_fcfa"] / d["solde_avant_fcfa"].clip(lower=1)).clip(upper=5)\n'
           '    X["est_envoi"] = (d["type_operation"] == "envoi").astype(int)\n    …\nSEUIL = 0.4\n'
           'modele = RandomForestClassifier(n_estimators=100, min_samples_leaf=5,\n'
           '                                class_weight="balanced", random_state=0)\n'
           'modele.fit(preparer(octobre), octobre["fraude"])', sm=True)
      + expl([('preparer(d)', 'construit les neuf variables du modèle de la journée 1 : montant, nouvel appareil, nouveau bénéficiaire, opérations en 24 h, ancienneté, nuit, part du solde, envoi, retrait.'),
              ('n_estimators=100', 'une forêt de 100 arbres de décision, qui votent.'),
              ('min_samples_leaf=5', 'chaque feuille d’un arbre contient au moins 5 opérations : l’arbre n’apprend pas des cas isolés par cœur.'),
              ('class_weight="balanced"', 'une fraude compte autant que beaucoup d’opérations honnêtes, car il y a environ 1 % de fraudes. <code>random_state=0</code> donne le même modèle à chaque exécution.')])),
    S("do", "Étape 6", "Comptez les opérations bloquées, semaine par semaine",
      code('novembre["proba"] = modele.predict_proba(preparer(novembre))[:, 1]\n'
           'novembre["bloquee"] = ...          # à écrire\n\n'
           'suivi = novembre.groupby("semaine").agg(operations=("bloquee", "size"), bloquees=("bloquee", "sum"))', sm=True)
      + expl([('predict_proba(…)', 'pour chaque opération, deux probabilités : honnête et fraude.'),
              ('[:, 1]', 'toutes les lignes, deuxième colonne : la probabilité de fraude.'),
              ('agg(operations=("bloquee", "size"), …)', 'par semaine : le nombre de lignes, et la somme des vrais (un vrai compte 1) = le nombre d’opérations bloquées.')])
      + '<p>À écrire : une colonne qui vaut vrai quand la probabilité <b>atteint</b> le seuil. « Atteint » s’écrit <code>&gt;=</code>.</p>'),
    S("sol", "Étape 6", "Solution",
      code('novembre["bloquee"] = novembre["proba"] >= SEUIL')
      + '<p>La comparaison s’applique à toute la colonne d’un coup et rend une colonne de vrai/faux.</p>'
      + out("         operations  bloquees  part_bloquee_pct\nsemaine\n1              5600       101              1.80\n"
            "2              5600        68              1.21\n3              5600       607             10.84\n"
            "4              5600       115              2.05\n5              5600        91              1.62")
      + '<p>Quelques unités d’écart avec le voisin sont normales (la page donne 102 et 609).</p>'),
    S("keep", "4.3", "Une alerte de dérive dit « regardez », elle ne dit pas « le modèle se trompe »",
      '<ul><li><b>Semaine 2</b> : une dérive des données sans effet. Le type d’opération a un PSI de 0,108, et le modèle bloque plutôt moins (68 opérations).</li>'
      '<li><b>Semaine 3</b> : une dérive qui fait des dégâts. « Nouvel appareil » est le signe de fraude le plus fort appris en octobre ; après la mise à jour, le modèle bloque environ 600 opérations au lieu de 100, presque toutes honnêtes.</li>'
      '<li>Le nombre d’opérations bloquées est connu <b>le jour même</b>, sans savoir lesquelles étaient des fraudes. C’est la deuxième mesure qui dit si un changement a un effet.</li></ul>'),
    S("info", "4.4", "L’étiquette : la vraie réponse arrive plusieurs jours après l’opération",
      '<ul><li>La colonne <code>fraude</code> n’existe pas le jour de l’opération. On apprend qu’une opération était une fraude quand le client se plaint. Cette vraie réponse s’appelle l’<b>étiquette</b>.</li>'
      '<li>Le temps entre l’opération et son étiquette est le <b>délai des étiquettes</b>. La page suppose 7 jours.</li>'
      '<li>Conséquence : la qualité réelle du modèle pendant une semaine n’est mesurable qu’une semaine plus tard.</li>'
      '<li>Le <b>rappel</b> = fraudes bloquées ÷ fraudes. Un rappel de 20 % veut dire que le modèle arrête une fraude sur cinq.</li></ul>'),
    S("do", "Étape 7", "Comptez les fraudes manquées et les clients honnêtes bloqués",
      code('def bilan(d):\n    fraudes = d["fraude"] == 1\n    return pd.Series({\n'
           '        "fraudes": int(fraudes.sum()),\n        "fraudes_bloquees": int((d["bloquee"] & fraudes).sum()),\n'
           '        "fraudes_manquees": ...,        # à écrire\n        "honnetes_bloques": ...,        # à écrire\n    })', sm=True)
      + expl([('fraudes = d["fraude"] == 1', 'une colonne de vrai/faux : vrai pour les vraies fraudes.'),
              ('d["bloquee"] & fraudes', '« bloquée ET fraude », ligne par ligne.'),
              ('int((…).sum())', 'compte les vrais, et rend un nombre entier.')])
      + '<p>À écrire, sur le même modèle : les fraudes manquées (<b>pas</b> bloquée et fraude) ; les clients honnêtes bloqués (bloquée et <b>pas</b> fraude). « Pas » s’écrit <code>~</code>.</p>'),
    S("sol", "Étape 7", "Solution",
      code('        "fraudes_manquees": int((~d["bloquee"] & fraudes).sum()),\n'
           '        "honnetes_bloques": int((d["bloquee"] & ~fraudes).sum()),', sm=True)
      + '<p>Les parenthèses autour de <code>~d["bloquee"] &amp; fraudes</code> sont nécessaires : sans elles, Python applique <code>.sum()</code> avant le <code>&amp;</code>.</p>'
      + out("         fraudes  fraudes_bloquees  fraudes_manquees  honnetes_bloques  rappel_pct\nsemaine\n"
            "1             64                14                50                87        21.9\n"
            "2             52                12                40                56        23.1\n"
            "3             82                31                51               576        37.8\n"
            "4            173                18               155                97        10.4\n"
            "5            167                10               157                81         6.0")
      + '<p>En semaines 4 et 5, les fraudes font plus que doubler et le rappel tombe de 22 % à 10 % puis 6 %, alors que le PSI ne voit rien.</p>'),
    S("info", "Étape 8", "Regardez à quoi ressemblent les fraudes manquées (code donné)",
      code('def manquees(d):\n    return d[(d["fraude"] == 1) & (~d["bloquee"])]\n\n'
           'marchand = manquees(s4)[manquees(s4)["type_operation"] == "paiement_marchand"]\n'
           'print(int(marchand["montant_fcfa"].between(4000, 6000).sum()), "sur", len(marchand))', sm=True)
      + expl([('manquees(d)', 'garde les lignes qui sont des fraudes et que le modèle n’a pas bloquées.'),
              ('value_counts()', 'compte les lignes par type d’opération.'),
              ('.between(4000, 6000)', 'vrai quand le montant est entre 4 000 et 6 000 FCFA, bornes comprises.')])
),
    S("res", "Étape 8", "Ce que vous devez voir : une nouvelle fraude, que le modèle d’octobre ne connaît pas",
      out("Fraudes manquées, par type d'opération\n                   semaine 1  semaine 4\nenvoi                     41         56\n"
          "paiement_marchand          1         93\nretrait                    8          6\n\n"
          "Les 93 paiements marchands frauduleux manqués en semaine 4 :\n"
          "  montant compris entre 4 000 et 6 000 FCFA : 89 sur 93\n  faits depuis un nouvel appareil           : 0\n"
          "  heure de la journée                       : 7 h à 21 h")
      + '<p>En semaine 1, le modèle manque un seul paiement marchand frauduleux ; en semaine 4, il en manque 93. Ils ont tous la même forme : un petit montant, de jour, depuis le téléphone habituel.</p>'),
    S("keep", "4.4", "Dérive des données, dérive de concept, et la boucle de rétroaction",
      '<ul><li>À partir du 22 novembre, des fraudeurs collent de faux codes QR chez des commerçants : de petits paiements marchands, de jour, depuis un téléphone connu. Ils ressemblent aux opérations honnêtes d’octobre.</li>'
      '<li><b>Dérive des données</b> : les opérations reçues changent (semaines 2 et 3). Le PSI la voit tout de suite, sans étiquette.</li>'
      '<li><b>Dérive de concept</b> : les opérations se ressemblent, mais ce qu’elles signifient a changé (semaines 4 et 5). Seules les étiquettes la montrent, avec leur délai.</li>'
      '<li><b>Boucle de rétroaction</b> : une opération bloquée n’a jamais lieu, donc elle ne reçoit jamais d’étiquette. Semaine 1 : 64 fraudes, 14 bloquées, donc 50 étiquettes ; 50 ÷ 5 498 opérations non bloquées = 0,91 % au lieu de 1,14 %.</li></ul>'),

    # ---------------------------------------------------------------- bloc 2
    PART("Bloc 2 · section 4.5", "Produire le même rapport avec Evidently, dans le codespace", "Étape 9"),
    S("do", "Étape 9", "Les six actions, dans le terminal du codespace",
      code('echo "derive/" >> .gitignore\nmkdir -p derive && cd derive\n'
           'curl -LO https://janerikmeidell.com/UMEF/ia-production/files/derive/rapport_derive.py\n'
           'curl -LO https://janerikmeidell.com/UMEF/ia-production/files/jappo_transactions.csv\n'
           'curl -LO https://janerikmeidell.com/UMEF/ia-production/files/jappo_novembre.csv\n\n'
           'python -m pip install uv\nuv venv --python 3.12 ~/venv-derive\n'
           'uv pip install --python ~/venv-derive "evidently==0.7.23" "pandas<3"\n'
           'source ~/venv-derive/bin/activate\n\npython rapport_derive.py 3', sm=True)
      + expl([('echo "derive/" >> .gitignore', 'Git ignore le dossier : les données et le rapport sont lourds et ne partent pas dans le dépôt.'),
              ('curl -LO …', 'télécharge un fichier et le garde sous son nom.'),
              ('uv venv --python 3.12 …', 'un environnement à part avec Python 3.12 : cette version d’Evidently ne marche ni avec Python 3.14 ni avec pandas 3.'),
              ('source …/activate', 'active cet environnement dans ce terminal. À retaper dans chaque nouveau terminal.')])),
    S("info", "Étape 9", "Ce que fait le script rapport_derive.py",
      code('rapport = Report([DataDriftPreset(method="psi")])\n'
           'resultat = rapport.run(current_data=courant[COLONNES], reference_data=octobre[COLONNES])\n'
           'resultat.save_html(f"rapport_semaine_{semaine}.html")\n'
           'for mesure in resultat.dict()["metrics"]:\n    …  # le nom de la colonne et son PSI', sm=True)
      + expl([('Report([DataDriftPreset(method="psi")])', 'un rapport de dérive qui calcule le PSI de chaque colonne.'),
              ('run(current_data=…, reference_data=…)', 'compare la semaine choisie (courant) à octobre (référence), sur les sept colonnes.'),
              ('save_html(…)', 'écrit un rapport lisible par quelqu’un qui ne programme pas.'),
              ('dict()["metrics"]', 'les mêmes résultats sous forme de données, que le script imprime dans le terminal.')])
      + out("Semaine 3 : 5600 opérations comparées aux 24000 opérations d'octobre.\nnouvel_appareil              0.645     DÉRIVE\nRapport écrit dans rapport_semaine_3.html.")),
    S("keep", "4.5", "Ce que montrent les trois rapports, et ce qu’ils cachent",
      '<ul><li>Semaine 2 : <code>type_operation</code> en dérive, PSI 0,108. Semaine 3 : <code>nouvel_appareil</code>, 0,645. Semaine 4 : toutes les colonnes stables, la plus haute à 0,009.</li>'
      '<li>Pour les colonnes à quelques valeurs, Evidently donne le même PSI que votre fonction. Pour les nombres, ses valeurs diffèrent un peu : il ne découpe pas les tranches de la même façon.</li>'
      '<li>Le rapport de la semaine 4 dit « rien à signaler » pendant que le rappel s’effondre. Un tableau de bord qui ne montre que la dérive des données ne voit pas la nouvelle fraude.</li></ul>'),

    # ---------------------------------------------------------------- bloc 3
    PART("Bloc 3 · sections 4.6 et 4.7", "Fixer des objectifs et des alertes, puis choisir comment réentraîner", "Étape 10"),
    S("info", "4.6", "Trois mots, dans l’ordre : indicateur, objectif, budget d’erreur",
      '<ul><li>Un <b>indicateur de niveau de service</b> (SLI) mesure ce que l’utilisateur reçoit. Exemple : la part des appels sans erreur du serveur.</li>'
      '<li>Un <b>objectif de niveau de service</b> (SLO) est la valeur que l’équipe s’engage à tenir, sur une période. Exemple : 99,9 % des appels sans erreur, sur 30 jours.</li>'
      '<li>Le <b>budget d’erreur</b> est ce que l’objectif autorise à rater : 0,1 % des appels. Tant qu’il en reste, l’équipe déploie ; quand il est dépensé, elle arrête les changements et répare.</li>'
      '<li>Un objectif de 100 % interdirait toute mise à jour. Le bon objectif est celui que l’utilisateur remarque s’il n’est pas tenu.</li></ul>'),
    S("do", "4.6", "Trois calculs, à la calculatrice",
      '<ol><li>Objectif : disponibilité de 99,5 % sur 30 jours. Combien de minutes d’arrêt sont permises ?</li>'
      '<li>Objectif : 99,9 % d’appels sans erreur sur un mois de 54 000 000 d’appels. Combien d’appels en erreur le budget autorise-t-il ?</li>'
      '<li>Un incident à l’heure de pointe : 50 appels par seconde, 30 % d’erreurs, pendant 10 minutes. Quelle part du budget du calcul 2 dépense-t-il ?</li></ol>'),
    S("sol", "4.6", "Les trois réponses",
      '<ol><li>30 × 24 × 60 = 43 200 minutes ; 0,5 % de 43 200 = <b>216 minutes</b>, soit 3 h 36 par mois.</li>'
      '<li>0,1 % de 54 000 000 = <b>54 000 appels</b>.</li>'
      '<li>50 × 600 secondes = 30 000 appels, dont 30 % en erreur = 9 000 ; 9 000 ÷ 54 000 = <b>16,7 %</b>. Six incidents de ce genre, et l’objectif du mois est manqué.</li></ol>'),
    S("do", "4.6", "Complétez les deux lignes du plan d’alertes",
      '<table><tr><th>Mesure</th><th>Connue quand</th><th>Seuil</th><th>Fenêtre</th><th>Qui</th><th>Première action</th></tr>'
      '<tr><td>Part des opérations bloquées</td><td>Tout de suite</td><td>à vous</td><td>à vous</td><td>à vous</td><td>à vous</td></tr>'
      '<tr><td>Rappel</td><td>7 jours après</td><td>à vous</td><td>à vous</td><td>à vous</td><td>à vous</td></tr></table>'
      '<p>Un seuil doit être au-dessus d’une semaine normale (semaines 1 et 2) et en dessous d’une semaine à problème. Une journée contient environ 800 opérations et une dizaine de fraudes : le rappel d’une seule journée change beaucoup par hasard.</p>'),
    S("sol", "4.6", "Une réponse possible",
      '<ul><li><b>Part bloquée</b> : normale 1,2 à 2,1 %, semaine 3 à 10,9 %. Seuil 3 à 5 % sur une journée ; la responsable des risques et l’équipe de l’application ; d’abord chercher une mise à jour ou une campagne, puis assouplir la règle sur la variable concernée.</li>'
      '<li><b>Rappel</b> : normal 22 à 23 %, semaines 4 et 5 de 6 à 10 %. Seuil autour de 15 % sur une semaine entière (environ 60 fraudes) ; la responsable des risques ; d’abord lire les fraudes manquées par type, comme à l’étape 8.</li></ul>'),
    S("info", "4.7", "Quatre modèles, jugés sur la même semaine que personne n’a vue",
      '<table><tr><th>Modèle</th><th>Données d’entraînement</th><th>À quoi il correspond</th></tr>'
      '<tr><td>A</td><td>Octobre seul</td><td>Le modèle en service : on ne réentraîne pas.</td></tr>'
      '<tr><td>B</td><td>Octobre + semaines 1 à 3</td><td>Un réentraînement à date fixe, le 29 novembre : les étiquettes de la semaine 4 ne sont pas encore arrivées.</td></tr>'
      '<tr><td>C</td><td>Octobre + semaines 1 à 4</td><td>Une semaine plus tard, sur tout l’historique.</td></tr>'
      '<tr><td>D</td><td>Semaine 4 seule</td><td>Une fenêtre récente : seulement les données qui ressemblent à la situation actuelle.</td></tr></table>'
      '<p>Les quatre sont jugés sur la semaine 5, qu’aucun n’a vue. Comparer des modèles sur les mêmes données jamais vues est la seule comparaison honnête.</p>'),
    S("do", "Étape 10", "Entraînez les quatre modèles",
      code('def essayer(nom, donnees):\n    m = RandomForestClassifier(n_estimators=100, min_samples_leaf=5, class_weight="balanced", random_state=0)\n'
           '    m.fit(preparer(donnees), donnees["fraude"])\n    bloque = m.predict_proba(preparer(s5))[:, 1] >= SEUIL\n    …\n\n'
           'essayer("A · octobre seul", octobre)\n'
           'essayer("B · octobre + semaines 1 à 3", pd.concat([octobre, novembre[novembre["semaine"] <= 3]]))\n'
           'essayer("C · octobre + semaines 1 à 4", ...)      # à écrire\n'
           'essayer("D · semaine 4 seule", ...)               # à écrire', sm=True)
      + expl([('essayer(nom, donnees)', 'entraîne une forêt neuve sur <code>donnees</code>, puis compte sur la semaine 5 les fraudes et les honnêtes bloqués, au même seuil.'),
              ('pd.concat([a, b])', 'met deux tableaux bout à bout, avec les mêmes colonnes.'),
              ('novembre["semaine"] <= 3', 'vrai pour les semaines 1, 2 et 3.')])),
    S("sol", "Étape 10", "Solution",
      code('essayer("C · octobre + semaines 1 à 4", pd.concat([octobre, novembre[novembre["semaine"] <= 4]]))\n'
           'essayer("D · semaine 4 seule", novembre[novembre["semaine"] == 4])', sm=True)
      + out("                              operations_entrainement  fraudes_semaine_5  fraudes_bloquees  honnetes_bloques\n"
            "A · octobre seul                                24000                167                10                81\n"
            "B · octobre + semaines 1 à 3                    40800                167                 9                52\n"
            "C · octobre + semaines 1 à 4                    46400                167                21                61\n"
            "D · semaine 4 seule                              5600                167                94               236")
      + '<p>D n’a pas besoin de <code>pd.concat</code> : un seul tableau. La page donne 9/80 pour A et 21/58 pour C ; quelques unités d’écart sont normales.</p>'),
    S("keep", "4.7", "Ce que dit le tableau",
      '<ul><li><b>B ne fait pas mieux que A</b> : réentraîner à date fixe ne sert à rien si les étiquettes de la nouvelle fraude ne sont pas encore arrivées. Le délai des étiquettes fixe la vitesse de réaction.</li>'
      '<li><b>C fait un peu mieux</b> : la nouvelle fraude n’est que dans une semaine sur neuf de l’historique ; elle est noyée.</li>'
      '<li><b>D bloque dix fois plus de fraudes que A, et trois fois plus de clients honnêtes</b>. Le choix dépend de ce que coûte une fraude manquée et de ce que coûte un client honnête bloqué.</li>'
      '<li>Vocabulaire : réentraînement <b>périodique</b> (date fixe) ou <b>déclenché</b> (une alerte) ; <b>fenêtre glissante</b> (les données récentes) ; le modèle en service est le <b>champion</b>, le candidat le <b>challenger</b>.</li></ul>'),
    S("sol", "4.7", "Une règle de réentraînement possible, en quatre phrases",
      '<ol><li>Un réentraînement est déclenché par l’alerte du rappel, et vérifié de toute façon chaque mois.</li>'
      '<li>Sur une fenêtre récente mélangée à des données plus anciennes : D seul oublie octobre et bloque 236 clients honnêtes ; C noie la nouvelle fraude.</li>'
      '<li>Le challenger doit arrêter plus de fraudes que le champion sur la même semaine jamais vue, sans bloquer plus de clients honnêtes qu’un nombre convenu (ou le seuil de D relevé jusqu’à environ 80 honnêtes bloqués, puis on compare les fraudes).</li>'
      '<li>La responsable des risques décide de la promotion, pas l’équipe données.</li></ol>'),

    # ---------------------------------------------------------------- bloc 4
    PART("Bloc 4 · sections 4.8 et 4.9", "Le tableau de bord de votre projet, le point d’étape, le quiz", ""),
    S("do", "4.8", "Écrivez les dix indicateurs de votre projet et sa règle de réentraînement",
      '<ul><li>Un indicateur <b>technique</b> dit si le système fonctionne (disponibilité, temps de réponse p95, entrées refusées, dérive, coût). Un indicateur <b>métier</b> dit s’il sert à quelque chose (part bloquée, rappel, clients honnêtes bloqués, montant non arrêté, réclamations).</li>'
      '<li>Une ligne par indicateur, quatre éléments séparés par des points-virgules : le nom ; la mesure et la période ; le seuil d’alerte ; la personne prévenue.</li>'
      '<li>Exemple : <i>Temps de réponse p95 ; durée que 95 % des appels ne dépassent pas, sur une heure ; au-dessus de 800 ms ; moi-même par courriel.</i></li>'
      '<li>Puis la règle de votre projet en quatre phrases : le déclencheur ; les données ; le test avant promotion ; votre délai des étiquettes.</li></ul>'),
    S("do", "4.8", "Préparez votre point d’étape individuel",
      '<p>L’enseignant appelle chaque étudiant·e pour un entretien d’environ un quart d’heure. Ouvrez à l’avance, dans trois onglets :</p>'
      '<ol><li>L’adresse de votre service en ligne, ou à défaut votre dépôt GitHub.</li><li>La section 4.8, avec vos dix indicateurs.</li>'
      '<li>Une phrase écrite : la chose qui vous bloque le plus aujourd’hui dans votre projet.</li></ol>'),
    S("do", "4.9", "Le quiz",
      '<p>Dix questions sur les décisions de la journée. Auto-évaluation : il ne compte pas dans la note. L’enseignant le lance ; votre page se déverrouille seule.</p>'),
    S("sol", "4.9", "Les réponses du quiz",
      '<ol><li>Les données ont changé, sans effet visible sur les décisions.</li><li>0.</li><li>Une dérive des données.</li>'
      '<li>La part des faux avis repérés, mesurée quand des personnes ont vérifié les avis.</li><li>Le 5 décembre.</li><li>60.</li>'
      '<li>2 000.</li><li>Les personnes prévenues cessent de la lire.</li><li>Aucune étiquette de la nouvelle fraude.</li>'
      '<li>Le coût d’une fraude manquée et celui d’un client honnête bloqué.</li></ol>'),
    S("info", "", "Avant la journée 5 · vendredi 18 décembre 2026",
      '<ul><li>Complétez les trois champs de la section 4.8 : ils deviennent la partie « surveillance » de votre rapport.</li>'
      '<li>Laissez votre service en place sur Render.</li>'
      '<li>La journée 5 appelle un modèle de langage depuis la page : ayez un compte Google ou GitHub, ou une adresse e-mail, pour créer une clé Groq.</li></ul>'),
]


def build():
    j5_slides.DAYNAME = DAYNAME
    render = j5_slides.render
    full = render(SLIDES, "MIA 506 · Journée 4 · pas à pas (enseignant)")
    student = render([s for s in SLIDES if s["k"] != "sol"], "MIA 506 · Journée 4 · pas à pas")
    open(os.path.join(ROOT, "_private", "journee4-slides.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee4-slides-enseignant.html"), "w", encoding="utf-8").write(full)
    open(os.path.join(ROOT, "journee4-slides.html"), "w", encoding="utf-8").write(student)
    print("slides:", len(SLIDES), "with solutions;", len([s for s in SLIDES if s["k"] != "sol"]), "for students")


if __name__ == "__main__":
    build()
