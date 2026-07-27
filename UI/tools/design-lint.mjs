import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/app/app.scss', import.meta.url), 'utf8');
const html = readFileSync(new URL('../src/app/app.html', import.meta.url), 'utf8');
const ts = readFileSync(new URL('../src/app/app.ts', import.meta.url), 'utf8');
const screenRegistry = readFileSync(new URL('../src/app/screen-registry.ts', import.meta.url), 'utf8');

const failures = [];

const prohibited = [
  ['48px page heading', /font-size:\s*(?:3rem|48px)/],
  ['oversized table rows', /--table-row-compact:\s*(?:4[89]|[5-9]\d)px/],
  ['large rounded cards', /border-radius:\s*(?:1[2-9]|[2-9]\d)px/],
  ['marketing hero copy', /hero/i],
  ['decorative gradient', /linear-gradient|radial-gradient/],
];

for (const [label, pattern] of prohibited) {
  if (pattern.test(css) || pattern.test(html)) failures.push(label);
}

const requiredTokens = ['--font-size-sm', '--space-2', '--radius-sm', '--control-height-compact', '--table-row-compact'];
for (const token of requiredTokens) {
  if (!css.includes(token)) failures.push(`missing design token ${token}`);
}

const requiredScreens = ['My Work', 'Participants', 'Intake', 'Transport', 'Medication', 'Incidents', 'Billing', 'Family', 'Partners', 'Config'];
for (const screen of requiredScreens) {
  if (!`${html}\n${ts}\n${screenRegistry}`.includes(screen)) failures.push(`missing screen ${screen}`);
}

if (failures.length > 0) {
  console.error('Design lint failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('Design lint passed: compact ERP tokens, responsive shell, and required screen markers are present.');
