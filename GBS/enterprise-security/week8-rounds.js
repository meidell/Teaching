/* The same fictional updates appear on the projector and in the team workbook. */
window.ESCWA_NIST_PRACTICE = {
  situation: 'At Arvane’s terminal, Truck 1 is ready to leave. The electronic list says its cargo has been cleared. The signed shift sheet has no clearance for it. If the truck waits, it may miss its delivery slot. You can make one call before you give the driver a decision.',
  checks: [
    'Call the terminal supervisor to check the signed records',
    'Call IT to check when the electronic list was last updated',
    'Call the duty manager to decide whether other departures should wait'
  ],
  update: 'The terminal supervisor finds a separate signed clearance for Truck 1. IT confirms the electronic list is showing yesterday’s records. Truck 2 is also ready to leave. Its only clearance is on the electronic list.',
  task: 'Decide what happens to each truck. Name the evidence you used and the person who can authorise a departure.'
};

window.ESCWA_ROUNDS = [
  {
    hour: 0, time: 'Friday, 17:00 Geneva time', step: 's2',
    title: 'Arvane loses email and access to cargo records',
    facts: 'The Geneva help desk confirms that staff cannot open company email or the cargo register. The Constanța terminal reaches Geneva by phone. A ship in the Black Sea needs an answer by 20:00 Geneva time about whether it should expect a berth. The ship’s master reports that everyone aboard is safe.',
    task: 'Name the rule that applies. Decide who calls the terminal and the master using the printed contact list, what activity may continue, and when the director will check back. Ask the technical lead to preserve the original incident records.'
  },
  {
    hour: 6, time: 'Friday, 23:00 Geneva time', step: 's2',
    title: 'A message demands payment',
    facts: 'The technical lead reports that several servers are locked and shares a copy of a message demanding payment. The message claims company data were taken. The team has confirmed the outage and the message. It has no independent evidence that data left the company.',
    task: 'Record the claim and its source separately from what IT confirmed. Decide what Arvane will do about the demand for now, who reviews the options with legal counsel and the insurer, and what evidence would change the decision. Brief the chief information security officer (CISO).'
  },
  {
    hour: 24, time: 'Saturday, 17:00 Geneva time', step: 's3',
    title: 'The bank pauses payments and a reporter calls',
    facts: 'Arvane’s bank pauses nine outgoing payments until it can verify the instructions. The terminal has six critical movements per shift, and one manual team can check four against the paper register. A reporter asks whether customer data were stolen and plans to publish at 18:00 Geneva time.',
    task: 'Decide who gets the limited manual capacity and who confirms payment instructions with the bank. Write two sentences for the reporter. Give a confirmed fact, an action now under way and the time of the next update.'
  },
  {
    hour: 48, time: 'Sunday, 17:00 Geneva time', step: 's4',
    title: 'IT opens the backup copy of the cargo register',
    facts: 'IT opens the last available backup in a separate test environment. It was made 12 hours before the first report. Six cargo movements during those 12 hours are absent from the copy. The terminal has signed paper records for those six movements.',
    task: 'Choose what can reopen and what must wait. Specify who compares the six movements with the signed records, who approves the restart and what would make Arvane pause it again.'
  },
  {
    hour: 72, time: 'Monday, 17:00 Geneva time', step: 's4',
    title: 'A new shift takes over a limited service',
    facts: 'The terminal and IT check all six movements against the signed records and resolve the differences. A copy of the cargo register that staff can view passes the agreed checks. The bank confirms that five of the nine paused payments match its records. Four payments still need review. The investigation into whether data left Arvane continues.',
    task: 'Write the handover for the next director. Decide who may use the register, who owns the four payments, what the investigation still needs to establish, and when the CISO and board will hear from you again.'
  }
];
