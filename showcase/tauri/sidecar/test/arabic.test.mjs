// Font & RTL layout: Apercu is bundled and declared in every page that shows text (desktop.html for the
// overlay, onboarding.css for the panel and setup guide), and RTL text keeps dir=auto / rtlFont. Run: npm test
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../../../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
for (const weight of ['regular', 'medium', 'bold']) {
  assert.ok(fs.statSync(new URL(`onboarding/fonts/Apercu ${weight}.otf`, root)).size > 10_000, `Apercu ${weight} is bundled`);
}

for (const [file, url] of [['desktop.html', 'onboarding/fonts/Apercu regular.otf'], ['onboarding/onboarding.css', 'fonts/Apercu regular.otf']]) {
  const css = read(file);
  assert.match(css, /@font-face\s*\{[^}]*font-family:\s*"Apercu";/, `${file} declares Apercu`);
  assert.ok(css.includes(url), `${file} loads the bundled Apercu font`);
}
assert.match(read('onboarding/onboarding.css'), /--mono:\s*"Apercu"/, 'the panel stack uses Apercu');

const js = (f) => read(`jarvis/${f}`);
for (const f of ['glass.js', 'ink.js', 'agent.js', 'agent-panel.js', 'agent-home.js', 'ask-bar.js', 'notch.js']) {
  assert.match(js(f), /"Apercu"/, `${f}: uses Apercu`);
}
assert.match(js('core.js'), /R\.rtlFont =/, 'rtlFont helper exists');
assert.match(js('agent.js'), /const rf = R\.rtlFont\(line\.s, fontFor\(0\)\)/, 'the bubble uses rtlFont');
assert.match(js('agent-panel.js'), /\.rp-body :dir\(rtl\)/, 'the card handles rtl');
assert.match(js('notch.js'), /\.nc-line:dir\(rtl\)/, 'the capsule handles rtl');
assert.match(js('ask-bar.js'), /ta\.dir = 'auto'/, 'typing Arabic runs right to left');

console.log('arabic tests: passed');
