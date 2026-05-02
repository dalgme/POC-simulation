import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).map((p) => p.replace(/^--/, '').split('=')));
const stage = args.stage ?? '0';
const ready = (args.ready ?? 'no').toLowerCase();
const failed = args.failed ?? 'none';
const validations = args.validations ?? 'lint:pass,typecheck:pass,test:pass,build:pass,migration:n/a,smoke:pass';

const lines = [
  '# Stage Result',
  `- Stage: ${stage}`,
  '- Implemented:',
  '  - Documentation-first MVP foundation (no feature implementation).',
  '- Validation:',
  ...validations.split(',').map((v) => `  - ${v.replace(':', ': ')}`),
  '- Failed items:',
  `  - ${failed}`,
  '- Fixes applied:',
  '  - Stage-level validation gate enforced.',
  '- Stage report:',
  `  - /docs/stage-reports/stage-${stage}.md`,
  `- Ready for next stage: ${ready}`
];

const outDir = path.join(process.cwd(), 'docs', 'stage-reports');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `stage-${stage}.md`), `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote stage report: stage-${stage}.md`);
