import { readFileSync } from 'node:fs';

const screenSpecSource = readFileSync(new URL('../src/app/features/screens/screen-specs.ts', import.meta.url), 'utf8');
const routeSource = readFileSync(new URL('../src/app/screen-registry.ts', import.meta.url), 'utf8');

const routeIds = [...routeSource.matchAll(/\{\s*id:\s*'([^']+)'/g)].map((match) => match[1]);
const specBlocks = [...screenSpecSource.matchAll(/(\{\s*screenId:\s*'([^']+)'[\s\S]*?\n\s*\},)/g)];
const specIds = specBlocks.map((match) => match[2]);
const missingSpecs = routeIds.filter((routeId) => !specIds.includes(routeId));
const missingRoutes = specIds.filter((specId) => !routeIds.includes(specId));

const requiredPasses = ['uiPass', 'uxPass', 'easePass', 'validationPass', 'securityPass', 'recoveryPass'];
const incompleteSpecs = specBlocks
  .filter(([block]) => requiredPasses.some((pass) => !block.includes(pass)))
  .map((match) => match[2]);

const pageFamilyMatches = [...screenSpecSource.matchAll(/pageFamilies:\s*\[([^\]]+)\]/g)];
const pageFamilyCount = pageFamilyMatches.reduce((count, match) => count + [...match[1].matchAll(/'[^']+'/g)].length, 0);
const componentFamilyMatches = [...screenSpecSource.matchAll(/componentFamilies:\s*\[([^\]]+)\]/g)];
const componentFamilyCount = componentFamilyMatches.reduce((count, match) => count + [...match[1].matchAll(/'[^']+'/g)].length, 0);

const errors = [];
if (missingSpecs.length) errors.push(`Missing screen specs for routes: ${missingSpecs.join(', ')}`);
if (missingRoutes.length) errors.push(`Screen specs without route registry entries: ${missingRoutes.join(', ')}`);
if (incompleteSpecs.length) errors.push(`Specs missing required passes: ${incompleteSpecs.join(', ')}`);
if (pageFamilyCount < 100) errors.push(`Expected at least 100 page families, found ${pageFamilyCount}`);
if (componentFamilyCount < 60) errors.push(`Expected at least 60 component families, found ${componentFamilyCount}`);

if (errors.length) {
  console.error('Screen spec validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Screen spec validation passed: ${specIds.length} governed routes, ${pageFamilyCount} page families, ${componentFamilyCount} component families, and six-pass coverage per route.`);
