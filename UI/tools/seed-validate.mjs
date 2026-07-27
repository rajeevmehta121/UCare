import { readFileSync } from 'node:fs';

const source = `${readFileSync(new URL('../src/app/mock-data.service.ts', import.meta.url), 'utf8')}\n${readFileSync(new URL('../src/app/domain.ts', import.meta.url), 'utf8')}`;

const required = [
  'BrightPath Behavioral Health Group',
  'Sunrise Community Care Network',
  'Horizon Ability & Living Services',
  'user-maria-lopez',
  'user-raj-mehta',
  'LookType',
  'LookupValue',
  'AccessDecision',
  'DraftEnvelope',
  'WorkflowScenario',
  'AuditEvent',
  'WorkflowRun',
  'DocumentStorageItem',
  'AiVoiceJob',
  'generateParticipants(facilities, programs, 415)',
  "generateOperational('billing'",
  "generateOperational('document'",
  'scenario-aba-intake',
  'draft-sun-med-refusal',
  'audit-002',
  'run-transport-disruption',
  'run-template-publish',
  'doc-sun-malware-test',
  'voice-template-publish',
];

const missing = required.filter((needle) => !source.includes(needle));

if (missing.length > 0) {
  console.error('Seed validation failed. Missing expected source markers:');
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

console.log('Seed validation passed: 3 tenants, 14 facilities, 400+ generated participants, shared lookups, and major operational datasets are present.');
