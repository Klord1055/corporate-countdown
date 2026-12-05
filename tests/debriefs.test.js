const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const scenarios = require('../scenarios.js');
const engine = require('../engine.js');
const debriefs = require('../debriefs.js');

const root = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

function mountGame() {
  const handlers = new Map();
  let html = '';
  const app = {
    get innerHTML() { return html; },
    set innerHTML(value) { html = value; handlers.clear(); },
    querySelector() { return null; },
    querySelectorAll(selector) {
      const key = selector === '[data-start]' ? 'start' : 'choice';
      const matches = html.matchAll(new RegExp('data-' + key + '="([^"]+)"', 'g'));
      return Array.from(matches, match => ({
        dataset: { [key]: match[1] },
        addEventListener: (_, fn) => handlers.set(key + ':' + match[1], fn)
      }));
    }
  };
  const document = {
    getElementById(id) {
      if (id === 'app') return app;
      if (id === 'announcer') return {};
      return { addEventListener: (_, fn) => handlers.set(id, fn) };
    },
    querySelector() { return { addEventListener() {} }; }
  };
  const window = {
    CorporateCountdownScenarios: scenarios,
    CorporateCountdownEngine: engine,
    CorporateCountdownDebriefs: debriefs,
    scrollTo() {},
    setTimeout(fn) { fn(); }
  };
  vm.runInNewContext(code, { document, window });
  return {
    read: () => html,
    click(key) {
      assert.ok(handlers.has(key), 'Missing control: ' + key);
      handlers.get(key)();
    }
  };
}

test('all 729 routes render the correct historical debrief and the actual final choice', () => {
  let checked = 0;
  for (const scenario of scenarios) {
    const lesson = debriefs[scenario.id];
    assert.ok(lesson.sources.every(([, url]) => new URL(url).protocol === 'https:'));
    assert.ok(lesson.takeaways.length >= 3 && lesson.takeaways.length <= 5);
    for (let route = 0; route < 243; route++) {
      const choices = [...route.toString(3).padStart(5, '0')].map(Number);
      const expected = engine.makeState(scenario);
      const game = mountGame();
      assert.ok(game.read().indexOf('HOW TO PLAY') < game.read().indexOf('class="campaigns"'));
      game.click('start:' + scenario.id);
      assert.ok(game.read().includes(lesson.name));
      assert.ok(game.read().includes(lesson.role));
      assert.ok(!game.read().includes('FICTIONAL PLAYER CHARACTER'));
      game.click('begin');
      for (const choice of choices) {
        engine.choose(scenario, expected, choice);
        game.click('choice:' + choice);
        if (expected.ended) break;
      }
      const result = game.read();
      assert.ok(result.includes('The Real World: What Actually Happened?'));
      assert.ok(result.includes(lesson.story), scenario.id);
      const connection = result.split('class="debrief-connection"')[1].split('</div>')[0];
      assert.ok(connection.includes(expected.history.at(-1).choice.replaceAll('&', '&amp;')));
      assert.ok(connection.includes(scenario.endings[expected.ended].title));
      game.click('replay');
      assert.ok(!game.read().includes('id="debrief-title"'));
      checked++;
    }
  }
  assert.equal(checked, 729);
});
