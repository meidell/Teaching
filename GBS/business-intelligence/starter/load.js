/* load.js — page 1: reads the five source files and builds the warehouse tables.
   The part to read is ORBITA_LOAD.RULES (the eight choices) and ORBITA_LOAD.run (the load, step by step).
   You change the load by choosing a rule on the page, not by editing this file. */
var ORBITA_LOAD = (function () {
  'use strict';
  var MONTH = '2026-10', FIRST = '2026-10-01';
  var CITIES = [
    { city_key: 1, city: 'Barcelona', country: 'Spain', utc_summer: 2 }, { city_key: 2, city: 'Madrid', country: 'Spain', utc_summer: 2 },
    { city_key: 3, city: 'Lisbon', country: 'Portugal', utc_summer: 1 }, { city_key: 4, city: 'Milan', country: 'Italy', utc_summer: 2 },
    { city_key: 5, city: 'Zürich', country: 'Switzerland', utc_summer: 2 }, { city_key: 6, city: 'London', country: 'United Kingdom', utc_summer: 1 }];
  var NAMES = { barcelona: 'Barcelona', madrid: 'Madrid', lisbon: 'Lisbon', lisboa: 'Lisbon', milan: 'Milan', milano: 'Milan', 'zürich': 'Zürich', zurich: 'Zürich', zuerich: 'Zürich', london: 'London' };
  var OFFSET = {}; CITIES.forEach(function (c) { OFFSET[c.city] = c.utc_summer; });
  var SUMMER_ENDS = Date.UTC(2026, 9, 25, 1, 0);          /* clocks go back on 25 October 2026 at 01:00 UTC */
  var RATE = { EUR: 1, CHF: 1.07, GBP: 1.15 };             /* fixed rates of the case: 1 CHF = 1.07 EUR, 1 GBP = 1.15 EUR */

  /* The eight rules. "raw" is what happens when nobody decides; "good" follows the KPI definition of Session 3. */
  var RULES = [
    { key: 'spelling', system: 'Telematics', title: 'City names are written in several ways',
      why: 'The vehicles write "Milano", "BARCELONA", "Zurich" or " London". A chart by city then shows the same city on several bars.',
      options: [['asis', 'Keep each name as the vehicle wrote it'], ['fix', 'Rewrite every name to one of the six city names']], raw: 'asis', good: 'fix' },
    { key: 'orphans', system: 'Telematics', title: 'Some rides belong to an account that billing does not know',
      why: 'A ride with an unknown subscriber_id cannot be linked to a plan or a status. If it stays, the rides per subscriber are too high.',
      options: [['keep', 'Load these rides like the others'], ['quarantine', 'Set these rides aside in a separate list and do not count them']], raw: 'keep', good: 'quarantine' },
    { key: 'failed', system: 'Telematics', title: 'A failed unlock is stored as a ride of 0.0 km',
      why: 'When a vehicle does not unlock, telematics writes a ride that starts and ends in the same minute with 0.0 km. No check finds it, because every column is filled. It is not a ride.',
      options: [['count', 'Count failed unlocks as rides'], ['flag', 'Count failed unlocks in their own column, not as rides']], raw: 'count', good: 'flag' },
    { key: 'timezone', system: 'Telematics', title: 'Ride times are in UTC, the world clock',
      why: 'Barcelona is 2 hours ahead of UTC in summer. A ride at 00:30 on 1 October in Barcelona is stored as 22:30 on 30 September. With UTC dates, October contains rides dated in September.',
      options: [['utc', 'Use the UTC date'], ['local', 'Convert each time to the local time of the ride\'s city, then take the date']], raw: 'utc', good: 'local' },
    { key: 'paused', system: 'Billing', title: 'Is a paused account a paying account?',
      why: 'The KPI of Session 3 says: paying on the 1st = active + paused. Finance counts active accounts only. The choice changes the number under the line of the churn rate.',
      options: [['notpaying', 'Paying = active only'], ['paying', 'Paying = active + paused (the KPI definition)']], raw: 'notpaying', good: 'paying' },
    { key: 'reversed', system: 'Billing', title: 'Some subscribers cancel and come back within 30 days',
      why: 'The KPI of Session 3 says: a cancellation undone within 30 days is not counted. Billing keeps both rows: "cancelled", then "active".',
      options: [['count', 'Count every cancellation'], ['remove', 'Do not count a cancellation followed by "active" within 30 days']], raw: 'count', good: 'remove' },
    { key: 'duplicates', system: 'Marketing', title: 'Two exports of the ad spend overlap',
      why: 'The same week, city and channel can appear twice, because the sheet is pasted from two exports. The spend is then counted twice.',
      options: [['keep', 'Keep every row'], ['remove', 'Keep one row for each week, city and channel']], raw: 'keep', good: 'remove' },
    { key: 'currency', system: 'Marketing', title: 'The ad spend is in three currencies',
      why: 'Zürich pays in Swiss francs (CHF) and London in pounds (GBP). Adding them to euros as they are gives a total in no currency.',
      options: [['asis', 'Keep the amounts as they are'], ['eur', 'Convert to euros at the fixed rates: 1 CHF = 1.07 EUR, 1 GBP = 1.15 EUR']], raw: 'asis', good: 'eur' }
  ];
  function defaults(which) { var o = {}; RULES.forEach(function (r) { o[r.key] = r[which || 'raw']; }); return o; }

  /* ---- small helpers ---- */
  function cleanCity(s) { return NAMES[String(s).trim().toLowerCase()] || null; }
  function utcMs(s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), +s.slice(11, 13), +s.slice(14, 16)); }
  function localDate(s, city) {                 /* "2026-09-30 22:30" UTC in Barcelona -> "2026-10-01" */
    var ms = utcMs(s), off = OFFSET[city] == null ? 2 : OFFSET[city];
    if (ms >= SUMMER_ENDS) off -= 1;
    return new Date(ms + off * 3600000).toISOString().slice(0, 10);
  }
  function addDays(d, n) { return new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) + n * 86400000).toISOString().slice(0, 10); }
  function money(s) { return +String(s).replace(/,/g, ''); }

  /* ================= THE LOAD =================
     src   = { billing, rides, tickets, spend, finance }  each a list of rows as read from the file
     held  = { dim_subscriber, fact_churn_month }         what the warehouse already holds (May to September)
     rules = one choice for each of the eight rules                                                     */
  function run(src, held, rules) {
    var log = [], checks = [];
    function note(system, step, rows, text) { log.push({ kind: 'step', system: system, name: step, rows: rows, result: '', text: text }); }
    function check(name, kind, failing, of, text) { checks.push({ kind: 'check', system: kind, name: name, rows: failing, result: failing ? 'FAIL' : 'PASS', text: text, of: of }); }

    /* ---- 1. BILLING: from "one row per status change" to "one row per account" ---- */
    var acc = {}, order = [];
    src.billing.forEach(function (b) { if (!acc[b.subscriber_id]) { acc[b.subscriber_id] = []; order.push(b.subscriber_id); } acc[b.subscriber_id].push(b); });
    var account = {}, nRev = 0, nPausedPaying = 0;
    order.forEach(function (id) {
      var h = acc[id].slice().sort(function (a, b) { return a.status_since < b.status_since ? -1 : a.status_since > b.status_since ? 1 : 0; });
      var on1 = null, cancel = null, back = false, promo = 0;
      h.forEach(function (r) {
        if (r.status_since <= FIRST) on1 = r;                                   /* the newest row on or before 1 October */
        if (+r.mrr_eur === 1) promo = 1;                                        /* the 1-euro first month of the summer promotion */
        if (r.status === 'cancelled' && r.status_since > FIRST && r.status_since.slice(0, 7) === MONTH) cancel = r.status_since;
        else if (cancel && r.status === 'active' && r.status_since > cancel && r.status_since <= addDays(cancel, 30)) back = true;
      });
      if (!on1) return;                                                         /* the account began after 1 October */
      var joined = h[0].status_since, y = +joined.slice(0, 4), m = +joined.slice(5, 7);
      var tenure = (2026 - y) * 12 + (10 - m);
      var paying = on1.status === 'active' || (rules.paused === 'paying' && on1.status === 'paused') ? 1 : 0;
      if (on1.status === 'paused' && paying) nPausedPaying++;
      var cancelled = cancel ? 1 : 0;
      if (cancel && back) { nRev++; if (rules.reversed === 'remove') cancelled = 0; }
      account[id] = { subscriber_id: id, plan: on1.plan, status_on_1st: on1.status, paying: paying, mrr_eur: +on1.mrr_eur, cancelled: paying ? cancelled : 0,
        reversed_within_30d: cancel && back ? 1 : 0, joined: joined, joined_month: joined.slice(0, 7),
        tenure_band: tenure <= 3 ? 'a) 1 to 3 months' : tenure <= 12 ? 'b) 4 to 12 months' : 'c) 13 months or more', promo_1eur: promo, rides: 0, failed_unlocks: 0 };
    });
    var ids = Object.keys(account);
    note('Billing', 'One row per account', ids.length, src.billing.length + ' status changes become ' + ids.length + ' accounts. For each account the load keeps the newest status on or before 1 October 2026.');
    note('Billing', 'Rule: paused accounts', nPausedPaying, rules.paused === 'paying' ? nPausedPaying + ' paused accounts are counted as paying.' : 'Paused accounts are not counted as paying.');
    note('Billing', 'Rule: cancellations undone within 30 days', nRev, nRev + ' accounts cancelled in October and came back within 30 days. ' + (rules.reversed === 'remove' ? 'Their cancellation is not counted.' : 'Their cancellation is counted.'));

    /* ---- 2. TELEMATICS: clean each ride, then add the rides up ---- */
    var day = {}, perAcc = {}, quarantine = [], badCity = 0, orphan = 0, failed = 0, outside = 0, respelled = 0, kept = 0;
    src.rides.forEach(function (r) {
      var known = cleanCity(r.city), city = r.city;
      if (known !== r.city) { if (rules.spelling === 'fix' && known) { city = known; respelled++; } else badCity++; }
      if (!account[r.subscriber_id]) { orphan++; if (rules.orphans === 'quarantine') { quarantine.push(r); return; } }
      var isFailed = +r.km === 0 && r.start_utc === r.end_utc;
      if (isFailed) failed++;
      var date = rules.timezone === 'local' ? localDate(r.start_utc, known || 'Barcelona') : r.start_utc.slice(0, 10);
      if (date.slice(0, 7) !== MONTH) outside++;
      var counted = !(isFailed && rules.failed === 'flag');
      kept++;
      var k = date + '|' + city, d = day[k] || (day[k] = { date: date, city: city, rides: 0, failed_unlocks: 0, km: 0 });
      if (counted) { d.rides++; d.km += +r.km; } else d.failed_unlocks++;
      var a = account[r.subscriber_id];
      if (a) {
        if (counted) a.rides++; else a.failed_unlocks++;
        var p = perAcc[r.subscriber_id] || (perAcc[r.subscriber_id] = { city: {}, first14: 0 });
        p.city[city] = (p.city[city] || 0) + 1;
        if (counted && date <= addDays(a.joined, 13)) p.first14++;
      }
    });
    note('Telematics', 'Rule: city names', rules.spelling === 'fix' ? respelled : 0, rules.spelling === 'fix' ? respelled + ' rides had their city rewritten to one of the six names.' : badCity + ' rides keep a city name that is not one of the six.');
    note('Telematics', 'Rule: rides of unknown accounts', rules.orphans === 'quarantine' ? orphan : 0, rules.orphans === 'quarantine' ? orphan + ' rides were set aside.' : orphan + ' rides of unknown accounts were loaded.');
    note('Telematics', 'Rule: failed unlocks', failed, failed + ' rows are failed unlocks. ' + (rules.failed === 'flag' ? 'They are counted in the column failed_unlocks.' : 'They are counted as rides.'));
    note('Telematics', 'Rule: ride dates', outside, rules.timezone === 'local' ? 'Every time was converted to the local time of its city before the date was taken.' : 'The UTC date was used: ' + outside + ' rides are dated outside October 2026.');
    check('Every ride is in one of the six cities', 'Telematics', rules.spelling === 'fix' ? 0 : badCity, src.rides.length, 'accepted values · rule "city names"');
    check('Every ride belongs to an account that billing knows', 'Telematics', rules.orphans === 'quarantine' ? 0 : orphan, src.rides.length, 'relationship · rule "rides of unknown accounts"');
    check('Every ride is dated in October 2026', 'Telematics', outside, src.rides.length, 'range · rule "ride dates"');

    /* ---- 3. dim_subscriber: keep the accounts the warehouse holds, add the new ones ---- */
    var dim = [], keyOf = {}, maxKey = 0;
    held.dim_subscriber.forEach(function (d) { maxKey = Math.max(maxKey, +d.subscriber_key); });
    var heldBy = {}; held.dim_subscriber.forEach(function (d) { heldBy[d.subscriber_id] = d; });
    var added = 0, unknownCity = 0;
    ids.forEach(function (id) {
      var a = account[id], h = heldBy[id], key, city, r14;
      if (h) { key = +h.subscriber_key; city = h.home_city; r14 = h.rides_first_14_days; }
      else {                                    /* a new account: its home city is the city of most of its October rides */
        key = ++maxKey; added++;
        var p = perAcc[id], best = '', n = 0;
        if (p) Object.keys(p.city).sort().forEach(function (c) { if (p.city[c] > n) { n = p.city[c]; best = c; } });
        city = best || 'Unknown'; if (!best) unknownCity++;
        r14 = p ? p.first14 : 0;
      }
      keyOf[id] = key;
      dim.push({ subscriber_key: key, subscriber_id: id, home_city: city, plan: a.plan, joined_month: a.joined_month, tenure_band: a.tenure_band, promo_1eur: a.promo_1eur, rides_first_14_days: r14 });
    });
    dim.sort(function (a, b) { return a.subscriber_key - b.subscriber_key; });
    note('Warehouse', 'dim_subscriber', dim.length, (dim.length - added) + ' accounts were already in the warehouse and keep their key and their home city. ' + added + ' new accounts were added. Home city of a new account = the city of most of its October rides; ' + unknownCity + ' new accounts have no ride and get "Unknown".');
    var okCity = {}; CITIES.forEach(function (c) { okCity[c.city] = 1; }); okCity.Unknown = 1;
    check('Every home city is one of the six cities, or "Unknown"', 'Warehouse', dim.filter(function (d) { return !okCity[d.home_city]; }).length, dim.length, 'accepted values · rule "city names"');

    /* ---- 4. fact_subscription_month: one row per account for October ---- */
    var fact = ids.map(function (id) { var a = account[id]; return { month: MONTH, subscriber_key: keyOf[id], status_on_1st: a.status_on_1st, paying: a.paying, mrr_eur: a.mrr_eur, cancelled: a.cancelled, reversed_within_30d: a.reversed_within_30d, rides: a.rides, failed_unlocks: a.failed_unlocks }; });
    fact.sort(function (a, b) { return a.subscriber_key - b.subscriber_key; });

    /* ---- 5. fact_ride_day: one row per city and day ---- */
    var rideDay = Object.keys(day).sort().map(function (k) { var d = day[k]; d.km = Math.round(d.km * 10) / 10; return d; });

    /* ---- 6. MARKETING: fact_spend_week ---- */
    var seen = {}, spend = [], dups = 0, foreign = 0;
    src.spend.forEach(function (s) {
      var k = s.week + '|' + s.city + '|' + s.channel;
      if (seen[k]) { dups++; if (rules.duplicates === 'remove') return; }
      seen[k] = 1;
      var amount = money(s.spend), cur = s.currency;
      if (cur !== 'EUR') { foreign++; if (rules.currency === 'eur') { amount = Math.round(amount * RATE[cur]); cur = 'EUR'; } }
      spend.push({ week: s.week, city: cleanCity(s.city) || s.city, channel: s.channel, spend_eur: amount, currency: cur });
    });
    note('Marketing', 'Rule: overlapping exports', dups, dups + ' rows repeat a week, city and channel. ' + (rules.duplicates === 'remove' ? 'They were removed.' : 'They were kept, so that spend is counted twice.'));
    note('Marketing', 'Rule: currencies', foreign, foreign + ' rows are in CHF or GBP. ' + (rules.currency === 'eur' ? 'They were converted to euros.' : 'They were kept as they are.'));
    check('Each week, city and channel appears once in the ad spend', 'Marketing', rules.duplicates === 'remove' ? 0 : dups, src.spend.length, 'unique · rule "overlapping exports"');
    check('Every amount of ad spend is in euros', 'Marketing', rules.currency === 'eur' ? 0 : foreign, src.spend.length, 'accepted values · rule "currencies"');

    /* ---- 7. SUPPORT DESK: fact_ticket, without the email ---- */
    var tickets = src.tickets.map(function (t) { return { ticket_id: t.ticket_id, category: t.category, opened: t.opened, resolved_h: t.resolved_h }; });
    var open = tickets.filter(function (t) { return t.resolved_h === ''; }).length;
    note('Support desk', 'fact_ticket', tickets.length, 'The email column is not loaded: it is personal data and no chart needs it. ' + open + ' tickets are still open, so their resolved_h stays empty.');

    /* ---- 8. fact_churn_month: keep May to September, replace October ---- */
    var churn = held.fact_churn_month.filter(function (r) { return r.month !== MONTH; }).map(function (r) { return { month: r.month, city: r.city, paying: +r.paying, cancelled: +r.cancelled }; });
    var cityOf = {}; dim.forEach(function (d) { cityOf[d.subscriber_key] = d.home_city; });
    var oct = {};
    fact.forEach(function (f) { if (!f.paying) return; var c = cityOf[f.subscriber_key], o = oct[c] || (oct[c] = { month: MONTH, city: c, paying: 0, cancelled: 0 }); o.paying++; o.cancelled += f.cancelled; });
    CITIES.forEach(function (c) { if (oct[c.city]) churn.push(oct[c.city]); });
    Object.keys(oct).forEach(function (c) { if (!OFFSET[c]) churn.push(oct[c]); });
    note('Warehouse', 'fact_churn_month', churn.length, 'The rows of May to September stay as they are. The rows of October are replaced, so loading twice gives the same table.');

    /* ---- 9. the control against finance ---- */
    var paying = 0, cancelled = 0, active = 0, ridesTotal = 0, spendTotal = 0;
    fact.forEach(function (f) { paying += f.paying; cancelled += f.cancelled; if (f.status_on_1st === 'active') active++; ridesTotal += f.rides; });
    spend.forEach(function (s) { spendTotal += s.spend_eur; });
    var fin = null; src.finance.forEach(function (f) { if (f.month === MONTH) fin = f; });
    var kpi = { paying: paying, cancelled: cancelled, churn: paying ? Math.round(cancelled / paying * 10000) / 100 : 0, active: active, rides: ridesTotal, spend: spendTotal,
      finance_churn: fin ? +fin.churn_pct : null, finance_subscribers: fin ? money(fin.subscribers) : null, quarantined: quarantine.length, accounts: ids.length, by_city: CITIES.map(function (c) { var o = oct[c.city] || { paying: 0, cancelled: 0 }; return { city: c.city, paying: o.paying, cancelled: o.cancelled, churn: o.paying ? Math.round(o.cancelled / o.paying * 10000) / 100 : 0 }; }) };
    var rulesRow = RULES.map(function (r) { return { kind: 'rule', system: r.system, name: r.title, rows: '', result: rules[r.key], text: r.options.filter(function (o) { return o[0] === rules[r.key]; })[0][1] }; });
    var logRows = rulesRow.concat(log, checks.map(function (c) { return { kind: c.kind, system: c.system, name: c.name, rows: c.rows, result: c.result, text: c.text }; }));
    return {
      tables: { dim_city: CITIES.map(function (c) { return { city_key: c.city_key, city: c.city, country: c.country }; }), dim_subscriber: dim, fact_subscription_month: fact, fact_ride_day: rideDay, fact_spend_week: spend, fact_ticket: tickets, fact_churn_month: churn, load_log: logRows },
      checks: checks, log: log, kpi: kpi, quarantine: quarantine
    };
  }

  /* which system does a file come from? Decided by its column names, not by its file name. */
  var SIGN = { billing: ['subscriber_id', 'status', 'status_since', 'mrr_eur'], rides: ['ride_id', 'start_utc', 'km'], tickets: ['ticket_id', 'category', 'resolved_h'], spend: ['week', 'channel', 'spend', 'currency'], finance: ['month', 'subscribers', 'churn_pct'] };
  function identify(columns) { for (var k in SIGN) if (SIGN[k].every(function (c) { return columns.indexOf(c) >= 0; })) return k; return null; }

  return { RULES: RULES, defaults: defaults, run: run, identify: identify, CITIES: CITIES };
})();
if (typeof module !== 'undefined') module.exports = ORBITA_LOAD;
