/**
 * Static data access for the Joviseo UI MCP server.
 *
 * Everything is read from files shipped with the package:
 *   data/catalog.json          — 55 items (10 free components, 37 paid components, 4 templates, 4 plugins)
 *   data/design-rules/*.md     — 6 design-rule topics
 *   guides/<id>.md             — guides for the 10 free components
 *
 * The catalog never carries a paid install URL. Paid items only have price, demo,
 * Marketplace listing (when known) and the Polar buy link.
 */

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(here, '..');
export const DATA_DIR = path.join(PACKAGE_ROOT, 'data');
export const GUIDES_DIR = path.join(PACKAGE_ROOT, 'guides');
export const RULES_DIR = path.join(DATA_DIR, 'design-rules');

export interface PropertyControl {
  key?: string;
  name: string;
  type: string;
  default?: unknown;
  options?: unknown;
  note?: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  kind: 'component' | 'plugin' | 'template';
  tier: 'free' | 'paid';
  price_usd: number;
  category: string;
  tags: string[];
  summary: string;
  when_to_use: string[];
  when_not_to_use: string;
  framer_marketplace_url: string | null;
  demo_url: string | null;
  buy_url: string | null;
  updated: string;
  install: { type: 'framer_marketplace'; url: string } | { type: 'after_purchase' };
  guide?: string;
  property_controls?: PropertyControl[] | null;
}

export interface PassInfo {
  name: string;
  price_usd: number;
  yearly_usd: number;
  url: string;
  summary: string;
}

export interface Catalog {
  meta: {
    name: string;
    version: string;
    updated: string;
    site: string;
    marketplace: string;
    counts: Record<string, number>;
    paid_component_value_usd: number;
    pass: PassInfo;
  };
  items: CatalogItem[];
}

function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(file, 'utf8')) as T;
}

export const catalog: Catalog = readJson<Catalog>(path.join(DATA_DIR, 'catalog.json'));

export const ITEMS: CatalogItem[] = catalog.items;
export const ITEMS_BY_ID: Map<string, CatalogItem> = new Map(ITEMS.map((item) => [item.id, item]));

export const PASS: PassInfo = catalog.meta.pass;

export function getItem(id: string): CatalogItem | undefined {
  return ITEMS_BY_ID.get(id);
}

export function readGuide(id: string): string | null {
  const item = getItem(id);
  if (!item || item.tier !== 'free' || !item.guide) return null;
  const file = path.join(PACKAGE_ROOT, item.guide);
  return existsSync(file) ? readFileSync(file, 'utf8') : null;
}

export const DESIGN_RULE_TOPICS = ['typography', 'color', 'spacing', 'motion', 'accessibility', 'copy'] as const;
export type DesignRuleTopic = (typeof DESIGN_RULE_TOPICS)[number];

export function readDesignRule(topic: DesignRuleTopic): string | null {
  const file = path.join(RULES_DIR, `${topic}.md`);
  return existsSync(file) ? readFileSync(file, 'utf8').trim() : null;
}
