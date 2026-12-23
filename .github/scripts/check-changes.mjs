// Stops the mistakes that are hard to undo in a public repository with many people.
// Usage: node .github/scripts/check-changes.mjs origin/main
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const base = process.argv[2] ?? 'origin/main';
const MAX_MB = 25;
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });

const problems = [];
const fields = git('diff', '--name-status', '--no-renames', '-z', `${base}...HEAD`).split('\0');

for (let i = 0; i + 1 < fields.length; i += 2) {
  const [status, file] = [fields[i], fields[i + 1]];
  const name = file.split('/').pop();

  if (/^backend\/src\/database\/\d.*\.sql$/.test(file) && status !== 'A') {
    problems.push(`${file}: ky skedar i databazës është në main dhe nuk ndryshohet më. Shto një skedar të ri.`);
  }
  if (status === 'D') continue;

  if (/^\.env/.test(name) && !name.endsWith('.example')) {
    problems.push(`${file}: skedarët .env kanë fjalëkalime dhe nuk hyjnë kurrë në repo. Hiqe dhe ndërroji çelësat.`);
  }
  if (/(^|\/)(node_modules|dist)\//.test(file)) {
    problems.push(`${file}: ky skedar krijohet vetë dhe nuk hyn në repo.`);
  }
  const megabytes = statSync(file).size / 1024 / 1024;
  if (megabytes > MAX_MB) {
    problems.push(`${file}: ${megabytes.toFixed(1)} MB. Kufiri është ${MAX_MB} MB, sepse mbetet përgjithmonë në repo.`);
  }
}

if (problems.length) {
  console.error('Para se të bashkohet, ndreqi këto:\n');
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
console.log('Skedarët janë në rregull.');
