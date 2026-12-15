"""Séance 11 · partie C — Exercice C (Fonderie Liardet SA / Tôlerie Pochon SA), KCHF.
Every number on the exercise and correction slides of partC.js is asserted here."""
from fractions import Fraction as F
def eq(a, b): assert abs(F(a) - F(b)) < F(1, 1000), (a, b)

part, prix = F(70, 100), 700
cap, res = 400, 300                 # BC 1 au 1.1.2027
rl, tax = 150, F(20, 100)           # terrain sous-évalué, non amorti
idiff = rl * tax;                   eq(idiff, 30)
ric = res + rl - idiff;             eq(ric, 420)        # réserves BC 2 à l'acquisition
fp2 = cap + ric;                    eq(fp2, 820)
gw = prix - part * fp2;             eq(part * fp2, 574); eq(gw, 126)
gw_an = gw / 5;                     eq(gw_an, F(252, 10))
pmc0 = (1 - part) * fp2;            eq(pmc0, 246)
# capital consolidation lines
eq(part * cap, 280); eq((1 - part) * cap, 120); eq(part * ric, 294); eq((1 - part) * ric, 126)
eq(280 + 294 + gw, prix)
# 2027 and 2028
b27, b28, div = 100, 120, 50
div_m = part * div;                 eq(div_m, 35); eq(div - div_m, 15)
rib = b27 - div;                    eq(rib, 50)          # réserves constituées depuis l'acquisition
eq((1 - part) * rib, 15)
ventes, stock_fin, marge = 300, 80, F(25, 100)
bi = stock_fin * marge;             eq(bi, 20); eq(part * bi, 14); eq((1 - part) * bi, 6)
pmb = (1 - part) * (b28 - bi);      eq(pmb, 30)
pmc_fin = pmc0 + (1 - part) * rib + pmb;   eq(pmc_fin, 291)
eq((1 - part) * (fp2 + b27 - div + b28) - (1 - part) * bi, 291)   # contrôle : 30 % × 990 − 6
eq(fp2 + b27 - div + b28, 990)
gw_fin = gw - 2 * gw_an;            eq(gw_fin, F(756, 10))
bm = 400                            # bénéfice BC 2 de la mère 2028, dividende compris
grp = bm + b28 - div_m - gw_an - bi - pmb;  eq(grp, F(4098, 10))
eq(bm + b28, 520)
# the same profit, read by shares: mother's own + 70 % of daughter after BI − goodwill
eq((bm - div_m) + part * (b28 - bi) - gw_an, F(4098, 10))
# the errors named in the correction's say
eq(prix - part * (cap + res + rl), 105)                 # impôts différés oubliés
eq((1 - part) * b28, 36)                                # PMB sans la part de la marge
eq((bm - div_m) + part * b28 - part * bi - gw_an, F(4098, 10)); eq(bm - div_m, 365)
# course figures quoted in partC (séances 8 and 10)
eq(F(1050) - F(75, 100) * (900 + 340 - 68), 171); eq(F(1050) - F(75, 100) * (900 + 340), 120)
eq(F(25, 100) * 1172, 293); eq(F(25, 100) * 104, 26); eq(120 - 20 + F(20, 100) * 20, 104)
eq(400 - F(8, 10) * 320, 144); eq(F(144, 5), F(288, 10)); eq(144 - 2 * F(288, 10), F(864, 10))
eq(F(2, 10) * (100 + 240 + 60), 80); eq(444 + 60 - 24 - F(288, 10) - 5 - 12, F(4342, 10))
eq(450 + F(3, 10) * 150 - F(3, 10) * 60 - (450 - F(3, 10) * 1200) / 5, 459)
eq(F(3, 10) * F(25, 100) * 40, 3); eq(-30 + (F(90, 5) - F(60, 5)), -24); eq(F(2, 10) * 24, F(48, 10))
eq(F(420, 3000) * 100, 14); r=(420+F(342,10))/(3000-171+F(342,10))*100; assert abs(r-F(1586,100))<F(5,1000), float(r); eq(3000-171+F(342,10), F(28632,10))

print("checkC OK")
