#!/usr/bin/env python3
"""Build exam-cards-final.html (+ exam-cards-final.pdf): the Fall Semester Exam Cards of Quantitative Methods I.

    python3 HEG/quantitative-methods/_build/exam_cards_final.py

110 multiple-choice cards on the whole fall semester, Weeks 1 to 14, harder
than the midterm deck (exam_cards.py). Same card format and the same page:
the page is exam_cards.tpl.html with the midterm wording replaced below, so
the two decks stay alike. Its storage keys carry an "f" (module `examf`,
`qm1_examfcards`, `examfruns`, `_exambestf`, release `_release/examf/_all`).

Every card is data HERE. The true answer is recomputed in Python from the
question (`chk`), the option marked right must equal it, and no distractor
may. The build stops on the first card that fails.

⚠ THESE ARE NOT THE EXAM'S QUESTIONS. No function, data set, table or
story of an exam paper is used; the paper is not in this repository and
must never be. Keep it that way when adding cards.
"""
import json, os, random, re
from math import comb
from sympy import (symbols, sympify, simplify, diff, sqrt, log, exp, Rational, solve, N, E as EE,
                   integrate, Symbol, reduce_inequalities, Interval, Union, oo)

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "exam-cards-final.html"))
PDF = os.path.normpath(os.path.join(HERE, "..", "exam-cards-final.pdf"))
x, p, q, a, t, u, y, z = symbols("x p q a t u y z", positive=True)
NS = {"x": x, "p": p, "q": q, "a": a, "t": t, "u": u, "y": y, "z": z, "e": EE, "ln": log}
xr = Symbol("xr", real=True)
R_ = Rational


def F(n, d):
    """a stacked fraction"""
    return f'<span class="fr"><span>{n}</span><span>{d}</span></span>'


def S(v):
    return f'√<span class="ov">{v}</span>'


