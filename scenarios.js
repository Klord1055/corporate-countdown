(function (root) {
  const scenarios = [
    {
      id: 'blockbuster', company: 'Blockbuster Inc.', shortName: 'Blockbuster',
      sector: 'Video rental · United States', startDate: '2010-09-01',
      eventDate: '2010-09-23', eventLabel: 'Chapter 11 filing',
      historicalOutcome: 'On September 23, 2010, Blockbuster Inc. and certain domestic subsidiaries filed for Chapter 11 bankruptcy protection. The filing did not include its non-U.S. operations or legally separate franchisees.',
      briefing: 'A familiar video-rental model is under pressure as customer habits shift. Debt limits room to maneuver, and cash must cover near-term obligations while stores and other operations keep running. There is no time to build a new streaming business before the deadline.',
      problem: 'Every move trades immediate liquidity against the chance to keep a smaller, viable business alive.',
      start: { liquidity: 58, confidence: 54, viability: 56, flexibility: 44 },
      pressure: [ {liquidity:-3,confidence:-1,viability:-1,flexibility:-1}, {liquidity:-4,confidence:-2,viability:-1,flexibility:-2}, {liquidity:-4,confidence:-2,viability:-2,flexibility:-2}, {liquidity:-5,confidence:-3,viability:-2,flexibility:-2}, {liquidity:-4,confidence:-3,viability:-2,flexibility:-2} ],
      indicators: { liquidity:'Cash runway', confidence:'Creditor confidence', viability:'Store economics', flexibility:'Funding options' },
      rounds: [
        { date:'2010-09-01', title:'Protect the cash runway', prompt:'The company has little room for a long turnaround. Choose how to create breathing room without damaging the operation you need to preserve.', choices:[
          {title:'Freeze discretionary spending', detail:'Preserves cash quickly, but delays maintenance and marketing.', effects:{liquidity:10,viability:-5,confidence:-1}},
          {title:'Seek near-term asset proceeds', detail:'A hypothetical sale process could bring cash, though timing and price are uncertain.', effects:{liquidity:6,confidence:1,flexibility:-3}, flags:['assetProcess']},
          {title:'Keep operations steady', detail:'Protects customer service and store revenue, at the cost of a faster cash drain.', effects:{liquidity:-4,viability:4,confidence:2}}
        ]},
        { date:'2010-09-06', title:'Open lender talks', prompt:'The debt burden narrows the available options. Lenders have not committed to any proposal; the terms and timing remain uncertain.', choices:[
          {title:'Request a short standstill', detail:'Asks creditors to pause enforcement while a plan is prepared; agreement is not guaranteed.', effects:{liquidity:2,confidence:5,flexibility:5}, flags:['standstill']},
          {title:'Seek a bridge facility', detail:'Could add short-term cash if secured and approved, but may consume valuable collateral.', effects:{liquidity:8,confidence:-3,flexibility:-7}, flags:['bridge']},
          {title:'Negotiate a formal restructuring', detail:'Starts difficult negotiations early and signals that existing debt may need to change.', effects:{liquidity:-2,confidence:2,viability:1,flexibility:4}, flags:['restructuring']}
        ]},
        { date:'2010-09-11', title:'Right-size the store network', prompt:'The physical footprint is costly. A smaller network may help the business, but rapid closures can hurt service and create one-time costs.', choices:[
          {title:'Close selected loss-making stores', detail:'Cuts future operating costs, with near-term closure expense and weaker coverage.', effects:{liquidity:5,viability:7,confidence:-2}},
          {title:'Ask landlords for concessions', detail:'Preserves locations if landlords agree, but relief may be limited or delayed.', effects:{liquidity:2,confidence:2,viability:2,flexibility:1}},
          {title:'Keep most stores open', detail:'Protects reach and sales today while leaving the cost base largely unchanged.', effects:{liquidity:-4,viability:4,confidence:2}}
        ]},
        { date:'2010-09-16', title:'Choose a strategic path', prompt:'The deadline is close. Any transaction depends on real financing, diligence and agreement; no buyer or investor is assumed to be waiting.', choices:[
          {title:'Explore a funded sale', detail:'A hypothetical buyer process may preserve operations, but only with committed funding and a viable agreement.', effects:{liquidity:-2,confidence:3,viability:1,flexibility:4}, flags:['saleTalks']},
          {title:'Seek committed investor capital', detail:'Fresh capital could support a smaller plan, but it is not rescue money until committed.', effects:{liquidity:1,confidence:2,viability:3,flexibility:4}, flags:['capitalTalks']},
          {title:'Prepare a smaller operating plan', detail:'Focuses on the strongest parts of the business; reduced scale can also cut revenue.', effects:{liquidity:3,confidence:-2,viability:6,flexibility:2}, flags:['smallerPlan']}
        ]},
        { date:'2010-09-23', title:'Make the final call', prompt:'The last decision date has arrived. An agreement only counts if earlier work created a credible, funded path.', choices:[
          {title:'Complete a funded sale', detail:'Only available as an outcome if the earlier sale path and minimum conditions hold.', effects:{liquidity:2,confidence:2,viability:1,flexibility:2}, flags:['acquisitionAttempt']},
          {title:'File a negotiated restructuring', detail:'A court-supervised Chapter 11 process can preserve operations, but it is still a bankruptcy filing.', effects:{liquidity:1,confidence:1,viability:1,flexibility:2}, flags:['restructureAttempt']},
          {title:'Continue independently', detail:'Avoiding a liquidity agreement at the deadline risks exhausting the remaining cash runway.', effects:{liquidity:-27,confidence:-4,viability:1,flexibility:-3}}
        ]}
      ],
      endings: {
        acquisition: {title:'A sale closes, for now', text:'Your fictional sale path had enough support and liquidity to close. A transaction offers a short-term path for operations; it does not promise a lasting return to the company’s former scale.'},
        stabilization: {title:'A smaller business stabilizes', text:'The company reaches the deadline with enough liquidity, operating viability and financing flexibility to continue on a smaller footing. This is a short-term stabilization, not a guarantee of long-term success.'},
        restructuring: {title:'Chapter 11 restructuring begins', text:'The company enters a court-supervised Chapter 11 process with a negotiated plan and enough near-term support to keep working on a reorganization. This is a bankruptcy filing, even if operations continue.'},
        collapse: {title:'The deadline arrives without a viable deal', text:'Liquidity or stakeholder support was not enough to sustain an independent plan. This fictional path ends in a crisis resolution; it does not imply one decision alone caused the historical filing.'},
        immediate: {title:'The cash runway runs out', text:'Liquidity reached zero as the final decision arrived. The company could not meet near-term needs in this illustrative model.'}
      },
      rules: {acquisition:{flag:'acquisitionAttempt', allFlags:['saleTalks'], min:{liquidity:25,confidence:48,viability:38}}, stabilization:{min:{liquidity:35,confidence:48,viability:52,flexibility:38}}, restructuring:{flag:'restructureAttempt', anyFlags:['standstill','restructuring'], min:{liquidity:20,confidence:38,flexibility:25}}},
      sources:[{label:'Blockbuster Inc. Form 8-K, filed September 23, 2010 (SEC)',url:'https://www.sec.gov/Archives/edgar/data/1085734/000119312510215765/d8k.htm'}]
    },
    {
      id:'lehman', company:'Lehman Brothers Holdings Inc.', shortName:'Lehman Brothers', sector:'Investment bank · United States',
      startDate:'2008-09-08', eventDate:'2008-09-15', eventLabel:'Chapter 11 filing',
      historicalOutcome:'Lehman Brothers Holdings Inc. filed for Chapter 11 bankruptcy protection on September 15, 2008. The filing followed a rapidly worsening funding and confidence crisis. The broker-dealer and holding company had distinct legal and funding arrangements.',
      briefing:'Wholesale funding depends on counterparties continuing to transact. Confidence is deteriorating while mortgage-related assets are difficult to value and sell quickly. A new strategy cannot solve a short-term funding crisis by itself.',
      problem:'Preserve liquidity and confidence while testing whether any asset sale or private transaction can actually close.',
      start:{liquidity:52,confidence:48,viability:55,flexibility:42},
      pressure:[{liquidity:-4,confidence:-3,viability:-1,flexibility:-2},{liquidity:-5,confidence:-4,viability:-1,flexibility:-3},{liquidity:-6,confidence:-5,viability:-2,flexibility:-3},{liquidity:-6,confidence:-5,viability:-2,flexibility:-4},{liquidity:-5,confidence:-5,viability:-2,flexibility:-4}],
      indicators:{liquidity:'Funding runway',confidence:'Counterparty confidence',viability:'Franchise viability',flexibility:'Collateral & options'},
      rounds:[
        {date:'2008-09-08',title:'Protect funding and collateral',prompt:'Funding markets are tightening. Moves that preserve collateral can stabilize cash, but may shrink the assets available for other uses.',choices:[
          {title:'Conserve cash and collateral',detail:'Tightens liquidity controls and slows new commitments, but can signal defensive strain.',effects:{liquidity:8,confidence:-2,viability:-2,flexibility:2}},
          {title:'Pledge more collateral for funding',detail:'May secure near-term funding if counterparties accept the collateral; fewer assets remain unencumbered.',effects:{liquidity:10,confidence:1,flexibility:-8}},
          {title:'Maintain normal activity',detail:'Supports the franchise and counterparties, but consumes scarce funding.',effects:{liquidity:-5,confidence:3,viability:3}}
        ]},
        {date:'2008-09-10',title:'Consider asset sales',prompt:'A sale can generate liquidity, but distressed or rushed sales may reduce value and confidence. There is no guaranteed buyer.',choices:[
          {title:'Sell liquid assets first',detail:'Raises cash with less disruption, but uses assets that could support future funding.',effects:{liquidity:8,confidence:1,flexibility:-5}},
          {title:'Market a larger asset portfolio',detail:'Could reduce risk if a transaction closes, but diligence and pricing take time.',effects:{liquidity:2,confidence:-1,viability:-1,flexibility:3},flags:['assetSale']},
          {title:'Hold assets for better pricing',detail:'Avoids a distressed sale, while leaving funding needs exposed to market pressure.',effects:{liquidity:-5,confidence:-2,viability:2,flexibility:2}}
        ]},
        {date:'2008-09-12',title:'Keep counterparties engaged',prompt:'Counterparties can reduce exposure when they lose confidence. Accurate, frequent communication may help, but cannot replace funding.',choices:[
          {title:'Share a credible liquidity plan',detail:'Clarifies collateral, cash controls and contingencies; credibility depends on execution.',effects:{liquidity:-1,confidence:7,flexibility:2},flags:['communication']},
          {title:'Limit new commitments',detail:'Reduces near-term exposure, but may prompt counterparties to question the franchise.',effects:{liquidity:5,confidence:-4,viability:-2}},
          {title:'Continue business as usual',detail:'Avoids a public signal of distress but leaves counterparties with less clarity.',effects:{liquidity:-4,confidence:-3,viability:2}}
        ]},
        {date:'2008-09-14',title:'Test private transaction options',prompt:'An acquisition or private capital deal would require willing counterparties, diligence, financing and operational continuity. None is guaranteed.',choices:[
          {title:'Negotiate a contingent acquisition',detail:'Pursue a buyer only if financing and support can be secured; a proposal alone is not a rescue.',effects:{liquidity:-2,confidence:3,flexibility:4},flags:['buyerTalks']},
          {title:'Seek private capital',detail:'New capital could add room, but discussions count only if an investor commits on workable terms.',effects:{liquidity:1,confidence:1,flexibility:3},flags:['capitalTalks']},
          {title:'Prepare an orderly restructuring',detail:'Builds a legal and operational contingency, though preparation may weaken confidence.',effects:{liquidity:-1,confidence:-2,viability:1,flexibility:4},flags:['restructuring']}
        ]},
        {date:'2008-09-15',title:'Resolve the funding crisis',prompt:'The deadline is here. A private deal depends on completed negotiations and credible resources. There is no assumed public rescue.',choices:[
          {title:'Close a funded acquisition',detail:'Only a previously pursued deal with minimum confidence and liquidity can qualify.',effects:{liquidity:1,confidence:2,viability:1,flexibility:1},flags:['acquisitionAttempt']},
          {title:'Enter formal restructuring',detail:'A court process may organize claims, but it cannot by itself restore wholesale funding.',effects:{liquidity:0,confidence:1,viability:0,flexibility:2},flags:['restructureAttempt']},
          {title:'Continue independently',detail:'Without a funding transaction at the deadline, unresolved outflows can exhaust the remaining liquidity.',effects:{liquidity:-10,confidence:-5,viability:1,flexibility:-3}}
        ]}
      ],
      endings:{
        acquisition:{title:'A private transaction closes',text:'The fictional acquisition path had the liquidity and counterparty support to meet its conditions. This alternate outcome is illustrative; no real buyer is claimed to have been certain to complete a deal.'},
        stabilization:{title:'Funding stabilizes temporarily',text:'Liquidity, confidence and flexibility remain above the model’s thresholds. The firm has bought time, not eliminated its underlying risks.'},
        restructuring:{title:'A court-supervised restructuring begins',text:'A negotiated restructuring path has enough liquidity and support to begin. This does not claim that a court process alone could have restored the firm.'},
        collapse:{title:'Funding and confidence give way',text:'The firm reaches the filing date without enough liquidity or credible support to continue independently. This is an illustrative resolution, not a claim that one decision determined the historical outcome.'},
        immediate:{title:'Funding liquidity is exhausted',text:'The simplified liquidity measure reached zero as the final decision arrived. The firm cannot meet the model’s near-term funding needs.'}
      },
      rules:{acquisition:{flag:'acquisitionAttempt',allFlags:['buyerTalks'],min:{liquidity:24,confidence:42,flexibility:22}},stabilization:{min:{liquidity:30,confidence:35,viability:45,flexibility:24}},restructuring:{flag:'restructureAttempt',anyFlags:['restructuring'],min:{liquidity:18,confidence:32,flexibility:22}}},
      sources:[{label:'Financial Crisis Inquiry Commission, report chapter: September 2008: The Bankruptcy of Lehman',url:'https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf#page=353'},{label:'U.S. Bankruptcy Court, September 15, 2008 filing date',url:'https://www.govinfo.gov/content/pkg/USCOURTS-nysb-1_08-ap-01753/pdf/USCOURTS-nysb-1_08-ap-01753-0.pdf#page=3'}]
    },
    {
      id:'svb',company:'Silicon Valley Bank',shortName:'Silicon Valley Bank',sector:'Commercial bank · Santa Clara, California',
      startDate:'2023-03-03',eventDate:'2023-03-10',eventLabel:'Closure and FDIC receivership',
      historicalOutcome:'On March 10, 2023, California’s banking regulator closed Silicon Valley Bank and appointed the FDIC as receiver. The bank is distinct from its holding company. This was a bank closure and receivership, not a Chapter 11 filing.',
      briefing:'The bank has a concentrated depositor base, interest-rate exposure and securities losses that limit flexibility. Deposits are obligations to customers, not discretionary corporate cash. A rapid loss of confidence can turn liquidity concerns into a run.',
      problem:'Plan for liquidity and communicate honestly while respecting that regulators, depositors and investors make independent decisions.',
      start:{liquidity:56,confidence:52,viability:59,flexibility:46},
      pressure:[{liquidity:-3,confidence:-2,viability:-1,flexibility:-1},{liquidity:-4,confidence:-3,viability:-1,flexibility:-2},{liquidity:-6,confidence:-5,viability:-1,flexibility:-3},{liquidity:-7,confidence:-7,viability:-2,flexibility:-4},{liquidity:-8,confidence:-8,viability:-2,flexibility:-5}],
      indicators:{liquidity:'Available bank liquidity',confidence:'Depositor confidence',viability:'Core operations',flexibility:'Funding options'},
      rounds:[
        {date:'2023-03-03',title:'Build a liquidity contingency',prompt:'A bank must be ready for outflows without treating customer deposits as spare cash. Prepare funding channels and collateral plans before they are urgently needed.',choices:[
          {title:'Map outflow scenarios and liquidity',detail:'Prepares operational responses and funding needs, while consuming management time.',effects:{liquidity:3,confidence:3,flexibility:3,viability:-1}},
          {title:'Secure eligible borrowing capacity',detail:'Builds access to secured funding if approved and collateral is available; encumbers assets.',effects:{liquidity:8,confidence:1,flexibility:-6},flags:['securedFunding']},
          {title:'Keep the current plan',detail:'Avoids disruption today but leaves less preparation for rapid outflows.',effects:{liquidity:-2,confidence:-1,viability:2}}
        ]},
        {date:'2023-03-05',title:'Address interest-rate exposure',prompt:'Selling securities may produce cash quickly but can realize losses. Borrowing can preserve assets while adding collateral and repayment constraints.',choices:[
          {title:'Sell a limited securities portfolio',detail:'Raises liquidity while realizing losses and reducing future earnings assets.',effects:{liquidity:7,confidence:-2,viability:-3,flexibility:1}},
          {title:'Borrow against eligible assets',detail:'Avoids an immediate sale but uses collateral and depends on access to a facility.',effects:{liquidity:5,confidence:1,flexibility:-5},flags:['securedFunding']},
          {title:'Retain assets and hedge exposure',detail:'May preserve future value but does not create much immediate liquidity.',effects:{liquidity:-2,confidence:1,viability:2,flexibility:3}}
        ]},
        {date:'2023-03-07',title:'Communicate with stakeholders',prompt:'Depositors and investors need accurate information. A message cannot guarantee that depositors will stay or that a capital raise will succeed.',choices:[
          {title:'Give a clear liquidity update',detail:'Explains risks and actions candidly; disclosures can also heighten scrutiny.',effects:{liquidity:-1,confidence:5,flexibility:1},flags:['transparentPlan']},
          {title:'Announce a capital effort',detail:'Could improve confidence only if investors commit; an announcement is not secured capital.',effects:{liquidity:-1,confidence:-1,flexibility:2},flags:['capitalEffort']},
          {title:'Limit communication',detail:'Avoids a detailed public signal but leaves stakeholders to fill gaps with uncertainty.',effects:{liquidity:0,confidence:-6,flexibility:-1}}
        ]},
        {date:'2023-03-09',title:'Pursue capital or a strategic option',prompt:'Any capital raise or transaction requires committed investors, diligence and regulatory steps. A hoped-for deal cannot cover immediate outflows.',choices:[
          {title:'Seek committed private capital',detail:'Potentially strengthens the balance sheet if funded; no commitment is assumed.',effects:{liquidity:1,confidence:3,viability:1,flexibility:3},flags:['capitalTalks']},
          {title:'Explore a regulated acquisition',detail:'A hypothetical acquirer must have the capacity and approvals to transact; discussions do not stop a run.',effects:{liquidity:-1,confidence:2,flexibility:3},flags:['buyerTalks']},
          {title:'Prioritize contingency execution',detail:'Focuses on operational readiness for outflows but cannot create depositor confidence alone.',effects:{liquidity:2,confidence:-1,viability:1,flexibility:2},flags:['contingency']}
        ]},
        {date:'2023-03-10',title:'Respond to the final outflow pressure',prompt:'The bank faces a fast-moving liquidity event. Management cannot direct regulators or guarantee deposit insurance, and depositor funds are not a discretionary reserve.',choices:[
          {title:'Complete a funded acquisition',detail:'Only a previously explored and approved transaction with adequate liquidity and confidence qualifies.',effects:{liquidity:1,confidence:2,viability:1,flexibility:1},flags:['acquisitionAttempt']},
          {title:'Stabilize with secured funding',detail:'Requires previously arranged access, sufficient eligible collateral and depositor confidence.',effects:{liquidity:4,confidence:1,flexibility:-3},flags:['fundingAttempt']},
          {title:'Continue without new funding',detail:'Without new funding at the deadline, deposit outflows may exhaust the remaining available liquidity.',effects:{liquidity:-22,confidence:-5,viability:-1,flexibility:-3}}
        ]}
      ],
      endings:{
        acquisition:{title:'A regulated acquisition closes',text:'In this fictional path, a capable counterparty and necessary approvals aligned before liquidity failed. It is an alternate scenario, not a claim that any real rescue was guaranteed.'},
        stabilization:{title:'Liquidity stabilizes temporarily',text:'The bank retains enough liquidity, depositor confidence and funding flexibility to continue in this model. This is temporary stabilization, not a guarantee of long-term safety.'},
        restructuring:{title:'Temporary stabilization through secured funding',text:'Arranged secured funding and minimum confidence conditions provide short-term room to manage outflows. This does not promise that depositors will stay or regulators will approve any further action.'},
        collapse:{title:'The bank is closed and placed in receivership',text:'The scenario reaches the historical event without adequate liquidity and confidence. On March 10, 2023, the bank was closed and the FDIC was appointed receiver. This was not a Chapter 11 bankruptcy.'},
        immediate:{title:'Liquidity needs exceed available resources',text:'Available liquidity reached zero as the final decision arrived. The bank cannot meet outflows; regulators, not the CEO, determine any closure or receivership.'}
      },
      rules:{acquisition:{flag:'acquisitionAttempt',allFlags:['buyerTalks'],min:{liquidity:28,confidence:38,flexibility:25}},stabilization:{min:{liquidity:30,confidence:36,viability:45,flexibility:28}},restructuring:{flag:'fundingAttempt',anyFlags:['securedFunding'],min:{liquidity:24,confidence:38,flexibility:18}}},
      sources:[{label:'FDIC, 2023 Annual Report: Silicon Valley Bank closure and receivership',url:'https://www.fdic.gov/about/financial-reports/reports/2023annualreport/2023-arfinal.pdf'},{label:'Federal Reserve, Review of the Supervision and Regulation of Silicon Valley Bank',url:'https://www.federalreserve.gov/newsevents/pressreleases/bcreg20230428a.htm'}]
    }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = scenarios;
  root.CorporateCountdownScenarios = scenarios;
})(typeof globalThis !== 'undefined' ? globalThis : this);
