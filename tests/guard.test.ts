import { describe, expect, it } from './harness.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ITEMS } from '../src/data.js';
import { runGetInstallSnippet } from '../src/tools/install-snippet.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data', 'catalog.json'), 'utf8'));

// Build the patterns by concatenation so this test file itself never carries the literal strings it guards against.
const MODULE_URL = new RegExp('framer\\.com' + '\\/m\\/');
const INSTALL_KEY = 'install' + '_url';

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', '.git', 'coverage', 'tmp'].includes(entry.name)) continue;
      walk(path.join(dir, entry.name), out);
    } else if (/\.(ts|js|mjs|json|md|txt|yaml|yml)$/.test(entry.name)) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

describe('guardrail: no paid install links or secrets in the public repository', () => {
  it('catalog has 55 items: 10 free components, 37 paid components, 4 templates, 4 plugins', () => {
    expect(catalog.items.length).toBe(55);
    const free = catalog.items.filter((i: any) => i.tier === 'free');
    const paidComp = catalog.items.filter((i: any) => i.tier === 'paid' && i.kind === 'component');
    const templates = catalog.items.filter((i: any) => i.kind === 'template');
    const plugins = catalog.items.filter((i: any) => i.kind === 'plugin');
    expect(free.length).toBe(10);
    expect(paidComp.length).toBe(37);
    expect(templates.length).toBe(4);
    expect(plugins.length).toBe(4);
    const total = paidComp.reduce((s: number, i: any) => s + i.price_usd, 0);
    expect(total).toBe(425);
  });

  it('paid items have no install key and install.type is after_purchase', () => {
    for (const item of catalog.items.filter((i: any) => i.tier === 'paid')) {
      expect(Object.prototype.hasOwnProperty.call(item, INSTALL_KEY)).toBe(false);
      expect(item.install.type).toBe('after_purchase');
      expect(Object.prototype.hasOwnProperty.call(item.install, 'url')).toBe(false);
    }
  });

  it('paid items all carry a Polar buy_url', () => {
    for (const item of catalog.items.filter((i: any) => i.tier === 'paid')) {
      expect(String(item.buy_url).startsWith('https://buy.polar.sh/')).toBe(true);
    }
  });

  it('free items use the Framer Marketplace URL and install.type framer_marketplace', () => {
    for (const item of catalog.items.filter((i: any) => i.tier === 'free')) {
      expect(item.install.type).toBe('framer_marketplace');
      expect(String(item.install.url).startsWith('https://www.framer.com/marketplace/components/')).toBe(true);
      expect(item.install.url).toBe(item.framer_marketplace_url);
    }
  });

  it('no file in src, data, guides, README, llms.txt contains a Framer component module URL', () => {
    const files = walk(root);
    expect(files.length).toBeGreaterThan(20);
    const offenders: string[] = [];
    for (const file of files) {
      if (MODULE_URL.test(fs.readFileSync(file, 'utf8'))) offenders.push(path.relative(root, file));
    }
    expect(offenders).toEqual([]);
  });

  it('catalog JSON never mentions the internal install key or a module URL', () => {
    const raw = fs.readFileSync(path.join(root, 'data', 'catalog.json'), 'utf8');
    expect(raw.includes(INSTALL_KEY)).toBe(false);
    expect(MODULE_URL.test(raw)).toBe(false);
  });

  it('get_install_snippet returns only buy_url and pass_url for paid ids', () => {
    const result = runGetInstallSnippet({ ids: ['bento-grid-pro', 'reading-progress-bar'], context: 'framer' });
    const paid = result.snippets.find((s) => s.id === 'bento-grid-pro')!;
    expect(paid.tier).toBe('paid');
    expect(paid.buy_url).toBe('https://buy.polar.sh/polar_cl_4AW5i5PiketTEeEJ9pHuGIKI9yX2goRe6I12g3htKOF');
    expect(paid.pass_url).toBe('https://joviseo.vercel.app/#pass');
    expect(Object.keys(paid).sort()).toEqual(['buy_url', 'demo_url', 'id', 'name', 'pass_url', 'price_usd', 'text', 'tier']);
    expect(JSON.stringify(paid).includes('framer.com/m')).toBe(false);
    const urls = (paid.text.match(/https?:\/\/\S+/g) ?? []).map((u) => u.replace(/[.,;:]+$/, ''));
    expect(urls.length).toBe(2);
    for (const u of urls) {
      expect(u === paid.buy_url || u === paid.pass_url).toBe(true);
    }
  });

  it('get_install_snippet free id has install steps and no Polar link', () => {
    const result = runGetInstallSnippet({ ids: ['reading-progress-bar'] });
    const free = result.snippets[0];
    expect(free.tier).toBe('free');
    expect(free.text).toContain(free.marketplace_url);
    expect(free.text.includes('buy.polar.sh')).toBe(false);
    expect(free.marketplace_url).toBe('https://www.framer.com/marketplace/components/reading-progress-bar/');
  });

  it('ITEMS exported by the server match the catalog file', () => {
    expect(ITEMS.length).toBe(55);
    expect(ITEMS.filter((i) => i.tier === 'free').length).toBe(10);
  });
});
