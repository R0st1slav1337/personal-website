// Zero-dependency quality checks for the static site. Run: node scripts/check-site.mjs
// Used locally and in GitHub Actions (.github/workflows/checks.yml). Exit code 1 if any check fails.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = process.cwd();
const errors = [];
const fail = (msg) => errors.push(msg);

// ---------- 1. Translations: same keys in every language, every used key exists, no unused keys ----------
const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`]);

const langFiles = readdirSync(join(root, 'i18n')).filter((f) => f.endsWith('.json'));
const keySets = {};
for (const file of langFiles) {
  try {
    keySets[file] = new Set(flatten(JSON.parse(readFileSync(join(root, 'i18n', file), 'utf8'))));
  } catch (e) {
    fail(`i18n/${file}: invalid JSON (${e.message})`);
  }
}
const [refFile, refKeys] = Object.entries(keySets).find(([f]) => f === 'en.json') || [];
if (!refKeys) fail('i18n/en.json is missing');
for (const [file, keys] of Object.entries(keySets)) {
  for (const k of refKeys) if (!keys.has(k)) fail(`i18n/${file}: missing key "${k}"`);
  for (const k of keys) if (!refKeys.has(k)) fail(`i18n/${file}: extra key "${k}" not in ${refFile}`);
}

// ---------- 2. HTML pages ----------
const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
const usedKeys = new Set();

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const where = (msg) => fail(`${page}: ${msg}`);

  for (const m of html.matchAll(/data-i18n(?:-placeholder|-aria|-alt)?="([^"]+)"/g)) {
    usedKeys.add(m[1]);
    if (refKeys && !refKeys.has(m[1])) where(`uses unknown translation key "${m[1]}"`);
  }

  if (!/<html[^>]*\slang="[a-z]{2}"/.test(html)) where('missing <html lang>');
  if (!/<meta charset="UTF-8">/i.test(html)) where('missing <meta charset="UTF-8">');
  if (!/<title[^>]*>[^<]+<\/title>/.test(html)) where('missing <title>');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) where(`expected exactly one <h1>, found ${h1}`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]+"/.test(m[0])) where(`image without alt text: ${m[0].slice(0, 60)}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener[^"]*"/.test(m[0])) where(`target="_blank" link without rel="noopener": ${m[0].slice(0, 80)}`);
  }
  // CSP: script-src 'self' forbids inline scripts and inline event handlers; style attributes are blocked too
  for (const m of html.matchAll(/<script\b([^>]*)>/g)) {
    if (!/\ssrc="/.test(m[1])) where('inline <script> (blocked by the Content-Security-Policy)');
  }
  if (/\son[a-z]+="/i.test(html)) where('inline event handler attribute (blocked by the CSP)');
  if (/\sstyle="/i.test(html)) where('inline style attribute (blocked by the CSP)');
  if (/TODO|lorem ipsum/i.test(html)) where('placeholder text (TODO / lorem ipsum)');

  // local links and assets must exist
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|#|data:)/.test(url)) continue;
    const path = url.split(/[?#]/)[0];
    if (!path) continue;
    const file = path.startsWith('/') ? join(root, path) : join(dirname(join(root, page)), path);
    if (!existsSync(file)) where(`broken local link or asset: ${url}`);
  }
}

if (refKeys) for (const k of refKeys) if (!usedKeys.has(k)) fail(`i18n: key "${k}" is not used by any page`);

// ---------- Result ----------
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) found:\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages and ${langFiles.length} language files passed (${refKeys.size} keys each).`);
