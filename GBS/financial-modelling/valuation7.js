/* Session 6 case calculations. Forecast rows come from the Session 5
   operating model. The expansion inputs are stated on the lesson page. */
window.MeridiaValuation = (function () {
  'use strict';

  const cases = {
    lender: {
      label: 'Lender case', volume: 1, price: 2, margin: 14.5, days: 70, capex: 7.5,
      cash: [3.3773522385, 8.6822563069, 8.9306626463, 9.1877206739, 9.4535958526],
      ebitda: [26.9479716, 27.7618003423, 28.6002067127, 29.4639329554, 30.3537437306]
    },
    base: {
      label: 'Base case', volume: 3.5, price: 3.1, margin: 16.1, days: 60, capex: 8,
      cash: [9.1879577714, 10.0900808111, 10.6924679194, 11.3414749971, 12.0397121423],
      ebitda: [30.992843574, 33.0719984852, 35.2906335035, 37.6581056521, 40.1843996698]
    },
    expansion: {
      label: 'Expansion case', volume: 5.5, price: 3.1, margin: 17.4, days: 55, capex: 8.5,
      cash: [12.4233154425, 11.2856649733, 12.1754935356, 13.1516962357, 14.2211542069],
      ebitda: [34.142624868, 37.1371037820, 40.3942134693, 43.9369879616, 47.7904814907]
    }
  };
  const wacc = 7.59;
  const growth = 2;
  const debt = 60;
  const shares = 40;
  const market = [
    {name: 'DHL Group', unit: 'EUR m', equity: (1150 - 30.756761) * 46.73, netDebt: 21516, earnings: 6103 + 4861},
    {name: 'Kuehne+Nagel', unit: 'CHF m', equity: 20679, netDebt: 874 + 614 + 1761 + 708 - 750, earnings: 2151},
    {name: 'DSV', unit: 'DKK m', equity: 382000, netDebt: 86624, earnings: 28244}
  ];
  const fixed = (n, digits = 2) => Number.isFinite(n)
    ? n.toLocaleString('en-GB', {minimumFractionDigits: digits, maximumFractionDigits: digits}) : '—';
  const price = (ev, netDebt = debt, shareCount = shares) => (ev - netDebt) / shareCount;
  const multiple = peer => (peer.equity + peer.netDebt) / peer.earnings;
  const spot = (ratio, ebitda = cases.base.ebitda[0]) => price(ratio * ebitda);

  function dcf(cash, discountPercent, growthPercent) {
    const w = discountPercent / 100;
    const g = growthPercent / 100;
    if (!Number.isFinite(w) || !Number.isFinite(g) || w <= g || w <= -1 || g <= -1) return null;
    const pv = cash.reduce((total, flow, i) => total + flow / (1 + w) ** (i + 1), 0);
    const terminal = cash[cash.length - 1] * (1 + g) / (w - g);
    const pvTerminal = terminal / (1 + w) ** cash.length;
    const ev = pv + pvTerminal;
    return {pv, terminal, pvTerminal, ev, price: price(ev)};
  }

  function exit(ratio) {
    const base = dcf(cases.base.cash, wacc, growth);
    const pvTerminal = ratio * cases.base.ebitda[4] / (1 + wacc / 100) ** 5;
    return price(base.pv + pvTerminal);
  }

  const at = (w = wacc, g = growth, selected = 'base') => dcf(cases[selected].cash, w, g);
  const peerMultiples = market.map(multiple).sort((a, b) => a - b);
  function ranges() {
    return [
      {label: 'DCF with rate and growth changes', low: at(8.59, 1).price, high: at(6.59, 3).price, mid: at().price},
      {label: 'DCF with operating scenarios', low: at(wacc, growth, 'lender').price, high: at(wacc, growth, 'expansion').price, mid: at().price},
      {label: 'DCF with exit multiples from 8× to 10×', low: exit(8), high: exit(10), mid: exit(9.1)},
      {label: 'Listed peers on FY2026 Meridia EBITDA', low: spot(peerMultiples[0]), high: spot(peerMultiples[2]), mid: spot(peerMultiples[1])}
    ];
  }

  /* The HTML table is the text equivalent. Scale all four ranges from zero. */
  function rangeChart(host, rows) {
    const axis = Math.ceil(Math.max(...rows.map(row => row.high)) / 2) * 2;
    const chart = document.createElement('div');
    chart.className = 'valuation-ranges';
    rows.forEach(row => {
      const line = document.createElement('div');
      line.className = 'valuation-range';
      const label = document.createElement('span');
      label.textContent = row.label;
      const track = document.createElement('div');
      track.className = 'valuation-track';
      const bar = document.createElement('span');
      bar.style.left = (row.low / axis * 100) + '%';
      bar.style.width = ((row.high - row.low) / axis * 100) + '%';
      const point = document.createElement('b');
      point.style.left = (row.mid / axis * 100) + '%';
      const amounts = document.createElement('small');
      amounts.textContent = '€' + fixed(row.low) + ' to €' + fixed(row.high) + ' per share';
      track.append(bar, point);
      line.append(label, track, amounts);
      chart.append(line);
    });
    const axisRow = document.createElement('div');
    axisRow.className = 'valuation-axis';
    const scale = document.createElement('div');
    for (const amount of [0, axis / 2, axis]) {
      const tick = document.createElement('span');
      tick.textContent = '€' + fixed(amount, 0);
      scale.append(tick);
    }
    axisRow.append(scale);
    chart.append(axisRow);
    host.replaceChildren(chart);
  }

  return {cases, wacc, growth, debt, shares, market, fixed, price, multiple, spot, dcf, at, exit, ranges, rangeChart};
})();
