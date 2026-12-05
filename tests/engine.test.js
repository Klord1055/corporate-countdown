const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const scenarios = require('../scenarios.js');
const Engine = require('../engine.js');

function allRoutes(scenario) {
  const counts = Object.create(null); let completed=0; const examples=Object.create(null);
  function walk(state, picks) {
    if (state.ended) { counts[state.ended]=(counts[state.ended]||0)+1; completed++; examples[state.ended] ||= picks; return; }
    for (let i=0;i<scenario.rounds[state.round].choices.length;i++) {
      const next=Engine.makeState(scenario); Object.assign(next,{round:state.round,scores:{...state.scores},flags:[...state.flags],history:[...state.history]});
      Engine.choose(scenario,next,i); walk(next,picks.concat(i));
    }
  }
  walk(Engine.makeState(scenario),[]); return {counts,completed,examples};
}

test('three complete campaigns have five dated decisions and three choices each',()=>{
  assert.equal(scenarios.length,3);
  for(const s of scenarios){
    assert.equal(s.rounds.length,5,s.id);
    assert.ok(s.rounds.every(r=>r.choices.length===3),s.id);
    assert.ok(s.rounds.every(r=>r.date));
    assert.equal(s.rounds[0].date,s.startDate);
    assert.equal(s.rounds[4].date,s.eventDate);
    assert.ok(s.rounds.every((r,i)=>i===0||r.date>s.rounds[i-1].date),s.id);
  }
});

test('starting state is isolated for every run',()=>{
  const s=scenarios[0], a=Engine.makeState(s), b=Engine.makeState(s);
  assert.deepEqual(a.scores,s.start); a.scores.liquidity=0; a.flags.push('test');
  assert.equal(b.scores.liquidity,s.start.liquidity); assert.deepEqual(b.flags,[]);
});

test('valid choice applies effects and pressure once, records it, and advances date',()=>{
  const s=scenarios[0], st=Engine.makeState(s), expected=Engine.clamp(s.start.liquidity+s.rounds[0].choices[0].effects.liquidity+s.pressure[0].liquidity);
  const rec=Engine.choose(s,st,0);
  assert.equal(st.scores.liquidity,expected); assert.equal(st.round,1); assert.equal(st.history.length,1); assert.equal(rec.round,1);
});

test('invalid choice does not mutate the run',()=>{
  const s=scenarios[0], st=Engine.makeState(s), before=structuredClone(st);
  assert.throws(()=>Engine.choose(s,st,9)); assert.deepEqual(st,before);
  assert.throws(()=>Engine.choose(s,st,-1)); assert.throws(()=>Engine.choose(s,st,1.5));
});

test('countdown is calendar-based and ends at zero',()=>{
  assert.equal(Engine.daysBetween('2010-09-01','2010-09-23'),22);
  assert.equal(Engine.daysBetween('2023-03-10','2023-03-10'),0);
});

test('scores clamp to the illustrative 0–100 range',()=>{
  assert.equal(Engine.clamp(-1),0); assert.equal(Engine.clamp(101),100); assert.equal(Engine.clamp(38),38);
});

test('zero liquidity ends immediately and later clicks are rejected',()=>{
  const s=scenarios[0], st=Engine.makeState(s); st.scores.liquidity=3;
  // Take the option with the strongest net liquidity hit in the opening round.
  const idx=s.rounds[0].choices.reduce((best,c,i,a)=>c.effects.liquidity+s.pressure[0].liquidity<a[best].effects.liquidity+s.pressure[0].liquidity?i:best,0);
  Engine.choose(s,st,idx);
  assert.equal(st.scores.liquidity,0); assert.equal(st.ended,'immediate'); assert.throws(()=>Engine.choose(s,st,0));
});

test('final outcomes respect prerequisites and endings are defined',()=>{
  for(const s of scenarios){
    const routes=allRoutes(s);
    assert.equal(routes.completed,243,s.id);
    assert.ok(routes.counts.collapse>0,s.id+' has failure route');
    assert.ok(routes.counts.immediate>0,s.id+' has liquidity exhaustion route');
    assert.ok(Object.keys(routes.counts).some(k=>!['collapse','immediate'].includes(k)),s.id+' has a rescue route');
    for(const key of Object.keys(routes.counts))assert.ok(s.endings[key],`${s.id}: missing ending ${key}`);
    console.log(`${s.company}: ${JSON.stringify(routes.counts)}`);
  }
});

test('engine exposes alternate acquisition, stabilization and negotiated routes only when qualified',()=>{
  for(const s of scenarios){
    const {counts,examples}=allRoutes(s);
    for(const key of ['acquisition','stabilization','restructuring']){
      if(counts[key]) assert.equal(Engine.simulate(s,examples[key]).ended,key,`${s.id}: ${key}`);
    }
  }
});

test('replay starts clean and scenarios cannot leak flags or scores',()=>{
  const first=Engine.simulate(scenarios[0],[0,0,0,0,0]), replay=Engine.makeState(scenarios[0]), other=Engine.makeState(scenarios[1]);
  assert.equal(first.ended!==null,true); assert.equal(replay.round,0); assert.deepEqual(replay.flags,[]); assert.deepEqual(replay.scores,scenarios[0].start);
  assert.deepEqual(other.scores,scenarios[1].start); assert.notEqual(other.scenarioId,replay.scenarioId);
});

test('single-file launch copy exactly matches source and embeds no local dependencies',()=>{
  const standalone=fs.readFileSync(path.join(__dirname,'..','Corporate_Countdown.html'),'utf8');
  const root=path.join(__dirname,'..');
  const style=standalone.match(/<style>\s*([\s\S]*?)\s*<\/style>/);
  const scripts=[...standalone.matchAll(/<script>\s*([\s\S]*?)\s*<\/script>/g)].map(m=>m[1].trim());
  assert.ok(style,'standalone styles are embedded');
  assert.equal(style[1].trim(),fs.readFileSync(path.join(root,'styles.css'),'utf8').trim());
  assert.deepEqual(scripts,['scenarios.js','engine.js','debriefs.js','app.js'].map(file=>fs.readFileSync(path.join(root,file),'utf8').trim()));
  assert.doesNotMatch(standalone,/<script[^>]+src=/i);
  assert.doesNotMatch(standalone,/<link[^>]+href="styles\.css"/i);
});
