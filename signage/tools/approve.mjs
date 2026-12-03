// Run only when the finished Rain, Water and Moon are independently live verified.
// This affects the local checkout only, and never deploys.
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = new URL('../../', import.meta.url);
if (process.argv.slice(2).join(' ') !== '--approve-live rain water moon') {
  throw Error('Pass --approve-live rain water moon only after recording all three live review outcomes.');
}
const tools = new URL('./', import.meta.url);
const cwd = fileURLToPath(root);
execFileSync('python', [fileURLToPath(new URL('sync-artwork.py', tools)), cwd, '--check'], {stdio:'inherit'});
const manifest = new URL('../works.js', import.meta.url);
const file = await readFile(manifest, 'utf8');
if ([...file.matchAll(/status: 'prototype'/g)].length !== 3) throw Error('Expected three and only three prototype entries.');
await writeFile(manifest, file.replaceAll("status: 'prototype'", "status: 'approved'"));
execFileSync(process.execPath, [fileURLToPath(new URL('build-sw.mjs', tools))], {stdio:'inherit'});
console.log('Three live-reviewed cards enabled locally. Re-run standard-mode, offline and live checks before calling signage complete.');
