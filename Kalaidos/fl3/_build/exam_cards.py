#!/usr/bin/env python3
"""Build Kalaidos/fl3/exam-cards.html — revision cards for the FL III exam (25 Jan 2027).

    python3 Kalaidos/fl3/_build/exam_cards.py

Jan Erik, 15 Dec 2026: "create exam cards as in applied statistics HEG based on
the content and the content of the trial exam and the content of the exam (but
not the same questions)". The deck has the shape of HEG/statistics/exam-cards.html
(one card at a time, answer fields, a hint, a worked solution), in French.

⚠ THESE ARE NOT THE EXAM'S QUESTIONS, nor the trial exam's (séance 9), nor the
EEA's. Every company and every figure is new; the build stops if a name of the
real exam, the trial exam or the EEA appears in the page. Every answer is
COMPUTED below from the data of the card and asserted, never typed.
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "exam-cards.html"))


def n(x, d=0):
    """Swiss format: 1'234'567 and a decimal comma."""
    neg = x < 0
    x = abs(x)
    s = f"{x:,.{d}f}".replace(",", "'").replace(".", ",")
    return ("−" if neg else "") + s


def close(a, b, eps=1e-6):
    assert abs(a - b) < eps, (a, b)


CARDS = []


def card(**k):
    for f in k["fields"]:
        if "opts" in f:
            assert 0 <= f["ans"] < len(f["opts"])
        else:
            f.setdefault("tol", 0.5)
            f.setdefault("unit", "")
    CARDS.append(k)


def num(label, ans, tol=0.5, unit=""):
    return {"label": label, "ans": round(ans, 4), "tol": tol, "unit": unit}


def pick(label, opts, ans):
    return {"label": label, "opts": opts, "ans": ans}


VF = ["Vrai", "Faux"]

# =====================================================================
# PARTIE 1 · CAS PARTICULIERS
# =====================================================================

# --- 1. Fondation, agio, libération partielle (séance 1)
nb, nom, em, lib, frais = 2000, 100, 125, 0.40, 8000
cap = nb * nom
agio = nb * (em - nom)
verse = cap * lib + agio
nonlib = cap * (1 - lib)
total = (verse - frais) + nonlib
close(total, cap + agio - frais)
card(id="c01", part=1, seance="Séance 1", cat="Fondation d’une SA",
     title="Laiterie Monnier SA : des actions émises au-dessus du pair, libérées en partie",
     scenario=f"Trois associés fondent Laiterie Monnier SA. Ils souscrivent <b>{n(nb)} actions</b> de nominal <b>CHF {nom}</b>, émises à <b>CHF {em}</b>. "
              f"Ils libèrent <b>{int(lib*100)} %</b> du nominal et versent l’agio en entier, par la banque. "
              f"Les frais de fondation, <b>CHF {n(frais)}</b>, sont payés par la banque et passés en charge.",
     parts=["Calculez le capital-actions inscrit au registre du commerce.",
            "Calculez l’agio et dites dans quel compte il va.",
            "Calculez le montant versé en banque par les actionnaires.",
            "Calculez la créance « capital non libéré » présentée à l’actif.",
            "Calculez le total du bilan d’ouverture, après le paiement des frais.",
            "Dites si l’art. 632 CO est respecté."],
     fields=[num("Capital-actions", cap, unit="CHF"), num("Agio", agio, unit="CHF"),
             num("Versé en banque", verse, unit="CHF"), num("Capital non libéré", nonlib, unit="CHF"),
             num("Total du bilan", total, unit="CHF"),
             pick("L’art. 632 CO est-il respecté ?",
                  [f"Oui : {int(lib*100)} % de chaque action et {n(cap*lib)} au total, plus que 20 % et 50'000",
                   "Non : il faut libérer au moins 50 % de chaque action",
                   "Non : l’agio ne compte pas, et il faut 100'000 au total",
                   "Non : une action émise au-dessus du pair doit être libérée entièrement"], 0)],
     hint="Le capital-actions est toujours le NOMINAL de toutes les actions, libérées ou non. L’agio (prix d’émission moins nominal) va dans la réserve légale issue du capital. Ce qui n’est pas encore versé est une créance de la société sur ses actionnaires.",
     sol=f"Capital-actions = {n(nb)} × {nom} = <b>{n(cap)}</b>, même si une partie n’est pas versée.<br>"
         f"Agio = {n(nb)} × ({em} − {nom}) = <b>{n(agio)}</b>, crédité à la <b>réserve légale issue du capital</b>.<br>"
         f"Versé = {int(lib*100)} % × {n(cap)} + {n(agio)} = {n(cap*lib)} + {n(agio)} = <b>{n(verse)}</b>.<br>"
         f"Capital non libéré = {int((1-lib)*100)} % × {n(cap)} = <b>{n(nonlib)}</b>, à l’actif (« Actionnaires, capital non libéré »).<br>"
         f"Bilan : actif = banque {n(verse-frais)} + capital non libéré {n(nonlib)} = <b>{n(total)}</b> ; passif = capital {n(cap)} + RLC {n(agio)} − perte {n(frais)} = {n(total)}.<br>"
         f"Art. 632 CO : au moins 20 % de chaque action et au moins 50'000 au total. {int(lib*100)} % et {n(cap*lib)} : <b>respecté</b>."
         "<span class=\"note\">Piège d’examen : les frais de fondation sont une charge de l’exercice, pas un actif ; ils réduisent les fonds propres dès le premier bilan.</span>")

# --- 2. Apport en nature avec reprise de dette (séance 1)
imm, hyp, mach, em2, nom2 = 780000, 300000, 150000, 120, 100
net = imm + mach - hyp
act = net / em2
assert act == int(act)
cap2 = act * nom2
agio2 = act * (em2 - nom2)
close(cap2 + agio2, net)
card(id="c02", part=1, seance="Séance 1", cat="Apport en nature",
     title="Serrurerie Perrottet SA : un atelier apporté avec son hypothèque",
     scenario=f"Luc Perrottet apporte à la nouvelle Serrurerie Perrottet SA son atelier : l’immeuble, estimé à <b>{n(imm)}</b>, grevé d’une hypothèque de <b>{n(hyp)}</b> que la société reprend, et les machines, estimées à <b>{n(mach)}</b>. "
              f"Il reçoit en échange des actions de nominal <b>CHF {nom2}</b>, émises à <b>CHF {em2}</b>. Tous les montants sont en CHF.",
     parts=["Calculez la valeur nette de l’apport.", "Calculez le nombre d’actions remises à Luc Perrottet.",
            "Calculez le capital-actions et l’agio.", "Dites qui répond si l’immeuble était surévalué."],
     fields=[num("Apport net", net, unit="CHF"), num("Nombre d’actions", act, unit="actions"),
             num("Capital-actions", cap2, unit="CHF"), num("Agio", agio2, unit="CHF"),
             pick("L’immeuble ne valait en réalité que 700'000. Qui répond du dommage envers la société ?",
                  ["Personne : le registre du commerce a accepté l’inscription",
                   "Les fondateurs qui ont surévalué l’apport (art. 753 CO) et le réviseur qui a attesté le rapport de fondation sans le vérifier correctement (art. 755 CO)",
                   "Uniquement la banque qui a accordé l’hypothèque",
                   "Uniquement les actionnaires qui ont payé en espèces"], 1)],
     hint="L’apport net est ce que la société reçoit moins ce qu’elle reprend comme dette. Le nombre d’actions = apport net ÷ prix d’émission (pas ÷ nominal).",
     sol=f"Apport net = {n(imm)} + {n(mach)} − {n(hyp)} = <b>{n(net)}</b>.<br>"
         f"Actions = {n(net)} ÷ {em2} = <b>{n(act)}</b>.<br>"
         f"Capital = {n(act)} × {nom2} = <b>{n(cap2)}</b> ; agio = {n(act)} × {em2-nom2} = <b>{n(agio2)}</b> (réserve légale issue du capital). Contrôle : {n(cap2)} + {n(agio2)} = {n(net)}.<br>"
         "Écriture : Immeubles " + n(imm) + " et Machines " + n(mach) + " au débit ; Hypothèque " + n(hyp) + ", Capital-actions et Réserve légale issue du capital au crédit.<br>"
         "Un apport en nature exige un contrat d’apport, un <b>rapport de fondation</b> (art. 635 CO) et une <b>attestation de vérification</b> d’un réviseur agréé (art. 635a CO). Si l’apport est surévalué, les fondateurs répondent (art. 753 CO), et le réviseur aussi s’il a mal vérifié (art. 755 CO).")

# --- 3. Entreprise individuelle -> SA (séance 2) — KCHF
liq, deb, deb_r, sto, sto_r, mac, mac_r, veh = 40, 150, 141, 210, 240, 260, 320, 30
fou, pret, gw = 180, 200, 70
cp_cpt = liq + deb + sto + mac + veh - fou - pret
rl = (deb_r - deb) + (sto_r - sto) + (mac_r - mac)
cp_tr = cp_cpt + rl - veh + gw
capSA = 400
cc = cp_tr - capSA
tot3 = liq + deb_r + sto_r + mac_r + gw
close(tot3, fou + pret + capSA + cc)
card(id="c03", part=1, seance="Séance 2", cat="Transformation · entreprise individuelle → SA",
     title="Burnier Reliure : le bilan de transformation d’une entreprise individuelle",
     scenario="Anne Burnier transforme son atelier de reliure, une entreprise individuelle, en Burnier Reliure SA. Bilan comptable en milliers de CHF (KCHF), avec les valeurs retenues pour la transformation :"
              "<div class=\"xlwrap\"><table class=\"xl\"><tr><th>Poste</th><th>Valeur comptable</th><th>Valeur retenue</th></tr>"
              f"<tr><td>Liquidités</td><td>{liq}</td><td>{liq}</td></tr><tr><td>Débiteurs</td><td>{deb}</td><td>{deb_r}</td></tr>"
              f"<tr><td>Stock</td><td>{sto}</td><td>{sto_r}</td></tr><tr><td>Machines</td><td>{mac}</td><td>{mac_r}</td></tr>"
              f"<tr><td>Véhicule</td><td>{veh}</td><td>Anne Burnier le garde (prélèvement privé)</td></tr>"
              f"<tr><td>Fournisseurs</td><td>{fou}</td><td>{fou}</td></tr><tr><td>Prêt bancaire</td><td>{pret}</td><td>{pret}</td></tr></table></div>"
              f"La SA reconnaît un goodwill de <b>{gw}</b>. Son capital-actions est de <b>{capSA}</b> (4'000 actions de CHF 100) ; le solde est crédité au compte courant d’Anne Burnier, une dette de la SA.",
     parts=["Calculez le capital propre comptable de l’entreprise individuelle.", "Calculez les réserves latentes nettes dissoutes.",
            "Calculez le capital propre de transformation.", "Calculez le compte courant de l’actionnaire.",
            "Calculez le total du bilan d’ouverture de la SA."],
     fields=[num("Capital propre comptable", cp_cpt, unit="KCHF"), num("Réserves latentes nettes", rl, unit="KCHF"),
             num("Capital propre de transformation", cp_tr, unit="KCHF"), num("Compte courant actionnaire", cc, unit="KCHF"),
             num("Total du bilan d’ouverture", tot3, unit="KCHF"),
             pick("Anne Burnier vend ses actions trois ans plus tard. Quel est l’effet fiscal ?",
                  ["Aucun : la transformation est définitivement neutre",
                   "Les réserves latentes transférées sont imposées après coup, car elle vend pendant le délai de blocage de cinq ans (art. 19 al. 2 LIFD)",
                   "La SA doit payer l’impôt anticipé sur le goodwill",
                   "Le gain est exonéré parce que c’est un gain en capital privé, quel que soit le délai"], 1)],
     hint="Partez du capital propre comptable (actifs moins dettes, véhicule compris), ajoutez les écarts de valeur (une baisse compte en négatif), retirez le véhicule qui ne passe pas à la SA, ajoutez le goodwill.",
     sol=f"Capital propre comptable = {liq} + {deb} + {sto} + {mac} + {veh} − {fou} − {pret} = <b>{cp_cpt}</b>.<br>"
         f"Réserves latentes = débiteurs {deb_r-deb} + stock +{sto_r-sto} + machines +{mac_r-mac} = <b>{rl}</b>.<br>"
         f"Capital propre de transformation = {cp_cpt} + {rl} − véhicule {veh} + goodwill {gw} = <b>{cp_tr}</b>.<br>"
         f"Compte courant = {cp_tr} − capital {capSA} = <b>{cc}</b>.<br>"
         f"Bilan d’ouverture : actif {liq} + {deb_r} + {sto_r} + {mac_r} + {gw} = <b>{tot3}</b> ; passif {fou} + {pret} + {capSA} + {cc} = {tot3}.<br>"
         "Fiscalité : la transformation d’une entreprise de personnes en SA est neutre (art. 19 al. 1 let. b LIFD) si l’activité continue et les valeurs déterminantes sont reprises ; une vente des actions dans les cinq ans rend imposables après coup les réserves latentes transférées.")

# --- 4. Sàrl -> SA (séance 2)
capSarl, minSA = 60000, 100000
manque = minSA - capSarl
card(id="c04", part=1, seance="Séance 2", cat="Transformation · Sàrl → SA (LFus)",
     title="Vinothèque Wenger Sàrl devient une SA",
     scenario=f"Vinothèque Wenger Sàrl a un capital social de <b>CHF {n(capSarl)}</b> et des réserves issues du bénéfice de CHF 150'000. Ses trois associés veulent la transformer en société anonyme selon la loi sur la fusion (art. 53 ss LFus). Elle remplit les critères d’une PME.",
     parts=["Dites ce qui arrive aux actifs et aux dettes lors de la transformation.",
            "Calculez le montant dont le capital doit au moins augmenter.", "Dites quelles étapes une PME peut supprimer.",
            "Dites à quelle condition la transformation est fiscalement neutre."],
     fields=[pick("Que deviennent les actifs et les dettes ?",
                  ["La Sàrl est liquidée et une SA nouvelle les reprend par apport en nature",
                   "La société garde sa personnalité juridique : rien n’est transféré ni réévalué, seule la forme change",
                   "Ils passent à la valeur vénale ; l’écart va en réserve de réévaluation",
                   "Ils sont transférés à la SA par un transfert de patrimoine (art. 69 LFus)"], 1),
             num("Augmentation minimale du capital", manque, unit="CHF"),
             pick("Que peut supprimer une PME si tous les associés l’approuvent ?",
                  ["Le rapport de transformation et sa vérification par un réviseur agréé (art. 14 al. 2 et 15 al. 2 LFus)",
                   "L’inscription au registre du commerce",
                   "L’acte authentique des nouveaux statuts",
                   "Rien : toutes les étapes sont obligatoires"], 0),
             pick("Quand la transformation est-elle neutre pour l’impôt sur le bénéfice ?",
                  ["Toujours, sans condition",
                   "Si la société reste assujettie en Suisse et reprend les valeurs déterminantes pour l’impôt sur le bénéfice (art. 61 al. 1 LIFD)",
                   "Seulement si le capital ne change pas",
                   "Seulement si les associés paient l’impôt anticipé sur les réserves"], 1)],
     hint="Une transformation selon la LFus change la forme juridique, pas la société : pas de transfert d’actifs. Le capital minimal d’une SA est de CHF 100'000 (art. 621 CO).",
     sol=f"La société garde sa personnalité : <b>aucun transfert, aucune réévaluation</b> ; les comptes continuent, seuls les noms des comptes de capital changent.<br>"
         f"Capital minimal d’une SA = 100'000 (art. 621 CO). Il manque {n(minSA)} − {n(capSarl)} = <b>{n(manque)}</b>, par exemple en convertissant des réserves issues du bénéfice en capital (art. 652d CO). Écriture : Réserves issues du bénéfice / Capital-actions {n(manque)}.<br>"
         "Une PME peut renoncer au rapport de transformation et à sa vérification si tous les associés l’approuvent.<br>"
         "Neutralité : art. 61 al. 1 LIFD, la société reste assujettie en Suisse et reprend les valeurs déterminantes.")

# --- 5. Ajustement de la valeur de l'action (séance 3)
nbO, cours, ratio_old, ratio_new, prixE = 10000, 240, 4, 1, 190
newO = nbO * ratio_new / ratio_old
leve = newO * prixE
V = (ratio_old * cours + ratio_new * prixE) / (ratio_old + ratio_new)
DPS = cours - V
cours2, g_old, g_new = 180, 5, 1
V2 = cours2 * g_old / (g_old + g_new)
close(V, 230); close(DPS, 10); close(V2, 150)
card(id="c05", part=1, seance="Séance 3", cat="Ajustement de la valeur de l’action",
     title="Optique Favez SA : une augmentation de capital avec droit de souscription, puis des actions gratuites",
     scenario=f"Optique Favez SA a <b>{n(nbO)} actions</b> cotées à <b>CHF {cours}</b>. Elle émet <b>1 action nouvelle pour {ratio_old} anciennes</b>, au prix de <b>CHF {prixE}</b>. "
              f"Dans une seconde situation, indépendante de la première, l’action vaut <b>CHF {cours2}</b> et la société distribue <b>1 action gratuite pour {g_old}</b> anciennes, prélevée sur les réserves.",
     parts=["Calculez le nombre d’actions nouvelles et le montant levé.", "Calculez le cours théorique après l’augmentation.",
            "Calculez la valeur du droit de souscription (DPS).", "Calculez le cours théorique après la distribution d’actions gratuites."],
     fields=[num("Actions nouvelles", newO, unit="actions"), num("Montant levé", leve, unit="CHF"),
             num("Cours après augmentation", V, tol=0.05, unit="CHF"), num("DPS", DPS, tol=0.05, unit="CHF"),
             num("Cours après actions gratuites", V2, tol=0.05, unit="CHF")],
     hint="Le cours théorique est une moyenne pondérée : (anciennes × cours + nouvelles × prix d’émission) ÷ total des actions, sur un lot de 4 + 1. Le DPS est la baisse de valeur de l’action ancienne. Une action gratuite a un prix d’émission de 0.",
     sol=f"Actions nouvelles = {n(nbO)} ÷ {ratio_old} = <b>{n(newO)}</b> ; montant levé = {n(newO)} × {prixE} = <b>{n(leve)}</b>.<br>"
         f"Cours théorique = ({ratio_old} × {cours} + 1 × {prixE}) ÷ {ratio_old+1} = {ratio_old*cours+prixE} ÷ {ratio_old+1} = <b>{n(V)}</b>.<br>"
         f"DPS = {cours} − {n(V)} = <b>{n(DPS)}</b>. Contrôle : il faut {ratio_old} DPS pour une action nouvelle ; {prixE} + {ratio_old} × {n(DPS)} = {n(V)}.<br>"
         f"Actions gratuites : ({g_old} × {cours2} + 1 × 0) ÷ {g_old+1} = <b>{n(V2)}</b>. La valeur totale de la société ne change pas, elle est répartie sur plus d’actions.")

# --- 6. Fusion par absorption, valeurs intrinsèques (séance 3)
nA, nomA, fpA, rlA = 4000, 500, 3_200_000, 600_000
nB, nomB, fpB, rlB = 3000, 100, 1_100_000, 325_000
viA = (fpA + rlA) / nA
viB = (fpB + rlB) / nB
r = viA / viB
assert r == 2
newA = nB / r
nomNew = newA * nomA
agioF = fpB - nomNew
soulte = 0.10 * newA * viA
card(id="c06", part=1, seance="Séance 3", cat="Fusion par absorption",
     title="Brasserie Mottier SA absorbe Malterie Ecoffey SA",
     scenario="Données au jour de la fusion, en CHF. Les actifs de la société absorbée sont repris à leur valeur comptable."
              "<div class=\"xlwrap\"><table class=\"xl\"><tr><th></th><th>Mottier (absorbante)</th><th>Ecoffey (absorbée)</th></tr>"
              f"<tr><td>Nombre d’actions</td><td>{n(nA)}</td><td>{n(nB)}</td></tr><tr><td>Nominal</td><td>{nomA}</td><td>{nomB}</td></tr>"
              f"<tr><td>Fonds propres comptables</td><td>{n(fpA)}</td><td>{n(fpB)}</td></tr><tr><td>Réserves latentes</td><td>{n(rlA)}</td><td>{n(rlB)}</td></tr></table></div>"
              "Le rapport d’échange se fonde sur les valeurs intrinsèques (fonds propres comptables + réserves latentes, par action).",
     parts=["Calculez la valeur intrinsèque d’une action de chaque société.", "Calculez le rapport d’échange et le nombre d’actions nouvelles de Mottier.",
            "Calculez l’agio de fusion.", "Calculez la soulte maximale que Mottier peut verser en plus des actions."],
     fields=[num("Valeur intrinsèque Mottier", viA, tol=0.05, unit="CHF"), num("Valeur intrinsèque Ecoffey", viB, tol=0.05, unit="CHF"),
             num("Actions nouvelles Mottier", newA, unit="actions"), num("Agio de fusion", agioF, unit="CHF"),
             num("Soulte maximale", soulte, unit="CHF")],
     hint="Rapport d’échange = valeur d’une action absorbée ÷ valeur d’une action absorbante. L’agio est la différence entre l’actif net repris (en valeur comptable) et le nominal des actions émises. La soulte est limitée à 10 % de la valeur réelle des actions attribuées (art. 7 al. 2 LFus).",
     sol=f"VI Mottier = ({n(fpA)} + {n(rlA)}) ÷ {n(nA)} = <b>{n(viA)}</b> ; VI Ecoffey = ({n(fpB)} + {n(rlB)}) ÷ {n(nB)} = <b>{n(viB)}</b>.<br>"
         f"Rapport : {n(viB)} ÷ {n(viA)} = 0,5 → <b>1 action Mottier pour 2 actions Ecoffey</b> ; actions nouvelles = {n(nB)} ÷ 2 = <b>{n(newA)}</b>.<br>"
         f"Augmentation du capital = {n(newA)} × {nomA} = {n(nomNew)} ; agio = {n(fpB)} − {n(nomNew)} = <b>{n(agioF)}</b> (réserve légale issue du capital).<br>"
         f"Soulte maximale = 10 % × {n(newA)} × {n(viA)} = <b>{n(soulte)}</b>.<br>"
         "Écritures : Fusion / Passifs d’Ecoffey ; Actifs d’Ecoffey / Fusion ; Fusion / Capital-actions " + n(nomNew) + " et Réserve légale issue du capital " + n(agioF) + ". Le compte Fusion est soldé.")

# --- 7. Fusion avec participation déjà détenue (séance 3)
held, heldBook = 600, 250_000
other = nB - held
new7 = other / r
nom7 = new7 * nomA
an_new = fpB * other / nB
agio7 = an_new - nom7
an_held = fpB * held / nB
perte7 = heldBook - an_held
close(perte7, 30000)
card(id="c07", part=1, seance="Séance 3", cat="Fusion · participation déjà détenue",
     title="Mottier détenait déjà 600 actions Ecoffey",
     scenario=f"Même fusion que la carte précédente (rapport 1 pour 2, fonds propres comptables d’Ecoffey {n(fpB)}, {n(nB)} actions, nominal de Mottier {nomA}). "
              f"Mais Mottier possède déjà <b>{held} actions Ecoffey</b>, inscrites à son bilan pour <b>{n(heldBook)}</b>. Mottier n’émet pas d’actions pour les actions qu’elle détient elle-même.",
     parts=["Calculez le nombre d’actions nouvelles.", "Calculez l’agio sur ces actions.",
            "Calculez le résultat de fusion sur la participation et dites où il est comptabilisé."],
     fields=[num("Actions nouvelles", new7, unit="actions"), num("Agio", agio7, unit="CHF"),
             num("Perte de fusion (montant positif)", perte7, unit="CHF"),
             pick("Où va la perte de fusion ?",
                  ["En charge, au compte de résultat de Mottier",
                   "En diminution de la réserve légale issue du capital",
                   "À l’actif, comme goodwill obligatoire",
                   "Chez les anciens actionnaires d’Ecoffey"], 0)],
     hint="Coupez l’actif net d’Ecoffey en deux parts : celle qui revient aux autres actionnaires (contre des actions nouvelles) et celle qui remplace la participation de Mottier (sans actions). Comparez la seconde à la valeur de la participation.",
     sol=f"Actions des autres actionnaires = {n(nB)} − {held} = {n(other)} → actions nouvelles = {n(other)} ÷ 2 = <b>{n(new7)}</b>, nominal {n(nom7)}.<br>"
         f"Actif net qui leur revient = {n(fpB)} × {n(other)}/{n(nB)} = {n(an_new)} ; agio = {n(an_new)} − {n(nom7)} = <b>{n(agio7)}</b>.<br>"
         f"Actif net qui remplace la participation = {n(fpB)} × {held}/{n(nB)} = {n(an_held)}. La participation valait {n(heldBook)} : <b>perte de fusion {n(perte7)}</b>, en charge.<br>"
         "Une valeur reçue supérieure à la participation donnerait un bénéfice de fusion, exonéré dans la mesure de l’art. 61 al. 5 LIFD.")

# --- 8. Scission (séance 4)
actS, detS, capN = 900, 400, 300
netS = actS - detS
agioS = netS - capN
card(id="c08", part=1, seance="Séance 4", cat="Scission",
     title="Cherpillod SA sépare sa division de location",
     scenario=f"Cherpillod SA transfère sa division de location de machines (actifs <b>{actS}</b>, dettes <b>{detS}</b>, en KCHF, valeurs comptables) à une société nouvelle, Cherpillod Location SA, au capital-actions de <b>{capN}</b>. "
              "Cherpillod SA continue d’exister ; ses actionnaires reçoivent les actions de la nouvelle société, chacun selon sa part actuelle.",
     parts=["Classez l’opération.", "Calculez l’actif net transféré et l’agio de la nouvelle société.",
            "Calculez la baisse des fonds propres de Cherpillod SA.", "Dites quel document l’opération exige."],
     fields=[pick("De quelle opération s’agit-il ?",
                  ["Scission par division, symétrique", "Scission par séparation, symétrique",
                   "Scission par séparation, asymétrique", "Transfert de patrimoine"], 1),
             num("Actif net transféré", netS, unit="KCHF"), num("Agio de Cherpillod Location SA", agioS, unit="KCHF"),
             num("Baisse des fonds propres de Cherpillod SA", netS, unit="KCHF"),
             pick("Quel document faut-il ?",
                  ["Un contrat de scission entre deux sociétés existantes",
                   "Un projet de scission, établi par le conseil d’administration, car la société reprenante est nouvelle (art. 36 al. 2 LFus)",
                   "Un inventaire selon l’art. 71 LFus seulement",
                   "Aucun document : une décision du conseil suffit"], 1)],
     hint="Division : la société transférante disparaît. Séparation : elle continue. Symétrique : chaque actionnaire garde sa proportion dans chaque société. Les actionnaires reçoivent les actions : la société transférante n’a donc pas de participation, ses fonds propres baissent.",
     sol=f"La société transférante continue d’exister → <b>séparation</b> ; chaque actionnaire garde sa part → <b>symétrique</b>.<br>"
         f"Actif net = {actS} − {detS} = <b>{netS}</b> ; agio = {netS} − {capN} = <b>{agioS}</b>.<br>"
         f"Chez Cherpillod SA les fonds propres baissent de <b>{netS}</b> (réduction des réserves, ou du capital si nécessaire), car les actions vont aux actionnaires, pas à la société.<br>"
         "Société reprenante nouvelle → <b>projet de scission</b> ; entre sociétés existantes ce serait un contrat de scission (art. 36 LFus). Seules des sociétés de capitaux et des coopératives peuvent se scinder (art. 30 LFus).")

# --- 9. Transfert de patrimoine (séance 4)
sto9, mac9, cre9, dette9, prov9 = 220, 300, 80, 180, 40
sto9r, mac9r, cre9r = 240, 340, 78
exc = sto9 + mac9 + cre9 - dette9 - prov9
prix9 = 450
gain9 = prix9 - exc
anr = sto9r + mac9r + cre9r - dette9 - prov9
gw9 = prix9 - anr
close(gw9, 12)
card(id="c09", part=1, seance="Séance 4", cat="Transfert de patrimoine",
     title="Panneaux Joye SA vend sa division Isolation à Isolis SA",
     scenario="Panneaux Joye SA transfère sa division Isolation à Isolis SA, une société qui n’appartient pas au même groupe, par un transfert de patrimoine (art. 69 ss LFus). Inventaire en KCHF :"
              "<div class=\"xlwrap\"><table class=\"xl\"><tr><th>Poste</th><th>Valeur comptable chez Joye</th><th>Valeur réelle</th></tr>"
              f"<tr><td>Stock</td><td>{sto9}</td><td>{sto9r}</td></tr><tr><td>Machines</td><td>{mac9}</td><td>{mac9r}</td></tr>"
              f"<tr><td>Créances</td><td>{cre9}</td><td>{cre9r}</td></tr><tr><td>Dettes fournisseurs</td><td>{dette9}</td><td>{dette9}</td></tr>"
              f"<tr><td>Provision pour garanties</td><td>{prov9}</td><td>{prov9}</td></tr></table></div>"
              f"Isolis SA paie <b>{prix9}</b> en espèces.",
     parts=["Calculez l’excédent d’actif de l’inventaire.", "Calculez le gain de Joye.",
            "Calculez le goodwill chez Isolis.", "Dites combien de temps Joye répond encore des dettes transférées."],
     fields=[num("Excédent d’actif (valeur comptable)", exc, unit="KCHF"), num("Gain de Joye", gain9, unit="KCHF"),
             num("Goodwill chez Isolis", gw9, unit="KCHF"),
             pick("Joye répond-elle encore des dettes transférées ?",
                  ["Non, dès l’inscription au registre du commerce",
                   "Oui, solidairement avec Isolis pendant trois ans (art. 75 LFus)",
                   "Oui, sans limite de temps",
                   "Seulement si Isolis tombe en faillite le premier mois"], 1)],
     hint="L’inventaire doit présenter un excédent d’actif (art. 71 al. 2 LFus). Joye compare le prix à la valeur comptable ; Isolis compare le prix à la valeur réelle.",
     sol=f"Excédent = {sto9} + {mac9} + {cre9} − {dette9} − {prov9} = <b>{exc}</b> : positif, l’art. 71 al. 2 LFus est respecté.<br>"
         f"Joye : Banque {prix9} ; elle sort {exc} d’actif net → <b>gain {gain9}</b>.<br>"
         f"Isolis : actif net réel = {sto9r} + {mac9r} + {cre9r} − {dette9} − {prov9} = {anr} ; payé {prix9} → <b>goodwill {gw9}</b>.<br>"
         "Le transfert de patrimoine passe actifs et dettes en un seul acte (succession universelle partielle). La société transférante reste <b>solidairement responsable trois ans</b> des dettes transférées (art. 75 LFus).")

# --- 10. 725a et 725c (séance 5)
CA, RLC, RLB, perte = 500, 80, 40, 300
FP = CA + RLC + RLB - perte
seuil = CA / 2 + RLC + RLB
reev = 120
FP2 = FP + reev
seuil2 = CA / 2 + RLC + RLB + reev
assert FP < seuil and FP2 < seuil2
card(id="c10", part=1, seance="Séance 5", cat="Perte de capital · art. 725a et 725c CO",
     title="Tuilerie Bersier SA : la réévaluation de l’immeuble suffit-elle ?",
     scenario=f"Fonds propres de Tuilerie Bersier SA, en KCHF : capital-actions <b>{CA}</b>, réserve légale issue du capital <b>{RLC}</b>, réserve légale issue du bénéfice <b>{RLB}</b>, perte reportée <b>−{perte}</b>. "
              f"L’immeuble est au bilan pour 400 ; sa valeur réelle est de 520. Le conseil veut le réévaluer de <b>{reev}</b> selon l’art. 725c CO.",
     parts=["Calculez les fonds propres et le seuil de l’art. 725a CO.", "Dites si la société a une perte de capital.",
            "Calculez les fonds propres et le seuil après la réévaluation.", "Dites ce que le conseil doit faire."],
     fields=[num("Fonds propres", FP, unit="KCHF"), num("Seuil 725a", seuil, unit="KCHF"),
             num("Fonds propres après réévaluation", FP2, unit="KCHF"), num("Seuil après réévaluation", seuil2, unit="KCHF"),
             pick("Après la réévaluation, la perte de capital…",
                  ["…disparaît, car les fonds propres ont augmenté de 120",
                   "…reste : la réévaluation entre dans la réserve légale issue du bénéfice et élève le seuil du même montant",
                   "…devient un surendettement",
                   "…ne se mesure plus, car l’art. 725c remplace l’art. 725a"], 1),
             pick("Que doit faire le conseil d’administration ?",
                  ["Aviser le juge immédiatement",
                   "Prendre des mesures pour éliminer la perte de capital et, si nécessaire, proposer des mesures d’assainissement à l’assemblée générale (art. 725a al. 1 CO)",
                   "Rien tant que les liquidités suffisent",
                   "Liquider la société"], 1)],
     hint="Seuil 725a = ½ × capital-actions + réserve légale issue du capital + réserve légale issue du bénéfice. La réévaluation de l’art. 725c est inscrite séparément DANS la réserve légale issue du bénéfice.",
     sol=f"Fonds propres = {CA} + {RLC} + {RLB} − {perte} = <b>{FP}</b>. Seuil = {CA//2} + {RLC} + {RLB} = <b>{n(seuil)}</b>. {FP} &lt; {n(seuil)} → <b>perte de capital</b>.<br>"
         f"Réévaluation : Immeubles / Réserve de réévaluation (dans la RLB) {reev}. Fonds propres = <b>{FP2}</b> ; seuil = {CA//2} + {RLC} + ({RLB} + {reev}) = <b>{n(seuil2)}</b>. {FP2} &lt; {n(seuil2)} : la perte de capital <b>reste</b>.<br>"
         "La réévaluation aide contre un surendettement (art. 725b : actifs inférieurs aux dettes), mais pas contre une perte de capital, car le seuil monte autant que les fonds propres."
         "<span class=\"note\">Le piège : dire que la réévaluation « n’entre pas dans le calcul ». Elle y entre, des deux côtés.</span>")

# --- 11. Assainissement (séance 5)
cap11, nb11, perte11 = 600_000, 6000, 520_000
red = nb11 * (100 - 50)
abandon, fondsperdu = 90_000, 60_000
credit = red + abandon + fondsperdu
reste = perte11 - credit
newN, newEm = 2000, 70
cap_after = nb11 * 50 + newN * 50
agio11 = newN * (newEm - 50)
card(id="c11", part=1, seance="Séance 5", cat="Assainissement",
     title="Chocolats Pidoux SA : réduire le nominal, puis lever de l’argent frais",
     scenario=f"Chocolats Pidoux SA a un capital-actions de <b>{n(cap11)}</b> ({n(nb11)} actions de CHF 100) et une perte reportée de <b>{n(perte11)}</b>. "
              f"L’assemblée générale décide : le nominal passe de 100 à <b>50</b> ; un fournisseur abandonne une créance de <b>{n(abandon)}</b> ; le principal actionnaire verse <b>{n(fondsperdu)}</b> à fonds perdu. "
              f"Ensuite la société émet <b>{n(newN)}</b> actions nouvelles de nominal 50 au prix de <b>{newEm}</b>, libérées en banque. Tout passe par le compte Assainissement.",
     parts=["Calculez la réduction du capital.", "Calculez le total crédité au compte Assainissement.",
            "Calculez la perte reportée qui reste.", "Calculez le capital-actions après l’augmentation et l’agio."],
     fields=[num("Réduction du capital", red, unit="CHF"), num("Total au crédit du compte Assainissement", credit, unit="CHF"),
             num("Perte reportée restante", reste, unit="CHF"), num("Capital-actions final", cap_after, unit="CHF"),
             num("Agio", agio11, unit="CHF"),
             pick("Quelle est l’écriture de l’abandon de créance ?",
                  ["Assainissement / Dettes fournisseurs", "Dettes fournisseurs / Assainissement",
                   "Dettes fournisseurs / Capital-actions", "Perte reportée / Dettes fournisseurs"], 1)],
     hint="Chaque mesure diminue un passif (capital, dette) ou apporte de l’argent sans contrepartie : elle se crédite au compte Assainissement. Le compte se solde contre la perte reportée.",
     sol=f"Réduction = {n(nb11)} × (100 − 50) = <b>{n(red)}</b> : Capital-actions / Assainissement.<br>"
         f"Abandon : Dettes fournisseurs / Assainissement {n(abandon)}. Versement à fonds perdu : Banque / Assainissement {n(fondsperdu)}.<br>"
         f"Total crédité = {n(red)} + {n(abandon)} + {n(fondsperdu)} = <b>{n(credit)}</b> ; Assainissement / Perte reportée {n(credit)} ; perte restante = {n(perte11)} − {n(credit)} = <b>{n(reste)}</b>.<br>"
         f"Augmentation : Banque {n(newN*newEm)} / Capital-actions {n(newN*50)} et Réserve légale issue du capital {n(agio11)}. Capital final = {n(nb11*50)} + {n(newN*50)} = <b>{n(cap_after)}</b> ; agio <b>{n(agio11)}</b>.<br>"
         "Le nominal réduit n’est pas versé aux actionnaires : il sert à compenser la perte, c’est une réduction déclarative.")

# --- 12. Liquidation (séance 6) — KCHF
L = dict(liq=50, cre=200, sto=300, imm=600)
P = dict(fou=250, hyp=400, prov=60, cap=300, rlb=140)
assert sum(L.values()) == sum(P.values())
enc, vente_sto, vente_imm, paye_fou, proces, fraisL = 185, 340, 820, 245, 40, 30
res = (enc - L["cre"]) + (vente_sto - L["sto"]) + (vente_imm - L["imm"]) + (P["fou"] - paye_fou) + (P["prov"] - proces) - fraisL
cash = L["liq"] + enc + vente_sto + (vente_imm - P["hyp"]) - paye_fou - proces - fraisL
close(cash, P["cap"] + P["rlb"] + res)
excedent = cash - P["cap"]
IA = 0.35 * excedent
parAction = (cash - IA) / 3000 * 1000
card(id="c12", part=1, seance="Séance 6", cat="Liquidation",
     title="Moulin Rapin SA : du bilan de liquidation au versement aux actionnaires",
     scenario="Bilan d’ouverture de liquidation de Moulin Rapin SA, en KCHF : liquidités 50, créances 200, stock 300, immeuble 600 ; fournisseurs 250, hypothèque 400, provision pour procès 60, capital-actions 300 (3'000 actions de CHF 100), réserve légale issue du bénéfice 140. Il n’y a pas de réserve issue du capital. Pendant la liquidation :"
              "<ol class=\"parts\"><li>Les créances rapportent 185.</li><li>Le stock est vendu 340.</li>"
              "<li>L’immeuble est vendu 820 ; l’acheteur reprend l’hypothèque de 400 et paie le reste.</li>"
              "<li>Les fournisseurs sont payés 245 après un escompte.</li><li>Le procès se règle par une transaction de 40.</li><li>Les frais de liquidation sont de 30.</li></ol>",
     parts=["Calculez le résultat de liquidation.", "Calculez les liquidités à répartir.",
            "Calculez l’excédent de liquidation soumis à l’impôt anticipé et l’impôt.", "Calculez le montant net versé par action, en CHF."],
     fields=[num("Résultat de liquidation", res, unit="KCHF"), num("Liquidités à répartir", cash, unit="KCHF"),
             num("Excédent soumis à l’impôt anticipé", excedent, unit="KCHF"), num("Impôt anticipé 35 %", IA, tol=0.1, unit="KCHF"),
             num("Net par action", parAction, tol=0.05, unit="CHF"),
             pick("Quand les liquidateurs peuvent-ils répartir le solde au plus tôt ?",
                  ["Dès que les actifs sont vendus",
                   "Un an après la publication de l’appel aux créanciers, ou trois mois après si un expert-réviseur agréé atteste que les dettes sont éteintes (art. 745 CO)",
                   "Six mois après la décision de dissolution, dans tous les cas",
                   "Après la radiation au registre du commerce"], 1)],
     hint="Chaque écart entre le montant obtenu (ou payé) et la valeur comptable est un gain ou une perte de liquidation. L’excédent soumis à l’impôt anticipé = ce qui est versé moins le nominal moins les réserves issues du capital.",
     sol=f"Résultat : créances −15 ; stock +40 ; immeuble +220 ; escompte fournisseurs +5 ; provision dissoute +20 (60 − 40) ; frais −30 → <b>{n(res)}</b>.<br>"
         f"Liquidités = 50 + 185 + 340 + (820 − 400) − 245 − 40 − 30 = <b>{n(cash)}</b>. Contrôle : capital 300 + RLB 140 + résultat {n(res)} = {n(cash)}.<br>"
         f"Excédent = {n(cash)} − nominal 300 = <b>{n(excedent)}</b> ; impôt anticipé = 35 % × {n(excedent)} = <b>{n(IA,1)}</b>, retenu et versé à l’AFC.<br>"
         f"Net aux actionnaires = {n(cash)} − {n(IA,1)} = {n(cash-IA,1)} KCHF ; par action = {n(cash-IA,1)}'000 ÷ 3'000 = <b>{n(parAction,2)} CHF</b>.<br>"
         "Délais de l’art. 745 CO : un an après l’appel aux créanciers, ou trois mois avec l’attestation d’un expert-réviseur agréé.")

# =====================================================================
# PARTIE 2 · COMPTES CONSOLIDÉS
# =====================================================================

# --- 13. Obligation de consolider (séance 8)
rows = [(2024, 17, 36, 210), (2025, 22, 43, 230), (2026, 24, 39, 260)]
over = {y: (b > 20) + (c > 40) + (e > 250) for y, b, c, e in rows}
assert over == {2024: 0, 2025: 2, 2026: 2}
card(id="c13", part=2, seance="Séance 8", cat="Obligation de consolider · art. 963–963b CO",
     title="Groupe Savary : faut-il établir des comptes consolidés pour 2026 ?",
     scenario="Savary Holding SA contrôle trois sociétés. Chiffres du groupe (holding et sociétés contrôlées ensemble) :"
              "<div class=\"xlwrap\"><table class=\"xl\"><tr><th>Exercice</th><th>Total du bilan</th><th>Chiffre d’affaires</th><th>Emplois à plein temps</th></tr>"
              + "".join(f"<tr><td>{y}</td><td>{b} millions</td><td>{c} millions</td><td>{e}</td></tr>" for y, b, c, e in rows)
              + "</table></div>Savary Holding SA n’est pas cotée en bourse.",
     parts=["Comptez les seuils dépassés en 2025 et en 2026.", "Dites si le groupe doit consolider pour 2026.",
            "Dites quelle norme le groupe peut appliquer."],
     fields=[num("Seuils dépassés en 2025", over[2025], tol=0), num("Seuils dépassés en 2026", over[2026], tol=0),
             pick("Le groupe doit-il consolider pour 2026 ?",
                  ["Non : il est sous le seuil d’emplois en 2025",
                   "Oui : deux des trois seuils sont dépassés en 2025 et en 2026, il n’a pas deux exercices de suite sous les seuils (art. 963a al. 1 ch. 1 CO)",
                   "Non : seules les sociétés cotées consolident",
                   "Oui, mais seulement parce que 2024 est sous les seuils"], 1),
             pick("Quelle norme peut-il appliquer ?",
                  ["Uniquement le droit comptable du CO",
                   "Une norme comptable reconnue, au choix du groupe, par exemple Swiss GAAP RPC (art. 963b CO)",
                   "Obligatoirement les IFRS", "Obligatoirement les US GAAP"], 1)],
     hint="Seuils de l’art. 963a CO : total du bilan 20 millions, chiffre d’affaires 40 millions, 250 emplois à plein temps en moyenne annuelle. Le groupe est libéré s’il ne dépasse pas deux de ces seuils pendant deux exercices consécutifs.",
     sol="2025 : bilan 22 &gt; 20 et chiffre d’affaires 43 &gt; 40 → <b>2 seuils</b>. 2026 : bilan 24 &gt; 20 et 260 emplois &gt; 250 → <b>2 seuils</b>.<br>"
         "Le groupe n’est libéré que s’il reste sous les seuils (au plus un seuil dépassé) deux exercices de suite. Ce n’est pas le cas en 2025–2026 : <b>il doit consolider</b>.<br>"
         "Même libéré, il devrait consolider si des associés représentant 10 % du capital le demandent, si cela est nécessaire pour juger la situation économique, ou si les statuts le prévoient (art. 963a al. 2 CO).<br>"
         "Non coté : il choisit une <b>norme reconnue</b> (Swiss GAAP RPC, IFRS, US GAAP…) selon l’art. 963b CO.")

# --- 14. Périmètre et méthodes (séance 8)
M = ["Intégration globale", "Intégration proportionnelle ou mise en équivalence", "Mise en équivalence", "Valeur d’acquisition (pas consolidée)"]
card(id="c14", part=2, seance="Séance 8", cat="Périmètre de consolidation",
     title="Badoux Holding SA : quelle méthode pour chaque société ?",
     scenario="Badoux Holding SA établit des comptes consolidés selon Swiss GAAP RPC. Elle détient :"
              "<ol class=\"parts\"><li>Atelier Nicod SA : 75 % du capital et des voix.</li>"
              "<li>Plâtrerie Gremaud SA : 70 % du capital et des voix.</li>"
              "<li>Isolis Services SA : 45 % des voix ; une convention d’actionnaires donne à Badoux le droit de nommer la majorité du conseil d’administration.</li>"
              "<li>Énergie Vionnet SA : 30 % des voix, deux sièges sur sept au conseil.</li>"
              "<li>Chantiers Mabillard SA : 50 % des voix, dirigée en commun avec un autre groupe selon un contrat.</li>"
              "<li>Bureau Golliez SA : 60 % du capital, mais seulement 35 % des voix, car l’autre actionnaire a des actions à droit de vote privilégié ; pas de convention.</li></ol>",
     parts=["Choisissez la méthode pour chacune des quatre sociétés ci-dessous. Le critère est le contrôle, pas le pourcentage du capital."],
     fields=[pick("Isolis Services SA (45 % des voix + convention)", M, 0),
             pick("Énergie Vionnet SA (30 %)", M, 2),
             pick("Chantiers Mabillard SA (50 %, direction commune)", M, 1),
             pick("Bureau Golliez SA (60 % du capital, 35 % des voix)", M, 2)],
     hint="Contrôle (plus de 50 % des voix, ou le pouvoir de nommer la majorité du conseil) → intégration globale. Direction commune → coentreprise. Influence notable (en principe 20 % à 50 % des voix) → mise en équivalence. Moins de 20 % → valeur d’acquisition.",
     sol="Isolis : 45 % seulement, mais la convention donne le <b>contrôle</b> → <b>intégration globale</b>, avec 55 % de minoritaires.<br>"
         "Vionnet : 30 % des voix, influence notable → <b>mise en équivalence</b>.<br>"
         "Mabillard : direction commune avec un autre groupe → coentreprise : RPC 30 permet l’<b>intégration proportionnelle</b> ; la mise en équivalence est aussi admise.<br>"
         "Golliez : ce sont les <b>voix</b> qui comptent ; 35 % sans convention → influence notable, pas de contrôle → <b>mise en équivalence</b>, bien que Badoux ait 60 % du capital.")

# --- 15. Consolidation du capital (séance 8)
pct, prix15, fp15, rl_sto, rl_ter, t = 0.70, 1400, 1500, 100, 200, 0.20
idiff = (rl_sto + rl_ter) * t
bc2 = fp15 + rl_sto + rl_ter - idiff
part = pct * bc2
gw15 = prix15 - part
pmc = (1 - pct) * bc2
close(gw15, 182); close(pmc, 522)
card(id="c15", part=2, seance="Séance 8", cat="Consolidation du capital",
     title="Badoux achète 70 % de Plâtrerie Gremaud SA",
     scenario=f"Le 1<sup>er</sup> janvier, Badoux Holding SA achète <b>70 %</b> de Plâtrerie Gremaud SA pour <b>{n(prix15)}</b> KCHF. Fonds propres de Gremaud au bilan individuel (BC 1) : <b>{n(fp15)}</b> (capital 800, réserves 700). "
              f"Pour le bilan aux valeurs du groupe (BC 2), on corrige : stock sous-évalué de <b>{rl_sto}</b>, terrain sous-évalué de <b>{rl_ter}</b>. Taux d’impôt différé : <b>{int(t*100)} %</b>.",
     parts=["Calculez les impôts différés sur les réserves latentes.", "Calculez les fonds propres de Gremaud au BC 2.",
            "Calculez le goodwill.", "Calculez les parts des minoritaires dans les fonds propres (PMC)."],
     fields=[num("Impôts différés", idiff, unit="KCHF"), num("Fonds propres BC 2", bc2, unit="KCHF"),
             num("Goodwill", gw15, unit="KCHF"), num("Parts des minoritaires (PMC)", pmc, unit="KCHF")],
     hint="BC 2 = fonds propres du BC 1 + réserves latentes − impôts différés sur ces réserves. Goodwill = prix payé − part de la mère dans les fonds propres BC 2. Les minoritaires reçoivent leur part du BC 2, sans goodwill.",
     sol=f"Réserves latentes = {rl_sto} + {rl_ter} = {rl_sto+rl_ter} ; impôts différés = {int(t*100)} % × {rl_sto+rl_ter} = <b>{n(idiff)}</b>.<br>"
         f"Fonds propres BC 2 = {n(fp15)} + {rl_sto+rl_ter} − {n(idiff)} = <b>{n(bc2)}</b>.<br>"
         f"Part de Badoux = 70 % × {n(bc2)} = {n(part)} ; goodwill = {n(prix15)} − {n(part)} = <b>{n(gw15)}</b>.<br>"
         f"PMC = 30 % × {n(bc2)} = <b>{n(pmc)}</b>.<br>"
         f"Écriture de consolidation : Fonds propres de Gremaud BC 2 {n(bc2)} et Goodwill {n(gw15)} au débit ; Participation {n(prix15)} et PMC {n(pmc)} au crédit. Contrôle : {n(bc2+gw15)} = {n(prix15+pmc)}.")

# --- 16. Goodwill RPC 30 : activation ou compensation (séance 8)
benef, gw16, ans16, fp_act = 300, 400, 5, 2400
amort = gw16 / ans16
b_act = benef - amort
fp_comp = fp_act - (gw16 - amort)
roe_act = b_act / fp_act * 100
roe_comp = benef / fp_comp * 100
card(id="c16", part=2, seance="Séance 8", cat="Goodwill selon Swiss GAAP RPC 30",
     title="Activer ou compenser le goodwill : l’effet sur la rentabilité des fonds propres",
     scenario=f"Un groupe a payé un goodwill de <b>{gw16}</b> KCHF au début de l’année. Bénéfice consolidé de l’année avant tout amortissement du goodwill : <b>{benef}</b>. "
              f"Si le goodwill est activé et amorti sur <b>{ans16} ans</b>, les fonds propres consolidés en fin d’année sont de <b>{n(fp_act)}</b> (goodwill net compris). "
              "S’il est compensé avec les fonds propres le jour de l’achat, il n’est jamais amorti. La rentabilité des fonds propres (ROE) se calcule ici sur les fonds propres de fin d’année.",
     parts=["Calculez le bénéfice et le ROE avec l’activation.", "Calculez les fonds propres et le ROE avec la compensation.",
            "Dites ce que RPC 30 exige en cas de compensation."],
     fields=[num("Bénéfice, activation", b_act, unit="KCHF"), num("ROE, activation", roe_act, tol=0.05, unit="%"),
             num("Fonds propres, compensation", fp_comp, unit="KCHF"), num("ROE, compensation", roe_comp, tol=0.05, unit="%"),
             pick("Si le groupe compense le goodwill, que doit-il publier ?",
                  ["Rien de plus",
                   "Dans l’annexe, les effets d’une activation théorique avec amortissement sur le bilan et le résultat",
                   "Un second jeu complet de comptes consolidés",
                   "Une attestation de l’AFC"], 1)],
     hint=f"Avec l’activation, l’amortissement annuel = {gw16} ÷ {ans16} réduit le bénéfice. Avec la compensation, le goodwill net ({gw16} − amortissement) n’est pas dans les fonds propres.",
     sol=f"Activation : amortissement {gw16} ÷ {ans16} = {n(amort)} ; bénéfice = {benef} − {n(amort)} = <b>{n(b_act)}</b> ; ROE = {n(b_act)} ÷ {n(fp_act)} = <b>{n(roe_act,2)} %</b>.<br>"
         f"Compensation : fonds propres = {n(fp_act)} − goodwill net {n(gw16-amort)} = <b>{n(fp_comp)}</b> ; bénéfice {benef} ; ROE = {benef} ÷ {n(fp_comp)} = <b>{n(roe_comp,2)} %</b>.<br>"
         "La compensation donne un bénéfice plus haut ET des fonds propres plus bas : le ROE paraît meilleur sans que le groupe soit plus rentable. C’est pourquoi RPC 30 exige l’<b>activation théorique dans l’annexe</b>.")

# --- 17. Mise en équivalence (séance 10)
p17, prix17, fp17, rl17, y1, div1, y2 = 0.30, 900, 2200, 300, 400, -1, -200
div1 = 150
gw17 = prix17 - p17 * (fp17 + rl17)
am17 = gw17 / 5
v1 = prix17 + p17 * y1 - p17 * div1 - am17
r1 = p17 * y1 - am17
v2 = v1 + p17 * y2 - am17
close(gw17, 150); close(v1, 945); close(v2, 855)
card(id="c17", part=2, seance="Séance 10", cat="Mise en équivalence",
     title="Badoux détient 30 % d’Énergie Vionnet SA",
     scenario=f"Badoux Holding SA achète <b>30 %</b> d’Énergie Vionnet SA pour <b>{prix17}</b> KCHF. À l’achat, les fonds propres de Vionnet sont de <b>{n(fp17)}</b> et ses réserves latentes de <b>{rl17}</b> (on ignore les impôts différés). "
              f"Le goodwill est amorti sur <b>5 ans</b>. Année 1 : Vionnet gagne <b>{y1}</b> et verse un dividende total de <b>{div1}</b>. Année 2 : Vionnet perd <b>{-y2}</b> et ne verse rien.",
     parts=["Calculez le goodwill compris dans le prix.", "Calculez le résultat de la mise en équivalence de l’année 1.",
            "Calculez la valeur de la participation à la fin de l’année 1 et de l’année 2."],
     fields=[num("Goodwill", gw17, unit="KCHF"), num("Résultat de mise en équivalence, année 1", r1, unit="KCHF"),
             num("Valeur fin année 1", v1, unit="KCHF"), num("Valeur fin année 2", v2, unit="KCHF")],
     hint="Valeur = prix + part du résultat − part des dividendes − amortissement du goodwill. Le dividende ne change pas le résultat du groupe : il transforme une partie de la participation en liquidités.",
     sol=f"Part des fonds propres réévalués = 30 % × ({n(fp17)} + {rl17}) = {n(p17*(fp17+rl17))} ; goodwill = {prix17} − {n(p17*(fp17+rl17))} = <b>{n(gw17)}</b>, soit {n(am17)} par an.<br>"
         f"Année 1 : part du bénéfice 30 % × {y1} = {n(p17*y1)} ; amortissement −{n(am17)} → résultat = <b>{n(r1)}</b>. Dividende reçu 30 % × {div1} = {n(p17*div1)} : Banque / Participation.<br>"
         f"Valeur fin année 1 = {prix17} + {n(p17*y1)} − {n(p17*div1)} − {n(am17)} = <b>{n(v1)}</b>.<br>"
         f"Année 2 : 30 % × (−{-y2}) = −{n(-p17*y2)} ; amortissement −{n(am17)} → valeur = <b>{n(v2)}</b>. Une perte fait baisser la valeur de la participation.")

# --- 18. Éliminations : marge sur stock et machine (séances 10)
vente, cout, reste_pct, pmin = 260, 200, 0.40, 0.30
bi = (vente - cout) * reste_pct
pmb = bi * pmin
grp = bi - pmb
prixM, livre, duree = 210, 150, 5
effM = -(prixM - livre) + (prixM - livre) / duree
tot_grp = -grp + effM
close(bi, 24); close(effM, -48)
card(id="c18", part=2, seance="Séance 10", cat="Éliminations · bénéfices intermédiaires",
     title="Gremaud et Badoux se vendent du stock et une machine",
     scenario=f"Badoux Holding SA détient <b>70 %</b> de Plâtrerie Gremaud SA (30 % de minoritaires). Pendant l’année :"
              f"<ol class=\"parts\"><li>La fille Gremaud vend à la mère des marchandises qui lui ont coûté <b>{cout}</b>, pour <b>{vente}</b>. À la clôture, la mère en a encore <b>{int(reste_pct*100)} %</b> en stock.</li>"
              f"<li>Le 1<sup>er</sup> janvier, la mère vend à la fille une machine qui figure à <b>{livre}</b> dans ses comptes, pour <b>{prixM}</b>. Durée d’utilisation restante : <b>{duree} ans</b>, amortissement linéaire.</li></ol>",
     parts=["Calculez le bénéfice intermédiaire sur le stock et sa répartition entre groupe et minoritaires.",
            "Calculez l’effet de la machine sur le bénéfice consolidé de l’année.", "Calculez l’effet total sur la part du groupe."],
     fields=[num("Bénéfice intermédiaire sur le stock", bi, tol=0.05, unit="KCHF"),
             num("Part des minoritaires (PMB)", pmb, tol=0.05, unit="KCHF"), num("Part du groupe", grp, tol=0.05, unit="KCHF"),
             num("Effet de la machine (signe compris)", effM, tol=0.05, unit="KCHF"),
             num("Effet total sur la part du groupe (signe compris)", tot_grp, tol=0.05, unit="KCHF")],
     hint="Stock : marge × part encore en stock. La vente vient de la fille (vers le haut) : la marge éliminée se partage selon la détention de la fille. Machine : on élimine le gain, puis on corrige l’amortissement trop élevé ; vente de la mère (vers le bas) : tout l’effet va au groupe.",
     sol=f"Marge = {vente} − {cout} = {vente-cout} ; encore en stock {int(reste_pct*100)} % → bénéfice intermédiaire = <b>{n(bi)}</b>. Écriture : Bénéfice / Stock {n(bi)}.<br>"
         f"Vente de la fille → minoritaires 30 % × {n(bi)} = <b>{n(pmb,1)}</b> ; groupe <b>{n(grp,1)}</b>.<br>"
         f"Machine : gain éliminé −{prixM-livre} ; amortissement de la fille sur {prixM} = {prixM/duree:.0f}, au lieu de {livre/duree:.0f} sur {livre} : on réduit l’amortissement de {(prixM-livre)/duree:.0f}. Effet = −{prixM-livre} + {(prixM-livre)/duree:.0f} = <b>{n(effM)}</b>, entièrement au groupe.<br>"
         f"Effet total sur la part du groupe = −{n(grp,1)} − {n(-effM)} = <b>{n(tot_grp,1)}</b>.<br>"
         f"Contrôle : la machine vaut {livre} − {livre/duree:.0f} = {livre-livre/duree:.0f} dans les comptes consolidés et {prixM} − {prixM/duree:.0f} = {prixM-prixM/duree:.0f} chez la fille : écart {prixM-prixM/duree-(livre-livre/duree):.0f}.")

# --- 19. Dividendes internes + vrai/faux (séances 8–10)
div19 = 100
mere19, min19 = 0.70 * div19, 0.30 * div19
card(id="c19", part=2, seance="Séances 8 à 10", cat="Éliminations · vrai ou faux",
     title="Le dividende interne et cinq affirmations sur la consolidation",
     scenario=f"Plâtrerie Gremaud SA (détenue à 70 % par Badoux Holding SA) verse un dividende total de <b>{div19}</b> KCHF. Badoux l’a comptabilisé comme produit financier.",
     parts=["Calculez le produit à éliminer chez Badoux et le montant qui réduit les parts des minoritaires.",
            "Dites si chaque affirmation est vraie ou fausse."],
     fields=[num("Produit financier à éliminer", mere19, unit="KCHF"), num("Réduction des PMC", min19, unit="KCHF"),
             pick("1. Une marge interne sur des marchandises déjà revendues à des tiers avant la clôture doit être éliminée.", VF, 1),
             pick("2. L’élimination des créances et des dettes internes n’a pas d’effet sur le bénéfice consolidé.", VF, 0),
             pick("3. Pour une vente de la mère à la fille, la marge éliminée est répartie entre le groupe et les minoritaires.", VF, 1),
             pick("4. Un dividende reçu d’une société mise en équivalence réduit la valeur de la participation.", VF, 0),
             pick("5. Selon RPC 30, un goodwill activé s’amortit en général sur cinq ans, vingt ans au plus dans des cas justifiés.", VF, 0)],
     hint="Un dividende interne déplace de l’argent à l’intérieur du groupe : il n’est pas un bénéfice du groupe. La part payée aux minoritaires sort du groupe.",
     sol=f"Badoux reçoit 70 % × {div19} = <b>{n(mere19)}</b> : Produit financier / Réserves (bénéfice de l’exercice) {n(mere19)}. Les minoritaires reçoivent <b>{n(min19)}</b> : PMC / Liquidités (côté fille) {n(min19)}.<br>"
         "1. <b>Faux</b> : une marge réalisée avec des tiers est un vrai bénéfice du groupe ; seule la marge encore en stock est éliminée.<br>"
         "2. <b>Vrai</b> : créance et dette ont le même montant et s’annulent.<br>"
         "3. <b>Faux</b> : la mère a réalisé la marge, elle va entièrement au groupe ; le partage vaut pour une vente de la fille (vers le haut).<br>"
         "4. <b>Vrai</b> : la part du bénéfice a déjà augmenté la valeur ; le dividende la transforme en liquidités.<br>"
         "5. <b>Vrai</b>.")

# =====================================================================
# PARTIE 3 · ÉVALUATION D'ENTREPRISE
# =====================================================================

# --- 20. Praticiens (séance 7)
fp20, rl20, t20, bd20, k20, nb20 = 3200, 1000, 0.20, 520, 0.10, 2000
VS = fp20 + rl20 * (1 - t20)
VR = bd20 / k20
prat = (2 * VR + VS) / 3
gw20 = prat - VS
pa20 = prat / nb20 * 1000
close(VS, 4000); close(prat, 4800)
card(id="c20", part=3, seance="Séance 7", cat="Méthode des praticiens",
     title="Fiduciaire Pahud SA : valeur substantielle, valeur de rendement, praticiens",
     scenario=f"Fiduciaire Pahud SA, {n(nb20)} actions. Fonds propres comptables <b>{n(fp20)}</b> KCHF ; réserves latentes <b>{n(rl20)}</b>, sur lesquelles on déduit des impôts latents de <b>{int(t20*100)} %</b>. "
              f"Bénéfice durable estimé : <b>{bd20}</b> par an. Taux de capitalisation : <b>{int(k20*100)} %</b>.",
     parts=["Calculez la valeur substantielle.", "Calculez la valeur de rendement.",
            "Calculez la valeur selon la méthode des praticiens et le goodwill.", "Calculez la valeur d’une action en CHF."],
     fields=[num("Valeur substantielle", VS, unit="KCHF"), num("Valeur de rendement", VR, unit="KCHF"),
             num("Valeur des praticiens", prat, unit="KCHF"), num("Goodwill", gw20, unit="KCHF"),
             num("Valeur par action", pa20, unit="CHF")],
     hint="Valeur substantielle = fonds propres + réserves latentes nettes d’impôts latents. Valeur de rendement = bénéfice durable ÷ taux. Praticiens = (2 × rendement + substance) ÷ 3.",
     sol=f"Valeur substantielle = {n(fp20)} + {n(rl20)} × (1 − {t20:.2f}) = <b>{n(VS)}</b>.<br>"
         f"Valeur de rendement = {bd20} ÷ {k20:.2f} = <b>{n(VR)}</b>.<br>"
         f"Praticiens = (2 × {n(VR)} + {n(VS)}) ÷ 3 = <b>{n(prat)}</b> ; goodwill = {n(prat)} − {n(VS)} = <b>{n(gw20)}</b>.<br>"
         f"Par action = {n(prat)}'000 ÷ {n(nb20)} = <b>{n(pa20)} CHF</b>.<br>"
         "Le rendement compte double parce que l’acheteur paie d’abord pour les bénéfices futurs ; la substance sert de garantie.")

# --- 21. CAPM, WACC, Gordon (séance 7)
rf, beta, prime, kd, t21, dv = 1.0, 1.2, 6.5, 4.0, 0.20, 0.40
ke = rf + beta * prime
wacc = (1 - dv) * ke + dv * kd * (1 - t21)
fcf, g, dn = 1640, 1.5, 12000
VE = fcf / ((wacc - g) / 100)
FPv = VE - dn
close(ke, 8.8); close(wacc, 6.56)
card(id="c21", part=3, seance="Séance 7", cat="CAPM, WACC et DCF",
     title="Laboratoires Bugnon SA : du coût des fonds propres à la valeur des actions",
     scenario=f"Taux sans risque <b>{n(rf,1)} %</b>, bêta <b>{n(beta,1)}</b>, prime de risque du marché <b>{n(prime,1)} %</b>. Coût de la dette avant impôt <b>{n(kd,1)} %</b>, taux d’impôt <b>{int(t21*100)} %</b>. "
              f"Structure cible : <b>{int(dv*100)} %</b> de dettes et {int((1-dv)*100)} % de fonds propres, en valeurs de marché. "
              f"Free cash-flow attendu l’an prochain : <b>{n(fcf)}</b> KCHF, croissance perpétuelle <b>{n(g,1)} %</b>. Dette financière nette : <b>{n(dn)}</b> KCHF.",
     parts=["Calculez le coût des fonds propres (CAPM).", "Calculez le WACC.",
            "Calculez la valeur de l’entreprise (une seule formule de croissance constante).", "Calculez la valeur des fonds propres."],
     fields=[num("Coût des fonds propres", ke, tol=0.01, unit="%"), num("WACC", wacc, tol=0.01, unit="%"),
             num("Valeur de l’entreprise", VE, tol=6, unit="KCHF"), num("Valeur des fonds propres", FPv, tol=6, unit="KCHF"),
             pick("Pourquoi déduit-on la dette nette ?",
                  ["Parce que le WACC actualise des flux destinés à tous les bailleurs de fonds : on obtient la valeur de l’entreprise entière (approche entity)",
                   "Parce que la dette est toujours plus chère que les fonds propres",
                   "Pour tenir compte des impôts",
                   "On ne la déduit pas : la valeur de l’entreprise est celle des actions"], 0)],
     hint="CAPM : k = taux sans risque + bêta × prime. WACC = part des fonds propres × k + part des dettes × coût de la dette × (1 − impôt). Croissance constante : valeur = FCF de l’an prochain ÷ (WACC − g).",
     sol=f"k = {n(rf,1)} + {n(beta,1)} × {n(prime,1)} = <b>{n(ke,1)} %</b>.<br>"
         f"WACC = {n(1-dv,1)} × {n(ke,1)} + {n(dv,1)} × {n(kd,1)} × {n(1-t21,1)} = {n((1-dv)*ke,2)} + {n(dv*kd*(1-t21),2)} = <b>{n(wacc,2)} %</b>.<br>"
         f"Valeur de l’entreprise = {n(fcf)} ÷ ({n(wacc,2)} % − {n(g,1)} %) = {n(fcf)} ÷ {n((wacc-g)/100,4)} = <b>{n(VE)}</b>.<br>"
         f"Fonds propres = {n(VE)} − {n(dn)} = <b>{n(FPv)}</b>.<br>"
         "L’approche equity actualiserait les flux revenant aux seuls actionnaires au coût des fonds propres ; elle mène au même résultat si les hypothèses sont cohérentes.")

# --- 22. EVA, MVA et rapport (séance 7)
nopat, ci, w22 = 2400, 25000, 7.5
eva = nopat - ci * w22 / 100
mva = eva / (w22 / 100)
close(eva, 525); close(mva, 7000)
card(id="c22", part=3, seance="Séance 7", cat="EVA, MVA et rapport d’évaluation",
     title="Laboratoires Bugnon SA : crée-t-elle de la valeur ?",
     scenario=f"Bénéfice d’exploitation après impôt (NOPAT) : <b>{n(nopat)}</b> KCHF. Capital investi : <b>{n(ci)}</b>. WACC : <b>{n(w22,1)} %</b>. "
              "On suppose que l’EVA reste la même chaque année, sans fin. Pour le rapport, l’expert a trouvé : valeur substantielle 16'000, praticiens 19'500, DCF 20'400, multiples 18'800 à 22'000 (KCHF, fonds propres).",
     parts=["Calculez l’EVA.", "Calculez la MVA (valeur actuelle de l’EVA perpétuelle).", "Dites ce que le rapport d’évaluation présente."],
     fields=[num("EVA", eva, unit="KCHF"), num("MVA", mva, tol=2, unit="KCHF"),
             pick("Que présente le rapport d’évaluation ?",
                  ["Un prix unique que l’acheteur doit payer",
                   "La valeur la plus haute, pour protéger le vendeur",
                   "Une fourchette de valeurs, chaque méthode avec ses hypothèses, la méthode principale et la raison de ce choix",
                   "La moyenne simple des quatre méthodes, sans hypothèses"], 2)],
     hint="EVA = NOPAT − capital investi × WACC. Une EVA constante et perpétuelle vaut EVA ÷ WACC aujourd’hui.",
     sol=f"Coût du capital = {n(ci)} × {n(w22,1)} % = {n(ci*w22/100)} ; EVA = {n(nopat)} − {n(ci*w22/100)} = <b>{n(eva)}</b> : positive, l’entreprise gagne plus que ce que coûte son capital.<br>"
         f"MVA = {n(eva)} ÷ {n(w22/100,3)} = <b>{n(mva)}</b>. Valeur de l’entreprise = capital investi + MVA = {n(ci+mva)}.<br>"
         "Le rapport donne une <b>fourchette</b> (ici environ 19'500 à 21'000, autour du DCF et des praticiens), les hypothèses de chaque méthode et la raison du choix. Le prix se négocie entre les parties ; l’expert ne le fixe pas.")

# =====================================================================
# Checks and output
# =====================================================================
FORBIDDEN = [
    # the real exam (variants A/B)
    "Verdane", "Kepler", "Pittet", "Grisoni", "Montvert", "Lacustre", "Pierrafort", "Rivaz", "Telval", "Agrinova",
    "Orsat", "Dubois", "Jaquet", "Gerber", "Morand", "Zufferey", "Sarine", "Glâne", "Doubs", "Broye", "Ajoie",
    "Thermo Riviera", "Gruyère Emballages", "Helvetia Rail", "Alpes Médical",
    # the EEA
    "Berset", "Alpina", "Bornand", "Alderis", "Schaffter",
    # the trial exam (séance 9)
    "Alvéo", "Chablais", "Rosset", "Bornet", "Cortès", "Rhodanie", "Delarze", "Chappuis", "Dufaux", "Emery",
    "Maret", "Fontannaz", "Humbert", "Clerc", "Aubert", "Ansermet", "Lémanis", "Molard", "Métallis", "Noverraz",
    "Girod", "Tissages", "Golay", "Ducret",
]

TPL = open(os.path.join(HERE, "exam_cards.tpl.html"), encoding="utf8").read()
data = json.dumps(CARDS, ensure_ascii=False)
html = TPL.replace("/*CARDS*/[]", data).replace("{{N}}", str(len(CARDS)))
for w in FORBIDDEN:
    assert w not in data, f"forbidden name in the cards: {w}"
ids = [c["id"] for c in CARDS]
assert len(ids) == len(set(ids))
open(OUT, "w", encoding="utf8").write(html)
print(f"{len(CARDS)} cards, {sum(len(c['fields']) for c in CARDS)} fields → {OUT}")
