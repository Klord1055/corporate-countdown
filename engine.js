(function (root) {
  const METRICS = ['liquidity','confidence','viability','flexibility'];
  function clamp(n) { return Math.max(0, Math.min(100, n)); }
  function makeState(scenario) {
    return { scenarioId:scenario.id, round:0, scores:{...scenario.start}, flags:[], history:[], ended:null };
  }
  function daysBetween(a,b) {
    const start = Date.parse(a+'T00:00:00Z'), end = Date.parse(b+'T00:00:00Z');
    return Math.max(0, Math.round((end-start)/86400000));
  }
  function meets(scores, minimums={}) { return Object.keys(minimums).every(k => scores[k] >= minimums[k]); }
  function hasFlags(flags, rule) {
    if (rule.flag && !flags.includes(rule.flag)) return false;
    if (rule.allFlags && !rule.allFlags.every(f => flags.includes(f))) return false;
    if (rule.anyFlags && !rule.anyFlags.some(f => flags.includes(f))) return false;
    return true;
  }
  function resolve(scenario, state) {
    const r=scenario.rules, s=state.scores, f=state.flags;
    if (s.liquidity <= 0) return 'immediate';
    if (hasFlags(f,r.acquisition) && meets(s,r.acquisition.min)) return 'acquisition';
    if (meets(s,r.stabilization.min)) return 'stabilization';
    if (hasFlags(f,r.restructuring) && meets(s,r.restructuring.min)) return 'restructuring';
    return 'collapse';
  }
  function choose(scenario, state, choiceIndex) {
    if (state.ended) throw new Error('This run has ended. Start a new run to play again.');
    const round = scenario.rounds[state.round];
    if (!round || !Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= round.choices.length) throw new Error('Choose one of the available options.');
    const choice=round.choices[choiceIndex], before={...state.scores};
    for (const k of METRICS) state.scores[k] = clamp((state.scores[k] || 0) + (choice.effects[k] || 0) + (scenario.pressure[state.round][k] || 0));
    for (const flag of (choice.flags || [])) if (!state.flags.includes(flag)) state.flags.push(flag);
    const record={round:state.round+1,date:round.date,title:round.title,choice:choice.title,detail:choice.detail,before,after:{...state.scores}};
    state.history.push(record); state.round++;
    if (state.scores.liquidity <= 0 || state.round >= scenario.rounds.length) state.ended=resolve(scenario,state);
    return record;
  }
  function simulate(scenario, picks) {
    const state=makeState(scenario);
    for (const pick of picks) { if (state.ended) break; choose(scenario,state,pick); }
    return state;
  }
  const api={METRICS,clamp,makeState,daysBetween,choose,resolve,simulate};
  if (typeof module !== 'undefined' && module.exports) module.exports=api;
  root.CorporateCountdownEngine=api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
