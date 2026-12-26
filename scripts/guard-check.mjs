#!/usr/bin/env node
/**
 * Guard check — ensures the public repository never contains a Framer component
 * install URL or a secret.
 *
 * Scans every text file outside node_modules/, dist/ and .git/:
 *   1. no Framer component module URL (module URLs live under framer.com, path /m/)
 *   2. no internal install-link key anywhere
 *   3. paid catalog items: install.type === "after_purchase", buy_url on buy.polar.sh
 *   4. free catalog items: install.type === "framer_marketplace", Marketplace URL
 *   5. no obvious secret material (Polar API tokens, private keys, bearer tokens)
 *
 * Exit code 0 = clean. Exit code 1 = a guard failed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage', 'tmp']);
const TEXT_EXT = new Set(['.ts', '.js', '.mjs', '.cjs', '.json', '.md', '.txt', '.yaml', '.yml', '.html', '.css', '.py', '.sh']);
const INSTALL_URL_RE = new RegExp('framer\\.com' + '\\/m\\/', 'i');
const INSTALL_KEY = 'install' + '_url';
const INSTALL_KEY_RE = new RegExp('\\b' + INSTALL_KEY + '\\b');
const SECRET_RES = [
  new RegExp('polar_' + 'oat_[A-Za-z0-9]'),
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  new RegExp('\\bsk_' + '(live|test)_[A-Za-z0-9]{10,}'),
  new RegExp('\\bBearer\\s+[A-Za-z0-9._-]{20,}'),
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name), out);
    } else if (TEXT_EXT.has(path.extname(entry.name).toLowerCase())) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

const failures = [];
const files = walk(root);

for (const file of files) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8');
  if (INSTALL_URL_RE.test(text)) failures.push(`install URL pattern found in ${rel}`);
  if (INSTALL_KEY_RE.test(text)) failures.push(`internal install key found in ${rel}`);
  for (const re of SECRET_RES) {
    if (re.test(text)) failures.push(`possible secret (${re}) in ${rel}`);
  }
}

const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data', 'catalog.json'), 'utf8'));
for (const item of catalog.items) {
  if (item.tier === 'paid') {
    if (!item.install || item.install.type !== 'after_purchase') failures.push(`paid item ${item.id} install.type != after_purchase`);
    if (item.install && 'url' in item.install) failures.push(`paid item ${item.id} has install.url`);
    if (!item.buy_url || !item.buy_url.startsWith('https://buy.polar.sh/')) failures.push(`paid item ${item.id} buy_url is not a Polar link`);
  } else {
    if (!item.install || item.install.type !== 'framer_marketplace') failures.push(`free item ${item.id} install.type != framer_marketplace`);
    if (!item.framer_marketplace_url || !item.framer_marketplace_url.startsWith('https://www.framer.com/marketplace/')) failures.push(`free item ${item.id} marketplace URL missing`);
  }
}

console.log(`guard-check: scanned ${files.length} files, ${catalog.items.length} catalog items`);
if (failures.length > 0) {
  for (const f of failures) console.error('FAIL:', f);
  process.exit(1);
}
console.log('guard-check: OK — 0 install URLs, 0 secrets, all paid items install.type=after_purchase');
