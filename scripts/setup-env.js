// Creates backend/.env from the example with a random local database password.
// Never overwrites an existing file.
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const target = new URL('../backend/.env', import.meta.url);
const example = new URL('../backend/.env.example', import.meta.url);

if (existsSync(target)) {
  console.log('backend/.env already exists - leaving it unchanged.');
} else {
  const password = randomBytes(18).toString('hex');
  const contents = readFileSync(example, 'utf8').replaceAll('change-me', password);
  writeFileSync(target, contents, { flag: 'wx' });
  console.log('Created backend/.env with a random local database password.');
}
