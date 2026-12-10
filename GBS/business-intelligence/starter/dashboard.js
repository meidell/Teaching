/* dashboard.js — THE FILE YOUR TEAM EDITS.

   How this file works
   - Everything between "ORBITA.dashboard(function (W) {" and the last line "});" draws the page.
   - W holds the tables of the warehouse:
       W.accounts   one row per account for October 2026 (fact_subscription_month joined to dim_subscriber)
                    columns: home_city, plan, joined_month, tenure_band, promo_1eur, rides_first_14_days,
                             status_on_1st, paying, mrr_eur, cancelled, reversed_within_30d, rides, failed_unlocks
       W.paying     the same rows, but only the accounts that were paying on 1 October.
                    It has one more column: promotion (joined with the 1-euro promotion, or at the normal price)
       W.churn      one row per city and month, May to October: month, city, paying, cancelled
       W.rides      one row per city and day: date, city, rides, failed_unlocks, km
       W.spend      one row per week, city and channel: week, city, channel, spend_eur
       W.tickets    one row per support ticket: ticket_id, category, opened, resolved_h
   - tile(...) draws one number. barChart(...) and lineChart(...) draw a chart.
   - The first word in quotation marks, such as '#chart1', is the name of the box. Give every new box a new name.

   Three rules that prevent almost every error
   1. Every line inside { } ends with a comma, except the last one.
   2. Text is written between two straight quotation marks: 'like this'.
   3. Every ( and every { that you open must be closed.                                              */

ORBITA.dashboard(function (W) {

  // ── The heading: write your team, the reader and the decision ─────────────────────────
  page({
    title: 'ÒRBITA · monthly churn, October 2026',
    team: 'Team ? · names',
    user: 'Write the job title of the ONE person who reads this page, for example: the head of growth.',
    decision: 'Write the decision this person takes with it, and how often.'
  });

  // ── Tile 1: the main KPI ───────────────────────────────────────────────────────────────
  // churn = cancellations in the month ÷ accounts paying on the 1st of the month
  tile('#tile1', {
    label: 'Monthly churn, October 2026',
    value: percent(sum(W.accounts, 'cancelled'), sum(W.accounts, 'paying')),
    unit: '%',
    note: 'Cancellations ÷ accounts paying on 1 October. Target: below 3.0 %.'
  });

  // ── Tile 2: how many accounts the rate is counted on ────────────────────────────────────
  tile('#tile2', {
    label: 'Accounts paying on 1 October',
    value: sum(W.accounts, 'paying'),
    note: 'Active + paused. The sample is one account in five.'
  });

  // ── Chart 1: churn by month, one line per city ──────────────────────────────────────────
  lineChart('#chart1', {
    title: 'Monthly churn by city, May to October 2026',
    note: 'Cancellations in the month ÷ accounts paying on the 1st of the month.',
    series: linesBy(W.churn, 'city', 'month', 'cancelled', 'paying'),
    unit: '%'
  });

  // ── Add your own tiles and charts below this line. The course page has recipes to copy. ──

});
