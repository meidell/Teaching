"""Writes HEG/statistics/mock-exam.html — the mock final exam.

Run with a Python that has scipy (the tables are computed, not typed):
    python _build/mock_exam.py
The questions are OURS: none is taken from the January 2027 paper, which
must never be committed. Every answer is computed by the page's own JS
from the question data; this script prints the reference values so the
headless test can compare.
"""
import math, json, pathlib
from scipy import stats

HERE = pathlib.Path(__file__).resolve().parent.parent
OUT = HERE / "mock-exam.html"

# ---------- tables ----------
def ztable(neg):
    rows = []
    zs = [-(i/10) for i in range(34, -1, -1)] if neg else [i/10 for i in range(0, 35)]
    head = "".join(f"<th>{c/100:.2f}</th>" for c in range(10))
    for z in zs:
        cells = []
        for c in range(10):
            v = z - c/100 if neg else z + c/100
            if neg and z == 0: v = -c/100
            cells.append(f"<td>{stats.norm.cdf(v):.4f}</td>")
        lab = ("−" if neg else "") + f"{abs(z):.1f}"
        rows.append(f"<tr><th>{lab}</th>{''.join(cells)}</tr>")
    return f"<table class='tab'><thead><tr><th>z</th>{head}</tr></thead><tbody>{''.join(rows)}</tbody></table>"

TA = [0.10, 0.05, 0.025, 0.01, 0.005]
TDF = list(range(1, 31)) + [40, 60, 80, 100, 1000]
TCRIT = {str(d): [round(float(stats.t.ppf(1-a, d)), 3) for a in TA] for d in TDF}
CA = [0.10, 0.05, 0.025, 0.01, 0.005]
CDF = list(range(1, 21))
CCRIT = {str(d): [round(float(stats.chi2.ppf(1-a, d)), 3) for a in CA] for d in CDF}

def ttable():
    head = "".join(f"<th>{a}</th>" for a in TA)
    rows = "".join(f"<tr><th>{d}</th>{''.join(f'<td>{v:.3f}</td>' for v in TCRIT[str(d)])}</tr>" for d in TDF)
    zrow = "".join(f"<td>{stats.norm.ppf(1-a):.3f}</td>" for a in TA)
    return f"<table class='tab'><thead><tr><th>df</th>{head}</tr></thead><tbody>{rows}<tr><th>z</th>{zrow}</tr></tbody></table>"

def ctable():
    head = "".join(f"<th>{a}</th>" for a in CA)
    rows = "".join(f"<tr><th>{d}</th>{''.join(f'<td>{v:.3f}</td>' for v in CCRIT[str(d)])}</tr>" for d in CDF)
    return f"<table class='tab'><thead><tr><th>df</th>{head}</tr></thead><tbody>{rows}</tbody></table>"

# ---------- Q5 printout, computed ----------
X5 = [3.2, 4.1, 2.6, 5.0, 3.8, 4.6, 2.9, 5.4, 3.5, 4.3]
Y5 = [126, 141, 104, 158, 145, 151, 101, 186, 117, 160]
n = len(X5)
mx, my = sum(X5)/n, sum(Y5)/n
sxx = sum((a-mx)**2 for a in X5); sxy = sum((a-mx)*(b-my) for a, b in zip(X5, Y5))
b1 = sxy/sxx; b0 = my - b1*mx
sse = sum((b-(b0+b1*a))**2 for a, b in zip(X5, Y5)); sst = sum((b-my)**2 for b in Y5); ssr = sst-sse
mse = sse/(n-2); se = math.sqrt(mse); F = ssr/mse
r2 = ssr/sst; adj = 1-(1-r2)*(n-1)/(n-2)
seb1 = se/math.sqrt(sxx); seb0 = se*math.sqrt(1/n+mx**2/sxx)
tq = stats.t.ppf(.975, n-2)
def p2(t): return 2*stats.t.sf(abs(t), n-2)
def f(v, d=4): return f"{v:,.{d}f}".replace(",", " ")
BL = "<td class='blank'>({})</td>"
PRINT = f"""
<div class="xl"><div class="xlh">SUMMARY OUTPUT</div>
<table class="xlt"><tbody>
<tr><th colspan="2">Regression Statistics</th></tr>
<tr><td>Multiple R</td><td>{f(math.sqrt(r2))}</td></tr>
<tr><td>R Square</td><td>{f(r2)}</td></tr>
<tr><td>Adjusted R Square</td><td>{f(adj)}</td></tr>
<tr><td>Standard Error</td>{BL.format('B')}</tr>
<tr><td>Observations</td><td>{n}</td></tr>
</tbody></table>
<div class="xlh">ANOVA</div>
<table class="xlt"><thead><tr><th></th><th>df</th><th>SS</th><th>MS</th><th>F</th><th>Significance F</th></tr></thead><tbody>
<tr><td>Regression</td><td>1</td><td>{f(ssr,2)}</td><td>{f(ssr,2)}</td><td>{f(F,2)}</td><td>{stats.f.sf(F,1,n-2):.7f}</td></tr>
<tr><td>Residual</td><td>{n-2}</td>{BL.format('A')}<td>{f(mse,2)}</td><td></td><td></td></tr>
<tr><td>Total</td><td>{n-1}</td><td>{f(sst,2)}</td><td></td><td></td><td></td></tr>
</tbody></table>
<table class="xlt"><thead><tr><th></th><th>Coefficients</th><th>Standard Error</th><th>t Stat</th><th>P-value</th><th>Lower 95%</th><th>Upper 95%</th></tr></thead><tbody>
<tr><td>Intercept</td><td>{f(b0)}</td><td>{f(seb0)}</td><td>{f(b0/seb0)}</td><td>{f(p2(b0/seb0))}</td><td>{f(b0-tq*seb0)}</td><td>{f(b0+tq*seb0)}</td></tr>
<tr><td>Visitors</td>{BL.format('C')}<td>{f(seb1)}</td><td>{f(b1/seb1)}</td><td>{p2(b1/seb1):.7f}</td><td>{f(b1-tq*seb1)}</td><td>{f(b1+tq*seb1)}</td></tr>
</tbody></table></div>"""
PRINTED = {"tstat1": round(b1/seb1, 4), "seb1": round(seb1, 4), "b0": round(b0, 4),
           "ssr": round(ssr, 2), "sst": round(sst, 2), "mse": round(mse, 2), "pint": round(p2(b0/seb0), 4)}

tpl = (HERE / "_build" / "mock_exam.tpl.html").read_text()
html = (tpl.replace("%%ZNEG%%", ztable(True)).replace("%%ZPOS%%", ztable(False))
           .replace("%%TTAB%%", ttable()).replace("%%CTAB%%", ctable())
           .replace("%%PRINTOUT%%", PRINT)
           .replace("%%TABLES%%", json.dumps({"t": TCRIT, "ta": TA, "c": CCRIT, "ca": CA}))
           .replace("%%PRINTED%%", json.dumps(PRINTED)))
assert "%%" not in html
OUT.write_text(html)
print("wrote", OUT.name, len(html), "bytes")
print("reference:", dict(b0=b0, b1=b1, sse=sse, se=se, pred=b0+4*b1))
