"""Exercice B · Imprimerie du Nozon SA — every number of the exercise and its correction (KCHF)."""
fp, rl, t = 1900, 500, 0.20
il = rl * t
vs = fp + rl - il
assert (il, vs) == (100, 2300)

profits = [260, 300, 340]
avg = sum(profits) / 3
salary_gap = 50                       # owner's salary below the market, before tax
corr = salary_gap * (1 - t)
durable = avg - corr
assert (avg, corr, durable) == (300, 40, 260)

rate = 1.5 + 6.5 + 1.5 + 0.5          # build-up: risk-free, market, illiquidity, size (%)
assert rate == 10
vr = durable / (rate / 100)
assert round(vr, 6) == 2600
prat = (2 * vr + vs) / 3
gw = prat - vs
assert (round(prat, 6), round(gw, 6)) == (2500, 200)
for r in (9, 11):                     # sensitivity of VR to ± 1 point
    print('VR at', r, '% =', round(durable / (r / 100), 1))

beta, rf, mrp = 1.0, 1.5, 6.5
ke = rf + beta * mrp
assert ke == 8
wE, wD, kd = 0.8, 0.2, 5
wacc = wE * ke + wD * kd * (1 - t)
assert round(wacc, 6) == 7.2
g, fcf1, nfd, shares = 1.2, 210, 600, 1000
ve = fcf1 / ((wacc - g) / 100)
eq = ve - nfd
assert (round(ve, 6), round(eq, 6)) == (3500, 2900)
per_share_chf = eq * 1000 / shares
assert per_share_chf == 2900

ebit, invested = 400, 3000
nopat = ebit * (1 - t)
eva = nopat - wacc / 100 * invested
assert (nopat, round(eva, 6)) == (320, 104)
print('VS', vs, 'durable', durable, 'VR', vr, 'praticiens', prat, 'goodwill', gw,
      'ke', ke, 'WACC', wacc, 'VE', ve, 'FP', eq, 'EVA', eva)
print('OK')
