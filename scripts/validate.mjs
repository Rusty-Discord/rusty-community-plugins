// Checks a pull request beyond what build.mjs checks: every plugin it changes raises its version
// above the published one, new plugins don't take a published name, sources are readable, and
// only plugin folders change unless a maintainer says otherwise (reported, not failed).
//
// usage: node scripts/validate.mjs --base <git ref> [--published <index url>]
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { checkManifest, discover, loadManifest } from '../build.mjs';

const root = join(import.meta.dirname, '..');
const plugins = join(root, 'plugins');
const args = process.argv.slice(2);
const option = (flag) => {
  const at = args.indexOf(flag);
  return at === -1 ? undefined : args[at + 1];
};
const base = option('--base') ?? 'origin/main';
const published = option('--published') ?? 'https://rusty-discord.github.io/rusty-community-plugins/index.json';

/** -1, 0 or 1, comparing MAJOR.MINOR.PATCH and treating a pre-release as lower. */
export function compareVersions(a, b) {
  const split = (version) => {
    const [core, pre] = version.split('-', 2);
    return { parts: core.split('.').map(Number), pre };
  };
  const x = split(a);
  const y = split(b);
  for (let i = 0; i < 3; i++) {
    if ((x.parts[i] ?? 0) !== (y.parts[i] ?? 0)) return (x.parts[i] ?? 0) < (y.parts[i] ?? 0) ? -1 : 1;
  }
  if (x.pre === y.pre) return 0;
  if (x.pre === undefined) return 1;
  if (y.pre === undefined) return -1;
  return x.pre < y.pre ? -1 : 1;
}

function changedFiles() {
  const out = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], { cwd: root, encoding: 'utf8' });
  return out.split('\n').filter(Boolean);
}

async function publishedVersions() {
  try {
    const res = await fetch(published);
    if (!res.ok) return new Map();
    const index = await res.json();
    return new Map(index.map((entry) => [entry.name, entry.version]));
  } catch {
    // The first deploy has no index yet.
    return new Map();
  }
}

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) : [path];
  });
}

async function main() {
  const errors = [];
  const notes = [];
  const changed = changedFiles();
  const touched = new Set(
    changed.filter((file) => file.startsWith('plugins/')).map((file) => file.split('/')[1]),
  );
  const outside = changed.filter((file) => !file.startsWith('plugins/'));
  if (outside.length > 0) notes.push(`changes outside plugins/ (a maintainer must approve them): ${outside.join(', ')}`);

  const versions = await publishedVersions();
  const present = new Set(discover(plugins));
  for (const name of [...touched].sort()) {
    if (!present.has(name)) {
      notes.push(`${name}: removed`);
      continue;
    }
    const manifest = await loadManifest(plugins, name);
    for (const problem of checkManifest(name, manifest)) errors.push(`${name}: ${problem}`);
    const before = versions.get(name);
    if (before === undefined) {
      notes.push(`${name}: new plugin, ${manifest.version}`);
    } else if (compareVersions(manifest.version, before) <= 0) {
      errors.push(`${name}: version ${manifest.version} must be higher than the published ${before}`);
    } else {
      notes.push(`${name}: ${before} -> ${manifest.version}`);
    }
    for (const file of sourceFiles(join(plugins, name))) {
      const text = readFileSync(file, 'utf8');
      const rel = file.slice(root.length + 1).replaceAll('\\', '/');
      if (/\.(js|jsx|ts|tsx)$/.test(file) && text.split('\n').some((line) => line.length > 500)) {
        errors.push(`${rel}: a line over 500 characters looks minified; submit readable source`);
      }
      if (/\.(min\.js|wasm|so|dll|dylib|exe|apk|zip)$/.test(file)) {
        errors.push(`${rel}: binaries and minified files aren't accepted; the CI builds plugins from source`);
      }
      if (/node_modules|package\.json$/.test(rel)) {
        errors.push(`${rel}: plugins can't bring their own packages; ask in the pull request to add one to the root package.json`);
      }
    }
  }

  for (const note of notes) console.log(`note: ${note}`);
  if (errors.length > 0) {
    for (const error of errors) console.error(`error: ${error}`);
    process.exit(1);
  }
  console.log(`ok: ${touched.size} plugin folder(s) checked`);
}

if (process.argv[1]?.endsWith('validate.mjs')) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
