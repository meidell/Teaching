"""Exercice A · Tonnellerie Mermoud SA absorbe Distillerie Cavin SA, puis le test de l'art. 725a CO (CHF).
Also asserts the small worked examples of the theory slides of partA.js."""

# --- the exercise: the merger -------------------------------------------------
# Absorbing company: Tonnellerie Mermoud SA
m_shares, m_nom = 600, 1000
m_ca, m_res, m_rl = 600_000, 300_000, 180_000
m_vi = m_ca + m_res + m_rl
m_vi_ps = m_vi / m_shares
assert (m_vi, m_vi_ps) == (1_080_000, 1800)

# Absorbed company: Distillerie Cavin SA
c_shares, c_nom = 400, 500
c_ca, c_res, c_loss, c_rl = 200_000, 120_000, 20_000, 60_000
c_debts = 540_000
c_fp = c_ca + c_res - c_loss
c_assets_book = c_fp + c_debts
c_vi = c_fp + c_rl
c_vi_ps = c_vi / c_shares
assert (c_fp, c_assets_book, c_vi, c_vi_ps) == (300_000, 840_000, 360_000, 900)
c_assets_vi = c_assets_book + c_rl
assert c_assets_vi == 900_000

ratio = c_vi_ps / m_vi_ps
assert ratio == 0.5                      # 1 action Mermoud pour 2 actions Cavin

held, held_book = 80, 60_000             # Mermoud already holds 80 Cavin shares
ext = c_shares - held
new = ext * ratio
nominal = new * m_nom
assert (ext, new, nominal) == (320, 160, 160_000)

net_ext = ext * c_vi_ps                  # net assets taken over for the external shares
agio = net_ext - nominal                 # no soulte
assert (net_ext, agio) == (288_000, 128_000)

net_held = held * c_vi_ps
gain = net_held - held_book              # bénéfice de fusion (art. 61 al. 5 LIFD)
assert (net_held, gain) == (72_000, 12_000)

soulte_max = 0.10 * new * m_vi_ps        # art. 7 al. 2 LFus: 10 % of the real value allotted
assert soulte_max == 28_800

# compte Fusion: debit / credit, must end at zero
fusion = c_assets_vi - c_debts - nominal - agio - held_book - gain
assert fusion == 0
assert c_assets_vi - c_debts == nominal + agio + net_held

# --- the exercise: one year later, art. 725a / 725c ----------------------------
ca = m_ca + nominal                      # 760'000
rlc = agio                               # 128'000
rlb = 150_000
assert (ca, rlc) == (760_000, 128_000)
seuil = (ca + rlc + rlb) / 2
assets, debts = 2_400_000, 1_950_000
fp = assets - debts
assert (seuil, fp) == (519_000, 450_000)
assert fp < seuil                        # perte de capital
assert fp > 0                            # not surendettement

# 725c: immeuble, valeur comptable 500'000, valeur réelle 620'000 (coût d'acquisition 560'000)
reval = 620_000 - 500_000
fp2 = fp + reval
seuil2 = (ca + rlc + rlb + reval) / 2
assert (reval, fp2, seuil2) == (120_000, 570_000, 579_000)
assert fp2 < seuil2                      # still a perte de capital

# conversion of a shareholder loan into new shares at par, without the revaluation:
# fp + X >= (ca + X + rlc + rlb) / 2  ->  X >= 2*seuil - 2*fp ... solve: X/2 >= seuil - fp
x = 2 * (seuil - fp)
assert x == 138_000
assert x / m_nom == 138
assert fp + x == (ca + x + rlc + rlb) / 2    # exactly at the threshold (not below)

# --- theory-slide examples ----------------------------------------------------
# fondation: 200 actions de 1'000, apport en nature 60'000, cash 90'000, 50'000 non libéré
cap = 200 * 1000
paid = 60_000 + 90_000
assert cap - paid == 50_000 and paid / cap == 0.75 and paid >= 50_000

# agio: 100 actions de 1'000 émises à 1'300
assert 100 * 1300 - 100 * 1000 == 30_000

# Sàrl -> SA: capital 20'000 + conversion 80'000 = 100'000
assert 20_000 + 80_000 == 100_000

# bilan de transformation (EI -> SA)
cp = 300_000
stock = 90_000 * 3 / 2 - 90_000          # one-third fiscal reserve dissolved
ducroire = 6_000 - 2_000
mach = 110_000 - 80_000
gw = 50_000
prive = 20_000
cpt = cp + stock + ducroire + mach + gw - prive
assert (stock, ducroire, mach, cpt) == (45_000, 4_000, 30_000, 409_000)
assert stock + ducroire + mach == 79_000
assert cpt - 400_000 == 9_000            # 400 actions de 1'000 + agio 9'000

# fusion example: 1'000 actions absorbées à 600, absorbante à 400, nominal 100
r = 600 / 400
assert r == 1.5
new_e = 1000 * r
assert (new_e, new_e * 100, 1000 * 600 - new_e * 100) == (1500, 150_000, 450_000)

# ajustement: 4 actions à 100 + 1 à 50
A, E, a, n = 100, 50, 4, 1
V = (a * A + n * E) / (a + n)
assert V == 90 and A - V == 10 and (A - E) / (a / n + 1) == 10 and V * (a + n) - a * A == E
# « 1 pour 5 »: E = 6V - 5A
assert 6 * V - 5 * A == (V * (5 + 1) - 5 * A)

# transfert de patrimoine (deck example, KCHF): actif net 450, prix 520
assert 520 - 450 == 70

# 725a slide example (KCHF)
s = (400 + 60 + 40) / 2
f = 1200 - 1020
assert (s, f) == (250, 180)
assert (f + 50, (400 + 60 + 40 + 50) / 2) == (230, 275)

# assainissement (KCHF): perte reportée 380, stock corrigé 40, réduction 300, abandon 120
assert 300 + 120 == 380 + 40
assert 150 * 1.2 - 150 == 30            # augmentation de 150 à 120 %

# liquidation (course figures, Scierie Duboux SA)
bank, nom_d, rlc_d = 537_000, 300_000, 45_000
exc = bank - nom_d - rlc_d
ia = round(exc * 0.35)
assert (exc, ia, bank - ia) == (192_000, 67_200, 469_800)
# gross-up when the net is paid: 0,35 / 0,65
assert round(65_000 / 0.65 * 0.35) == 35_000

print('checkA OK')
assert (18_000 * 0.35, 18_000 - 18_000 * 0.35) == (6_300, 11_700)
print('checkA OK (dividend)')
