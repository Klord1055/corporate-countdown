(function () {
  'use strict';
  const scenarios=window.CorporateCountdownScenarios, Engine=window.CorporateCountdownEngine;
  const app=document.getElementById('app'), announcer=document.getElementById('announcer');
  let state=null, current=null;
  const fmtDate=(date, opts={month:'long',day:'numeric',year:'numeric'})=>new Date(date+'T12:00:00').toLocaleDateString('en-US',opts);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const debriefs = window.CorporateCountdownDebriefs;
  function focusHeading(){
    window.scrollTo(0, 0);
    app.querySelector('h1')?.focus({preventScroll:true});
  }
  function announce(s){announcer.textContent=''; window.setTimeout(()=>announcer.textContent=s,30);}
  function goHome(){state=null;current=null;renderHome();focusHeading();}
  function renderHome(){
    app.innerHTML=`<section class="cover">
      <div class="cover-content">
        <h1 tabindex="-1">Corporate <span>Countdown</span></h1>
        <p class="cover-tagline">You’re the CEO. Time is running out.</p>
        <p class="cover-intro">Take charge days before a real corporate crisis. Make up to five decisions and see how your company fares.</p>
        <div class="cover-actions">
          <button class="button cover-play" id="play">Play <span aria-hidden="true">↓</span></button>
          <span>3–5 minutes per campaign</span>
        </div>
      </div>
    </section>
    <section class="campaign-section" aria-labelledby="campaign-title">
      <div class="section-heading"><h2 id="campaign-title" tabindex="-1">Choose a campaign</h2></div>
      <div class="how-strip"><span class="eyebrow">HOW TO PLAY</span><p>Choose one action per decision. The clock advances with your choices, so you can take your time.</p></div>
      <div class="campaigns">${scenarios.map(s=>`
        <article class="campaign-card" data-campaign="${esc(s.id)}">
          <div class="campaign-scene" aria-hidden="true"></div>
          <div class="campaign-copy">
            <h3>${esc(s.shortName)}</h3>
            <p class="sector">${esc(s.sector)}</p>
            <p class="card-copy">${esc(s.problem)}</p>
            <div class="card-bottom">
              <div><span class="micro-label">CRISIS DATE</span><strong>${fmtDate(s.eventDate,{month:'short',day:'numeric',year:'numeric'})}</strong></div>
              <button class="button button-dark" data-start="${esc(s.id)}" aria-label="Review brief for ${esc(s.shortName)}">Review brief <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        </article>`).join('')}</div>
    </section>`;
    document.getElementById('play').addEventListener('click',()=>{
      const title=document.getElementById('campaign-title');
      title.focus({preventScroll:true});
      title.scrollIntoView({block:'start'});
    });
    app.querySelectorAll('[data-start]').forEach(btn=>btn.addEventListener('click',()=>renderBrief(scenarios.find(s=>s.id===btn.dataset.start))));
  }
  function renderBrief(s){current=s;app.innerHTML=`<div class="back-row"><button class="text-button" id="back-home">← All campaigns</button><span class="eyebrow">SCENARIO BRIEFING</span></div><section class="brief-layout"><div class="brief-main"><div class="eyebrow">${esc(s.sector)}</div><h1 class="brief-title" tabindex="-1">${esc(s.company)}</h1><p class="brief-sub">The countdown begins ${fmtDate(s.startDate)}. The historical event is dated ${fmtDate(s.eventDate)}.</p><div class="brief-box"><span class="micro-label">WHAT’S HAPPENING</span><p>${esc(s.briefing)}</p></div><div class="brief-box muted-box"><span class="micro-label">YOUR OBJECTIVE</span><p>${esc(s.problem)}</p></div><div class="disclaimer"><strong>What the scores mean</strong><p>Liquidity, confidence, viability and funding flexibility are illustrative 0–100 indicators. They are not historical financial figures or a predictive model. A result is a fictional short-term path, not proof that the crisis could have been prevented.</p></div><button class="button button-accent button-large" id="begin">Start the countdown <span aria-hidden="true">→</span></button></div><aside class="brief-aside" data-campaign="${esc(s.id)}">
      <div class="executive-card">
        <div class="executive-portrait" aria-hidden="true"></div>
        <div class="executive-caption">
          <strong>${esc(debriefs[s.id].name)}</strong>
          <span class="micro-label">${esc(debriefs[s.id].role)}</span>
        </div>
      </div>
      <div class="timeline-card"><span class="micro-label">HISTORICAL REFERENCE</span><strong>${fmtDate(s.eventDate,{month:'long',day:'numeric',year:'numeric'})}</strong><span class="event-label">${esc(s.eventLabel)}</span><div class="timeline-line"><i></i><i></i><i></i><i></i><i></i></div><span class="timeline-caption">5 decisions · fictional scenario dates</span></div><p class="aside-note">The historical event is shown whatever happens in your run. The counterfactual choices and outcomes are made for the game.</p></aside></section>`;
    document.getElementById('back-home').addEventListener('click',goHome); document.getElementById('begin').addEventListener('click',()=>{state=Engine.makeState(s);renderRound();}); focusHeading(); announce(`${s.company} briefing. Historical event: ${s.eventLabel} on ${fmtDate(s.eventDate)}.`);
  }
  function scoreClass(n){return n>=60?'good':n>=35?'watch':'low';}
  function renderRound(){
    if(state.ended){renderResult();return;}
    const s=current, i=state.round, r=s.rounds[i], days=Engine.daysBetween(r.date,s.eventDate), last=state.history.at(-1);
    const scores=Object.entries(s.indicators).map(([key,label])=>`<div class="metric"><div class="metric-head"><span>${esc(label)}</span><strong class="${scoreClass(state.scores[key])}">${state.scores[key]}<small>/100</small></strong></div><div class="meter" role="img" aria-label="${esc(label)}: ${state.scores[key]} out of 100"><span class="${scoreClass(state.scores[key])}" style="width:${state.scores[key]}%"></span></div></div>`).join('');
    app.innerHTML=`<div class="game-top"><button class="text-button" id="exit-run">← Exit scenario</button><span class="company-label">${esc(current.shortName)}</span></div><div class="countdown-banner"><div><span class="micro-label">FICTIONAL DECISION DATE</span><strong>${fmtDate(r.date)}</strong></div><div class="countdown"><span class="micro-label">TIME TO HISTORICAL EVENT</span><strong>${days} <small>${days===1?'DAY':'DAYS'}</small></strong></div><div class="round-count"><span class="micro-label">DECISION</span><strong>0${i+1}<small> / 05</small></strong></div></div><div class="progress-track" aria-label="Decision ${i+1} of 5"><span style="width:${(i/5)*100}%"></span></div>
      <section class="decision-layout"><div class="decision-main"><div class="eyebrow">DECISION ${i+1} · ${esc(current.shortName.toUpperCase())}</div><h1 tabindex="-1">${esc(r.title)}</h1><p class="decision-prompt">${esc(r.prompt)}</p>${last?`<div class="previous-choice"><span class="micro-label">LAST MOVE</span><strong>${esc(last.choice)}</strong><p>${esc(last.detail)}</p></div>`:''}<div class="choices-label"><span class="micro-label">CHOOSE YOUR MOVE</span><span>One decision · consequences apply immediately</span></div><div class="choices">${r.choices.map((c,j)=>`<button class="choice" data-choice="${j}"><span class="choice-index">0${j+1}</span><span class="choice-text"><strong>${esc(c.title)}</strong><span>${esc(c.detail)}</span></span><span class="choice-arrow" aria-hidden="true">↗</span></button>`).join('')}</div></div><aside class="score-panel"><div class="panel-title"><span class="eyebrow">COMPANY PULSE</span><span class="illustrative">ILLUSTRATIVE</span></div><p>Higher readings indicate more room to respond.</p>${scores}<div class="score-key"><span><i class="key-dot good"></i>More resilient</span><span><i class="key-dot watch"></i>Under pressure</span><span><i class="key-dot low"></i>Critical</span></div></aside></section>`;
    document.getElementById('exit-run').addEventListener('click',goHome);
    app.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{const record=Engine.choose(current,state,Number(btn.dataset.choice)); announce(`Decision ${record.round}: ${record.choice}.`); renderRound();}));
    focusHeading(); announce(`Decision ${i+1} of 5. ${r.title}. ${days} days until the historical event.`);
  }
  function resultText(outcome){const hist=state.history.map(h=>`${h.round}. ${h.date}: ${h.choice}`).join('\n');return `Corporate Countdown — ${current.company}\nResult: ${outcome.title}\n${outcome.text}\nFinal indicators: Liquidity ${state.scores.liquidity}/100; Confidence ${state.scores.confidence}/100; Viability ${state.scores.viability}/100; Funding flexibility ${state.scores.flexibility}/100.\nYour decisions:\n${hist}\nHistorical event: ${current.eventLabel}, ${fmtDate(current.eventDate)}. ${current.historicalOutcome}`;}
  function historicalDebrief(scenario, history, outcome) {
    const lesson = debriefs[scenario.id];
    const last = history.at(-1);
    const sections = [
      ['The Real Story', lesson.story],
      ['The People Behind the Decisions', lesson.people],
      ['What Went Right or Wrong', lesson.decisions],
      ['Leadership Lessons', lesson.leadership],
      ['Corporate Governance Lessons', lesson.governance]
    ];
    return `<section class="debrief" aria-labelledby="debrief-title">
      <h2 id="debrief-title">The Real World: What Actually Happened?</h2>
      <div class="debrief-connection">
        <h3>Your run and the historical record</h3>
        <p>In the simulation, your last decision was “${esc(last.choice)}” on ${fmtDate(last.date)}. Your result was “${esc(outcome.title)}.” ${esc(lesson.comparison)} The game compresses the timeline and models fictional choices and outcomes.</p>
      </div>
      ${sections.map(([heading, content]) => `<h3>${esc(heading)}</h3><p>${esc(content)}</p>`).join('')}
      <h3>Lessons for Real Life</h3>
      <ul>${lesson.takeaways.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
      <h3>Think About It</h3>
      <p>${esc(lesson.question)}</p>
      <h3>Sources</h3>
      <ul>${lesson.sources.map(([title, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(title)}</a></li>`).join('')}</ul>
    </section>`;
  }
  function renderResult(){
    const key=state.ended, outcome=current.endings[key], label=key==='immediate'?'EARLY COLLAPSE':key==='collapse'?'HISTORICAL-TYPE OUTCOME':key==='restructuring'?'RESTRUCTURING':'ALTERNATE OUTCOME';
    const metricCards=Object.entries(current.indicators).map(([k,l])=>`<div class="result-metric"><span>${esc(l)}</span><strong class="${scoreClass(state.scores[k])}">${state.scores[k]}<small>/100</small></strong></div>`).join('');
    const records=state.history.map(h=>`<li><span class="history-date">${fmtDate(h.date,{month:'short',day:'numeric'})}</span><div><strong>${esc(h.choice)}</strong><p>${esc(h.detail)}</p></div></li>`).join('');
    app.innerHTML=`<div class="result-head"><div class="eyebrow">THE COUNTDOWN IS OVER · ${esc(label)}</div><h1 tabindex="-1">${esc(outcome.title)}</h1><p>${esc(outcome.text)}</p></div><section class="result-grid"><div class="result-card"><div class="panel-title"><span class="eyebrow">FINAL INDICATORS</span><span class="illustrative">0–100 · ILLUSTRATIVE</span></div><div class="result-metrics">${metricCards}</div><div class="historical-box"><span class="micro-label">WHAT ACTUALLY HAPPENED</span><p><strong>${esc(current.eventLabel)} · ${fmtDate(current.eventDate)}</strong></p><p>${esc(current.historicalOutcome)}</p></div></div><div class="history-card"><div class="eyebrow">YOUR DECISIONS</div><ol>${records}</ol></div></section><div class="result-actions"><button class="button button-accent" id="replay">Replay this campaign <span aria-hidden="true">↻</span></button><button class="button button-outline" id="choose-company">Choose another company</button><button class="text-button copy-button" id="copy-result">Copy result</button></div><div class="copy-fallback" id="copy-area" hidden><label for="result-summary">Select and copy your result</label><textarea id="result-summary" readonly rows="8"></textarea></div>${historicalDebrief(current,state.history,outcome)}<details class="source-details"><summary>Historical source notes</summary><p>Historical facts are summarized from the linked public records. Game choices, indicators and alternate outcomes are illustrative.</p><ul>${current.sources.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noreferrer">${esc(x.label)}</a></li>`).join('')}</ul></details>`;
    document.getElementById('replay').addEventListener('click',()=>{state=Engine.makeState(current);renderRound();}); document.getElementById('choose-company').addEventListener('click',goHome);
    document.getElementById('copy-result').addEventListener('click',async()=>{const content=resultText(outcome);try{await navigator.clipboard.writeText(content);announce('Result copied to clipboard.');document.getElementById('copy-result').textContent='Copied ✓';}catch(_){const box=document.getElementById('copy-area'),ta=document.getElementById('result-summary');box.hidden=false;ta.value=content;ta.focus();ta.select();announce('Clipboard unavailable. Result selected below; copy it with your keyboard.');}});
    focusHeading(); announce(`Run complete. ${outcome.title}. Historical event: ${current.eventLabel}.`);
  }
  document.querySelector('.wordmark').addEventListener('click', event=>{
    event.preventDefault();
    goHome();
  });
  renderHome();
})();
