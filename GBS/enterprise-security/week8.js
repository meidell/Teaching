(() => {
  'use strict';

  const steps = ['s1', 's2', 's3', 's4', 's5', 's6'];
  const storage = 'escwa_';
  const title = 'Session 8 · The tabletop: 72 hours';
  const $ = id => document.getElementById(id);
  const read = key => localStorage.getItem(storage + key);
  const write = (key, value) => localStorage.setItem(storage + key, value);
  const quiz = [
    {
      q: 'When should Arvane write the tripwire for opening its response?',
      opts: ['After the reporter calls', 'Before the exercise, with the first action and who decides', 'When the full cause is proven'],
      a: 1, why: 'An agreed trigger lets people act when the condition is met. They know who decides and whom to tell.'
    },
    {
      q: 'The director is on the call and the team proposes three different approaches. Who chooses the approach?',
      opts: ['The scribe', 'The person who first noticed the problem', 'The incident director'],
      a: 2, why: 'The director hears the advice, makes one decision and owns the response.'
    },
    {
      q: 'Arvane has verified that its systems are unavailable. A message claims customer data were taken. What belongs in the record?',
      opts: ['A confirmed outage and a separate, unverified claim about the data', 'A confirmed theft of customer data', 'A confirmed outage and a finding that all data are safe'],
      a: 0, why: 'The outage, the message and the claim have different evidence. Record the source and status of each.'
    },
    {
      q: 'A new director has to take over. Which entry allows the new director to act?',
      opts: ['“IT will handle it.”', '“18:10: director authorised finance to hold nine payments. CISO told by phone. Finance lead reports at 19:00.”', '“Payments were discussed, and everyone agreed.”'],
      a: 1, why: 'The entry shows who decided, when, what changed, whom they told, and who checks next.'
    },
    {
      q: 'A university loses its enrolment portal. The published emergency number still works. What is a reasonable first update?',
      opts: ['“All student data are safe.”', '“We have fixed the problem and will reopen shortly.”', '“The portal is unavailable. We are taking urgent calls and will update students at 16:00 local time.”'],
      a: 2, why: 'The update states a fact, gives students a way to act and promises a specific next update.'
    },
    {
      q: 'At a food warehouse, two manual teams can each check four orders per shift. Ten urgent orders are waiting. How many need another shift or more capacity?',
      opts: ['Four orders', 'Two orders', 'Six orders'],
      a: 1, why: 'The teams can check eight orders in one shift. Two of the ten need more time or another team.'
    },
    {
      q: 'A rail operator has a readable backup, but today’s signed checks are missing from it. What makes it safer to reopen the affected service?',
      opts: ['Have the responsible team reconcile the missing checks, test the service and get a named person’s approval', 'Reopen as soon as the backup opens', 'Have the communications team announce that the service has reopened'],
      a: 0, why: 'A readable backup proves that it opens. Tests, matched records and approval address whether the service is ready.'
    },
    {
      q: 'The team opens the incident log and alerts the bank while IT is still checking the extent of the outage. Which reading of NIST fits?',
      opts: ['Recovery has ended before the team alerts anyone.', 'The team must finish its investigation before it can respond.', 'Detection and response work can overlap.'],
      a: 2, why: 'The team can continue to find and assess evidence while people act to limit the impact.'
    },
    {
      q: 'A clinic reaches every lead except the person who can approve its paper appointments list. Which change can it test?',
      opts: ['Name a deputy and rehearse approval by phone while company email is unavailable.', 'Ask every lead to take more care.', 'Add a paragraph saying the clinic takes readiness seriously.'],
      a: 0, why: 'The change fixes a particular gap. The next rehearsal can check whether the deputy can really act.'
    },
    {
      q: 'The bank still needs to verify four payments. The read-only cargo register is ready. What belongs in the shift handover?',
      opts: ['The entire incident is over.', 'Who may use the register, who owns the four payments and when the next update is due', 'Only the name of the new director'],
      a: 1, why: 'The incoming team needs the current limits, open work, its owner and the next check.'
    }
  ];

  window.COURSE_QUIZ = quiz;

  const rounds = ESCWA_ROUNDS.map((round, index) => {
    const { hour, time, title, facts, task, step } = round;
    const card = document.createElement('article');
    const prefix = 'w8_h' + hour;
    const labels = [
      'Write what you know, who reported it and what you still need to verify',
      'Write what the director decided, who acts and by when',
      'Write whom you told, at what time, by which channel and when you will check again'
    ];
    card.innerHTML = `
      <button class="btn ghost open-round" type="button">Open the hour ${hour} update</button>
      <p class="savenote round-lock"></p>
      <div class="round-body" hidden>
        <div class="event">
          <p class="sim-clock">Hour ${hour} of the exercise · ${time}</p>
          <h3 tabindex="-1">${title}</h3>
          <p>${facts}</p>
          <p><strong>${task}</strong></p>
        </div>
        <form>
          <fieldset>
            ${labels.map((label, i) => `
              <div class="cap">
                <label for="${prefix}_${i}">${label}</label>
                <textarea id="${prefix}_${i}" required data-work="${prefix}_${i}" data-worklabel="S8 · H+${hour} · ${['Facts and open questions', 'Decision and owner', 'Notifications and next check'][i]}"></textarea>
              </div>`).join('')}
            ${hour === 24 ? `
              <div class="cap">
                <label for="press">Write your two sentences for the reporter</label>
                <textarea id="press" required data-work="w8_statement" data-worklabel="S8 · First public statement"></textarea>
              </div>` : ''}
            <button class="btn">Save and lock this decision</button>
          </fieldset>
          <input type="hidden" data-work="${prefix}_saved" data-worklabel="S8 · H+${hour} · Saved at">
        </form>
        <p class="savenote round-status" role="status"></p>
      </div>`;

    const button = card.querySelector('.open-round');
    const body = card.querySelector('.round-body');
    const note = card.querySelector('.round-lock');
    const status = card.querySelector('.round-status');
    status.tabIndex = -1;
    const form = card.querySelector('form');
    const fields = form.querySelector('fieldset');
    const stamp = form.querySelector('input[type=hidden]');
    const reveal = focus => {
      body.hidden = false;
      button.hidden = true;
      note.hidden = true;
      if (hour === 24) $('capacity').hidden = false;
      if (focus) card.querySelector('h3').focus();
    };

    button.addEventListener('click', () => {
      write(prefix + '_opened', '1');
      reveal(true);
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (stamp.value || !nonBlank(form)) return;
      stamp.value = new Date().toISOString();
      stamp.dispatchEvent(new Event('input', { bubbles: true }));
      showStage();
      if (rounds.filter(next => next.step === step).every(next => next.saved())) complete(step);
      status.focus({ preventScroll: true });
    });

    $(hour < 24 ? 'firstRounds' : hour === 24 ? 'middleRound' : 'lastRounds').append(card);

    return {
      step,
      saved: () => Boolean(stamp.value),
      render() {
        const unlocked = done.s1 && (index === 0 || rounds[index - 1].saved());
        const saved = Boolean(stamp.value);
        button.disabled = !unlocked;
        note.textContent = unlocked ? '' : index === 0
          ? 'Save your tripwires in step 1 to open the first update.'
          : 'Save the previous decision to open this update.';
        if (saved || (unlocked && read(prefix + '_opened'))) reveal(false);
        fields.disabled = saved;
        fields.querySelector('button').hidden = saved;
        status.textContent = saved ? 'Decision locked. Use this record when your observer scores the round.' : '';
      }
    };
  });

  const track = window.StatsTrack;
  track.init({ module: 'w8', title, total: steps.length });

  const practice = ESCWA_NIST_PRACTICE;
  const firstCheck = $('nistCheck');
  const firstChoices = $('nistChoices');
  $('nistSituation').textContent = practice.situation;
  $('nistEvidence').textContent = practice.update;
  $('nistTask').textContent = practice.task;
  practice.checks.forEach(check => {
    const label = document.createElement('label');
    label.className = 'choice';
    const option = document.createElement('input');
    option.type = 'radio';
    option.name = 'nist-check';
    option.value = check;
    option.required = true;
    option.checked = check === firstCheck.value;
    label.append(option, ' ' + check);
    firstChoices.append(label);
  });
  function revealNistUpdate() {
    firstChoices.disabled = true;
    $('nistLock').disabled = true;
    $('nistLock').textContent = 'First call recorded';
    $('nistUpdate').hidden = false;
  }
  $('nistForm').addEventListener('submit', event => {
    event.preventDefault();
    const choice = firstChoices.querySelector('input:checked');
    if (!choice || firstChoices.disabled) return;
    firstCheck.value = choice.value;
    firstCheck.dispatchEvent(new Event('input', { bubbles: true }));
    revealNistUpdate();
    $('nistUpdateTitle').focus();
  });
  if (practice.checks.includes(firstCheck.value)) revealNistUpdate();

  const done = JSON.parse(read('done_w8') || '{}');
  let instructorSession = false;
  try { instructorSession = Boolean(JSON.parse(localStorage.getItem('jem_fb_session') || 'null')?.rt); } catch {}
  const instructor = localStorage.getItem('jem_view') !== 'student'
    && (instructorSession || localStorage.getItem('jem_instructor') || /(?:^|; )jem_instructor=1/.test(document.cookie));
  const handinTeam = $('handinTeam');
  const handinBtn = $('handinBtn');
  const handinStatus = $('handinStatus');
  handinTeam.value = read('team') || '';
  $('teamHandin').hidden = Boolean(instructor);
  $('teamBoardLink').hidden = !instructor;
  if (instructor) $('nistPractice').dataset.board = 'Which check did you make first?|w8_nist_check;What happened to each truck?|w8_nist_decision';
  const progress = () => {
    const count = steps.filter(id => done[id]).length;
    $('spLbl').textContent = count + ' of ' + steps.length + ' steps complete';
    $('spFill').style.width = count / steps.length * 100 + '%';
    steps.forEach(id => $(id).classList.toggle('done', Boolean(done[id])));
  };

  function complete(id) {
    done[id] = true;
    track.complete(id);
    progress();
  }

  function nonBlank(form) {
    const fields = [...form.querySelectorAll('textarea[required]')];
    return fields.every(field => {
      const valid = Boolean(field.value.trim());
      if (!valid) {
        field.setCustomValidity('Write your answer before saving.');
        field.reportValidity();
      }
      return valid;
    });
  }

  function showStage() {
    rounds.forEach(round => round.render());
    const finished = rounds.every(round => round.saved());
    $('reviewBtn').disabled = !finished;
    $('reviewStatus').textContent = done.s5 ? 'Your review is saved.' : finished
      ? 'Use your decision records to complete the review.'
      : 'Save your decisions in all five rounds to finish the review.';
    handinBtn.disabled = handinTeam.disabled || !(finished && done.s5);
    if (done.s5 && handinStatus.textContent === 'Save the review to open the hand-in.') {
      handinStatus.textContent = 'Choose your team to hand in the report.';
    }
  }

  document.querySelectorAll('textarea[required]').forEach(field => {
    field.addEventListener('input', () => field.setCustomValidity(''));
  });
  $('setup').addEventListener('submit', event => {
    event.preventDefault();
    if (!nonBlank(event.currentTarget)) return;
    complete('s1');
    lockRules();
    showStage();
    $('s2').scrollIntoView({ block: 'start' });
    $('firstRounds').querySelector('button').focus({ preventScroll: true });
  });
  function lockRules() {
    if (!done.s1) return;
    $('rules').readOnly = true;
    const start = $('setup').querySelector('button');
    start.textContent = 'Tripwires saved';
    start.disabled = true;
  }
  $('review').addEventListener('submit', event => {
    event.preventDefault();
    if (!rounds.every(round => round.saved()) || !nonBlank(event.currentTarget)) return;
    complete('s5');
    showStage();
  });

  $('handin').addEventListener('submit', async event => {
    event.preventDefault();
    if (instructor || handinBtn.disabled || !rounds.every(round => round.saved()) || !nonBlank($('review'))) return;
    const sid = track.sid();
    if (!sid || sid === '_jem') {
      handinStatus.textContent = 'Sign in as the team’s scribe, then submit the report.';
      if (!sid) CourseLogin.open();
      return;
    }
    const team = handinTeam.value;
    if (!/^[A-F]$/.test(team)) return;
    const record = {
      v: $('change').value.trim(), label: 'S8 · Team ' + team + ' hand-in', mod: 'w8', ts: { '.sv': 'timestamp' },
      report: {
        team, rules: $('rules').value.trim(), observer: $('scorecardNotes').value.trim(),
        prediction: $('predictionReview').value.trim(), statement: $('press').value.trim(),
        rounds: ESCWA_ROUNDS.map(({ hour }) => Array.from({ length: 3 }, (_, i) => $('w8_h' + hour + '_' + i).value.trim()))
      }
    };
    handinBtn.disabled = true;
    handinTeam.disabled = true;
    handinStatus.textContent = 'Sending the report…';
    try {
      const response = await fetch(CourseConfig.DB + '/escwa/' + encodeURIComponent(sid) + '/work/w8_handin.json', {
        method: 'PUT', body: JSON.stringify(record), signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error('Hand-in failed');
      handinStatus.textContent = 'Team ' + team + ' handed in its report. You can send it again if you update the review.';
    } catch {
      handinStatus.textContent = 'The report could not be confirmed. Your answers are still on this device. Try again.';
    } finally {
      handinTeam.disabled = false;
      handinBtn.disabled = false;
    }
  });

  const prediction = {
    info: 'Information: knowing what is actually happening',
    ppl: 'People: someone with the authority to decide',
    cash: 'Money: the ability to make and receive payments',
    trust: 'Trust: customers, banks and the press still believing Arvane'
  };
  $('prediction').textContent = (read('w7_nx_sealed') === '1' && prediction[read('w7_nx')])
    || 'If you sealed a prediction on another device, open Session 7 there or write your prediction before opening the first update.';
  const oldRules = ['act', 'tell', 'owner'].map(key => read('work_w2_' + key)).filter(Boolean);
  if (oldRules.length) {
    $('previousRules').hidden = false;
    $('oldRules').textContent = oldRules.join('\n\n');
  }

  $('projection').hidden = !instructor;
  $('reflectionsLink').hidden = !instructor;

  const teams = $('teamCount');
  function showCapacity() {
    const checked = Math.min(6, Number(teams.value) * 4);
    $('capacityResult').textContent = `${teams.value} trained teams can check ${checked} of 6 movements this shift. ${6 - checked} must wait.`;
  }
  teams.addEventListener('input', showCapacity);
  showCapacity();

  const picks = quiz.map((_, index) => {
    const saved = read('q' + index + '_w8');
    return saved ? Number(saved.split(':')[1]) : null;
  });
  quiz.forEach((question, index) => {
    const field = document.createElement('fieldset');
    field.innerHTML = `<legend>${index + 1}. ${question.q}</legend>${question.opts.map((option, pick) =>
      `<label class="choice"><input type="radio" name="q${index}" value="${pick}"> ${option}</label>`).join('')}
      <p class="feedback" role="status" hidden></p>`;
    const inputs = [...field.querySelectorAll('input')];
    const feedback = field.querySelector('.feedback');
    function showAnswer() {
      const selected = picks[index];
      if (selected === null) return;
      inputs[selected].checked = true;
      inputs.forEach(input => { input.disabled = true; });
      feedback.hidden = false;
      feedback.textContent = (selected === question.a ? 'Correct. ' : 'Read the reason. ') + question.why;
    }
    field.addEventListener('change', event => {
      if (picks[index] !== null) return;
      const picked = Number(event.target.value);
      picks[index] = picked;
      track.quizAnswer(index, picked, picked === question.a);
      showAnswer();
      showQuizStatus();
    });
    $('quiz').append(field);
    showAnswer();
  });

  function showQuizStatus() {
    const answered = picks.filter(pick => pick !== null).length;
    const correct = picks.filter((pick, index) => pick === quiz[index].a).length;
    $('quizStatus').textContent = answered !== quiz.length
      ? `You answered ${answered} of ${quiz.length} questions.`
      : `You answered ${correct} of ${quiz.length} questions correctly on the first try.`;
    if (answered === quiz.length && !done.s6) {
      complete('s6');
      track.setScore(correct, quiz.length);
    }
  }
  lockRules();
  showStage();
  showQuizStatus();
  progress();
  CourseProgress.render({ bar: $('cbar'), compact: true });
})();
