(function (root) {
  const debriefs = {
    blockbuster: {
      name: 'Maya Bennett',
      role: 'Retail executive',
      story: 'Blockbuster and several U.S. subsidiaries filed for Chapter 11 on September 23, 2010. Store rentals faced competition from mail subscriptions, kiosks and digital delivery, while debt limited room to adapt. The bankruptcy auction selected DISH Network, which closed its purchase of scheduled assets on April 26, 2011. The original company began winding down.',
      people: 'James W. Keyes became chairman and CEO in 2007, succeeding John Antioco. In bankruptcy, Blockbuster consulted with its secured lenders and the official committee of unsecured creditors when choosing the winning bid. DISH was the buyer.',
      decisions: 'Blockbuster did pursue digital delivery and other rental channels. Those efforts competed for cash while the store network and debt still demanded funding. The sale transferred selected operations and assets. Employees and customers faced uncertainty over individual stores, while proceeds went toward creditor claims and shareholders stood behind creditors.',
      leadership: 'Be candid about the time and cash a turnaround needs. Set milestones for new channels early, and tell employees and customers what has been decided and what remains uncertain.',
      governance: 'An independent board should review store economics, debt maturities and investment milestones together. Require downside cash forecasts for major commitments and an escalation trigger that management cannot ignore.',
      takeaways: [
        'Track cash runway alongside sales when the business model is changing.',
        'Use milestones to decide when to scale an experiment or redirect spending.',
        'When assessing a distressed sale, distinguish what the buyer acquires from what shareholders own.'
      ],
      comparison: 'In reality the DISH sale took place through a court-supervised auction months after the Chapter 11 filing.',
      question: 'What cash or operating milestone would you have used to decide whether to keep funding stores or shift more resources to a new channel?',
      sources: [
        ['Blockbuster bankruptcy filing, SEC Form 8-K', 'https://www.sec.gov/Archives/edgar/data/1085734/000119312510215765/d8k.htm'],
        ['Blockbuster annual report and asset sale, SEC Form 10-K', 'https://www.sec.gov/Archives/edgar/data/1085734/000119312511186981/d10k.htm'],
        ['Blockbuster announcement of Keyes’s appointment, SEC exhibit', 'https://www.sec.gov/Archives/edgar/data/1085734/000119312507147799/dex991.htm']
      ]
    },
    lehman: {
      name: 'Daniel Mercer',
      role: 'Investment bank executive',
      story: 'Lehman Brothers Holdings filed for Chapter 11 on September 15, 2008. Losses and uncertainty around real estate exposures, combined with dependence on short-term borrowing, left it vulnerable when counterparties pulled back. Weekend talks failed to secure a whole-firm rescue. The filing intensified the financial panic. Barclays later bought parts of the North American business through bankruptcy proceedings.',
      people: 'Richard Fuld led Lehman as chairman and CEO. The Federal Reserve, Treasury and SEC convened financial firms to seek a private solution. Court-appointed examiner Anton Valukas later investigated the failure and Lehman’s financial reporting.',
      decisions: 'Lehman raised capital in June, but the available funding proved inadequate. The examiner reported that the company used Repo 105 transactions to reduce reported leverage temporarily around reporting dates. Creditors, customers and trading counterparties had to manage the fallout, employees faced disruption, and owners bore losses.',
      leadership: 'Give decision-makers a candid picture of daily funding and collateral. Report the risks a transaction leaves behind, especially when its accounting treatment makes the published numbers look better.',
      governance: 'Independent directors and audit committees should question large period-end balance sheet changes, review liquidity outside reporting dates, and give risk officers a direct route to escalate concerns.',
      takeaways: [
        'Stress-test how long you can operate if short-term funding stops.',
        'Ask why a large transaction reverses after a reporting date.',
        'Treat a rescue as uncertain until funding and approvals are committed.'
      ],
      comparison: 'In reality weekend negotiations failed to produce a pre-filing rescue. The later Barclays transaction covered selected operations.',
      question: 'What would you have disclosed to your board before asking it to approve a deal, and how much time would you have allowed before switching plans?',
      sources: [
        ['Financial Crisis Inquiry Commission, The Bankruptcy of Lehman', 'https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf#page=353'],
        ['Federal Reserve testimony, Lessons from the Failure of Lehman Brothers', 'https://www.federalreserve.gov/newsevents/testimony/bernanke20100420a.htm'],
        ['SEC testimony on the Lehman Brothers examiner’s report', 'https://www.sec.gov/newsroom/speeches-statements/ts042010mls-testimony-concerning-lehman-brothers-examiners-report']
      ]
    },
    svb: {
      name: 'Elena Park',
      role: 'Regional bank executive',
      story: 'California regulators closed Silicon Valley Bank on March 10, 2023, and appointed the FDIC as receiver. The bank had many uninsured deposits from technology firms and held long-duration securities that had lost value as rates rose. A rapid run followed its announcement of a securities sale and planned capital raise. Authorities protected all depositors, and First Citizens subsequently assumed the bridge bank’s deposits and loans under an FDIC agreement.',
      people: 'Gregory Becker was SVB’s CEO and a board member. The Federal Reserve’s review under Michael Barr examined both the bank’s management and federal supervision. California regulators closed the bank, the FDIC managed the resolution, and First Citizens took over the acquired operations.',
      decisions: 'Long-duration assets and deposits that could leave quickly made SVB vulnerable. The Federal Reserve found that the board received inadequate risk information and did not hold management sufficiently accountable. The run threatened customers’ immediate access to cash for payroll and operations. Depositors were protected, while shareholders were not.',
      leadership: 'Explain a loss and the funding plan together. Tell clients what is known and what depends on regulators. Prepare cash and collateral before you need to communicate under pressure.',
      governance: 'Set board-approved limits for interest-rate exposure and funding concentration. Test rapid withdrawals, rehearse borrowing against available collateral, and require prompt escalation of breaches. The Federal Reserve also called for stronger supervision.',
      takeaways: [
        'Ask whether many customers could withdraw at the same time.',
        'Test whether assets can be pledged or sold quickly under stress.',
        'For a business, map where payroll cash is held and understand deposit coverage before a crisis.'
      ],
      comparison: 'In reality SVB entered receivership. The authorities’ depositor protection and the First Citizens transaction came after the closure.',
      question: 'What risk threshold would have triggered action earlier in your run, and who should have had the authority to insist on acting?',
      sources: [
        ['Federal Reserve review of SVB supervision and regulation', 'https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm'],
        ['Federal Reserve OIG, Material Loss Review of SVB', 'https://oig.federalreserve.gov/reports/board-material-loss-review-silicon-valley-bank-sep2023.htm'],
        ['Gregory Becker testimony to the Senate Banking Committee', 'https://www.banking.senate.gov/imo/media/doc/Becker%20Testimony%205-16-23.pdf'],
        ['Treasury, Federal Reserve and FDIC joint statement', 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm'],
        ['FDIC announcement of First Citizens agreement', 'https://content.govdelivery.com/accounts/USFDIC/bulletins/350e84e']
      ]
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = debriefs;
  else root.CorporateCountdownDebriefs = debriefs;
})(typeof window !== 'undefined' ? window : globalThis);
