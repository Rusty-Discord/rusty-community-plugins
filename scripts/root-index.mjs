// Writes index.json at the repository root from dist/index.json, with every `url` absolute (on
// GitHub Pages), so https://raw.githubusercontent.com/<repo>/main/index.json works as an index too.
// usage: node scripts/root-index.mjs <base url of the published files>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const base = process.argv[2]?.replace(/\/?$/, '/');
if (!base?.startsWith('https://')) throw new Error('usage: node scripts/root-index.mjs https://<pages url>/');
const index = JSON.parse(readFileSync(join(root, 'dist', 'index.json'), 'utf8'));
const absolute = index.map((entry) => ({
  ...entry,
  url: new URL(entry.url, base).href,
  ...(entry.versions
    ? {
        versions: Object.fromEntries(
          Object.entries(entry.versions).map(([version, at]) => [version, { ...at, url: new URL(at.url, base).href }]),
        ),
      }
    : {}),
}));
writeFileSync(join(root, 'index.json'), `${JSON.stringify(absolute, null, 2)}\n`);
console.log(`index.json lists ${absolute.length} plugin(s) at ${base}`);
