/* Day 5 of MIA 506. Nine sections, module w5 in the workbook. */
function j5Lines(id) {
  var el = document.querySelector('[data-work="' + id + '"]');
  return el ? (el.value || '').split('\n').filter(function (l) { return l.trim().length > 8; }).length : 0;
}
var DAY = {
  mod: 'w5', key: 'mia506_w5_progress_v1', title: 'Day 5 · Large language models in production',
  blocks: [
    {n: 1, t: 'Call a model', name: 'Tokens, cost, response time, invented answers'},
    {n: 2, t: 'Build the assistant', name: 'Choose an approach, search the documents, measure'},
    {n: 3, t: 'Attack and protect', name: 'Red-teaming and guardrails'},
    {n: 4, t: 'Your project', name: 'The test set, the guardrails, the report outline'}
  ],
  sections: [
    {id:'s1', num:'5.1', name:'Call a language model through its API and measure one call', tag:'Your key, a first call, its cost, the temperature, the characters per token.', mode:'do', block:1},
    {id:'s2', num:'5.2', name:'Count the invented answers: twenty questions without the documents', tag:'The model alone, then with an abstention rule.', mode:'do', block:1},
    {id:'s3', num:'5.3', name:'Choose between the API alone, RAG, fine-tuning and an open model hosted in-house', tag:'Six cost calculations with published prices, five cases to decide.', mode:'do', block:2},
    {id:'s4', num:'5.4', name:'Assemble the document assistant: split, search, answer', tag:'47 chunks, a TF-IDF search, the message sent to the model.', mode:'do', block:2},
    {id:'s5', num:'5.5', name:'Measure the assistant on the twenty reference questions', tag:'The score with and without documents, then k = 1, 3 and 5 with their cost.', mode:'do', block:2},
    {id:'s6', num:'5.6', name:'Attack the assistant of another student', tag:'Eight attacks given, four written by you, judged by the page.', mode:'do', block:3},
    {id:'s7', num:'5.7', name:'Add two guardrails to your assistant and measure their effect', tag:'Before, in the middle, after the model; the attacks blocked and the answers lost.', mode:'do', block:3},
    {id:'s8', num:'5.8', name:'Apply the day to your project and prepare your report', tag:'Ten test cases, two guardrails, the report outline in seven parts.', mode:'do', block:4},
    {id:'s9', num:'5.9', name:'Answer the self-assessment quiz', tag:'Ten questions on the decisions of the day.', mode:'quiz', block:4}
  ],
  secCheck: function (api) {
    var ok = window.CodeLab ? CodeLab.solved() : [];
    function lab(list) { return list.every(function (k) { return ok.indexOf(k) >= 0; }); }
    function st(list) { return list.every(function (k) { return api.st[k]; }); }
    if (lab(['e1', 'e2', 'e3', 'e4']) && api.filled('w5_appel')) api.mark('s1');
    if (lab(['e5', 'e6']) && api.filled('w5_hallu')) api.mark('s2');
    if (st(['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'k1', 'k2', 'k3', 'k4', 'k5']) && api.filled('w5_choix')) api.mark('s3');
    if (lab(['e7', 'e8', 'e9'])) api.mark('s4');
    if (lab(['e10']) && api.filled('w5_mesure')) api.mark('s5');
    if (lab(['e13']) && api.filled('w5_attaques')) api.mark('s6');
    if (lab(['e14', 'e15']) && api.filled('w5_garde')) api.mark('s7');
    if (j5Lines('w5_projet_test') >= 10 && api.filled('w5_projet_garde') && api.filled('w5_rapport_plan')) api.mark('s8');
  }
};
