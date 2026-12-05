(function () {
  'use strict';
  const scenarios=window.CorporateCountdownScenarios, Engine=window.CorporateCountdownEngine;
  const app=document.getElementById('app'), announcer=document.getElementById('announcer');
  let state=null, current=null;
  const fmtDate=(date, opts={month:'long',day:'numeric',year:'numeric'})=>new Date(date+'T12:00:00').toLocaleDateString('en-US',opts);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const debriefs = window.CorporateCountdownDebriefs;
  function focusScreen(selector='h1', scroll='top'){
    const heading=app.querySelector(selector);
    if(scroll==='top') window.scrollTo({top:0,behavior:'instant'});
    if(!heading) return;
    heading.focus({preventScroll:true});
    if(scroll==='campaigns'){
      const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      heading.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});
    }else if(scroll==='nearest'){
      const bounds=heading.getBoundingClientRect();
      if(bounds.top<16 || bounds.bottom>window.innerHeight-16) heading.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  let announcement;
  function announce(message){
    if(announcement!==undefined) window.clearTimeout?.(announcement);
    announcer.textContent='';
    announcement=window.setTimeout(()=>announcer.textContent=message,30);
  }
  function goHome(atCampaigns=false){
    state=null;
    current=null;
    renderHome();
    if(atCampaigns) {
      const title=app.querySelector('#campaign-title');
      title?.focus({preventScroll:true});
      title?.scrollIntoView({block:'start',behavior:'instant'});
    } else focusScreen();
  }
  function renderHome(){
    app.innerHTML=`<section class="cover">
      <div class="cover-content">
        <h1 tabindex="-1">Corporate <span>Countdown</span></h1>
        <p class="cover-tagline">You’re the CEO. Time is running out.</p>
        <p class="cover-intro">Take charge days before a real corporate crisis. Make up to five decisions and see how your company fares.</p>
        <div class="cover-actions">
          <button class="button cover-play" id="play">Play</button>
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
    document.getElementById('play').addEventListener('click',()=>focusScreen('#campaign-title','campaigns'));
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
    document.getElementById('back-home').addEventListener('click',()=>goHome(true));
    document.getElementById('begin').addEventListener('click',()=>{state=Engine.makeState(s);renderRound();});
    focusScreen();
    announce(`${s.company} briefing. Historical event: ${s.eventLabel} on ${fmtDate(s.eventDate)}.`);
  }
  function scoreClass(n){return n>=60?'good':n>=35?'watch':'low';}

  function metricChanges(scenario, record) {
    const changes = Object.entries(scenario.indicators).flatMap(([key, label]) => {
      const delta = record.after[key] - record.before[key];
      return delta ? [`${label} ${delta>0?'+':'−'}${Math.abs(delta)}`] : [];
    });
    return changes.length ? changes.join(' · ') : 'Indicators held steady';
  }

  function renderRound(){
    if(state.ended){renderResult();return;}
    const s=current, i=state.round, r=s.rounds[i];
    const days=Engine.daysBetween(r.date,s.eventDate), last=state.history.at(-1);
    const total=s.rounds.length;
    const dateAndProgress=`<div class="countdown-banner">
      <div><span class="micro-label">FICTIONAL DECISION DATE</span><strong>${fmtDate(r.date)}</strong></div>
      <div class="countdown"><span class="micro-label">TIME TO HISTORICAL EVENT</span><strong>${days} <small>${days===1?'DAY':'DAYS'}</small></strong></div>
      <div class="round-count"><span class="micro-label">DECISION</span><strong>${i+1}<small> / ${total}</small></strong></div>
    </div>`;
    const scores=Object.entries(s.indicators).map(([key,label])=>{
      const value=state.scores[key];
      return `<div class="metric"><div class="metric-head"><span>${esc(label)}</span><strong class="${scoreClass(value)}">${value}<small>/100</small></strong></div><div class="meter" aria-hidden="true"><span class="${scoreClass(value)}" style="--meter-from:${last?.before[key]??value}%;width:${value}%"></span></div></div>`;
    }).join('');
    const decision=`<div class="decision-content">
      <div class="eyebrow">DECISION ${i+1} · ${esc(s.shortName.toUpperCase())}</div>
      <h1 tabindex="-1">${esc(r.title)}</h1>
      <p class="decision-prompt">${esc(r.prompt)}</p>
      ${last?`<div class="previous-choice"><span class="micro-label">LAST DECISION</span><strong>${esc(last.choice)}</strong><p>${esc(metricChanges(s,last))}</p></div>`:''}
      <div class="choices-label"><span class="micro-label">CHOOSE YOUR MOVE</span><span>One decision · consequences apply immediately</span></div>
      <div class="choices">${r.choices.map((c,j)=>`<button class="choice" data-choice="${j}"><span class="choice-index">0${j+1}</span><span class="choice-text"><strong>${esc(c.title)}</strong><span>${esc(c.detail)}</span></span><span class="choice-arrow" aria-hidden="true">↗</span></button>`).join('')}</div>
    </div>`;
    const progress=app.querySelector('#decision-progress');
    if(progress){
      app.querySelector('#round-countdown').innerHTML=dateAndProgress;
      app.querySelector('#decision-main').innerHTML=decision;
      app.querySelector('#score-metrics').innerHTML=scores;
      progress.setAttribute('aria-valuenow',i);
      progress.setAttribute('aria-valuetext',`${i} of ${total} decisions completed`);
      progress.firstElementChild.style.width=`${(i/total)*100}%`;
    }else{
      app.innerHTML=`<div class="game-top"><button class="text-button" id="exit-run">← Exit scenario</button><span class="company-label">${esc(s.shortName)}</span></div>
        <div id="round-countdown">${dateAndProgress}</div>
        <div id="decision-progress" class="progress-track" role="progressbar" aria-label="Campaign progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${i}" aria-valuetext="${i} of ${total} decisions completed"><span style="width:${(i/total)*100}%"></span></div>
        <section class="decision-layout">
          <div class="decision-main" id="decision-main">${decision}</div>
          <aside class="score-panel"><div class="panel-title"><span class="eyebrow">COMPANY PULSE</span><span class="illustrative">ILLUSTRATIVE</span></div><p>Higher readings indicate more room to respond.</p><div id="score-metrics" class="score-metrics">${scores}</div><div class="score-key"><span><i class="key-dot good"></i>More resilient</span><span><i class="key-dot watch"></i>Under pressure</span><span><i class="key-dot low"></i>Critical</span></div></aside>
        </section>`;
      document.getElementById('exit-run').addEventListener('click',()=>goHome(true));
    }

    let submitted=false;
    app.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',event=>{
      // Ignore a second click landing on a freshly rendered choice.
      if(submitted || event?.detail>1 || state?.round!==i) return;
      submitted=true;
      Engine.choose(s,state,Number(btn.dataset.choice));
      renderRound();
    }));
    focusScreen('h1',progress?'nearest':'top');
    announce(`${last?`Decision recorded. ${metricChanges(s,last)}. `:''}Decision ${i+1} of ${total}. ${r.title}. ${days} ${days===1?'day':'days'} until the historical event.`);
  }
  function resultText(outcome){const hist=state.history.map(h=>`${h.round}. ${h.date}: ${h.choice}`).join('\n');return `Corporate Countdown — ${current.company}\nResult: ${outcome.title}\n${outcome.text}\nFinal indicators: Liquidity ${state.scores.liquidity}/100; Confidence ${state.scores.confidence}/100; Viability ${state.scores.viability}/100; Funding flexibility ${state.scores.flexibility}/100.\nYour decisions:\n${hist}\nHistorical event: ${current.eventLabel}, ${fmtDate(current.eventDate)}. ${current.historicalOutcome}`;}
  const indicatorLessons = {
    liquidity: 'Track how many days of cash you can actually access. Agree with the board on when to switch to an emergency funding plan.',
    confidence: 'Explain losses and trade-offs early, give stakeholders verifiable numbers, and distinguish committed support from talks.',
    viability: 'Set measurable milestones for changes to the business. Ask the board to review whether the plan is still working as cash gets tighter.',
    flexibility: 'Check which funding options are executable under stress, who can authorize them, and what collateral or conditions they require.'
  };

  function runReflection(scenario, run) {
    const key = Engine.METRICS.reduce((lowest, metric) => run.scores[metric]<run.scores[lowest]?metric:lowest);
    const swing = record => record.after[key] - record.before[key];
    const turningPoint = run.history.reduce((largest, record) => Math.abs(swing(record))>Math.abs(swing(largest))?record:largest);
    const label = scenario.indicators[key];
    const change = swing(turningPoint);
    const detail = change
      ? `Its largest single-round change was ${Math.abs(change)} ${Math.abs(change)===1?'point':'points'} ${change>0?'up':'down'} on decision ${turningPoint.round}, after “${turningPoint.choice}” and that day’s simulated pressure.`
      : 'It held steady through your run.';
    return `<p class="run-reflection" data-reflection-metric="${key}"><strong>${esc(label)} finished lowest, from ${scenario.start[key]} to ${run.scores[key]}/100.</strong> ${esc(detail)} ${esc(indicatorLessons[key])}</p>`;
  }

  function historicalDebrief(scenario, run, outcome) {
    const lesson = debriefs[scenario.id];
    const last = run.history.at(-1);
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
        <p>In the simulation, your last decision was “${esc(last.choice)}.” Your result was “${esc(outcome.title)}.” ${esc(lesson.comparison)} The game compresses the timeline and models fictional choices and outcomes.</p>
        ${runReflection(scenario,run)}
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
    app.innerHTML=`<div class="result-head"><div class="eyebrow">THE COUNTDOWN IS OVER · ${esc(label)}</div><h1 tabindex="-1">${esc(outcome.title)}</h1><p>${esc(outcome.text)}</p></div><section class="result-grid"><div class="result-card"><div class="panel-title"><span class="eyebrow">FINAL INDICATORS</span><span class="illustrative">0–100 · ILLUSTRATIVE</span></div><div class="result-metrics">${metricCards}</div></div><div class="history-card"><div class="eyebrow">YOUR DECISIONS</div><ol>${records}</ol></div></section>
      ${historicalDebrief(current,state,outcome)}
      <details class="source-details"><summary>Historical source notes</summary><p>Historical facts are summarized from the linked public records. Game choices, indicators and alternate outcomes are illustrative.</p><ul>${current.sources.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noreferrer">${esc(x.label)}</a></li>`).join('')}</ul></details>
      <div class="result-actions"><button class="button button-accent" id="replay">Replay this campaign <span aria-hidden="true">↻</span></button><button class="button button-outline" id="choose-company">Choose another company</button><button class="text-button copy-button" id="copy-result">Copy result</button></div><div class="copy-fallback" id="copy-area" hidden><label for="result-summary">Select and copy your result</label><textarea id="result-summary" readonly rows="8"></textarea></div>`;
    document.getElementById('replay').addEventListener('click',()=>{state=Engine.makeState(current);renderRound();}); document.getElementById('choose-company').addEventListener('click',()=>goHome(true));
    const copyButton=document.getElementById('copy-result');
    copyButton.addEventListener('click',async()=>{
      const content=resultText(outcome);
      try{
        await navigator.clipboard.writeText(content);
        if(!copyButton.isConnected) return;
        copyButton.textContent='Copied ✓';
        announce('Result copied to clipboard.');
      }catch{
        if(!copyButton.isConnected) return;
        const box=document.getElementById('copy-area'), summary=document.getElementById('result-summary');
        box.hidden=false;
        summary.value=content;
        summary.focus();
        summary.select();
        announce('Clipboard unavailable. Result selected below. Copy it with your keyboard.');
      }
    });
    focusScreen(); announce(`Run complete. ${outcome.title}. Historical event: ${current.eventLabel}.`);
  }
  document.querySelector('.wordmark').addEventListener('click', event=>{
    event.preventDefault();
    goHome();
  });
  renderHome();
})();