def T(head, rows):
    """a small table with inline styles (the page and the PDF share it)"""
    td = 'style="border:1px solid #DADFE2;padding:3px 10px;text-align:right;"'
    th = 'style="border:1px solid #DADFE2;padding:3px 10px;text-align:right;background:#F1F3F5;"'
    h = "".join(f"<th {th}>{c}</th>" for c in head)
    b = "".join("<tr>" + "".join(f"<td {td}>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<table style="border-collapse:collapse;margin:8px 0;font-size:.95em;"><tr>{h}</tr>{b}</table>'


def val(s):
    """'e:expr' sympy · 'n:number' · 't:text key'"""
    k, v = s.split(":", 1)
    if k == "e":
        return ("e", sympify(v, locals=NS))
    if k == "n":
        return ("n", sympify(v, locals=NS))
    return ("t", v.strip())


def same(A, B):
    if A[0] != B[0]:
        return False
    if A[0] == "t":
        return A[1] == B[1]
    if A[0] == "n":
        return abs(float(N(A[1])) - float(N(B[1]))) < 1e-9
    d = simplify(A[1] - B[1])
    if d == 0:
        return True
    fs = sorted(d.free_symbols, key=str)
    for pt in (0.7, 1.3, 2.9):
        if abs(complex(N(d.subs({s: pt + i * 0.37 for i, s in enumerate(fs)})))) > 1e-9:
            return False
    return True


def nv(v, d=None):
    """a recomputed number, rounded to the decimals the card shows"""
    f = float(N(v))
    return ("n", sympify(repr(round(f, d) if d is not None else f)))


def ev(expr):
    return ("e", expr)


def tx(k):
    return ("t", k)


CARDS = []


def C(cat, title, stem, right, wrong, hint, sol, chk):
    """right = (html, val); wrong = four (html, val); chk = value recomputed from the question"""
    CARDS.append(dict(cat=cat, title=title, stem=stem, right=right, wrong=wrong, hint=hint, sol=sol, chk=chk))


# ======================================================================
# 1 · FUNCTIONS AND INVERSES (7)
# ======================================================================
D = "Functions & inverses"
assert reduce_inequalities([xr ** 2 - 5 * xr + 4 > 0, 6 - xr > 0], xr).as_set() == Union(Interval.open(-oo, 1), Interval.open(4, 6))
C(D, "A logarithm over a square root",
  f"What is the domain of f(x) = {F('ln(x² − 5x + 4)', S('6 − x'))} ?",
  ("]−∞, 1[ ∪ ]4, 6[", "t:]-inf,1[u]4,6["),
  [("]1, 4[", "t:]1,4["), ("]−∞, 1[ ∪ ]4, 6]", "t:]-inf,1[u]4,6]"), ("]4, 6[", "t:]4,6["), ("]−∞, 1] ∪ [4, 6[", "t:]-inf,1]u[4,6[")],
  "Two conditions at once: the argument of ln must be > 0, and what is under the root in the denominator must be > 0.",
  "x² − 5x + 4 = (x − 1)(x − 4) > 0 ⇔ x < 1 or x > 4. The root is in the denominator, so 6 − x > 0 ⇔ x < 6 (6 itself is excluded). Together: <b>]−∞, 1[ ∪ ]4, 6[</b>.",
  tx("]-inf,1[u]4,6["))
_r = max(solve((2 * (xr ** 2 + 1) - 3) - ((2 * xr - 3) ** 2 + 1), xr))
C(D, "Two orders of composition",
  "Let f(x) = 2x − 3 and g(x) = x² + 1. For which x is (f∘g)(x) = (g∘f)(x)? Give the larger solution, to two decimals.",
  ("4.87", "n:4.87"),
  [("1.13", "n:1.13"), ("5.50", "n:5.50"), ("3.00", "n:3.00"), ("6.87", "n:6.87")],
  "(f∘g)(x) = f(g(x)) = 2(x² + 1) − 3. (g∘f)(x) = g(f(x)) = (2x − 3)² + 1. Set them equal.",
  "f(g(x)) = 2x² − 1 and g(f(x)) = 4x² − 12x + 10. Equal ⇔ 2x² − 12x + 11 = 0 ⇔ x = (12 ± √56) ⁄ 4, so x ≈ 1.13 or <b>x ≈ 4.87</b>. The two orders agree only at these two points.",
  nv(_r, 2))
assert simplify((90 * exp(-p / 20)).subs(p, 20 * log(90 / q)) - q) == 0
C(D, "The inverse of an exponential demand",
  "The demand for a product is Q(p) = 90·e<sup>−p ⁄ 20</sup>, with p the price in CHF. What is the inverse demand function P(q)?",
  (f"20·ln{F('90', 'q')}", "e:20*ln(90/q)"),
  [(f"20·ln{F('q', '90')}", "e:20*ln(q/90)"), (f"{F('1', '20')}·ln{F('90', 'q')}", "e:ln(90/q)/20"),
   ("90·e<sup>−q ⁄ 20</sup>", "e:90*exp(-q/20)"), (f"−20·ln(90q)", "e:-20*ln(90*q)")],
  "Write q = 90·e<sup>−p ⁄ 20</sup> and solve for p: divide by 90, take ln, multiply by −20.",
  "q ⁄ 90 = e<sup>−p ⁄ 20</sup> ⇔ ln(q ⁄ 90) = −p ⁄ 20 ⇔ p = −20·ln(q ⁄ 90) = <b>20·ln(90 ⁄ q)</b>. Check: q = 90 gives p = 0, as Q(0) = 90.",
  ev(20 * log(90 / q)))
assert simplify(sqrt(400 - 4 * (100 - q ** 2 / 4)) - q) == 0
C(D, "An inverse demand and its domain",
  f"The demand is Q(p) = {S('400 − 4p')} for prices 0 ≤ p ≤ 100. Which line gives the inverse demand P(q) with its domain?",
  ("P(q) = 100 − q² ⁄ 4, for 0 ≤ q ≤ 20", "t:100-q2/4,[0,20]"),
  [("P(q) = 100 − q² ⁄ 4, for 0 ≤ q ≤ 100", "t:100-q2/4,[0,100]"), ("P(q) = 400 − q² ⁄ 4, for 0 ≤ q ≤ 20", "t:400-q2/4,[0,20]"),
   ("P(q) = 100 − q² ⁄ 4, for all q ≥ 0", "t:100-q2/4,q>=0"), ("P(q) = 100 − 4q², for 0 ≤ q ≤ 5", "t:100-4q2,[0,5]")],
  "Solve q = √(400 − 4p) for p. The domain of the inverse is the set of quantities Q can produce: compute Q(0) and Q(100).",
  "q² = 400 − 4p ⇔ p = 100 − q² ⁄ 4. Q falls from Q(0) = 20 to Q(100) = 0, so the quantities that occur are 0 to 20: <b>P(q) = 100 − q² ⁄ 4 for 0 ≤ q ≤ 20</b>. The interval 0 to 100 is the domain of Q, not of P.",
  tx("100-q2/4,[0,20]"))
C(D, "The price that gives a target demand",
  "The weekly demand is Q(p) = 500·2<sup>−p ⁄ 6</sup> units, with p in CHF. Which price gives a demand of 200 units? (two decimals)",
  ("7.93", "n:7.93"),
  [("15.00", "n:15.00"), ("2.40", "n:2.40"), ("5.50", "n:5.50"), ("7.50", "n:7.50")],
  "Set 500·2<sup>−p ⁄ 6</sup> = 200, isolate the power of 2, then take logarithms on both sides.",
  "2<sup>−p ⁄ 6</sup> = 0.4 ⇔ −(p ⁄ 6)·ln 2 = ln 0.4 ⇔ p = 6·ln 2.5 ⁄ ln 2 ≈ <b>CHF 7.93</b>. Check: 2<sup>−1.32</sup> ≈ 0.40.",
  nv(6 * log(R_(5, 2)) / log(2), 2))
C(D, "The range of a saturating curve",
  "What is the range of f(x) = 12 − 3e<sup>−2x</sup> for x ≥ 0 ?",
  ("[9, 12[", "t:[9,12["),
  [("]9, 12[", "t:]9,12["), ("[9, 12]", "t:[9,12]"), ("]−∞, 12[", "t:]-inf,12["), ("[9, +∞[", "t:[9,inf[")],
  "For x ≥ 0, e<sup>−2x</sup> goes from 1 (at x = 0) down towards 0, without reaching 0.",
  "At x = 0, f = 12 − 3 = 9, and this value is reached. As x grows, 3e<sup>−2x</sup> shrinks towards 0 but stays positive, so f rises towards 12 without reaching it: <b>[9, 12[</b>.",
  tx("[9,12["))
assert 15 + R_(3, 2) * (R_(25, 3) - 5) == R_(12, 5) * R_(25, 3) and R_(15) / R_(12, 5) > 5
C(D, "Two delivery tariffs",
  "Courier A charges CHF 15 for any trip up to 5 km, then CHF 1.50 for each kilometre beyond 5. Courier B charges CHF 2.40 per kilometre from the first kilometre. For which distance, in km, do the two charge the same? (two decimals)",
  ("8.33", "n:8.33"),
  [("6.25", "n:6.25"), ("16.67", "n:16.67"), ("10.00", "n:10.00"), ("5.00", "n:5.00")],
  "Tariff A has two pieces. Test each piece: 15 = 2.4d for d ≤ 5, and 15 + 1.5(d − 5) = 2.4d for d > 5. Keep only a solution that lies in its own piece.",
  "For d ≤ 5: 15 = 2.4d gives d = 6.25, which is not ≤ 5, so it is rejected. For d > 5: 15 + 1.5(d − 5) = 2.4d ⇔ 7.5 = 0.9d ⇔ <b>d ≈ 8.33 km</b> (both charge CHF 20).",
  nv(R_(75, 9), 2))

# ======================================================================
# 2 · EXPONENTIALS AND LOGARITHMS (6)
# ======================================================================
D = "Exponentials & logarithms"
C(D, "A quadratic hidden in an exponential equation",
  "Solve 3e<sup>2x</sup> − 7e<sup>x</sup> + 2 = 0. What is the sum of all its solutions? (three decimals)",
  ("−0.405", "n:-0.405"),
  [("0.693", "n:0.693"), ("1.792", "n:1.792"), ("−1.099", "n:-1.099"), ("2.333", "n:2.333")],
  "Put u = eˣ. The equation becomes 3u² − 7u + 2 = 0. Solve for u, then x = ln u for each positive u.",
  "3u² − 7u + 2 = (3u − 1)(u − 2) = 0 ⇔ u = 1 ⁄ 3 or u = 2. So x = −ln 3 ≈ −1.099 or x = ln 2 ≈ 0.693. Their sum is ln(2 ⁄ 3) ≈ <b>−0.405</b>. 2.333 is the sum of the two values of u, not of x.",
  nv(sum(log(r) for r in solve(3 * u ** 2 - 7 * u + 2, u)), 3))
C(D, "Time to reach a target with continuous interest",
  "CHF 8 000 is invested at 3.2 % a year, compounded continuously. After how many years is it worth CHF 12 500? (two decimals)",
  ("13.95", "n:13.95"),
  [("14.17", "n:14.17"), ("17.58", "n:17.58"), ("21.66", "n:21.66"), ("48.83", "n:48.83")],
  "Continuous compounding: value = 8 000·e<sup>0.032t</sup>. Set it equal to 12 500 and take ln.",
  "e<sup>0.032t</sup> = 12 500 ⁄ 8 000 = 1.5625 ⇔ t = ln 1.5625 ⁄ 0.032 ≈ <b>13.95 years</b>. 14.17 is the answer for interest paid once a year (ln 1.5625 ⁄ ln 1.032); 21.66 is the time to double.",
  nv(log(R_(12500, 8000)) / R_(32, 1000), 2))
assert sorted(solve((xr + 3) * (xr - 1) - 5, xr)) == [-4, 2]
C(D, "A logarithmic equation with a false root",
  "Solve ln(x + 3) + ln(x − 1) = ln 5.",
  ("x = 2 only", "t:2"),
  [("x = 2 or x = −4", "t:2,-4"), ("x = −4 only", "t:-4"), ("x = 3 only", "t:3"), ("x = 1.5 only", "t:1.5")],
  "ln A + ln B = ln(AB). Solve the equation you get, then check each root in the ORIGINAL equation: both arguments must be positive.",
  "(x + 3)(x − 1) = 5 ⇔ x² + 2x − 8 = 0 ⇔ x = 2 or x = −4. At x = −4, ln(x + 3) = ln(−1) does not exist, so −4 is rejected: <b>x = 2 only</b>.",
  tx("2"))
C(D, "A machine that loses value",
  "A machine is worth V(t) = 80 000·e<sup>−0.18t</sup> CHF after t years. After how many years is it worth one quarter of its first value? (two decimals)",
  ("7.70", "n:7.70"),
  [("3.85", "n:3.85"), ("4.17", "n:4.17"), ("1.39", "n:1.39"), ("13.89", "n:13.89")],
  "One quarter: e<sup>−0.18t</sup> = 0.25. The 80 000 cancels.",
  "−0.18t = ln 0.25 = −ln 4 ⇔ t = ln 4 ⁄ 0.18 ≈ <b>7.70 years</b>. 3.85 is the half-life (ln 2 ⁄ 0.18): a quarter takes two half-lives. 4.17 divides 0.75 by 0.18, which treats the fall as a straight line.",
  nv(log(4) / R_(18, 100), 2))
C(D, "Two different bases",
  "Solve 5<sup>2x − 1</sup> = 3<sup>x + 2</sup>. (three decimals)",
  ("1.795", "n:1.795"),
  [("3.000", "n:3.000"), ("1.365", "n:1.365"), ("0.557", "n:0.557"), ("2.585", "n:2.585")],
  "Take ln on both sides: (2x − 1)·ln 5 = (x + 2)·ln 3. This is a linear equation in x.",
  "2x·ln 5 − ln 5 = x·ln 3 + 2·ln 3 ⇔ x(2 ln 5 − ln 3) = 2 ln 3 + ln 5 ⇔ x = (2 ln 3 + ln 5) ⁄ (2 ln 5 − ln 3) = 3.8067 ⁄ 2.1203 ≈ <b>1.795</b>. x = 3 comes from setting the exponents equal, which is only allowed when the bases are equal.",
  nv((2 * log(3) + log(5)) / (2 * log(5) - log(3)), 3))
C(D, "When the faster curve catches up",
  "Shop A sells A(t) = 200·e<sup>0.05t</sup> units in month t. Shop B sells B(t) = 120·e<sup>0.09t</sup>. In which month t do they sell the same? (two decimals)",
  ("12.77", "n:12.77"),
  [("5.68", "n:5.68"), ("10.22", "n:10.22"), ("16.67", "n:16.67"), ("20.00", "n:20.00")],
  "Set 200·e<sup>0.05t</sup> = 120·e<sup>0.09t</sup>. Put the two exponentials on one side: e<sup>0.09t</sup> ⁄ e<sup>0.05t</sup> = e<sup>0.04t</sup>.",
  "200 ⁄ 120 = e<sup>0.04t</sup> ⇔ t = ln(5 ⁄ 3) ⁄ 0.04 ≈ <b>12.77</b>. Dividing by 0.09 or 0.05 alone (5.68, 10.22) forgets that only the DIFFERENCE of the two growth rates closes the gap.",
  nv(log(R_(5, 3)) / R_(4, 100), 2))

# ======================================================================
# 3 · FROM TEXT TO EQUATIONS (7)
# ======================================================================
D = "Text into equations"
_s = solve([a + u - 60, 14 * a + 22 * u - 17 * 60], [a, u])
C(D, "A blend at a target price",
  "A roaster blends beans that cost CHF 14 per kg with beans that cost CHF 22 per kg. The blend weighs 60 kg and must cost CHF 17 per kg. How many kilograms of the CHF 22 beans go into it?",
  ("22.5", "n:22.5"),
  [("37.5", "n:37.5"), ("30", "n:30"), ("25", "n:25"), ("20", "n:20")],
  "Two unknowns, two equations: the weights add to 60, and the costs add to 60 × 17.",
  "a + b = 60 and 14a + 22b = 1 020. Replace a by 60 − b: 840 + 8b = 1 020 ⇔ <b>b = 22.5 kg</b> (and a = 37.5 kg of the cheaper beans). 37.5 answers the question for the other beans.",
  nv(_s[u]))
_s = solve(500 + 3 * a + 200 + R_(9, 2) * (800 - a) - 3700, a)[0]
C(D, "Two warehouses and one budget",
  "A wholesaler ships 800 crates from two warehouses. Warehouse North costs a fixed CHF 500 plus CHF 3 per crate. Warehouse South costs a fixed CHF 200 plus CHF 4.50 per crate. Both warehouses are used and the total bill is exactly CHF 3 700. How many crates leave from North?",
  ("400", "n:400"),
  [("300", "n:300"), ("500", "n:500"), ("267", "n:267"), ("533", "n:533")],
  "Call n the crates from North; South ships 800 − n. Write the total bill with both fixed fees and set it equal to 3 700.",
  "500 + 3n + 200 + 4.5(800 − n) = 3 700 ⇔ 4 300 − 1.5n = 3 700 ⇔ <b>n = 400</b>. Check: North 1 700 + South 2 000 = 3 700.",
  nv(_s))
_s = solve([a + u + y - 500, u - 2 * y, 24 * a + 15 * u + 8 * y - 8260], [a, u, y])
C(D, "Three kinds of ticket",
  "A concert sells 500 tickets: adult CHF 24, student CHF 15, child CHF 8. There are twice as many student tickets as child tickets, and the takings are CHF 8 260. How many adult tickets were sold?",
  ("170", "n:170"),
  [("110", "n:110"), ("220", "n:220"), ("180", "n:180"), ("150", "n:150")],
  "Three unknowns a, s, c. Use s = 2c to remove s, then a = 500 − 3c to remove a. One equation in c is left.",
  "a + 2c + c = 500 ⇔ a = 500 − 3c. Takings: 24(500 − 3c) + 15·2c + 8c = 12 000 − 34c = 8 260 ⇔ c = 110. So s = 220 and <b>a = 170</b>.",
  nv(_s[a]))
_s = solve(120 - 2 * p - (3 * (p - 5) - 30), p)[0]
C(D, "A tax moves the equilibrium",
  "Demand is q = 120 − 2p and supply is q = 3p − 30 (p in CHF). The state now takes a tax of CHF 5 on each unit from the sellers, so sellers keep p − 5. What price do buyers pay at the new equilibrium?",
  ("33", "n:33"),
  [("30", "n:30"), ("35", "n:35"), ("28", "n:28"), ("32", "n:32")],
  "Sellers decide with the price they keep: replace p by p − 5 in the supply function only. Then set demand equal to supply.",
  "New supply: q = 3(p − 5) − 30 = 3p − 45. Then 120 − 2p = 3p − 45 ⇔ <b>p = 33</b> (q = 54). Before the tax the price was 30: buyers carry CHF 3 of the CHF 5, sellers CHF 2. 35 assumes buyers carry the whole tax.",
  nv(_s))
_q = max(solve(80 - xr ** 2 / 5 - (8 + 2 * xr), xr))
C(D, "An equilibrium with a curved demand",
  f"Demand is p = 80 − {F('q²', '5')} and supply is p = 8 + 2q. What is the equilibrium price? (two decimals)",
  ("37.24", "n:37.24"),
  [("14.62", "n:14.62"), ("29.24", "n:29.24"), ("51.76", "n:51.76"), ("44.00", "n:44.00")],
  "Set the two prices equal. You get a quadratic equation in q; keep the positive root, then put it into either function to get p.",
  "80 − q² ⁄ 5 = 8 + 2q ⇔ q² + 10q − 360 = 0 ⇔ q = (−10 + √1 540) ⁄ 2 ≈ 14.62. Then p = 8 + 2 × 14.62 ≈ <b>37.24</b>. 14.62 is the quantity, not the price.",
  nv(8 + 2 * _q, 2))
C(D, "Break-even with two products sold together",
  "A firm sells product A with a margin of CHF 12 per unit and product B with a margin of CHF 20 per unit. It always sells 3 units of A for each unit of B. Fixed costs are CHF 16 800. How many units of A does it sell at break-even?",
  ("900", "n:900"),
  [("300", "n:300"), ("1 400", "n:1400"), ("525", "n:525"), ("1 200", "n:1200")],
  "Treat 3 A + 1 B as one bundle. What margin does one bundle bring? How many bundles cover the fixed costs?",
  "One bundle brings 3 × 12 + 20 = CHF 56. Break-even: 16 800 ⁄ 56 = 300 bundles, which is <b>900 units of A</b> and 300 of B. 1 400 divides the fixed costs by the margin of A alone.",
  nv(3 * R_(16800, 3 * 12 + 20)))
C(D, "A price rise and a fall in sales",
  "A shop raises its price by 15 %. The quantity sold falls by 12 %. By how many percent does its revenue change? (one decimal)",
  ("+1.2", "n:1.2"),
  [("+3.0", "n:3.0"), ("−1.8", "n:-1.8"), ("+27.0", "n:27.0"), ("0.0", "n:0.0")],
  "Revenue = price × quantity. Multiply the two factors 1.15 and 0.88; do not add the percentages.",
  "New revenue = 1.15 × 0.88 = 1.012 times the old one: <b>+1.2 %</b>. Adding the percentages (+15 − 12 = +3) leaves out the product term 0.15 × (−0.12) = −1.8 points.",
  nv(R_(115, 100) * R_(88, 100) * 100 - 100, 1))

# ======================================================================
# 4 · DERIVATIVE RULES (10)
# ======================================================================
D = "Derivative rules"
C(D, "A power times a logarithm",
  "Find h′(x) for h(x) = x³·ln(2x).",
  ("3x²·ln(2x) + x²", "e:3*x**2*ln(2*x)+x**2"),
  [("3x²·ln(2x) + " + F("x²", "2"), "e:3*x**2*ln(2*x)+x**2/2"), ("3x²·ln(2x) + 2x²", "e:3*x**2*ln(2*x)+2*x**2"),
   (F("3x²", "2x"), "e:3*x**2/(2*x)"), ("3x²·ln(2x)", "e:3*x**2*ln(2*x)")],
  "Product rule. For the second factor, the chain rule gives (ln(2x))′ = 2 ⁄ (2x).",
  "(ln(2x))′ = 2 ⁄ (2x) = 1 ⁄ x. So h′ = 3x²·ln(2x) + x³·(1 ⁄ x) = <b>3x²·ln(2x) + x²</b>. The factor 2 inside the logarithm cancels; it does not stay as 2x² or become x² ⁄ 2.",
  ev(diff(x ** 3 * log(2 * x), x)))
C(D, "A square root of a polynomial",
  f"Find h′(x) for h(x) = {S('3x² + 4x')}.",
  (F("3x + 2", S("3x² + 4x")), "e:(3*x+2)/sqrt(3*x**2+4*x)"),
  [(F("6x + 4", S("3x² + 4x")), "e:(6*x+4)/sqrt(3*x**2+4*x)"), (F("1", "2" + S("3x² + 4x")), "e:1/(2*sqrt(3*x**2+4*x))"),
   (S("6x + 4"), "e:sqrt(6*x+4)"), (F("3x + 2", "2" + S("3x² + 4x")), "e:(3*x+2)/(2*sqrt(3*x**2+4*x))")],
  "√u = u<sup>1 ⁄ 2</sup>, so (√u)′ = u′ ⁄ (2√u). Here u′ = 6x + 4. Simplify the 2.",
  "h′ = (6x + 4) ⁄ (2√(3x² + 4x)) = <b>(3x + 2) ⁄ √(3x² + 4x)</b>. The option with 6x + 4 on top forgets the 2 of the root rule; the one with 3x + 2 over 2√… divides by 2 twice.",
  ev(diff(sqrt(3 * x ** 2 + 4 * x), x)))
C(D, "A product that collapses",
  "Find h′(x) for h(x) = (x² + 1)·e<sup>−x²</sup>.",
  ("−2x³·e<sup>−x²</sup>", "e:-2*x**3*exp(-x**2)"),
  [("2x·e<sup>−x²</sup>", "e:2*x*exp(-x**2)"), ("−4x²·e<sup>−x²</sup>", "e:-4*x**2*exp(-x**2)"),
   ("(2x − x² − 1)·e<sup>−x²</sup>", "e:(2*x-x**2-1)*exp(-x**2)"), ("−2x(x² + 2)·e<sup>−x²</sup>", "e:-2*x*(x**2+2)*exp(-x**2)")],
  "Product rule, and (e<sup>−x²</sup>)′ = −2x·e<sup>−x²</sup> by the chain rule. Factor e<sup>−x²</sup> out and collect.",
  "h′ = 2x·e<sup>−x²</sup> + (x² + 1)·(−2x)·e<sup>−x²</sup> = e<sup>−x²</sup>(2x − 2x³ − 2x) = <b>−2x³·e<sup>−x²</sup></b>. The option (2x − x² − 1)e<sup>−x²</sup> uses −1 instead of −2x as the inner derivative.",
  ev(diff((x ** 2 + 1) * exp(-x ** 2), x)))
C(D, "A quotient",
  f"Find h′(x) for h(x) = {F('2x − 1', 'x² + 3')}.",
  (F("−2x² + 2x + 6", "(x² + 3)²"), "e:(-2*x**2+2*x+6)/(x**2+3)**2"),
  [(F("6x² − 2x + 6", "(x² + 3)²"), "e:(6*x**2-2*x+6)/(x**2+3)**2"), (F("2x² − 2x − 6", "(x² + 3)²"), "e:(2*x**2-2*x-6)/(x**2+3)**2"),
   (F("1", "x"), "e:1/x"), (F("−2x² + 2x + 6", "x² + 3"), "e:(-2*x**2+2*x+6)/(x**2+3)")],
  "Quotient rule: (u ⁄ v)′ = (u′v − uv′) ⁄ v², with u = 2x − 1 and v = x² + 3.",
  "u′v − uv′ = 2(x² + 3) − (2x − 1)(2x) = 2x² + 6 − 4x² + 2x = −2x² + 2x + 6. So h′ = <b>(−2x² + 2x + 6) ⁄ (x² + 3)²</b>. 1 ⁄ x is u′ ⁄ v′, which is not a rule.",
  ev(diff((2 * x - 1) / (x ** 2 + 3), x)))
C(D, "A logarithm of a root",
  f"Find h′(x) for h(x) = ln({S('x² + 1')}).",
  (F("x", "x² + 1"), "e:x/(x**2+1)"),
  [(F("2x", "x² + 1"), "e:2*x/(x**2+1)"), (F("1", S("x² + 1")), "e:1/sqrt(x**2+1)"),
   (F("x", S("x² + 1")), "e:x/sqrt(x**2+1)"), (F("1", "2(x² + 1)"), "e:1/(2*(x**2+1))")],
  "First use a law of logarithms: ln(√u) = ½·ln u. Then differentiate.",
  "h(x) = ½·ln(x² + 1), so h′ = ½ · 2x ⁄ (x² + 1) = <b>x ⁄ (x² + 1)</b>. 2x ⁄ (x² + 1) forgets the ½ of the root.",
  ev(diff(log(sqrt(x ** 2 + 1)), x)))
C(D, "Roots and negative powers",
  f"Find h′(x) for h(x) = 6·∛<span class=\"ov\">x²</span> − {F('4', 'x³')}.",
  (F("4", "∛<span class=\"ov\">x</span>") + " + " + F("12", "x⁴"), "e:4*x**(-1/3)+12/x**4"),
  [(F("4", "∛<span class=\"ov\">x</span>") + " − " + F("12", "x⁴"), "e:4*x**(-1/3)-12/x**4"),
   ("4·∛<span class=\"ov\">x</span> + " + F("12", "x⁴"), "e:4*x**(1/3)+12/x**4"),
   (F("9", "∛<span class=\"ov\">x</span>") + " + " + F("12", "x²"), "e:9*x**(-1/3)+12/x**2"),
   (F("4", "∛<span class=\"ov\">x</span>") + " + " + F("12", "x²"), "e:4*x**(-1/3)+12/x**2")],
  "Write both terms as powers of x: 6x<sup>2 ⁄ 3</sup> − 4x<sup>−3</sup>. Then use the power rule on each.",
  "(6x<sup>2 ⁄ 3</sup>)′ = 4x<sup>−1 ⁄ 3</sup> and (−4x<sup>−3</sup>)′ = +12x<sup>−4</sup>. So h′ = <b>4 ⁄ ∛x + 12 ⁄ x⁴</b>. The sign turns to plus because (−4)·(−3) = +12, and the power goes DOWN by one, from −3 to −4.",
  ev(diff(6 * x ** R_(2, 3) - 4 / x ** 3, x)))
C(D, "A power of a logarithm, divided by x",
  f"Find h′(x) for h(x) = {F('(ln x)³', 'x')}.",
  (F("(ln x)²·(3 − ln x)", "x²"), "e:ln(x)**2*(3-ln(x))/x**2"),
  [(F("3(ln x)²", "x²"), "e:3*ln(x)**2/x**2"), (F("(ln x)²·(3 + ln x)", "x²"), "e:ln(x)**2*(3+ln(x))/x**2"),
   (F("3(ln x)² − (ln x)³", "x"), "e:(3*ln(x)**2-ln(x)**3)/x"), (F("3(ln x)²", "x"), "e:3*ln(x)**2/x")],
  "Quotient rule with u = (ln x)³ and v = x. By the chain rule, u′ = 3(ln x)²·(1 ⁄ x).",
  "u′v − uv′ = 3(ln x)²·(1 ⁄ x)·x − (ln x)³·1 = 3(ln x)² − (ln x)³. Divide by v² = x²: h′ = <b>(ln x)²(3 − ln x) ⁄ x²</b>.",
  ev(diff(log(x) ** 3 / x, x)))
C(D, "A logistic curve",
  f"Find h′(x) for h(x) = {F('e<sup>3x</sup>', '1 + e<sup>3x</sup>')}.",
  (F("3e<sup>3x</sup>", "(1 + e<sup>3x</sup>)²"), "e:3*exp(3*x)/(1+exp(3*x))**2"),
  [(F("e<sup>3x</sup>", "(1 + e<sup>3x</sup>)²"), "e:exp(3*x)/(1+exp(3*x))**2"), (F("3e<sup>6x</sup>", "(1 + e<sup>3x</sup>)²"), "e:3*exp(6*x)/(1+exp(3*x))**2"),
   (F("3e<sup>3x</sup>", "1 + e<sup>3x</sup>"), "e:3*exp(3*x)/(1+exp(3*x))"), ("1", "e:1+0*x")],
  "Quotient rule with u = e<sup>3x</sup>, v = 1 + e<sup>3x</sup>; both have derivative 3e<sup>3x</sup>.",
  "u′v − uv′ = 3e<sup>3x</sup>(1 + e<sup>3x</sup>) − e<sup>3x</sup>·3e<sup>3x</sup> = 3e<sup>3x</sup>: the two e<sup>6x</sup> terms cancel. So h′ = <b>3e<sup>3x</sup> ⁄ (1 + e<sup>3x</sup>)²</b>.",
  ev(diff(exp(3 * x) / (1 + exp(3 * x)), x)))
C(D, "A derivative at a point",
  f"Let h(x) = x·{S('2x + 1')}. What is h′(4)? (two decimals)",
  ("4.33", "n:4.33"),
  [("3.00", "n:3.00"), ("3.67", "n:3.67"), ("1.33", "n:1.33"), ("5.67", "n:5.67")],
  "Product rule: h′ = √(2x + 1) + x·(2 ⁄ (2√(2x + 1))). Then put x = 4.",
  "h′(x) = √(2x + 1) + x ⁄ √(2x + 1). At x = 4: √9 + 4 ⁄ 3 = 3 + 1.33 = <b>4.33</b>. 3.67 uses x ⁄ (2√(2x + 1)), which forgets the inner derivative 2.",
  nv(diff(x * sqrt(2 * x + 1), x).subs(x, 4), 2))
C(D, "A second derivative",
  "Find h″(x) for h(x) = x²·e<sup>2x</sup>.",
  ("(4x² + 8x + 2)·e<sup>2x</sup>", "e:(4*x**2+8*x+2)*exp(2*x)"),
  [("(2x² + 2x)·e<sup>2x</sup>", "e:(2*x**2+2*x)*exp(2*x)"), ("(4x² + 4x + 2)·e<sup>2x</sup>", "e:(4*x**2+4*x+2)*exp(2*x)"),
   ("4·e<sup>2x</sup>", "e:4*exp(2*x)"), ("(2x² + 4x + 2)·e<sup>2x</sup>", "e:(2*x**2+4*x+2)*exp(2*x)")],
  "Differentiate twice. h′ = (2x + 2x²)·e<sup>2x</sup>; apply the product rule again to this.",
  "h′ = 2x·e<sup>2x</sup> + x²·2e<sup>2x</sup> = (2x² + 2x)e<sup>2x</sup>. Then h″ = (4x + 2)e<sup>2x</sup> + (2x² + 2x)·2e<sup>2x</sup> = <b>(4x² + 8x + 2)e<sup>2x</sup></b>. The first distractor is h′, not h″.",
  ev(diff(x ** 2 * exp(2 * x), x, 2)))

# ======================================================================
# 5 · MARGINAL ANALYSIS AND THE CHAIN RULE (6)
# ======================================================================
D = "Marginal analysis"
C(D, "Marginal revenue with an exponential price",
  "A firm sells q units at the price p = 200·e<sup>−0.01q</sup> CHF. What is its marginal revenue at q = 50? (two decimals)",
  ("60.65", "n:60.65"),
  [("121.31", "n:121.31"), ("−60.65", "n:-60.65"), ("100.00", "n:100.00"), ("30.33", "n:30.33")],
  "Revenue R(q) = p·q = 200q·e<sup>−0.01q</sup>. Marginal revenue is R′(q): product rule.",
  "R′(q) = 200e<sup>−0.01q</sup> + 200q·(−0.01)e<sup>−0.01q</sup> = 200e<sup>−0.01q</sup>(1 − 0.01q). At q = 50: 200 × 0.6065 × 0.5 = <b>CHF 60.65</b>. 121.31 is the price itself: one more unit brings less than its price, because the price of all the other units falls.",
  nv(diff(200 * q * exp(-q / 100), q).subs(q, 50), 2))
C(D, "From one more worker to revenue",
  f"With L workers a workshop makes q = 40·{S('L')} units. Its revenue is R = 90q − 0.1q² CHF. By how many CHF does revenue rise for one more worker, at L = 25 (that is, dR ⁄ dL)?",
  ("200", "n:200"),
  [("50", "n:50"), ("4", "n:4"), ("250", "n:250"), ("360", "n:360")],
  "Chain rule: dR ⁄ dL = (dR ⁄ dq)·(dq ⁄ dL). Compute q at L = 25 first, because dR ⁄ dq needs it.",
  "At L = 25, q = 200. dR ⁄ dq = 90 − 0.2q = 50 CHF per unit. dq ⁄ dL = 20 ⁄ √L = 4 units per worker. So dR ⁄ dL = 50 × 4 = <b>CHF 200 per worker</b>. 360 uses 90 × 4 and forgets the −0.2q.",
  nv(diff((90 * q - q ** 2 / 10).subs(q, 40 * sqrt(x)), x).subs(x, 25)))
C(D, "Marginal profit at a fixed price",
  f"A firm sells at a fixed price of CHF 30. Its cost is C(q) = {F('q³', '3')} − 6q² + 50q + 100. What is its marginal profit at q = 8?",
  ("12", "n:12"),
  [("18", "n:18"), ("−12", "n:-12"), ("30", "n:30"), ("0", "n:0")],
  "Profit P = 30q − C(q), so marginal profit = 30 − C′(q). Compute C′(8).",
  "C′(q) = q² − 12q + 50, so C′(8) = 64 − 96 + 50 = 18. Marginal profit = 30 − 18 = <b>CHF 12</b>: the next unit still adds to profit. 18 is the marginal cost alone.",
  nv(30 - diff(q ** 3 / 3 - 6 * q ** 2 + 50 * q + 100, q).subs(q, 8)))
_f = log(x ** 2 - 3)
C(D, "A tangent line to a logarithm",
  "What is the equation of the tangent line to f(x) = ln(x² − 3) at x = 2 ?",
  ("y = 4x − 8", "e:4*x-8"),
  [("y = 4x", "e:4*x"), ("y = x − 2", "e:x-2"), ("y = 4x + 8", "e:4*x+8"), ("y = 2x − 4", "e:2*x-4")],
  "Tangent at a: y = f(a) + f′(a)(x − a). Here f(2) = ln 1 and f′(x) = 2x ⁄ (x² − 3).",
  "f(2) = ln 1 = 0 and f′(2) = 4 ⁄ 1 = 4. So y = 0 + 4(x − 2) = <b>4x − 8</b>. y = 4x has the right slope but does not pass through the point (2, 0).",
  ev(_f.subs(x, 2) + diff(_f, x).subs(x, 2) * (x - 2)))
C(D, "A demand that changes over time",
  f"The demand is q = {F('5 000', 'p + 10')} units. The price is CHF 15 and rises by CHF 0.50 each month. By how many units per month does the demand change now?",
  ("−4", "n:-4"),
  [("−8", "n:-8"), ("−200", "n:-200"), ("4", "n:4"), ("−2", "n:-2")],
  "Chain rule over time: dq ⁄ dt = (dq ⁄ dp)·(dp ⁄ dt), with dp ⁄ dt = 0.5.",
  "dq ⁄ dp = −5 000 ⁄ (p + 10)² = −5 000 ⁄ 625 = −8 units per CHF. Times 0.5 CHF per month: <b>−4 units per month</b>. −8 is the change per CHF, not per month.",
  nv(diff(5000 / (p + 10), p).subs(p, 15) * R_(1, 2)))
C(D, "Where marginal cost meets average cost",
  "The cost is C(q) = 500 + 20q + 0.05q². For which quantity q is the marginal cost equal to the average cost?",
  ("100", "n:100"),
  [("50", "n:50"), ("200", "n:200"), ("141.42", "n:141.42"), ("70.71", "n:70.71")],
  "Marginal cost C′(q) = 20 + 0.1q. Average cost C(q) ⁄ q = 500 ⁄ q + 20 + 0.05q. Set them equal.",
  "20 + 0.1q = 500 ⁄ q + 20 + 0.05q ⇔ 0.05q = 500 ⁄ q ⇔ q² = 10 000 ⇔ <b>q = 100</b>. This is also the quantity where the average cost is lowest (CHF 30).",
  nv(solve(diff(500 + 20 * q + q ** 2 / 20, q) - (500 + 20 * q + q ** 2 / 20) / q, q)[0]))

# ======================================================================
# 6 · LINEAR APPROXIMATION AND SENSITIVITY (7)
# ======================================================================
D = "Approximation & sensitivity"
C(D, "A cube root without a calculator",
  "Use the linear approximation of f(x) = ∛<span class=\"ov\">x</span> at x = 27 to estimate ∛<span class=\"ov\">28</span>. (three decimals)",
  ("3.037", "n:3.037"),
  [("3.333", "n:3.333"), ("3.111", "n:3.111"), ("3.012", "n:3.012"), ("3.074", "n:3.074")],
  "f(a + h) ≈ f(a) + f′(a)·h with a = 27, h = 1. f′(x) = 1 ⁄ (3·x<sup>2 ⁄ 3</sup>).",
  "f(27) = 3 and f′(27) = 1 ⁄ (3 × 9) = 1 ⁄ 27. So ∛28 ≈ 3 + 1 ⁄ 27 ≈ <b>3.037</b> (the calculator gives 3.0366). 3.111 uses 1 ⁄ 9, which forgets the factor 3 in the derivative.",
  nv(3 + diff(x ** R_(1, 3), x).subs(x, 27) * 1, 3))
C(D, "The sensitivity of an average cost",
  f"A plant has fixed costs of CHF 6 000 and a variable cost of CHF 4 per unit, so its average cost is A(Q) = {F('6 000', 'Q')} + 4. It makes Q = 500 units. Use the sensitivity dA ⁄ dQ at Q = 500 to estimate the average cost at Q = 520. (two decimals)",
  ("15.52", "n:15.52"),
  [("15.54", "n:15.54"), ("16.48", "n:16.48"), ("15.76", "n:15.76"), ("11.52", "n:11.52")],
  "A(500) = 16. dA ⁄ dQ = −6 000 ⁄ Q². Estimate: A(520) ≈ A(500) + (dA ⁄ dQ)·20.",
  "dA ⁄ dQ at 500 = −6 000 ⁄ 250 000 = −0.024 CHF per unit. Estimate: 16 + (−0.024) × 20 = <b>CHF 15.52</b>. The exact value is 6 000 ⁄ 520 + 4 = 15.54: the question asks for the estimate by the sensitivity, which is slightly lower.",
  nv(16 + diff(6000 / q + 4, q).subs(q, 500) * 20, 2))
_P = 1000 / (1 + x) ** 5
C(D, "A bond price when the rate moves",
  f"A bond pays CHF 1 000 in five years, so its price is P(r) = {F('1 000', '(1 + r)⁵')}. The rate is r = 4 %. Use the linear approximation at r = 0.04 to estimate the price if the rate rises to 4.5 %. (two decimals)",
  ("802.17", "n:802.17"),
  [("802.45", "n:802.45"), ("841.69", "n:841.69"), ("817.98", "n:817.98"), ("782.41", "n:782.41")],
  "P(0.04) = 821.93. P′(r) = −5 000 ⁄ (1 + r)⁶. Estimate: P(0.045) ≈ P(0.04) + P′(0.04) × 0.005. Use 0.005, not 0.5.",
  "P′(0.04) = −5 000 ⁄ 1.04⁶ = −3 951.57 CHF per unit of rate. Change: −3 951.57 × 0.005 = −19.76. Estimate: 821.93 − 19.76 = <b>CHF 802.17</b>. The exact price is 802.45; the straight line falls a little too far because the curve bends upwards.",
  nv(_P.subs(x, R_(4, 100)) + diff(_P, x).subs(x, R_(4, 100)) * R_(5, 1000), 2))
C(D, "Two things change at once",
  "Revenue is R = p·q. Today p = CHF 40 and q = 250 units. Next month the price rises by CHF 2 and the quantity falls by 10 units. Use the relation ΔR ≈ (∂R ⁄ ∂p)·Δp + (∂R ⁄ ∂q)·Δq to estimate the change in revenue, in CHF.",
  ("+100", "n:100"),
  [("+80", "n:80"), ("+900", "n:900"), ("−100", "n:-100"), ("+20", "n:20")],
  "∂R ⁄ ∂p = q (the quantity stays fixed) and ∂R ⁄ ∂q = p (the price stays fixed). Use today's values.",
  "ΔR ≈ 250 × 2 + 40 × (−10) = 500 − 400 = <b>+CHF 100</b>. The exact change is 42 × 240 − 10 000 = +80: the estimate leaves out the product Δp·Δq = −20. The question asks for the estimate.",
  nv(250 * 2 + 40 * (-10)))
C(D, "Keeping a margin constant",
  f"The margin ratio of a product is m = {F('p − c', 'p')}, with price p = CHF 50 and unit cost c = CHF 30. Its sensitivities are ∂m ⁄ ∂p = c ⁄ p² and ∂m ⁄ ∂c = −1 ⁄ p. The cost rises by CHF 2. Using Δm ≈ (∂m ⁄ ∂p)·Δp + (∂m ⁄ ∂c)·Δc, which price rise Δp keeps Δm = 0? (two decimals)",
  ("3.33", "n:3.33"),
  [("2.00", "n:2.00"), ("1.20", "n:1.20"), ("4.00", "n:4.00"), ("0.67", "n:0.67")],
  "Compute the two sensitivities at p = 50, c = 30. Put Δc = 2 and Δm = 0 into the relation and solve for Δp.",
  "∂m ⁄ ∂p = 30 ⁄ 2 500 = 0.012 and ∂m ⁄ ∂c = −1 ⁄ 50 = −0.02. So 0 = 0.012·Δp − 0.02 × 2 ⇔ Δp = 0.04 ⁄ 0.012 ≈ <b>CHF 3.33</b>. Raising the price by the same CHF 2 is not enough: the margin is a ratio, so the price must rise by the same PERCENTAGE as the cost (6.67 %).",
  nv(R_(2, 50) / R_(30, 2500), 2))
C(D, "A percentage change in output",
  "A factory's output is Q = 60·L<sup>0.75</sup>, with L the hours of labour. Labour rises by 2 %. By about how many percent does output rise? Use the linear approximation.",
  ("1.5", "n:1.5"),
  [("2.0", "n:2.0"), ("0.75", "n:0.75"), ("2.67", "n:2.67"), ("1.125", "n:1.125")],
  "ΔQ ⁄ Q ≈ (Q′(L)·ΔL) ⁄ Q. For a power function Q = k·L<sup>n</sup>, this is n·(ΔL ⁄ L).",
  "Q′ ⁄ Q = 0.75 ⁄ L, so ΔQ ⁄ Q ≈ 0.75 × ΔL ⁄ L = 0.75 × 2 % = <b>1.5 %</b>. The exponent 0.75 is the elasticity of output to labour: each 1 % of labour gives 0.75 % of output.",
  nv(R_(3, 4) * 2))
C(D, "How far the straight line is from the curve",
  "CHF 5 000 earns 6 % a year, compounded continuously, for one year: the value is 5 000·e<sup>0.06</sup>. The linear approximation of eˣ at x = 0 gives an estimate of this value. By how many CHF is the exact value above the estimate? (two decimals)",
  ("9.18", "n:9.18"),
  [("0.18", "n:0.18"), ("300.00", "n:300.00"), ("9.00", "n:9.00"), ("18.36", "n:18.36")],
  "Near 0, eˣ ≈ 1 + x. So the estimate is 5 000 × 1.06. Compare it with 5 000·e<sup>0.06</sup> from the calculator.",
  "Estimate: 5 000 × 1.06 = 5 300.00. Exact: 5 000 × 1.0618365 = 5 309.18. Difference: <b>CHF 9.18</b>. 9.00 is the first term left out, 5 000 × 0.06² ⁄ 2; the real gap is a little larger.",
  nv(5000 * exp(R_(6, 100)) - 5300, 2))

# ======================================================================
# 7 · NEWTON'S METHOD (5)
# ======================================================================
D = "Newton's method"
_f = x ** 3 + 2 * x - 20
C(D, "One step on a cubic",
  "Use one step of Newton's method on f(x) = x³ + 2x − 20, starting from x₀ = 2.5. What is x₁? (two decimals)",
  ("2.47", "n:2.47"),
  [("2.53", "n:2.53"), ("2.44", "n:2.44"), ("2.50", "n:2.50"), ("2.20", "n:2.20")],
  "x₁ = x₀ − f(x₀) ⁄ f′(x₀), with f′(x) = 3x² + 2.",
  "f(2.5) = 15.625 + 5 − 20 = 0.625 and f′(2.5) = 18.75 + 2 = 20.75. So x₁ = 2.5 − 0.625 ⁄ 20.75 = 2.5 − 0.0301 ≈ <b>2.47</b>. 2.53 adds the correction instead of subtracting it.",
  nv(R_(5, 2) - _f.subs(x, R_(5, 2)) / diff(_f, x).subs(x, R_(5, 2)), 2))
_g = 60 * exp(-q / 10) - 5 - 2 * q
C(D, "An equilibrium that has no formula",
  "Demand is p = 60·e<sup>−0.1q</sup> and supply is p = 5 + 2q. The equilibrium quantity solves g(q) = 60·e<sup>−0.1q</sup> − 5 − 2q = 0. Starting from q₀ = 10, use one step of Newton's method. What is q₁? (two decimals)",
  ("9.30", "n:9.30"),
  [("10.70", "n:10.70"), ("9.00", "n:9.00"), ("8.54", "n:8.54"), ("9.65", "n:9.65")],
  "q₁ = q₀ − g(q₀) ⁄ g′(q₀), with g′(q) = −6·e<sup>−0.1q</sup> − 2.",
  "g(10) = 60e<sup>−1</sup> − 25 = 22.073 − 25 = −2.927. g′(10) = −6e<sup>−1</sup> − 2 = −4.207. So q₁ = 10 − (−2.927) ⁄ (−4.207) = 10 − 0.696 ≈ <b>9.30</b>. Both g and g′ are negative, so their ratio is positive and the step goes DOWN.",
  nv(10 - _g.subs(q, 10) / diff(_g, q).subs(q, 10), 2))
_h = lambda v: v ** 4 - 3 * v - 5
assert _h(1) < 0 < _h(2) and all(_h(a_) * _h(b_) > 0 for a_, b_ in [(0, 1), (2, 3), (-1, 0), (3, 4)])
C(D, "Where a root must lie",
  "Let g(x) = x⁴ − 3x − 5. Which of these intervals is sure to contain a solution of g(x) = 0?",
  ("]1, 2[", "t:]1,2["),
  [("]0, 1[", "t:]0,1["), ("]2, 3[", "t:]2,3["), ("]−1, 0[", "t:]-1,0["), ("]3, 4[", "t:]3,4[")],
  "A continuous function that is negative at one end of an interval and positive at the other must be zero somewhere inside. Compute g at the ends.",
  "g(−1) = −1, g(0) = −5, g(1) = −7, g(2) = 5, g(3) = 67, g(4) = 239. The sign changes only between 1 and 2: <b>]1, 2[</b>. On the other four intervals g has the same sign at both ends, so they give no guarantee.",
  tx("]1,2["))
_x1 = 3 - R_(2, 6)
_x2 = _x1 - (_x1 ** 2 - 7) / (2 * _x1)
C(D, "Two steps towards a square root",
  "Apply Newton's method to f(x) = x² − 7, starting from x₀ = 3. What is x₂, after two steps? (four decimals)",
  ("2.6458", "n:2.6458"),
  [("2.6667", "n:2.6667"), ("2.6250", "n:2.6250"), ("2.6042", "n:2.6042"), ("2.7083", "n:2.7083")],
  "Each step: x − (x² − 7) ⁄ (2x). Do it once from 3, then once more from the result.",
  "x₁ = 3 − (9 − 7) ⁄ 6 = 2.6667. x₂ = 2.6667 − (7.1111 − 7) ⁄ 5.3333 = 2.6667 − 0.0208 = <b>2.6458</b>. This already equals √7 to four decimals. 2.6667 is x₁, one step short.",
  nv(_x2, 4))
assert diff(xr ** 3 - 3 * xr + 1, xr).subs(xr, 1) == 0 and all(diff(xr ** 3 - 3 * xr + 1, xr).subs(xr, v) != 0 for v in (0, 2, R_(1, 2), -2))
C(D, "A starting value that cannot work",
  "Newton's method is applied to f(x) = x³ − 3x + 1. From which of these starting values x₀ can the first step NOT be computed?",
  ("x₀ = 1", "t:1"),
  [("x₀ = 0", "t:0"), ("x₀ = 2", "t:2"), ("x₀ = 0.5", "t:0.5"), ("x₀ = −2", "t:-2")],
  "The step divides by f′(x₀). When is that impossible?",
  "f′(x) = 3x² − 3, which is 0 at x = 1 (and at −1). At x₀ = 1 the tangent is horizontal and never crosses the axis, so the step divides by zero: <b>x₀ = 1</b>. At 0, 2, 0.5 and −2, f′ is −3, 9, −2.25 and 9.",
  tx("1"))

# ======================================================================
# 8 · ELASTICITY (5)
# ======================================================================
D = "Elasticity"
el = lambda Q, P0: diff(Q, p).subs(p, P0) * P0 / Q.subs(p, P0)
C(D, "Elasticity of a curved demand",
  "The demand is q = 400 − 2p². What is the price elasticity of demand at p = 10 ?",
  ("−2", "n:-2"),
  [("−0.5", "n:-0.5"), ("−40", "n:-40"), ("−1", "n:-1"), ("−4", "n:-4")],
  "η = (dq ⁄ dp)·(p ⁄ q). Compute q and dq ⁄ dp at p = 10.",
  "q(10) = 200 and dq ⁄ dp = −4p = −40. So η = −40 × 10 ⁄ 200 = <b>−2</b>: a price rise of 1 % lowers demand by about 2 %. −40 is the slope alone, without the factor p ⁄ q.",
  nv(el(400 - 2 * p ** 2, 10)))
C(D, "The price where revenue stops rising",
  "The demand is q = 900·e<sup>−0.04p</sup>. At which price p is the demand unit elastic (η = −1)?",
  ("25", "n:25"),
  [("4", "n:4"), ("36", "n:36"), ("22.5", "n:22.5"), ("50", "n:50")],
  "Compute η = (dq ⁄ dp)·(p ⁄ q). For this demand it simplifies to a very short expression in p.",
  "dq ⁄ dp = −0.04·q, so η = −0.04q·p ⁄ q = −0.04p. η = −1 ⇔ <b>p = 25</b>. Below 25 the demand is inelastic and a price rise increases revenue; above 25 it lowers revenue.",
  nv(solve(simplify(diff(900 * exp(-p / 25), p) * p / (900 * exp(-p / 25))) + 1, p)[0]))
C(D, "What a price rise does to revenue",
  "At the present price the elasticity of demand is η = −0.6. The price is raised by 5 %. Using η for the change in quantity, by how many percent does revenue change? (two decimals)",
  ("+1.85", "n:1.85"),
  [("−3.00", "n:-3.00"), ("+5.00", "n:5.00"), ("−1.85", "n:-1.85"), ("+8.00", "n:8.00")],
  "Quantity changes by about η × 5 %. Then revenue = price × quantity: multiply the two factors.",
  "Quantity: −0.6 × 5 % = −3 %. Revenue: 1.05 × 0.97 = 1.0185, so <b>+1.85 %</b>. With an inelastic demand (|η| < 1) a price rise increases revenue. −3 % is the change in quantity only.",
  nv(R_(105, 100) * (1 - R_(6, 10) * R_(5, 100)) * 100 - 100, 2))
C(D, "A demand with the same elasticity everywhere",
  f"The demand is q = {F('5 000', 'p<sup>1.4</sup>')}. What is the price elasticity of demand at p = 12 ?",
  ("−1.4", "n:-1.4"),
  [("−16.8", "n:-16.8"), ("−0.714", "n:-0.714"), ("−1", "n:-1"), ("−0.117", "n:-0.117")],
  "Write q = 5 000·p<sup>−1.4</sup>. Compute (dq ⁄ dp)·(p ⁄ q) with letters before you put in 12.",
  "dq ⁄ dp = −1.4 × 5 000·p<sup>−2.4</sup>. Times p ⁄ q = p ⁄ (5 000·p<sup>−1.4</sup>): everything cancels except <b>−1.4</b>. For a power demand the elasticity is the exponent, at every price; the 12 is not needed.",
  nv(el(5000 * p ** R_(-7, 5), 12)))
C(D, "Elasticity from an inverse demand",
  "The inverse demand is p = 80 − 0.5q. What is the price elasticity of demand when q = 40 ?",
  ("−3", "n:-3"),
  [("−0.33", "n:-0.33"), ("−0.75", "n:-0.75"), ("−1.33", "n:-1.33"), ("−2", "n:-2")],
  "η needs dq ⁄ dp, but you are given p as a function of q. dq ⁄ dp = 1 ⁄ (dp ⁄ dq). Find p at q = 40 as well.",
  "At q = 40, p = 60. dp ⁄ dq = −0.5, so dq ⁄ dp = −2. η = −2 × 60 ⁄ 40 = <b>−3</b>. −0.75 uses dp ⁄ dq = −0.5 in place of dq ⁄ dp; −2 is the slope without p ⁄ q.",
  nv(el(160 - 2 * p, 60)))

# ======================================================================
# 9 · OPTIMISATION (9)
# ======================================================================
D = "Optimisation"
_P = (120 - 3 * q) * q - (q ** 3 / 3 + 3 * q ** 2 + 12 * q + 100)
_q = solve(diff(_P, q), q)[0]
assert diff(_P, q, 2).subs(q, _q) < 0
C(D, "The largest profit",
  f"A firm sells q units at the price p = 120 − 3q. Its cost is C(q) = {F('q³', '3')} + 3q² + 12q + 100. What is its largest possible profit, in CHF?",
  ("260", "n:260"),
  [("6", "n:6"), ("612", "n:612"), ("352", "n:352"), ("360", "n:360")],
  "Profit P(q) = (120 − 3q)·q − C(q). Solve P′(q) = 0 for q > 0, check P″ < 0, then compute P at that q.",
  "P(q) = −q³ ⁄ 3 − 6q² + 108q − 100. P′(q) = −q² − 12q + 108 = −(q + 18)(q − 6) = 0 ⇔ q = 6. P″(6) = −2 × 6 − 12 = −24 < 0: a maximum. P(6) = −72 − 216 + 648 − 100 = <b>CHF 260</b>. 6 is the quantity; 612 is the revenue.",
  nv(_P.subs(q, _q)))
_A = (2 * q ** 2 + 30 * q + 1250) / q
C(D, "The lowest average cost",
  "The cost of making q units is C(q) = 2q² + 30q + 1 250. What is the lowest possible average cost per unit, in CHF?",
  ("130", "n:130"),
  [("25", "n:25"), ("100", "n:100"), ("80", "n:80"), ("155", "n:155")],
  "Average cost A(q) = C(q) ⁄ q = 2q + 30 + 1 250 ⁄ q. Solve A′(q) = 0, then compute A at that q.",
  "A′(q) = 2 − 1 250 ⁄ q² = 0 ⇔ q² = 625 ⇔ q = 25. A″ = 2 500 ⁄ q³ > 0: a minimum. A(25) = 50 + 30 + 50 = <b>CHF 130</b>. 25 is the quantity, not the cost.",
  nv(_A.subs(q, solve(diff(_A, q), q)[0])))
_R = (40 + x) * (900 - 15 * x)
C(D, "A group price",
  "A tour operator has 40 travellers at CHF 900 each. For each extra traveller, the price falls by CHF 15 for everybody. What is the largest revenue it can reach, in CHF?",
  ("37 500", "n:37500"),
  [("36 000", "n:36000"), ("37 125", "n:37125"), ("45 000", "n:45000"), ("33 750", "n:33750")],
  "With x extra travellers: revenue R(x) = (40 + x)(900 − 15x). Solve R′(x) = 0.",
  "R(x) = 36 000 + 300x − 15x². R′(x) = 300 − 30x = 0 ⇔ x = 10, and R″ = −30 < 0. So 50 travellers at CHF 750: <b>CHF 37 500</b>. 36 000 is the revenue today, with no extra traveller.",
  nv(_R.subs(x, solve(diff(_R, x), x)[0])))
_f = xr ** 3 - 9 * xr ** 2 + 15 * xr + 4
assert sorted(solve(diff(_f, xr), xr)) == [1, 5] and diff(_f, xr, 2).subs(xr, 5) > 0
C(D, "The value at a local minimum",
  "Let f(x) = x³ − 9x² + 15x + 4. What is the VALUE of f at its local minimum?",
  ("−21", "n:-21"),
  [("11", "n:11"), ("5", "n:5"), ("1", "n:1"), ("−23", "n:-23")],
  "Solve f′(x) = 0. Use f″ to tell which critical value is the minimum. Then compute f there: the question asks for f, not for x.",
  "f′(x) = 3x² − 18x + 15 = 3(x − 1)(x − 5). f″(x) = 6x − 18: f″(1) = −12 (maximum), f″(5) = 12 (minimum). f(5) = 125 − 225 + 75 + 4 = <b>−21</b>. 11 is f(1), the local maximum; 5 is where the minimum is, not its value.",
  nv(_f.subs(xr, 5)))
_f = xr ** 3 - 6 * xr ** 2 + 9 * xr
assert max(_f.subs(xr, v) for v in (0, 1, 3, 5)) == 20
C(D, "The largest value on a closed interval",
  "What is the largest value of f(x) = x³ − 6x² + 9x on the interval [0, 5] ?",
  ("20", "n:20"),
  [("4", "n:4"), ("0", "n:0"), ("5", "n:5"), ("54", "n:54")],
  "On a closed interval, compare f at the critical values inside the interval AND at the two ends.",
  "f′(x) = 3(x − 1)(x − 3). Candidates: f(0) = 0, f(1) = 4, f(3) = 0, f(5) = 125 − 150 + 45 = 20. The largest is <b>20</b>, at the right end. 4 is the local maximum inside, which the end point beats.",
  nv(20))
_c = 40 * x + 50 * 450 / x
C(D, "A fence with two prices",
  "A rectangular storage yard of 450 m² lies against a wall, so only three sides need a fence. The side opposite the wall costs CHF 40 per metre; each of the two other sides costs CHF 25 per metre. What is the lowest possible cost of the fence, in CHF? (two decimals)",
  ("1 897.37", "n:1897.37"),
  [("948.68", "n:948.68"), ("2 400.00", "n:2400.00"), ("1 500.00", "n:1500.00"), ("2 121.32", "n:2121.32")],
  "Call x the side opposite the wall and y the two other sides: x·y = 450. Cost = 40x + 2 × 25y. Replace y by 450 ⁄ x and minimise.",
  "Cost(x) = 40x + 22 500 ⁄ x. Cost′(x) = 40 − 22 500 ⁄ x² = 0 ⇔ x² = 562.5 ⇔ x ≈ 23.72 m (y ≈ 18.97 m). Cost″ > 0: a minimum. Cost = 948.68 + 948.68 = <b>CHF 1 897.37</b>. 2 121.32 is the cost of a square yard.",
  nv(_c.subs(x, solve(diff(_c, x), x)[0]), 2))
C(D, "Where extra advertising starts to pay less",
  "Sales depend on the advertising budget a (in CHF thousand, 0 ≤ a ≤ 12) by S(a) = −a³ + 12a² + 20a. At which budget a does the EXTRA sale from one more thousand stop rising and start falling?",
  ("4", "n:4"),
  [("8", "n:8"), ("2", "n:2"), ("8.76", "n:8.76"), ("12", "n:12")],
  "The extra sale from one more thousand is S′(a). It stops rising where S″(a) = 0 and changes sign: an inflection point of S.",
  "S′(a) = −3a² + 24a + 20 and S″(a) = −6a + 24 = 0 ⇔ <b>a = 4</b>. Before 4, S″ > 0: each thousand brings more than the one before. After 4, each brings less. 8.76 is where S itself is largest (S′ = 0), which is a different question.",
  nv(solve(diff(-a ** 3 + 12 * a ** 2 + 20 * a, a, 2), a)[0]))
_Q = sqrt(2 * 3600 * 50 / R_(4))
C(D, "How often to order",
  "A shop sells 3 600 units a year at a steady rate. Each order costs CHF 50 to place. Holding one unit in stock for a year costs CHF 4, and the average stock is half the order size Q. The yearly cost is therefore 50 × 3 600 ⁄ Q + 4 × Q ⁄ 2. How many orders a year make this cost lowest?",
  ("12", "n:12"),
  [("300", "n:300"), ("6", "n:6"), ("24", "n:24"), ("18", "n:18")],
  "Minimise K(Q) = 180 000 ⁄ Q + 2Q. The question asks for the number of orders, 3 600 ⁄ Q, not for Q.",
  "K′(Q) = −180 000 ⁄ Q² + 2 = 0 ⇔ Q² = 90 000 ⇔ Q = 300 units per order. K″ > 0: a minimum. Orders a year: 3 600 ⁄ 300 = <b>12</b>. 300 is the size of one order.",
  nv(3600 / _Q))
_qq = solve(60 - 3 * sqrt(q) - 24, q)[0]
C(D, "Marginal revenue equals marginal cost",
  f"A firm sells q units at the price p = 60 − 2·{S('q')}. Each unit costs CHF 24 to make, and there are fixed costs. At which PRICE is its profit largest?",
  ("36", "n:36"),
  [("144", "n:144"), ("24", "n:24"), ("48", "n:48"), ("12", "n:12")],
  "Revenue R = 60q − 2q<sup>1.5</sup>. Profit is largest where R′(q) = 24. Solve for q, then compute the price.",
  "R′(q) = 60 − 3√q = 24 ⇔ √q = 12 ⇔ q = 144. R″ < 0, so this is a maximum. Price: p = 60 − 2 × 12 = <b>CHF 36</b>. 144 is the quantity. The fixed costs do not move the best quantity.",
  nv(60 - 2 * sqrt(_qq)))

# ======================================================================
# 10 · INTEGRATION (8)
# ======================================================================
D = "Integration"
C(D, "A definite integral with a root and a power",
  f"Compute ∫ from 1 to 4 of (3·{S('x')} − {F('2', 'x²')}) dx.",
  ("12.5", "n:12.5"),
  [("14", "n:14"), ("16.5", "n:16.5"), ("11.5", "n:11.5"), ("15.5", "n:15.5")],
  "Write the integrand as 3x<sup>1 ⁄ 2</sup> − 2x<sup>−2</sup>. An antiderivative is 2x<sup>3 ⁄ 2</sup> + 2 ⁄ x.",
  "F(x) = 2x<sup>3 ⁄ 2</sup> + 2x<sup>−1</sup>. F(4) = 16 + 0.5 = 16.5 and F(1) = 2 + 2 = 4. Integral = 16.5 − 4 = <b>12.5</b>. The sign: the antiderivative of −2x<sup>−2</sup> is +2x<sup>−1</sup>. 15.5 comes from using −2 ⁄ x.",
  nv(integrate(3 * sqrt(x) - 2 / x ** 2, (x, 1, 4))))
C(D, "The chain rule backwards",
  "Compute ∫ from 0 to 2 of x·e<sup>x²</sup> dx. (two decimals)",
  ("26.80", "n:26.80"),
  [("53.60", "n:53.60"), ("27.30", "n:27.30"), ("54.60", "n:54.60"), ("13.40", "n:13.40")],
  "The derivative of e<sup>x²</sup> is 2x·e<sup>x²</sup>. The integrand is half of that.",
  "An antiderivative is ½·e<sup>x²</sup>. So the integral is ½(e⁴ − e⁰) = ½(54.598 − 1) = <b>26.80</b>. 27.30 forgets that e⁰ = 1 at the lower limit; 53.60 forgets the ½.",
  nv(integrate(x * exp(x ** 2), (x, 0, 2)), 2))
C(D, "A fraction whose top is the derivative of its bottom",
  f"Compute ∫ from 0 to 3 of {F('2x', 'x² + 1')} dx. (three decimals)",
  ("2.303", "n:2.303"),
  [("1.151", "n:1.151"), ("0.600", "n:0.600"), ("2.197", "n:2.197"), ("4.605", "n:4.605")],
  "When the top is the derivative of the bottom, an antiderivative is ln(bottom).",
  "(x² + 1)′ = 2x, so an antiderivative is ln(x² + 1). Integral = ln 10 − ln 1 = <b>2.303</b>. 2.197 is ln 9, which forgets the + 1; 0.600 is the integrand at x = 3.",
  nv(integrate(2 * x / (x ** 2 + 1), (x, 0, 3)), 3))
C(D, "The area between two parabolas",
  "What is the area enclosed between y = 6x − x² and y = x² ?",
  ("9", "n:9"),
  [("18", "n:18"), ("4.5", "n:4.5"), ("27", "n:27"), ("13.5", "n:13.5")],
  "Find where the curves cross. Between the crossings, integrate (upper curve − lower curve).",
  "6x − x² = x² ⇔ 2x(3 − x) = 0 ⇔ x = 0 or x = 3. Between them 6x − x² is above. Area = ∫₀³ (6x − 2x²) dx = [3x² − ⅔x³]₀³ = 27 − 18 = <b>9</b>. 18 is the area under y = 6x − x² alone, down to the axis.",
  nv(integrate(6 * x - 2 * x ** 2, (x, 0, 3))))
C(D, "A cost from a marginal cost",
  "The marginal cost is C′(q) = 3q² − 20q + 60 CHF per unit, and the fixed costs are CHF 500. By how many CHF does the total cost rise when production goes from 5 to 10 units?",
  ("425", "n:425"),
  [("1 100", "n:1100"), ("925", "n:925"), ("600", "n:600"), ("175", "n:175")],
  "The rise in cost between two quantities is the integral of the marginal cost between them. Do the fixed costs matter for a DIFFERENCE?",
  "∫₅¹⁰ (3q² − 20q + 60) dq = [q³ − 10q² + 60q]₅¹⁰ = 600 − 175 = <b>CHF 425</b>. The fixed costs are the same at both quantities, so they cancel. 1 100 is the total cost at q = 10; 925 adds the fixed costs to the difference.",
  nv(integrate(3 * q ** 2 - 20 * q + 60, (q, 5, 10))))
C(D, "A sum of rectangles",
  "Estimate ∫ from 0 to 2 of (x² + 1) dx with 4 rectangles of equal width, taking the height of each at its RIGHT end.",
  ("5.75", "n:5.75"),
  [("3.75", "n:3.75"), ("4.67", "n:4.67"), ("11.5", "n:11.5"), ("4.625", "n:4.625")],
  "Width = (2 − 0) ⁄ 4 = 0.5. Right ends: 0.5, 1, 1.5, 2. Add the four heights and multiply by the width.",
  "Heights: 1.25, 2, 3.25, 5; their sum is 11.5. Times 0.5: <b>5.75</b>. The exact integral is 14 ⁄ 3 ≈ 4.67: the right ends give too much because the function rises. 3.75 uses the left ends; 11.5 forgets the width.",
  nv(R_(1, 2) * sum((R_(k, 2)) ** 2 + 1 for k in (1, 2, 3, 4))))
C(D, "A revenue that flows in over five years",
  "A licence brings revenue at the rate r(t) = 500·e<sup>0.04t</sup> CHF thousand per year, t years from now. What is the total revenue over the first 5 years, in CHF thousand? (two decimals)",
  ("2 767.53", "n:2767.53"),
  [("2 500.00", "n:2500.00"), ("3 053.51", "n:3053.51"), ("610.70", "n:610.70"), ("110.70", "n:110.70")],
  "Total = ∫ from 0 to 5 of r(t) dt. An antiderivative of e<sup>0.04t</sup> is e<sup>0.04t</sup> ⁄ 0.04.",
  "∫₀⁵ 500e<sup>0.04t</sup> dt = 12 500·(e<sup>0.2</sup> − 1) = 12 500 × 0.221403 = <b>2 767.53</b>. 2 500 ignores the growth (5 × 500); 3 053.51 uses the rate of the last year for all five years (5 × 610.70).",
  nv(integrate(500 * exp(t / 25), (t, 0, 5)), 2))
C(D, "Finding the upper limit",
  "For which k > 1 is ∫ from 1 to k of (2x + 1) dx = 18 ?",
  ("4", "n:4"),
  [("5", "n:5"), ("3", "n:3"), ("4.5", "n:4.5"), ("6", "n:6")],
  "Compute the integral with the letter k as upper limit. You get a quadratic equation in k.",
  "[x² + x]₁ᵏ = k² + k − 2 = 18 ⇔ k² + k − 20 = 0 ⇔ (k + 5)(k − 4) = 0. With k > 1: <b>k = 4</b>. Check: 16 + 4 − 2 = 18.",
  nv(max(solve(integrate(2 * xr + 1, (xr, 1, y)) - 18, y))))

# ======================================================================
# 11 · CONSUMERS' AND PRODUCERS' SURPLUS (7)
# ======================================================================
D = "Surplus"
C(D, "Consumers' surplus with two straight lines",
  "Demand is p = 90 − 2q and supply is p = 10 + 3q. What is the consumers' surplus at the equilibrium?",
  ("256", "n:256"),
  [("384", "n:384"), ("512", "n:512"), ("128", "n:128"), ("640", "n:640")],
  "Find the equilibrium (q₀, p₀). The consumers' surplus is the area between the demand curve and the line p = p₀, from 0 to q₀.",
  "90 − 2q = 10 + 3q ⇔ q₀ = 16, p₀ = 58. The area is a triangle: ½ × 16 × (90 − 58) = <b>256</b>. 384 is the producers' surplus, ½ × 16 × (58 − 10); 640 is the two together.",
  nv(integrate(90 - 2 * q - 58, (q, 0, 16))))
C(D, "Consumers' surplus under a parabola",
  "Demand is p = 100 − q² and supply is p = 20 + 2q. What is the consumers' surplus at the equilibrium? (two decimals)",
  ("341.33", "n:341.33"),
  [("64.00", "n:64.00"), ("629.33", "n:629.33"), ("405.33", "n:405.33"), ("170.67", "n:170.67")],
  "Equilibrium first: 100 − q² = 20 + 2q. Then CS = ∫₀^q₀ (demand − p₀) dq.",
  "q² + 2q − 80 = 0 ⇔ q₀ = 8, p₀ = 36. CS = ∫₀⁸ (100 − q² − 36) dq = [64q − q³ ⁄ 3]₀⁸ = 512 − 170.67 = <b>341.33</b>. 64 is the producers' surplus; 629.33 is the whole area under the demand curve, before taking away what buyers pay (288).",
  nv(integrate(100 - q ** 2 - 36, (q, 0, 8)), 2))
C(D, "Producers' surplus with square roots",
  f"Demand is p = 22 − 2·{S('q')} and supply is p = 4 + {S('q')}. What is the producers' surplus at the equilibrium?",
  ("72", "n:72"),
  [("144", "n:144"), ("216", "n:216"), ("288", "n:288"), ("36", "n:36")],
  "Equilibrium: 22 − 2√q = 4 + √q. Then PS = ∫₀^q₀ (p₀ − supply) dq. An antiderivative of √q is ⅔·q<sup>3 ⁄ 2</sup>.",
  "3√q = 18 ⇔ q₀ = 36, p₀ = 10. PS = ∫₀³⁶ (10 − 4 − √q) dq = [6q − ⅔q<sup>3 ⁄ 2</sup>]₀³⁶ = 216 − 144 = <b>72</b>. 144 is the consumers' surplus; 216 is the two together.",
  nv(integrate(10 - 4 - sqrt(q), (q, 0, 36))))
C(D, "Both surpluses when q is given in terms of p",
  "Demand is q = 60 − 3p and supply is q = 2p − 10. What is the TOTAL surplus (consumers' plus producers') at the equilibrium?",
  ("135", "n:135"),
  [("54", "n:54"), ("81", "n:81"), ("126", "n:126"), ("270", "n:270")],
  "Find the equilibrium. The demand reaches q = 0 at p = 20 and the supply starts at p = 5. Both surpluses are triangles along the price axis.",
  "60 − 3p = 2p − 10 ⇔ p₀ = 14, q₀ = 18. Consumers: ½ × 18 × (20 − 14) = 54. Producers: ½ × 18 × (14 − 5) = 81. Total: <b>135</b>. The same numbers come from ∫₁₄²⁰ (60 − 3p) dp and ∫₅¹⁴ (2p − 10) dp.",
  nv(integrate(60 - 3 * p, (p, 14, 20)) + integrate(2 * p - 10, (p, 5, 14))))
_p0 = 50 * exp(-1)
C(D, "Consumers' surplus at a given quantity",
  "The demand is p = 50·e<sup>−0.02q</sup>. The market sells q₀ = 50 units at the price the demand gives for that quantity. What is the consumers' surplus? (two decimals)",
  ("660.60", "n:660.60"),
  [("1 580.30", "n:1580.30"), ("919.70", "n:919.70"), ("330.30", "n:330.30"), ("1 250.00", "n:1250.00")],
  "p₀ = 50·e<sup>−1</sup>. CS = ∫₀⁵⁰ 50e<sup>−0.02q</sup> dq − p₀ × 50. An antiderivative of e<sup>−0.02q</sup> is −50·e<sup>−0.02q</sup>.",
  "∫₀⁵⁰ 50e<sup>−0.02q</sup> dq = 2 500(1 − e<sup>−1</sup>) = 1 580.30. Buyers pay p₀ × q₀ = 18.394 × 50 = 919.70. CS = 1 580.30 − 919.70 = <b>660.60</b>. 1 580.30 is what buyers were ready to pay in total, before taking away what they do pay.",
  nv(integrate(50 * exp(-q / 50), (q, 0, 50)) - _p0 * 50, 2))
C(D, "What a price rise costs the buyers",
  f"The demand is p = 40 − {F('q', '2')}. The price rises from CHF 20 to CHF 24. By how much does the consumers' surplus fall?",
  ("144", "n:144"),
  [("160", "n:160"), ("128", "n:128"), ("16", "n:16"), ("256", "n:256")],
  "Compute the consumers' surplus at each price (a triangle each time: find q from the demand), then subtract.",
  "At p = 20: q = 40, CS = ½ × 40 × 20 = 400. At p = 24: q = 32, CS = ½ × 32 × 16 = 256. The fall is 400 − 256 = <b>144</b>. 160 is 4 × 40: it charges the rise on the OLD quantity and forgets that 8 units are no longer bought.",
  nv(integrate(40 - q / 2 - 20, (q, 0, 40)) - integrate(40 - q / 2 - 24, (q, 0, 32))))
C(D, "Consumers' surplus under a hyperbola",
  f"The demand is p = {F('400', 'q + 5')}. The price is CHF 20. What is the consumers' surplus? (two decimals)",
  ("254.52", "n:254.52"),
  [("554.52", "n:554.52"), ("139.44", "n:139.44"), ("300.00", "n:300.00"), ("154.52", "n:154.52")],
  "Find q₀ from 400 ⁄ (q + 5) = 20. Then CS = ∫₀^q₀ 400 ⁄ (q + 5) dq − 20·q₀. An antiderivative is 400·ln(q + 5).",
  "q₀ + 5 = 20 ⇔ q₀ = 15. ∫₀¹⁵ 400 ⁄ (q + 5) dq = 400(ln 20 − ln 5) = 400·ln 4 = 554.52. Buyers pay 20 × 15 = 300. CS = <b>254.52</b>. 139.44 uses ln 15 − ln 5, which forgets the + 5 at the upper limit.",
  nv(integrate(400 / (q + 5), (q, 0, 15)) - 300, 2))

# ======================================================================
# 12 · DATA AND SAMPLING (5)
# ======================================================================
D = "Data & sampling"
C(D, "The level of a measurement",
  "A travel site records the star rating of each hotel: 1, 2, 3, 4 or 5 stars. Which level of measurement is this?",
  ("Ordinal", "t:ordinal"),
  [("Nominal", "t:nominal"), ("Interval", "t:interval"), ("Ratio", "t:ratio"), ("Continuous quantitative", "t:continuous")],
  "Can the values be put in order? Is the gap between 1 and 2 stars the same thing as the gap between 4 and 5?",
  "Stars can be ranked (5 is better than 4), so the data are more than nominal. But the gaps between stars are not equal amounts of anything, and 4 stars is not twice 2 stars. Ordered categories with no fixed distance: <b>ordinal</b>.",
  tx("ordinal"))
C(D, "A systematic sample",
  "A list has 2 400 customers in a fixed order. A systematic sample of 96 customers is drawn, and the random start is customer number 14. What is the number of the FIFTH customer in the sample?",
  ("114", "n:114"),
  [("125", "n:125"), ("139", "n:139"), ("100", "n:100"), ("110", "n:110")],
  "The step is k = population ÷ sample size. The sample is start, start + k, start + 2k … The fifth one is start + 4k.",
  "k = 2 400 ⁄ 96 = 25. The sample is 14, 39, 64, 89, <b>114</b>, … The fifth customer is 14 + 4 × 25. 139 adds five steps, which gives the sixth.",
  nv(14 + 4 * R_(2400, 96)))
C(D, "A stratified sample in proportion",
  "A firm has four groups of staff: 1 200 in production, 800 in sales, 400 in logistics and 100 in management. A stratified sample of 200 people is drawn in proportion to the size of each group. How many come from sales?",
  ("64", "n:64"),
  [("50", "n:50"), ("96", "n:96"), ("32", "n:32"), ("80", "n:80")],
  "Each group gets the same share of the sample as it has of the whole staff. Total staff first.",
  "Total: 2 500. Sales is 800 ⁄ 2 500 = 32 % of the staff, so it gets 32 % of 200 = <b>64</b>. 50 gives each of the four groups the same number, which is not in proportion.",
  nv(R_(800, 2500) * 200))
C(D, "How many different samples",
  "A simple random sample of 3 shops is drawn from 9 shops (no shop twice, and the order does not matter). How many different samples are possible?",
  ("84", "n:84"),
  [("504", "n:504"), ("27", "n:27"), ("729", "n:729"), ("36", "n:36")],
  "Count the ways to choose 3 out of 9 without order: 9 × 8 × 7, divided by the 3 × 2 × 1 orders of the same three shops.",
  "9 × 8 × 7 = 504 ordered choices. Each group of three shops is counted 6 times, so 504 ⁄ 6 = <b>84</b> samples. Each of them has the same chance, 1 ⁄ 84, of being drawn.",
  nv(comb(9, 3)))
C(D, "Naming a sampling method",
  "A chain has 40 stores. It picks 6 stores at random and then questions EVERY employee of these 6 stores. Which sampling method is this?",
  ("Cluster sampling", "t:cluster"),
  [("Stratified sampling", "t:stratified"), ("Systematic sampling", "t:systematic"), ("Simple random sampling", "t:srs"), ("Convenience sampling", "t:convenience")],
  "What is drawn at random here: employees, or whole groups of employees? And how many of the groups take part?",
  "The random draw picks whole groups (stores), and everybody in a chosen group is questioned: <b>cluster sampling</b>. In stratified sampling ALL 40 stores would take part, with a random draw of employees inside each one.",
  tx("cluster"))

# ======================================================================
# 13 · FREQUENCY TABLES (5)
# ======================================================================
D = "Frequency tables"
C(D, "How many classes",
  "A data set has 70 values. With the 2<sup>k</sup> ≥ n rule, how many classes k should a frequency table have?",
  ("7", "n:7"),
  [("6", "n:6"), ("8", "n:8"), ("9", "n:9"), ("35", "n:35")],
  "Take the smallest whole number k for which 2<sup>k</sup> is at least the number of values.",
  "2⁶ = 64 is less than 70, and 2⁷ = 128 is at least 70. So <b>k = 7</b> classes.",
  nv(min(k for k in range(1, 20) if 2 ** k >= 70)))
C(D, "How wide the classes must be",
  "A data set has 45 values, from a smallest value of 12 to a largest value of 97. The number of classes comes from the 2<sup>k</sup> ≥ n rule. What is the smallest class width that covers all the data, before you round it up to a convenient number? (two decimals)",
  ("14.17", "n:14.17"),
  [("17.00", "n:17.00"), ("12.14", "n:12.14"), ("1.89", "n:1.89"), ("16.17", "n:16.17")],
  "First k: the smallest k with 2<sup>k</sup> ≥ 45. Then width = (largest − smallest) ÷ k.",
  "2⁵ = 32 < 45 ≤ 64 = 2⁶, so k = 6. Width = (97 − 12) ⁄ 6 = 85 ⁄ 6 ≈ <b>14.17</b>; in practice you round it up, for example to 15. 17.00 uses k = 5; 16.17 divides the largest value 97 by 6 instead of the range.",
  nv(R_(97 - 12, 6), 2))
C(D, "A cumulative relative frequency",
  "Forty delivery times are grouped into five classes with the frequencies 4, 9, 15, 8 and 4, in this order. What is the cumulative relative frequency of the THIRD class?",
  ("0.70", "n:0.70"),
  [("0.375", "n:0.375"), ("0.325", "n:0.325"), ("0.90", "n:0.90"), ("28", "n:28")],
  "Cumulative: add the frequencies up to and including the class. Relative: divide by the number of values.",
  "4 + 9 + 15 = 28 values lie in the first three classes. 28 ⁄ 40 = <b>0.70</b>: 70 % of the deliveries fall in the third class or below. 0.375 is the relative frequency of the third class alone; 28 is cumulative but not relative.",
  nv(R_(28, 40)))
C(D, "A missing frequency",
  "A table of 80 values has five classes. The relative frequencies of four of them are 0.10, 0.25, 0.20 and 0.05. What is the FREQUENCY (the count) of the fifth class?",
  ("32", "n:32"),
  [("40", "n:40"), ("20", "n:20"), ("24", "n:24"), ("0.40", "n:0.40")],
  "Relative frequencies add to 1. Find the missing one, then turn it into a count.",
  "1 − (0.10 + 0.25 + 0.20 + 0.05) = 0.40. Count: 0.40 × 80 = <b>32</b>. 0.40 is the relative frequency; the question asks for the count.",
  nv((1 - R_(60, 100)) * 80))
C(D, "A mean from grouped data",
  "Thirty order values are grouped: 5 orders in [0, 10[, 12 in [10, 20[, 8 in [20, 30[ and 5 in [30, 40[. Estimate the mean order value, taking the middle of each class as its value. (two decimals)",
  ("19.33", "n:19.33"),
  [("20.00", "n:20.00"), ("15.00", "n:15.00"), ("14.33", "n:14.33"), ("24.33", "n:24.33")],
  "Class middles: 5, 15, 25, 35. Multiply each by its frequency, add, and divide by 30.",
  "(5 × 5 + 15 × 12 + 25 × 8 + 35 × 5) ⁄ 30 = (25 + 180 + 200 + 175) ⁄ 30 = 580 ⁄ 30 ≈ <b>19.33</b>. 20.00 is the plain average of the four middles, which ignores that the classes do not hold the same number of orders. 14.33 uses the lower ends of the classes.",
  nv(R_(5 * 5 + 15 * 12 + 25 * 8 + 35 * 5, 30), 2))

# ======================================================================
# 14 · NUMERICAL MEASURES (9)
# ======================================================================
D = "Numerical measures"
RULE = "Use the course's rule for a percentile: position i = (p ⁄ 100) × n; if i is not whole, round it UP and take that value; if i is whole, take the average of the values in positions i and i + 1."


def pct(data, pp):
    d = sorted(data)
    i = R_(pp, 100) * len(d)
    if i == int(i):
        return R_(d[int(i) - 1] + d[int(i)], 2)
    return d[int(i)]   # round up, 1-based → index int(i)


_d = [21, 24, 25, 28, 30, 31, 33, 36, 38, 40, 44, 47, 52, 75]
C(D, "An interquartile range",
  "Fourteen weekly sales figures, sorted: 21, 24, 25, 28, 30, 31, 33, 36, 38, 40, 44, 47, 52, 75. What is the interquartile range? " + RULE,
  ("16", "n:16"),
  [("19", "n:19"), ("15", "n:15"), ("54", "n:54"), ("13.5", "n:13.5")],
  "Q1 is the 25th percentile: i = 0.25 × 14. Q3 is the 75th: i = 0.75 × 14. The interquartile range is Q3 − Q1.",
  "Q1: i = 3.5, rounded up to 4: the 4th value is 28. Q3: i = 10.5, rounded up to 11: the 11th value is 44. IQR = 44 − 28 = <b>16</b>. 54 is the range (75 − 21), which the one large value 75 stretches; the IQR is not affected by it.",
  nv(pct(_d, 75) - pct(_d, 25)))
_d = [8, 11, 12, 14, 15, 15, 17, 18, 20, 22, 23, 41]
C(D, "The upper limit of a box plot",
  "Twelve waiting times in minutes, sorted: 8, 11, 12, 14, 15, 15, 17, 18, 20, 22, 23, 41. A value above Q3 + 1.5 × IQR counts as an outlier. What is this upper limit? " + RULE,
  ("33", "n:33"),
  [("29", "n:29"), ("32", "n:32"), ("41", "n:41"), ("37", "n:37")],
  "Q1: i = 0.25 × 12 = 3, a whole number, so average the 3rd and 4th values. Q3: i = 9, so average the 9th and 10th.",
  "Q1 = (12 + 14) ⁄ 2 = 13 and Q3 = (20 + 22) ⁄ 2 = 21, so IQR = 8. Upper limit: 21 + 1.5 × 8 = <b>33</b>. The value 41 is above it, so 41 is an outlier. The lower limit is 13 − 12 = 1, and no value is below it.",
  nv(pct(_d, 75) + R_(3, 2) * (pct(_d, 75) - pct(_d, 25))))
C(D, "A new value moves the mean",
  "Eight invoices have a mean of CHF 54. A ninth invoice of CHF 90 is added. What is the mean of the nine invoices?",
  ("58", "n:58"),
  [("72", "n:72"), ("56.25", "n:56.25"), ("64", "n:64"), ("59", "n:59")],
  "The mean is the total divided by the count. Get the total of the eight from their mean first.",
  "Total of the eight: 8 × 54 = 432. With the ninth: 522. Mean: 522 ⁄ 9 = <b>CHF 58</b>. 72 is the average of 54 and 90, which gives one invoice the same weight as eight.",
  nv(R_(8 * 54 + 90, 9)))
_d = [4, 7, 7, 10, 12]
_m = R_(sum(_d), 5)
_s2 = sum((v - _m) ** 2 for v in _d) / 4
C(D, "A sample standard deviation",
  "A sample of five delivery times in days: 4, 7, 7, 10, 12. What is the sample standard deviation s? (two decimals)",
  ("3.08", "n:3.08"),
  [("2.76", "n:2.76"), ("9.50", "n:9.50"), ("7.60", "n:7.60"), ("3.80", "n:3.80")],
  "Mean first. Then the squared distances to the mean, added, divided by n − 1 (a sample), and the square root.",
  "Mean = 40 ⁄ 5 = 8. Squared distances: 16, 1, 1, 4, 16; their sum is 38. s² = 38 ⁄ 4 = 9.5 and s = √9.5 ≈ <b>3.08</b>. 2.76 divides by n = 5, which is the formula for a whole population; 9.50 is the variance, not the standard deviation.",
  nv(sqrt(_s2), 2))
C(D, "Comparing spread across two products",
  "Product A sells a mean of 250 units a week with a standard deviation of 20. Product B sells a mean of 40 units with a standard deviation of 5. What is the coefficient of variation, in percent, of the product whose sales vary MORE in relative terms?",
  ("12.5", "n:12.5"),
  [("8.0", "n:8.0"), ("20.0", "n:20.0"), ("4.0", "n:4.0"), ("5.0", "n:5.0")],
  "Coefficient of variation = standard deviation ÷ mean, in percent. Compute it for both products and compare.",
  "A: 20 ⁄ 250 = 8 %. B: 5 ⁄ 40 = <b>12.5 %</b>. B has the smaller standard deviation in units (5 against 20) but the larger spread compared with its own mean.",
  nv(max(R_(20, 250), R_(5, 40)) * 100))
C(D, "From a z-score back to a value",
  "Exam scores have a mean of 62 and a standard deviation of 8. One student has a z-score of −1.75. What is this student's score?",
  ("48", "n:48"),
  [("76", "n:76"), ("54", "n:54"), ("60.25", "n:60.25"), ("46", "n:46")],
  "z = (value − mean) ÷ standard deviation. Solve for the value.",
  "value = mean + z × s = 62 + (−1.75) × 8 = 62 − 14 = <b>48</b>. The minus sign means below the mean; 76 is the score of a student 1.75 standard deviations ABOVE it.",
  nv(62 - R_(175, 100) * 8))
C(D, "The empirical rule on an uneven interval",
  "Daily sales have a bell-shaped distribution with mean 500 and standard deviation 40. By the empirical rule (68 %, 95 %, 99.7 %), about what percentage of days have sales between 420 and 540?",
  ("81.5", "n:81.5"),
  [("68", "n:68"), ("95", "n:95"), ("84", "n:84"), ("47.5", "n:47.5")],
  "420 is two standard deviations below the mean; 540 is one above. Split the interval at the mean and use half of each percentage.",
  "From 420 to 500 is half of the 95 % interval: 47.5 %. From 500 to 540 is half of the 68 % interval: 34 %. Together: <b>81.5 %</b>.",
  nv(R_(95, 2) + R_(68, 2)))
_X, _Y = [1, 2, 3, 4, 5], [2, 4, 5, 4, 5]
_sxy = sum((a_ - 3) * (b_ - 4) for a_, b_ in zip(_X, _Y))
_r = _sxy / sqrt(sum((a_ - 3) ** 2 for a_ in _X) * sum((b_ - 4) ** 2 for b_ in _Y))
C(D, "A correlation coefficient by hand",
  "Five shops: advertising x = 1, 2, 3, 4, 5 (CHF thousand) and sales y = 2, 4, 5, 4, 5 (CHF ten thousand), in the same order. What is the correlation coefficient r? (three decimals)",
  ("0.775", "n:0.775"),
  [("0.600", "n:0.600"), ("0.949", "n:0.949"), ("1.000", "n:1.000"), ("0.387", "n:0.387")],
  "Means: x̄ = 3, ȳ = 4. r = Σ(x − x̄)(y − ȳ) ÷ √(Σ(x − x̄)² × Σ(y − ȳ)²).",
  "Σ(x − x̄)(y − ȳ) = 4 + 0 + 0 + 0 + 2 = 6. Σ(x − x̄)² = 10 and Σ(y − ȳ)² = 6. r = 6 ⁄ √60 ≈ <b>0.775</b>: a fairly strong positive link. 0.600 is 6 ⁄ 10, the slope of the line through the points, not the correlation.",
  nv(_r, 3))
C(D, "Changing the unit of a data set",
  "A list of prices in euros has a mean of 80 and a standard deviation of 12. Each price is converted at CHF 1.10 per euro, and a delivery charge of CHF 5 is then added to each. What is the standard deviation of the new prices, in CHF?",
  ("13.2", "n:13.2"),
  [("18.2", "n:18.2"), ("12", "n:12"), ("14.52", "n:14.52"), ("17", "n:17")],
  "Adding the same amount to every value moves all of them together. Multiplying every value by a number stretches the distances between them.",
  "Multiplying by 1.10 multiplies the standard deviation by 1.10: 12 × 1.10 = <b>13.2</b>. Adding 5 to every price does not change how far apart the prices are. (The mean does take both: 80 × 1.10 + 5 = 93.) 14.52 multiplies by 1.10², which is what happens to the VARIANCE.",
  nv(12 * R_(11, 10)))

# ======================================================================
# 15 · CONTINGENCY TABLES, K² AND CRAMÉR'S V (7)
# ======================================================================
D = "Contingency tables"


def k2(tab):
    n = sum(sum(r) for r in tab)
    rt = [sum(r) for r in tab]
    ct = [sum(r[j] for r in tab) for j in range(len(tab[0]))]
    return sum((R_(tab[i][j]) - R_(rt[i] * ct[j], n)) ** 2 / R_(rt[i] * ct[j], n) for i in range(len(tab)) for j in range(len(tab[0]))), n


C(D, "Observed against expected",
  "300 customers are sorted by age group and by the product they bought:" +
  T(["", "Product X", "Product Y", "Product Z", "Total"],
    [["Under 30", "30", "", "24", "120"], ["30 and over", "", "", "", "180"], ["Total", "90", "150", "60", "300"]]) +
  "For the cell (Under 30, Product Y), what is the observed count MINUS the expected count under independence?",
  ("6", "n:6"),
  [("66", "n:66"), ("60", "n:60"), ("−6", "n:-6"), ("16", "n:16")],
  "Observed: the row must add to its total. Expected under independence: row total × column total ÷ grand total.",
  "Observed: 120 − 30 − 24 = 66. Expected: 120 × 150 ⁄ 300 = 60. Difference: 66 − 60 = <b>6</b>: six more young customers bought Y than independence would give.",
  nv((120 - 30 - 24) - R_(120 * 150, 300)))
_k, _n = k2([[45, 15], [30, 30]])
C(D, "The K² of a 2 × 2 table",
  "120 visitors of a shop are sorted by whether they hold a loyalty card and whether they bought something:" +
  T(["", "Bought", "Did not buy", "Total"], [["Card", "45", "15", "60"], ["No card", "30", "30", "60"], ["Total", "75", "45", "120"]]) +
  "What is the chi-square statistic K² of this table?",
  ("8", "n:8"),
  [("4", "n:4"), ("15", "n:15"), ("2", "n:2"), ("0.26", "n:0.26")],
  "Expected count of a cell = row total × column total ÷ 120. Then K² = Σ (observed − expected)² ÷ expected over the four cells.",
  "Expected: 37.5 in both cells of the column Bought, 22.5 in both cells of the other column. Every cell differs from its expected count by 7.5, so (7.5)² = 56.25. K² = 56.25 × (2 ⁄ 37.5 + 2 ⁄ 22.5) = 3 + 5 = <b>8</b>. 4 counts only one row of the table.",
  nv(_k))
C(D, "Cramér's V from K²",
  "A table with 3 rows and 4 columns holds 250 observations, and its chi-square statistic is K² = 22.5. What is Cramér's V? (three decimals)",
  ("0.212", "n:0.212"),
  [("0.300", "n:0.300"), ("0.173", "n:0.173"), ("0.045", "n:0.045"), ("0.090", "n:0.090")],
  "V = √(K² ÷ (n × m)), where m is the smaller of (rows − 1) and (columns − 1).",
  "m = min(3 − 1, 4 − 1) = 2. V = √(22.5 ⁄ (250 × 2)) = √0.045 ≈ <b>0.212</b>: a weak to moderate link. 0.300 forgets to divide by m; 0.173 uses m = 3, the larger of the two; 0.045 forgets the square root.",
  nv(sqrt(R_(225, 10) / (250 * 2)), 3))
C(D, "What independence would look like",
  "In a sample of 400 customers, 35 % are students and 40 % buy online. If being a student and buying online were independent, how many of the 400 would be students who buy online?",
  ("56", "n:56"),
  [("140", "n:140"), ("160", "n:160"), ("300", "n:300"), ("75", "n:75")],
  "Under independence, the share of a cell is the product of the share of its row and the share of its column.",
  "0.35 × 0.40 = 0.14 of the sample, so 0.14 × 400 = <b>56</b>. The same result comes from the count formula: 140 × 160 ⁄ 400. 300 adds the two groups, which counts the students who buy online twice and is not what independence means.",
  nv(R_(35, 100) * R_(40, 100) * 400))
_k, _n = k2([[48, 32], [72, 48]])
C(D, "A table with no link at all",
  "200 customers of a café:" +
  T(["", "Coffee", "Tea", "Total"], [["Men", "48", "32", "80"], ["Women", "72", "48", "120"], ["Total", "120", "80", "200"]]) +
  "What is the chi-square statistic K² of this table?",
  ("0", "n:0"),
  [("40", "n:40"), ("1", "n:1"), ("0.4", "n:0.4"), ("200", "n:200")],
  "Compare the share of tea among the men with the share of tea among the women before you compute anything.",
  "Tea is 32 ⁄ 80 = 40 % among men and 48 ⁄ 120 = 40 % among women: the two rows have the same profile. So every expected count equals its observed count (for example 80 × 120 ⁄ 200 = 48), and <b>K² = 0</b>. The drink does not depend on the group.",
  nv(_k))
C(D, "The largest K² a table can reach",
  "A table has 3 rows, 5 columns and 150 observations. What is the largest value its chi-square statistic K² can take (the value for which Cramér's V equals 1)?",
  ("300", "n:300"),
  [("150", "n:150"), ("600", "n:600"), ("1 200", "n:1200"), ("8", "n:8")],
  "V = √(K² ÷ (n × m)) with m = min(rows − 1, columns − 1). Set V = 1 and solve for K².",
  "m = min(2, 4) = 2. V = 1 ⇔ K² = n × m = 150 × 2 = <b>300</b>. This is why K² alone says little: its size depends on n and on the shape of the table, and V removes both. 8 is (3 − 1)(5 − 1), which counts cells, not observations.",
  nv(150 * min(3 - 1, 5 - 1)))
_k, _n = k2([[20, 30, 50], [40, 30, 30]])
C(D, "From a table to Cramér's V",
  "200 orders of a web shop are sorted by the device used and by the payment method:" +
  T(["", "Card", "Invoice", "Wallet", "Total"], [["Phone", "20", "30", "50", "100"], ["Computer", "40", "30", "30", "100"], ["Total", "60", "60", "80", "200"]]) +
  "What is Cramér's V of this table? (three decimals)",
  ("0.242", "n:0.242"),
  [("0.058", "n:0.058"), ("0.171", "n:0.171"), ("0.342", "n:0.342"), ("11.667", "n:11.667")],
  "Expected counts first (the two rows have the same total, so each row expects half of each column). Then K², then V = √(K² ÷ (n × m)).",
  "Expected in each row: 30, 30, 40. K² = 2 × (10² ⁄ 30 + 0 + 10² ⁄ 40) = 2 × (3.333 + 2.5) = 11.667. m = min(2 − 1, 3 − 1) = 1. V = √(11.667 ⁄ 200) ≈ <b>0.242</b>. 0.171 uses m = 2; 0.058 forgets the square root.",
  nv(sqrt(_k / _n), 3))

# ======================================================================
# 16 · LORENZ CURVE, GINI INDEX, HERFINDAHL INDEX (7)
# ======================================================================
D = "Concentration"


def gini(pop, inc):
    """trapezium rule on the Lorenz points; pop and inc are shares in order from poorest"""
    xs, ys, g = 0, 0, 0
    for a_, b_ in zip(pop, inc):
        g += a_ * (ys + ys + b_)
        xs, ys = xs + a_, ys + b_
    assert xs == 1 and ys == 1
    return 1 - g


C(D, "A Lorenz curve with one corner",
  "A bank finds that 10 % of its clients bring 60 % of its revenue, and that the other 90 % of clients bring the rest. Assume revenue is spread evenly inside each of the two groups. What is the Gini index?",
  ("0.5", "n:0.5"),
  [("0.6", "n:0.6"), ("0.3", "n:0.3"), ("0.7", "n:0.7"), ("0.4", "n:0.4")],
  "Put the group with LESS revenue per client first. The Lorenz curve then has one corner: (share of clients, share of revenue) of that group. Gini = 1 − Σ width × (sum of the two heights).",
  "The 90 % smaller clients bring 40 %: the corner is (0.9, 0.4). Gini = 1 − [0.9 × (0 + 0.4) + 0.1 × (0.4 + 1)] = 1 − (0.36 + 0.14) = <b>0.5</b>. For a curve with one corner (x, y) this is always x − y = 0.9 − 0.4.",
  nv(gini([R_(9, 10), R_(1, 10)], [R_(4, 10), R_(6, 10)])))
C(D, "A Gini index with three groups",
  "In a country, the poorest 50 % of households receive 20 % of the income, the next 30 % of households receive 30 %, and the richest 20 % receive 50 %. What is the Gini index, with straight lines between the points of the Lorenz curve?",
  ("0.39", "n:0.39"),
  [("0.61", "n:0.61"), ("0.305", "n:0.305"), ("0.30", "n:0.30"), ("0.50", "n:0.50")],
  "Lorenz points: (0, 0), (0.5, 0.2), (0.8, 0.5), (1, 1). Gini = 1 − Σ (width of the step) × (height at its left + height at its right).",
  "0.5 × (0 + 0.2) = 0.10; 0.3 × (0.2 + 0.5) = 0.21; 0.2 × (0.5 + 1) = 0.30. Sum: 0.61. Gini = 1 − 0.61 = <b>0.39</b>. 0.61 is the sum itself (twice the area UNDER the Lorenz curve); 0.305 is that area.",
  nv(gini([R_(5, 10), R_(3, 10), R_(2, 10)], [R_(2, 10), R_(3, 10), R_(5, 10)])))
_v = [10, 20, 30, 40, 100]
C(D, "A Gini index from raw values",
  "Five firms have sales of 10, 20, 30, 40 and 100 (CHF million). What is the Gini index of these sales, with straight lines between the points of the Lorenz curve?",
  ("0.40", "n:0.40"),
  [("0.60", "n:0.60"), ("0.50", "n:0.50"), ("0.30", "n:0.30"), ("0.20", "n:0.20")],
  "Each firm is 20 % of the firms. Cumulative shares of sales, smallest firm first: 10 ⁄ 200, 30 ⁄ 200, 60 ⁄ 200, 100 ⁄ 200, 200 ⁄ 200.",
  "Lorenz heights: 0.05, 0.15, 0.30, 0.50, 1. Each step is 0.2 wide: 0.2 × [(0 + 0.05) + (0.05 + 0.15) + (0.15 + 0.30) + (0.30 + 0.50) + (0.50 + 1)] = 0.2 × 3.0 = 0.60. Gini = 1 − 0.60 = <b>0.40</b>. 0.50 is the share of the largest firm, which is not the Gini index.",
  nv(gini([R_(1, 5)] * 5, [R_(v, 200) for v in _v])))
C(D, "A Gini index from the equation of the curve",
  "A Lorenz curve has the equation L(x) = 0.3x + 0.7x⁴ for 0 ≤ x ≤ 1. The Gini index is 1 − 2·∫₀¹ L(x) dx. What is it?",
  ("0.42", "n:0.42"),
  [("0.58", "n:0.58"), ("0.29", "n:0.29"), ("0.71", "n:0.71"), ("0.21", "n:0.21")],
  "Integrate L from 0 to 1: the antiderivative is 0.15x² + 0.14x⁵. Then double it and subtract from 1.",
  "∫₀¹ (0.3x + 0.7x⁴) dx = 0.15 + 0.14 = 0.29. Gini = 1 − 2 × 0.29 = <b>0.42</b>. 0.29 is the area under the curve; 0.21 is the area between the curve and the diagonal (0.5 − 0.29), which still has to be doubled.",
  nv(1 - 2 * integrate(R_(3, 10) * x + R_(7, 10) * x ** 4, (x, 0, 1))))
C(D, "A Herfindahl index",
  "Five firms share a market: 45 %, 25 %, 15 %, 10 % and 5 %. What is the Herfindahl index H, with the shares in percent?",
  ("3 000", "n:3000"),
  [("2 650", "n:2650"), ("3 500", "n:3500"), ("2 000", "n:2000"), ("100", "n:100")],
  "H is the sum of the squares of the market shares, written as percentages.",
  "45² + 25² + 15² + 10² + 5² = 2 025 + 625 + 225 + 100 + 25 = <b>3 000</b>. On a scale that ends at 10 000 (one firm alone), this is a concentrated market. 100 is the sum of the shares without squaring.",
  nv(sum(v ** 2 for v in (45, 25, 15, 10, 5))))
C(D, "What a merger does to H",
  "Five firms share a market: 45 %, 25 %, 15 %, 10 % and 5 %, so H = 3 000. The firms with 25 % and 15 % merge and keep all their customers. What is the Herfindahl index after the merger?",
  ("3 750", "n:3750"),
  [("3 000", "n:3000"), ("3 375", "n:3375"), ("4 600", "n:4600"), ("3 400", "n:3400")],
  "The merged firm has 40 %. Replace 25² + 15² by 40² in the sum. Or use (a + b)² = a² + b² + 2ab: H rises by 2ab.",
  "40² = 1 600 replaces 625 + 225 = 850, a rise of 750 = 2 × 25 × 15. New H = 3 000 + 750 = <b>3 750</b>. A merger always raises H, and by more when the two firms are large. 3 375 adds a × b only once.",
  nv(sum(v ** 2 for v in (45, 40, 10, 5))))
_H = 6 * R_(25, 2) ** 2 + 25 ** 2
C(D, "The effective number of firms",
  "Eight firms each hold 12.5 % of a market. Two of them merge. The effective number of firms is 10 000 ⁄ H, with H the Herfindahl index in percent. What is it after the merger?",
  ("6.4", "n:6.4"),
  [("7", "n:7"), ("6", "n:6"), ("8", "n:8"), ("5.6", "n:5.6")],
  "After the merger: six firms at 12.5 % and one at 25 %. Compute H, then 10 000 ⁄ H.",
  "H = 6 × 12.5² + 25² = 937.5 + 625 = 1 562.5. Effective number: 10 000 ⁄ 1 562.5 = <b>6.4</b>. Seven firms are left, but they are no longer equal, so the market is as concentrated as one with 6.4 equal firms. Before the merger H was 1 250 and the effective number was 8.",
  nv(10000 / _H))

# ----------------------------------------------------------------------
# verify every card: the right option equals the recomputed answer,
# and no distractor does
# ----------------------------------------------------------------------
NCARDS = 110
assert len(CARDS) == NCARDS, len(CARDS)
for i, c in enumerate(CARDS, 1):
    R = val(c["right"][1])
    K = c["chk"]
    assert K is not None and isinstance(K, tuple), f"card {i} {c['title']}: no recomputed answer"
    assert same(R, K), f"card {i} {c['title']}: right {R} != recomputed {K}"
    W = [val(w[1]) for w in c["wrong"]]
    assert len(W) == 4, f"card {i}: four distractors"
    for j, w in enumerate(W):
        assert not same(w, R), f"card {i} {c['title']}: distractor {j} equals the answer"
        for k in range(j):
            assert not same(w, W[k]), f"card {i} {c['title']}: distractors {k} and {j} are equal"
assert len({c["title"] for c in CARDS}) == NCARDS, "two cards share a title"

# ----------------------------------------------------------------------
# position plan: 22 each for A–D and for E (none of the above), never
# three alike in a row; fixed seed so a rebuild does not reshuffle
# ----------------------------------------------------------------------
rng = random.Random(2027)
while True:
    plan = [k for k in range(5) for _ in range(NCARDS // 5)]
    rng.shuffle(plan)
    if all(not (plan[i] == plan[i + 1] == plan[i + 2]) for i in range(len(plan) - 2)):
        break

out = []
for i, c in enumerate(CARDS):
    slot = plan[i]
    wrong = list(c["wrong"])
    rng.shuffle(wrong)
    if slot == 4:   # the right answer is NOT shown; four distractors fill A–D
        opts = [w[0] for w in wrong]
        sol = c["sol"] + f'<br><span class="note">On this card the right answer, <b>{c["right"][0]}</b>, is not among A to D, so the answer is <b>E · None of the above</b>.</span>'
    else:
        shown = wrong[:3]
        opts = [w[0] for w in shown]
        opts.insert(slot, c["right"][0])
        sol = c["sol"]
    opts.append("None of the above")
    out.append(dict(id=f"f{i + 1:03d}", cat=c["cat"], title=c["title"], stem=c["stem"],
                    opts=opts, ans=slot, hint=c["hint"], sol=sol))

counts = [plan.count(k) for k in range(5)]
cats = {}
for c in out:
    cats[c["cat"]] = cats.get(c["cat"], 0) + 1

# ----------------------------------------------------------------------
# the page: the midterm deck's template with its wording and keys replaced
# ----------------------------------------------------------------------
tpl = open(os.path.join(HERE, "exam_cards.tpl.html"), encoding="utf-8").read()


def rep(old, new, count=1):
    global tpl
    assert tpl.count(old) == count, (old[:60], tpl.count(old))
    tpl = tpl.replace(old, new)


def rex(pattern, new):
    global tpl
    tpl, k = re.subn(pattern, lambda m: new, tpl, flags=re.S)
    assert k == 1, (pattern, k)


rep("<title>Fall Midterm Exam Cards · Quantitative Methods I · HEG</title>", "<title>Fall Semester Exam Cards · Quantitative Methods I · HEG</title>")
rex(r'<meta name="description" content="[^"]*">',
    '<meta name="description" content="Preparation for the fall semester exam of Quantitative Methods I: {{N}} multiple-choice cards on Weeks 1 to 14, from functions and derivatives to integration, descriptive statistics, contingency tables and concentration.">')
rep("never edit exam-cards.html by hand.", "never edit exam-cards-final.html by hand\n   (it is written by _build/exam_cards_final.py).")
rep("🃏 QUANTITATIVE METHODS I · FALL MIDTERM EXAM CARDS", "🃏 QUANTITATIVE METHODS I · FALL SEMESTER EXAM CARDS")
rep('<div class="eyebrow">FALL MIDTERM EXAM CARDS</div>', '<div class="eyebrow">FALL SEMESTER EXAM CARDS</div>')
rep("<h1>{{N}} cards, in the format of the paper</h1>", "<h1>{{N}} cards on the whole fall semester</h1>")
rex(r"<p>Each card is one multiple-choice question.*?</p>",
    '<p>These cards prepare the fall semester exam. They cover Weeks 1 to 14: functions and inverses, exponentials and logarithms, turning a text into equations, derivatives, marginal analysis, linear approximation and sensitivity, Newton\'s method, elasticity, optimisation, integration, consumers\' and producers\' surplus, data and sampling, frequency tables, numerical measures, contingency tables with K² and Cramér\'s V, and the Lorenz curve with the Gini and Herfindahl indices. They are harder than the midterm cards: most of them need two or three steps. Each card has five options and <b>E is always "None of the above"</b>; on one card in five, E is the right answer. Practise card by card, or take a <b>random test</b>: it gives you one point per card answered right at the first click, and keeps your five best tests next to the five best of the class (without names).</p>')
rex(r'<div class="examnote">.*?</div>',
    '<div class="examnote">📝 The exam lasts <b>120 minutes</b>. It is a written exam with open questions, where you must justify each answer. You may bring a personal summary of two sheets and an authorised calculator. Work each card on paper in the same way: write every step, then click an option. The cards are multiple choice only so that this page can mark them. Every answer here was recomputed in Python.</div>')
rex(r'<div class="lock" id="lock" style="display:none">.*?</p></div>',
    '<div class="lock" id="lock" style="display:none"><div class="big">🔒</div><h2>These exam cards are not open yet</h2><p>Your instructor opens them from the course dashboard. Until then, redo the weekly homework and the Fall Midterm Exam Cards.</p></div>')
rep('href="exam-cards.pdf"', 'href="exam-cards-final.pdf"')
rex(r'<div class="foot">.*?</div>',
    '<div class="foot">\n    <a href="index.html">← Course page</a><a href="exam-cards.html">Fall Midterm Exam Cards</a><a href="week14.html">Week 14</a>\n  </div>')
rep("EXAM CARD DECK · Quantitative Methods I (midterm, Fall W9).", "EXAM CARD DECK · Quantitative Methods I (fall semester exam, Weeks 1–14).")
rep("CARDS is written by _build/exam_cards.py,", "CARDS is written by _build/exam_cards_final.py,")
rep("None of these is a question from a midterm paper", "None of these is a question from an exam paper")
rep("module 'exam')", "module 'examf')")
rep("_examcards", "_examfcards", 2)
rep("' cards · midterm'", "' cards · fall semester'")
tpl, k1 = re.subn(r"examruns", "examfruns", tpl)
tpl, k2_ = re.subn(r"_exambest", "_exambestf", tpl)
assert k1 >= 4 and k2_ >= 4, (k1, k2_)
tpl, k3 = re.subn(r"_release/exam/_all", "_release/examf/_all", tpl)
assert k3 == 2, k3
rep("Solutions → “exam”", "Solutions → “examf”", 2)
rep('"exam"; the module is in courses.json', '"examf"; the module is in courses.json')
rep("module:'exam',title:'Fall Midterm Exam Cards'", "module:'examf',title:'Fall Semester Exam Cards'")
assert "midterm" not in re.sub(r"Fall Midterm Exam Cards|harder than the midterm cards", "", tpl).lower(), "midterm wording left in the page"

html = tpl.replace("/*CARDS*/[]", json.dumps(out, ensure_ascii=False, indent=0)).replace("{{N}}", str(len(out)))
open(OUT, "w", encoding="utf-8").write(html)

# ----------------------------------------------------------------------
# exam-cards-final.pdf: every card with its hint, answer and worked
# solution, printed by headless Chrome from a page built here
# ----------------------------------------------------------------------
import subprocess, tempfile
LET = "ABCDE"
rows, last = [], None
for n, c in enumerate(out, 1):
    if c["cat"] != last:
        last = c["cat"]
        rows.append(f'<h2 class="cat">{last} <span>· {cats[last]} cards</span></h2>')
    opts = "".join(f'<li><b>{LET[i]}.</b> {o}</li>' for i, o in enumerate(c["opts"]))
    rows.append(f"""<section class="q"><div class="qh"><span class="no">{n}</span><span class="t">{c['title']}</span></div>
<div class="stem">{c['stem']}</div><ol class="op">{opts}</ol>
<div class="hint"><b>Hint.</b> {c['hint']}</div>
<div class="sol"><b>Answer: {LET[c['ans']]}.</b> {c['sol']}</div></section>""")
logo = "file://" + os.path.normpath(os.path.join(HERE, "..", "logo_heg-ge.svg"))
doc = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>QM I · Fall Semester Exam Cards</title><style>
@page{{size:A4;margin:16mm 15mm 16mm;@bottom-center{{content:"Quantitative Methods I · Fall Semester Exam Cards · page " counter(page);font:8pt Helvetica,Arial,sans-serif;color:#6B7680;}}}}
body{{font:10pt/1.5 "Helvetica Neue",Helvetica,Arial,sans-serif;color:#24272A;margin:0;}}
.cover{{border-bottom:2px solid #CC0000;padding-bottom:10px;margin-bottom:14px;}}
.cover img{{height:26px;}} .cover h1{{font-size:20pt;color:#002C46;margin:8px 0 4px;}} .cover p{{margin:3px 0;color:#3C4650;}}
h2.cat{{font-size:13pt;color:#CC0000;border-bottom:1px solid #DADFE2;padding-bottom:3px;margin:16px 0 8px;break-after:avoid;}}
h2.cat span{{color:#6B7680;font-weight:normal;font-size:10pt;}}
.q{{break-inside:avoid;border:1px solid #DADFE2;border-radius:8px;padding:8px 11px;margin:0 0 8px;}}
.qh{{display:flex;gap:8px;align-items:baseline;}} .no{{font-weight:800;color:#fff;background:#002C46;border-radius:4px;padding:0 6px;font-size:9pt;}}
.t{{font-weight:800;color:#002C46;}} .stem{{margin:4px 0;}}
.op{{list-style:none;padding:0;margin:3px 0 6px;display:grid;grid-template-columns:1fr 1fr;column-gap:18px;}} .op li{{margin:1px 0;}} .op b{{color:#002C46;}}
.hint{{background:#F1F3F5;border-radius:6px;padding:4px 8px;margin:4px 0;color:#3C4650;font-size:9.5pt;}}
.sol{{background:#F3F0FB;border-radius:6px;padding:4px 8px;color:#3D2A8A;font-size:9.5pt;}}
.note{{display:block;margin-top:4px;padding-left:8px;border-left:2px solid rgba(204,0,0,.35);color:#3C4650;}}
.fr{{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.9em;line-height:1.1;margin:0 2px;}}
.fr>span:first-child{{border-bottom:1px solid currentColor;padding:0 2px 1px;}} .fr>span:last-child{{padding:1px 2px 0;}}
.ov{{border-top:1px solid currentColor;padding:0 1px;}} sup{{font-size:.72em;line-height:0;}}
</style></head><body>
<div class="cover"><img src="{logo}" alt="HEG Genève"><h1>Quantitative Methods I · Fall Semester Exam Cards · {len(out)} cards</h1>
<p>Practice for the fall semester exam, on Weeks 1 to 14. Each card has five options; <b>E is always "None of the above"</b> and is the right answer on {counts[4]} cards.</p>
<p>Each card is followed by its hint and its worked solution. Cover them, work the card on paper with your calculator, then check. Every answer was recomputed in Python.</p></div>
{''.join(rows)}</body></html>"""
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
with tempfile.TemporaryDirectory() as tmp:
    src = os.path.join(tmp, "cards.html")
    open(src, "w", encoding="utf-8").write(doc)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files",
                    f"--print-to-pdf={PDF}", "file://" + src], check=True, capture_output=True)
print(f"exam-cards-final.pdf written ({os.path.getsize(PDF) // 1024} KB)")
print(f"{len(out)} cards verified · answer positions A–E {counts} · {len(cats)} categories")
for k, v in cats.items():
    print(f"  {v:3d}  {k}")
