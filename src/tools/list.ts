/**
 * list_components — browse the catalog. Defaults to the 10 free components.
 */

import { ITEMS, PASS, type CatalogItem } from '../data.js';
import type { ListComponentsArgs } from '../schemas.js';

export interface ListedItem {
  id: string;
  name: string;
  tier: 'free' | 'paid';
  kind: string;
  price_usd: number;
  category: string;
  summary: string;
  marketplace_url: string | null;
  demo_url: string | null;
  buy_url?: string;
}

const MAX_RESULTS = 50;

function toListed(item: CatalogItem): ListedItem {
  const out: ListedItem = {
    id: item.id,
    name: item.name,
    tier: item.tier,
    kind: item.kind,
    price_usd: item.price_usd,
    category: item.category,
    summary: item.summary,
    marketplace_url: item.framer_marketplace_url,
    demo_url: item.demo_url,
  };
  if (item.tier === 'paid' && item.buy_url) out.buy_url = item.buy_url;
  return out;
}

function matchesQuery(item: CatalogItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [item.id, item.name, item.category, item.summary, ...item.tags].join(' ').toLowerCase();
  return q
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

export function runListComponents(args: ListComponentsArgs) {
  const tier = args.tier ?? 'free';
  const filtered = ITEMS.filter((item) => {
    if (tier !== 'all' && item.tier !== tier) return false;
    if (args.kind && item.kind !== args.kind) return false;
    if (args.category && item.category.toLowerCase() !== args.category.toLowerCase()) return false;
    if (typeof args.max_price === 'number' && item.price_usd > args.max_price) return false;
    if (args.query && !matchesQuery(item, args.query)) return false;
    return true;
  }).sort((a, b) => {
    if (a.tier !== b.tier) return a.tier === 'free' ? -1 : 1;
    if (a.price_usd !== b.price_usd) return a.price_usd - b.price_usd;
    return a.name.localeCompare(b.name);
  });

  const items = filtered.slice(0, MAX_RESULTS).map(toListed);
  return {
    tier,
    total: filtered.length,
    returned: items.length,
    items,
    pass: {
      name: PASS.name,
      price_usd: PASS.price_usd,
      yearly_usd: PASS.yearly_usd,
      url: PASS.url,
      summary: PASS.summary,
    },
  };
}
