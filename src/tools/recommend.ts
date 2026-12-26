/**
 * recommend_for_page — deterministic, rule-based recommendations for a page type.
 *
 * Scoring:
 *   - page_type -> candidate ids (hand-curated map below)
 *   - each `needs` token found in tags/summary/name adds +3
 *   - free items get +1
 *   - lower price gets a small bonus (max +1.5 at $0)
 * budget "free" removes paid items.
 * The result mixes free and paid (0-2 free, 2-4 paid when budget is "any").
 */

import { ITEMS, ITEMS_BY_ID, PASS, type CatalogItem } from '../data.js';
import type { RecommendForPageArgs } from '../schemas.js';

const PAGE_MAP: Record<string, string[]> = {
  'saas-landing': [
    'typing-effect-text',
    'dark-mode-toggle',
    'text-scramble-button',
    'animated-chart',
    'feature-tabs',
    'live-pricing-toggle',
    'live-pricing-table',
    'searchable-faq',
    'bento-grid-pro',
    'review-wall-pro',
    'metric-counter-pro',
    'stepwise-form-pro',
  ],
  pricing: [
    'live-pricing-toggle',
    'live-pricing-slider',
    'live-pricing-table',
    'searchable-faq',
    'coupon-code-box',
    'countdown-timer',
    'review-wall-pro',
  ],
  blog: [
    'reading-progress-bar',
    'article-toc',
    'article-image-zoom',
    'scroll-to-top-ring',
    'searchable-faq',
    'info-tooltip',
  ],
  docs: ['info-tooltip', 'dark-mode-toggle', 'article-toc', 'searchable-faq', 'reading-progress-bar'],
  portfolio: [
    'bento-grid-pro',
    'warp-scroll-gallery',
    'hover-spotlight-card',
    'magnetic-pull-button',
    'text-scramble-button',
    'before-after-compare',
    'synced-hotspots',
    '3d-flipbook-pro',
  ],
  'ecommerce-sale': [
    'countdown-timer',
    'exit-offer-popup',
    'sticky-cta-bar',
    'coupon-code-box',
    'quick-order-cart',
    'review-wall-pro',
    'synced-carousel',
    'logo-marquee-pro',
  ],
  'guesthouse-booking': [
    'stay-quote-calendar',
    'studio-quote-planner',
    'synced-accordion',
    'synced-hotspots',
    'before-after-compare',
    'review-wall-pro',
    'store-locator-map',
    'synced-globe',
  ],
  agency: ['hover-spotlight-card', 'magnetic-pull-button', 'synced-deck', 'review-wall-pro', 'stepwise-form-pro', 'bento-grid-pro'],
  event: ['countdown-timer', 'stay-quote-calendar', 'feature-tabs', 'searchable-faq', 'synced-globe', 'glide-mega-menu'],
  'store-locator': ['store-locator-map', 'store-locator-google-maps-edition', 'synced-globe', 'synced-accordion', 'info-tooltip'],
  form: ['stepwise-form-pro', 'stepwise-form-for-framer-forms', 'klaviyo-growth-pro', 'info-tooltip'],
};

const FALLBACK = ['typing-effect-text', 'dark-mode-toggle', 'searchable-faq', 'feature-tabs', 'bento-grid-pro', 'review-wall-pro'];

function tokenize(needs?: string[]): string[] {
  if (!needs) return [];
  return needs
    .flatMap((n) => n.toLowerCase().split(/\s+/))
    .map((t) => t.replace(/[^a-z0-9-]/g, ''))
    .filter((t) => t.length > 2);
}

function scoreItem(item: CatalogItem, tokens: string[]): number {
  const haystack = [item.id, item.name, item.category, item.summary, ...item.tags].join(' ').toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) score += 3;
  }
  if (item.tier === 'free') score += 1;
  score += Math.max(0, 1.5 - item.price_usd / 20);
  return score;
}

function nextStep(item: CatalogItem): string {
  if (item.tier === 'free') {
    return `Free. Get it on Framer Marketplace: ${item.framer_marketplace_url}`;
  }
  return `Buy ${item.name} ($${item.price_usd}): ${item.buy_url} — or get all 37 components for $${PASS.price_usd} once: ${PASS.url}`;
}

function whyLine(item: CatalogItem, matchedTokens: string[]): string {
  if (matchedTokens.length > 0) {
    return `Matches "${matchedTokens.join('", "')}" · ${item.summary}`;
  }
  return item.summary;
}

export function runRecommendForPage(args: RecommendForPageArgs) {
  const budget = args.budget ?? 'any';
  const pageKey = args.page_type.trim().toLowerCase();
  const candidateIds = PAGE_MAP[pageKey] ?? FALLBACK;
  const tokens = tokenize(args.needs);

  let pool: CatalogItem[] = candidateIds.map((id) => ITEMS_BY_ID.get(id)).filter((x): x is CatalogItem => Boolean(x));

  // needs that are not in the page map: widen the pool with any matching item in the catalog
  if (tokens.length > 0) {
    const extra = ITEMS.filter(
      (item) => item.kind === 'component' && !pool.includes(item) && scoreItem(item, tokens) >= 3,
    );
    pool = [...pool, ...extra];
  }

  if (budget === 'free') pool = pool.filter((item) => item.tier === 'free');
  if (pool.length === 0) pool = ITEMS.filter((item) => item.kind === 'component' && item.tier === 'free');

  const scored = pool
    .map((item) => {
      const matched = tokens.filter((t) =>
        [item.id, item.name, item.category, item.summary, ...item.tags].join(' ').toLowerCase().includes(t),
      );
      return { item, score: scoreItem(item, tokens) + matched.length * 0.01, matched };
    })
    .sort((a, b) => b.score - a.score || a.item.price_usd - b.item.price_usd);

  const free = scored.filter((s) => s.item.tier === 'free');
  const paid = scored.filter((s) => s.item.tier === 'paid');

  const picks: typeof scored = [];
  if (budget === 'free') {
    picks.push(...free.slice(0, 6));
  } else {
    picks.push(...free.slice(0, 2), ...paid.slice(0, 4));
    if (picks.length < 3) picks.push(...free.slice(2, 6 - picks.length));
    picks.sort((a, b) => b.score - a.score);
  }
  const finalPicks = picks.slice(0, 6);

  return {
    page_type: args.page_type,
    needs: args.needs ?? [],
    budget,
    count: finalPicks.length,
    recommendations: finalPicks.map(({ item, matched }) => ({
      id: item.id,
      name: item.name,
      tier: item.tier,
      price_usd: item.price_usd,
      category: item.category,
      why: whyLine(item, matched),
      next_step: nextStep(item),
    })),
    pass: {
      price_usd: PASS.price_usd,
      yearly_usd: PASS.yearly_usd,
      url: PASS.url,
      summary: PASS.summary,
    },
  };
}
