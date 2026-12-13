// Rewrites the plugin table in README.md between the PLUGINS_TABLE markers from dist/index.json.
// usage: node scripts/readme.mjs   (after node build.mjs)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const index = JSON.parse(readFileSync(join(root, 'dist', 'index.json'), 'utf8'));
const cell = (text) => String(text ?? '').replaceAll('|', '\\|');
const title = (name) => name.split(/[-_]/).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
const rows = index
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((plugin) => {
    const authors = [plugin.author, ...(plugin.contributors ?? [])].map(cell).join(', ');
    const platform = plugin.platform ? [plugin.platform].flat().join(', ') : 'all';
    return `| [${title(plugin.name)}](plugins/${plugin.name}) | ${cell(plugin.description)} | ${authors} | ${platform} | ${plugin.version} |`;
  });
const table = [
  '| Name | Description | Authors | Platforms | Version |',
  '| --- | --- | --- | --- | --- |',
  ...rows,
].join('\n');
const path = join(root, 'README.md');
const readme = readFileSync(path, 'utf8');
const begin = '<!-- PLUGINS_TABLE_BEGIN -->';
const end = '<!-- PLUGINS_TABLE_END -->';
const start = readme.indexOf(begin);
const stop = readme.indexOf(end);
if (start === -1 || stop === -1) throw new Error('README.md has no PLUGINS_TABLE markers');
writeFileSync(path, `${readme.slice(0, start + begin.length)}\n\n${table}\n\n${readme.slice(stop)}`);
console.log(`README.md lists ${rows.length} plugin(s)`);
