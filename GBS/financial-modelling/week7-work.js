/* Session 6 and its individual homework share one progress module. */
window.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const v = window.MeridiaValuation;
  const stats = window.StatsTrack;
  const steps = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];
  const $ = id => document.getElementById(id);
  const value = id => $(id).value.trim();
  const euro = n => '€' + v.fixed(n);
  const pct = n => v.fixed(n) + '%';
  const number = string => {
    const clean = string.trim().replace(',', '.');
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean) ? Number(clean) : NaN;
  };
  let done;
  try { done = JSON.parse(localStorage.getItem('finmod_done_w7') || '{}') || {}; }
  catch { done = {}; }

  function paintProgress() {
    let count = 0;
    steps.forEach(id => {
      if (!done[id]) return;
      count++;
      $(id)?.classList.add('done');
    });
    const percent = Math.round(count / steps.length * 100) + '%';
    $('spLbl').textContent = count + ' / ' + steps.length;
    $('spFill').style.width = percent;
    $('spPct').textContent = percent;
  }

  function complete(id, message) {
    done[id] = true;
    if (stats) stats.complete(id);
    try { localStorage.setItem('finmod_done_w7', JSON.stringify(done)); } catch {}
    $('note-' + id).textContent = message;
    paintProgress();
  }

  function htmlTable(head, rows) {
    const row = cells => cells.map(t => '<td>' + t + '</td>').join('');
    return '<table><thead><tr>' + head.map(t => '<th scope="col">' + t + '</th>').join('') +
      '</tr></thead><tbody>' + rows.map(cells => '<tr><th scope="row">' + cells[0] +
        '</th>' + row(cells.slice(1)) + '</tr>').join('') + '</tbody></table>';
  }

  function fillQuestions(host, questions) {
    const rows = questions.map(([prompt], i) => {
      const row = document.createElement('div');
      row.className = 'chkrow';
      const label = document.createElement('label');
      const input = document.createElement('input');
      const feedback = document.createElement('span');
      input.id = host.id + '-' + i;
      label.htmlFor = input.id;
      label.textContent = (questions.length === 1 ? '' : (i + 1) + '. ') + prompt;
      input.inputMode = 'decimal';
      input.autocomplete = 'off';
      input.dataset.work = 'w7_' + input.id;
      input.dataset.worklabel = 'W7 · ' + prompt;
      feedback.className = 'r';
      feedback.setAttribute('aria-live', 'polite');
      row.append(label, input, feedback);
      host.append(row);
      return {row, input, feedback, expected: questions[i][1]};
    });
    return function check() {
      let correct = 0, attempted = 0;
      rows.forEach(({row, input, feedback, expected}) => {
        const answer = number(input.value);
        const ok = Math.abs(answer - expected) <= 0.011;
        if (input.value.trim()) attempted++;
        if (ok) correct++;
        row.classList.toggle('ok', ok);
        row.classList.toggle('no', !ok);
        feedback.textContent = ok ? 'Correct' : input.value.trim() ? 'Check the inputs' : 'Enter a number';
      });
      return {correct, attempted, total: rows.length};
    };
  }

  function practice(id, questions) {
    const host = $(id);
    const check = fillQuestions(host, questions);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn small ghost';
    button.textContent = 'Check these calculations';
    button.addEventListener('click', check);
    host.append(button);
    return check;
  }

  function oneWay() {
    const g = number(value('one-growth'));
    const model = v.at(v.wacc, g);
    $('one-result').textContent = model
      ? 'At ' + pct(v.wacc) + ' WACC and ' + pct(g) + ' growth, Meridia is worth ' + euro(model.price) + ' per share.'
      : 'Enter a growth rate below the 7.59% WACC. A perpetuity needs growth below its discount rate.';
  }

  function grid() {
    const centerW = number(value('grid-wacc'));
    const centerG = number(value('grid-growth'));
    const host = $('grid');
    if (!Number.isFinite(centerW) || !Number.isFinite(centerG)) {
      host.replaceChildren();
      $('grid-result').textContent = 'Enter a number in each of the two input boxes.';
      return;
    }

    const offsets = [-1, -0.5, 0, 0.5, 1];
    const rates = offsets.map(offset => centerW + offset);
    const growth = offsets.map(offset => centerG + offset);
    const cells = rates.map(w => growth.map(g => v.at(w, g)));
    host.innerHTML = htmlTable(['WACC / growth', ...growth.map(pct)], rates.map((w, row) => [
      pct(w),
      ...growth.map((g, col) => cells[row][col]
        ? '<button type="button" aria-pressed="false" aria-label="WACC ' + pct(w) + ', growth ' + pct(g) +
          ', ' + euro(cells[row][col].price) + ' per share" data-row="' + row + '" data-col="' + col + '">' +
          euro(cells[row][col].price) + '</button>'
        : '—')
    ]));
    const buttons = [...host.querySelectorAll('button')];
    function inspect(button) {
      const row = Number(button.dataset.row), col = Number(button.dataset.col);
      const result = cells[row][col];
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      $('grid-result').textContent = 'At ' + pct(rates[row]) + ' WACC and ' + pct(growth[col]) + ' growth, the forecast cash flows are worth ' +
        euro(result.pv) + ' million today and the terminal value is worth ' + euro(result.pvTerminal) +
        ' million today. That gives ' + euro(result.price) + ' per share after net debt.';
    }
    buttons.forEach(button => button.addEventListener('click', () => inspect(button)));
    const middle = host.querySelector('[data-row="2"][data-col="2"]');
    if (middle) inspect(middle);
    else $('grid-result').textContent = 'The middle pair needs WACC above growth. You can still inspect any valid cell. A dash marks a pair the model cannot value.';
  }

  function scenario() {
    const selected = value('scenario');
    const c = v.cases[selected];
    $('scenario-table').innerHTML = htmlTable(['Operating input', c.label], [
      ['Annual volume growth', pct(c.volume)], ['Annual price growth', pct(c.price)],
      ['EBITDA as a share of sales', pct(c.margin)], ['Days customers take to pay', String(c.days)],
      ['Investment as a share of sales', pct(c.capex)]
    ]) + htmlTable(['Forecast (€ million)', 'FY2026', 'FY2027', 'FY2028', 'FY2029', 'FY2030'], [
      ['FCFF', ...c.cash.map(n => v.fixed(n))], ['EBITDA', ...c.ebitda.map(n => v.fixed(n))]
    ]);
    $('scenario-result').textContent = c.label + ' at 7.59% WACC and 2.00% growth: ' +
      euro(v.at(v.wacc, v.growth, selected).price) + ' per share.';
  }

  function peers(show) {
    const header = ['Company', 'Currency', 'Market equity', 'Net debt', 'FY2025 EBITDA'];
    if (show) header.push('EV / EBITDA', 'Meridia (€ per share)');
    $('peer-table').innerHTML = htmlTable(header, v.market.map(p => {
      const row = [p.name, p.unit, v.fixed(p.equity), v.fixed(p.netDebt), v.fixed(p.earnings)];
      if (show) row.push(v.fixed(v.multiple(p)) + '×', euro(v.spot(v.multiple(p))));
      return row;
    }));
    $('toggle-peers').setAttribute('aria-expanded', String(show));
    $('toggle-peers').textContent = show ? 'Hide the ratios and Meridia values' : 'Show the ratios and Meridia values';
  }

  function numericChecklist(questions, host, note) {
    const check = fillQuestions($(host), questions);
    return function () {
      const result = check();
      $(note).textContent = result.correct + ' of ' + result.total + ' calculations are correct.';
      return result;
    };
  }

  function lesson() {
    $('one-growth').addEventListener('input', oneWay);
    oneWay();
    ['grid-wacc', 'grid-growth'].forEach(id => $(id).addEventListener('input', grid));
    $('reset-grid').addEventListener('click', () => {
      $('grid-wacc').value = v.wacc;
      $('grid-growth').value = v.growth;
      grid();
    });
    grid();
    $('scenario').addEventListener('change', scenario);
    scenario();
    $('toggle-peers').addEventListener('click', event => peers(event.currentTarget.getAttribute('aria-expanded') !== 'true'));
    peers(false);
    const ranges = v.ranges();
    v.rangeChart($('football'), ranges);
    $('range-table').innerHTML = htmlTable(['Method (€ per share)', 'Low', 'Reference', 'High'],
      ranges.map(r => [r.label, euro(r.low), euro(r.mid), euro(r.high)]));

    const practiceChecks = {
      s1: practice('check-one', [
        ['Read the price per share (€) at 3.00% growth and 7.59% WACC.', v.at(7.59, 3).price],
        ['Read the price per share (€) at 1.00% growth and 7.59% WACC.', v.at(7.59, 1).price],
        ['Read the price per share (€) with growth back at 2.00%.', v.at().price]
      ]),
      s2: practice('check-grid', [
        ['Reset the grid. Read the price per share (€) at WACC 8.59% and growth 1.00%.', v.at(8.59, 1).price],
        ['Read the price per share (€) at WACC 6.59% and growth 3.00%.', v.at(6.59, 3).price],
        ['Read the price per share (€) at WACC 8.09% and growth 2.00%.', v.at(8.09, 2).price]
      ]),
      s3: practice('check-scenario', [
        ['Read the expansion case’s FY2030 FCFF (€ million).', v.cases.expansion.cash[4]],
        ['Read the lender case’s FY2026 FCFF (€ million).', v.cases.lender.cash[0]],
        ['Read the base case’s FY2026 FCFF (€ million).', v.cases.base.cash[0]]
      ]),
      s4: practice('check-peer', [
        ['Compute Kuehne+Nagel’s EV / EBITDA multiple (×).', v.multiple(v.market[1])],
        ['Compute DSV’s EV / EBITDA multiple (×).', v.multiple(v.market[2])],
        ['Read Meridia’s implied price per share (€) when you use DHL Group’s multiple.', v.spot(v.multiple(v.market[0]))]
      ]),
      s5: practice('check-range', [
        ['Read the upper end (€ per share) of the DCF range using exit multiples.', v.exit(10)],
        ['Read the lower end (€ per share) of the range using operating scenarios.', v.at(7.59, 2, 'lender').price],
        ['Read the middle peer’s implied value (€ per share).', v.spot(v.multiple(v.market[1]))]
      ])
    };

    const checkpoint = [
      ['Use the base inputs. What is the present value of the five forecast cash flows (€ million)?', v.at().pv],
      ['At base WACC and growth, what is Meridia’s value per share (€)?', v.at().price],
      ['At WACC 8.59% and growth 2.00%, what is the price per share (€)?', v.at(8.59, 2).price],
      ['At WACC 6.59% and growth 3.00%, what is the price per share (€)?', v.at(6.59, 3).price],
      ['At the base rates, what is the lender case price per share (€)?', v.at(7.59, 2, 'lender').price],
      ['What is the expansion case EBITDA in FY2030 (€ million)?', v.cases.expansion.ebitda[4]],
      ['Using DHL Group’s unrounded data, what is its EV / EBITDA multiple (×)?', v.multiple(v.market[0])],
      ['A ferry operator expects €4 million of cash next year, then 2% annual growth. At 10% WACC, what is the value of that stream (€ million)?', 4 / (0.10 - 0.02)],
      ['A packaging company has €84 million of enterprise value and €12 million in annual EBITDA. What multiple does that imply (×)?', 84 / 12],
      ['A repair chain has enterprise value of €120 million, net debt of €30 million and 15 million shares. What is its price per share (€)?', v.price(120, 30, 15)]
    ];
    const check = numericChecklist(checkpoint, 'checkpoint', 'note-s6');
    const written = {s1: 'prediction', s2: 'corner', s5: 'judgement'};
    document.querySelectorAll('[data-complete]').forEach(button => button.addEventListener('click', () => {
      const step = button.dataset.complete;
      const note = $('note-' + step);
      if (step === 's6') {
        const result = check();
        if (result.attempted < result.total) {
          note.textContent += ' Enter an answer for every question to complete the checkpoint.';
          return;
        }
        if (stats?.identified()) stats.setScore(result.correct, result.total);
        complete('s6', note.textContent + ' The checkpoint is logged. You can revise your answers.');
        return;
      }
      if (written[step] && !value(written[step])) {
        note.textContent = 'Write your answer in this step first.';
        $(written[step]).focus();
        return;
      }
      const practiceResult = practiceChecks[step]();
      if (practiceResult.attempted < practiceResult.total) {
        note.textContent = 'Try all three calculations in this step first.';
        return;
      }
      complete(step, 'Your work in this step is saved.');
      const next = 's' + (Number(step.slice(1)) + 1);
      $(next)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }));
  }

  function homework() {
    const questions = [
      ['Meridia uses 7.59% WACC and 1.50% growth. What is the base-forecast price per share (€)?', v.at(7.59, 1.5).price],
      ['Switch to Meridia’s expansion forecast at 7.59% WACC and 2.00% growth. What is the price per share (€)?', v.at(7.59, 2, 'expansion').price],
      ['Use an 8× terminal multiple on Meridia’s base FY2030 EBITDA and 7.59% WACC. What is the price per share (€)?', v.exit(8)],
      ['A clinic expects €2.4 million of cash next year and 2% annual growth afterwards. At 8% WACC, what is the value of that cash flow stream (€ million)?', 2.4 / (0.08 - 0.02)],
      ['A solar installer has €95 million of equity value, €25 million of net debt and €15 million of annual EBITDA. What is its EV / EBITDA multiple (×)?', (95 + 25) / 15],
      ['A food distributor has €9 million of EBITDA, €12 million of net debt and 10 million shares. An 8× multiple implies what price per share (€)?', v.price(8 * 9, 12, 10)]
    ];
    const check = numericChecklist(questions, 'homework-checks', 'homework-result');
    $('check-homework').addEventListener('click', check);
    $('hand-in').addEventListener('click', () => {
      const note = $('note-s7');
      const result = check();
      if (result.attempted < result.total) {
        note.textContent = 'Try all six calculations before you hand in your recommendation.';
        return;
      }
      const [price, low, high] = ['defended', 'low', 'high'].map(id => number(value(id)));
      if (![price, low, high].every(Number.isFinite) || low < 0 || low > price || price > high || low === high) {
        note.textContent = 'Enter a price per share and a low and high range that contains it.';
        return;
      }
      if (!value('reason') || !value('evidence')) {
        note.textContent = 'Write your reason and the evidence that would change your recommendation.';
        return;
      }
      const student = window.CourseLogin?.current();
      if (!student) {
        note.textContent = 'Sign in to hand in your recommendation.';
        window.CourseLogin?.open();
        return;
      }
      const memo = [
        'Valuation recommendation by ' + student.name,
        'Meridia, 31 December 2025: ' + euro(price) + ' per share. Range ' + euro(low) + ' to ' + euro(high) + '.',
        'Evidence for my recommendation: ' + value('reason'),
        'What would change my view: ' + value('evidence'),
        'Calculations: ' + result.correct + ' of ' + result.total,
        'Handed in: ' + new Date().toLocaleString('en-GB', {timeZone: 'Europe/Zurich'})
      ].join('\n');
      $('memo').value = memo;
      $('memo').dispatchEvent(new Event('input', {bubbles: true}));
      complete('s7', 'Recommendation saved for ' + student.name + '. You can make changes and hand it in again.');
    });
  }

  if ($('checkpoint')) lesson();
  else homework();
  stats?.init({module: 'w7', title: 'Session 6 · Test Meridia’s valuation and defend a price', total: steps.length});
  if ($('memo')?.value) $('note-s7').textContent = 'You have a saved recommendation. Hand it in again if you make changes.';
  paintProgress();

  function paintName() {
    const student = window.CourseLogin?.current();
    if (!student) return;
    $('tbWho').textContent = student.name;
    $('tbWho').classList.add('on');
    $('whoami').textContent = 'Signed in as ' + student.name + '.';
  }
  paintName();
  window.addEventListener('statstrack:named', paintName);
});
