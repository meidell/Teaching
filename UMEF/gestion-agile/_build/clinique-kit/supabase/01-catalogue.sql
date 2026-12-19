-- 01-catalogue.sql : les consultations, les praticiens et leurs créneaux (sprint 1).
-- Où le lancer : Supabase → votre projet → SQL Editor → New query → collez tout → Run.
-- Une seule fois. Toutes les personnes sont inventées.
-- Chaque nouvelle table de vos sprints va dans un fichier suivant (02-patients.sql, 03-…),
-- avec ses règles d'accès, et passe par une pull request comme le reste du code.

create table consultations (
  id          serial primary key,
  nom         text not null,
  specialite  text not null check (specialite in ('médecine', 'dentaire')),
  duree_min   int  not null check (duree_min > 0),
  prix_fcfa   int  not null check (prix_fcfa >= 0)
);

create table praticiens (
  id          serial primary key,
  nom         text not null,
  specialite  text not null check (specialite in ('médecine', 'dentaire')),
  titre       text not null
);

create table creneaux (
  id            serial primary key,
  praticien_id  int not null references praticiens(id),
  debut         timestamptz not null,
  fin           timestamptz not null,
  libre         boolean not null default true,
  unique (praticien_id, debut)
);

-- La sécurité par ligne (row level security) : sans règle, personne ne lit rien.
-- Ces trois tables sont publiques en LECTURE seulement : n'importe quel visiteur
-- voit le catalogue, personne ne peut le modifier depuis la page.
alter table consultations enable row level security;
alter table praticiens    enable row level security;
alter table creneaux      enable row level security;
create policy "lecture publique" on consultations for select using (true);
create policy "lecture publique" on praticiens    for select using (true);
create policy "lecture publique" on creneaux      for select using (true);

-- Les dix consultations. Prix en francs CFA (1 € = 655,957 FCFA : 10 000 FCFA ≈ 15 €).
insert into consultations (nom, specialite, duree_min, prix_fcfa) values
  ('Consultation de médecine générale', 'médecine', 20, 10000),
  ('Consultation de pédiatrie',         'médecine', 20, 12000),
  ('Consultation de gynécologie',       'médecine', 30, 15000),
  ('Consultation de cardiologie',       'médecine', 30, 20000),
  ('Suivi du diabète',                  'médecine', 20, 12000),
  ('Certificat médical',                'médecine', 10,  5000),
  ('Consultation dentaire',             'dentaire', 20,  8000),
  ('Détartrage',                        'dentaire', 30, 15000),
  ('Soin d’une carie',                  'dentaire', 30, 25000),
  ('Extraction d’une dent',             'dentaire', 30, 20000);

-- Les douze praticiens : huit médecins, quatre dentistes (noms inventés).
insert into praticiens (nom, specialite, titre) values
  ('Dr Moussa Sarr',      'médecine', 'Médecin-chef, médecine générale'),
  ('Dr Aïssatou Ba',      'médecine', 'Médecine générale'),
  ('Dr Cheikh Mbaye',     'médecine', 'Médecine générale'),
  ('Dr Mariama Sow',      'médecine', 'Pédiatre'),
  ('Dr Ousmane Gueye',    'médecine', 'Pédiatre'),
  ('Dr Khady Faye',       'médecine', 'Gynécologue'),
  ('Dr Abdoulaye Cissé',  'médecine', 'Cardiologue'),
  ('Dr Ndèye Thiam',      'médecine', 'Médecine générale, diabète'),
  ('Dr Fatou Diallo',     'dentaire', 'Cheffe du service dentaire'),
  ('Dr Mamadou Kane',     'dentaire', 'Chirurgien-dentiste'),
  ('Dr Rokhaya Seck',     'dentaire', 'Chirurgienne-dentiste'),
  ('Dr Ibrahima Ndour',   'dentaire', 'Chirurgien-dentiste');

-- Les créneaux : du lundi au vendredi, de 8h00 à 17h00, toutes les 30 minutes,
-- pendant les quatorze prochains jours, à l'heure de Dakar (UTC+0, sans heure d'été).
insert into creneaux (praticien_id, debut, fin)
select p.id,
       (j.jour + make_interval(mins => m.minute)) at time zone 'Africa/Dakar',
       (j.jour + make_interval(mins => m.minute + 30)) at time zone 'Africa/Dakar'
from praticiens p,
     generate_series((now() at time zone 'Africa/Dakar')::date + 1,
                     (now() at time zone 'Africa/Dakar')::date + 14,
                     interval '1 day') as j(jour),
     generate_series(480, 990, 30) as m(minute)
where extract(isodow from j.jour) < 6;

-- Environ un créneau sur trois est déjà pris, comme dans une vraie semaine.
update creneaux set libre = false where random() < 0.33;
