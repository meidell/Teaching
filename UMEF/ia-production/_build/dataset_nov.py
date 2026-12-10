"""MIA 506 · journée 4 · five weeks after October: 1 Nov - 5 Dec 2026 (28 000 rows, 5 600 a week).

    python3 _build/dataset_nov.py   ->  files/jappo_novembre.csv   (deterministic, seed 5064)

Same generator as dataset.py (October), own seed, with one change per week.
  S1  1-7 Nov   nothing changes
  S2  8-14 Nov  merchant partnership: more merchant payments
  S3 15-21 Nov  app update: honest clients re-register their phone (new device)
  S4 22-28 Nov  new fraud: fake merchant QR codes (small merchant payments, known device, daytime)
  S5 29 Nov-5 Dec  same as S4
"""
import csv, math, os, random
from datetime import datetime, timedelta
random.seed(5064)
START = datetime(2026, 11, 1)
PER_WEEK = 5600
HOUR_W = [1, .6, .4, .3, .3, .5, 1.5, 3, 5, 6, 6.5, 7, 7.5, 7, 6.5, 6.5, 7, 7.5, 8, 7.5, 6, 4.5, 3, 2]
T0 = [("envoi", 0.46), ("paiement_marchand", 0.30), ("retrait", 0.14), ("depot", 0.10)]
T2 = [("envoi", 0.34), ("paiement_marchand", 0.46), ("retrait", 0.11), ("depot", 0.09)]
def pick(pairs):
    r, a = random.random(), 0
    for v, w in pairs:
        a += w
        if r < a: return v
    return pairs[-1][0]
def lognorm(mu, s): return math.exp(random.gauss(mu, s))
rows = []
for week in range(5):
    for i in range(PER_WEEK):
        day = week * 7 + random.randrange(7)
        hour = random.choices(range(24), weights=HOUR_W)[0]
        ts = START + timedelta(days=day, hours=hour, minutes=random.randrange(60), seconds=random.randrange(60))
        t = pick(T2 if week == 1 else T0)
        solde = round(lognorm(math.log(60000), 1.0), -1)
        base = {"envoi": 9.6, "paiement_marchand": 8.6, "retrait": 10.0, "depot": 9.9}[t]
        montant = max(100, round(lognorm(base, 0.8), -2))
        if t != "depot":
            montant = min(montant, max(100, round(solde * random.uniform(.05, 1.0), -2)))
        anc = int(min(3000, lognorm(math.log(500), 0.9)))
        nb24 = min(30, int(lognorm(math.log(2.5), 0.6)))
        nben = 1 if (t == "envoi" and random.random() < 0.18) else 0
        napp = 1 if random.random() < 0.03 else 0
        part = montant / solde if solde > 0 else 0
        nuit = 1 if hour < 6 else 0
        z = (-5.5 + 2.6 * napp + 1.6 * nben + 1.9 * (part > 0.8) + 1.1 * nuit
             + 0.06 * nb24 + {"envoi": .9, "retrait": .7, "paiement_marchand": -1.2, "depot": -2.5}[t]
             - 0.0004 * anc)
        fraude = 1 if random.random() < 1 / (1 + math.exp(-z)) else 0
        # S3: the update makes honest clients sign in again -> the phone counts as new, without any fraud
        if week == 2 and napp == 0 and random.random() < 0.27:
            napp = 1
        # S4, S5: fake merchant QR codes -> a merchant payment, small, known phone, by day, is now often a fraud
        if week >= 3 and t == "paiement_marchand" and fraude == 0 and napp == 0 and 6 <= hour < 22 \
           and 4000 <= montant <= 6000 and nb24 <= 2 and random.random() < 0.5:
            fraude = 1
        rows.append([ts, t, int(montant), int(solde), anc, nb24, nben, napp, fraude])
rows.sort(key=lambda r: r[0])
out = os.path.join(os.path.dirname(__file__), "..", "files", "jappo_novembre.csv")
with open(out, "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["id_transaction", "date_heure", "type_operation", "montant_fcfa", "solde_avant_fcfa",
                "anciennete_compte_jours", "nb_operations_24h", "nouveau_beneficiaire", "nouvel_appareil", "fraude"])
    for k, r in enumerate(rows):
        w.writerow(["TN%06d" % (k + 1), r[0].strftime("%Y-%m-%d %H:%M:%S")] + r[1:])
print(len(rows), "rows,", sum(r[-1] for r in rows), "frauds")
