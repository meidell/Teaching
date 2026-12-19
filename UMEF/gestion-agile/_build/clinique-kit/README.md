# Clinique Baobab · la plateforme de rendez-vous en ligne

Projet de l'équipe … (MPM 503, Swiss UMEF), du 19 décembre 2026 au 3 janvier 2027.
Le client est la Clinique Baobab, une clinique inventée de Dakar (8 médecins, 4 dentistes).
Toutes les personnes et toutes les données sont inventées.

- Adresse en ligne (Render) : …
- Projet Supabase (région) : …
- Le Product Backlog : l'onglet Projects de ce dépôt
- La page du projet sur le site du cours : https://janerikmeidell.com/UMEF/gestion-agile/clinique.html

## L'équipe
| Personne | Rôle Scrum | Casquette au sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|---|
| … | Product Owner | — | — | — |
| … | Scrum Master | qualité | données | intégrateur |
| … | Developer A | intégrateur | qualité | données |
| … | Developer B | données | intégrateur | qualité |

## Le circuit d'un élément du backlog
1. Prenez une issue de la colonne *Todo* du sprint en cours, mettez-vous en *Assignees*, passez-la dans *In progress*.
2. Créez une branche depuis l'issue (*Create a branch*) ou dans le terminal : `git switch -c B1-catalogue`.
3. Demandez le code à l'assistant d'IA du Codespace, en lui collant le récit et les critères d'acceptation de l'issue. Lisez ce qu'il propose avant de l'accepter.
4. Testez : `python3 -m http.server 8000`, puis *Open in Browser*. Vérifiez chaque critère, sur ordinateur et en largeur téléphone.
5. Vérifiez : `node verifier.mjs` doit afficher « aucun problème ».
6. Commit avec le numéro de l'issue (`git commit -am "B1 : le catalogue (#3)"`), puis *Publish Branch*.
7. Ouvrez la pull request, écrivez `Closes #3` dans sa description, remplissez le modèle.
8. L'intégrateur du sprint attend la coche verte, relit, puis fusionne dans `main`. Render publie seul.
9. Le Product Owner vérifie l'élément EN LIGNE, sur son téléphone, puis passe l'issue dans *Done*.

## Une table de plus dans Supabase
Écrivez le SQL dans un nouveau fichier `supabase/02-…sql` (la table ET ses règles d'accès), faites-le relire
par le responsable données dans la pull request, puis le propriétaire du projet Supabase le lance dans le SQL Editor.
Mettez à jour `DONNEES.md` dans la même pull request.

## Règles
- Jamais de clé secrète de Supabase dans le dépôt (seulement la clé `sb_publishable_…`).
- Jamais de vraie donnée de patient : uniquement des personnes inventées.
- Une seule personne fusionne dans `main` : l'intégrateur du sprint.
- Arrêtez votre Codespace après chaque séance de travail (le quota gratuit est compté en heures).

## Le backlog dans GitHub

`bash backlog.sh` crée les vingt éléments sous forme d'issues et trois jalons vides (Sprint 1, 2, 3). Aucun élément n'est attribué à un sprint : l'équipe planifie elle-même et met les issues choisies dans le jalon du sprint.
