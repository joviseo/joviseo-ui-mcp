#!/usr/bin/env node
/**
 * Build data/catalog.json for the public, free MCP server from
 * ../ui-arc-playbook/manifest.json (55 items: 10 free components, 37 paid
 * components, 4 templates, 4 plugins).
 *
 * GUARDRAIL: the internal install-link field of the manifest is dropped here
 * and is never written to catalog.json. Only the 10 free components keep a
 * public Marketplace URL; paid items carry price, demo, Marketplace listing
 * (when known) and the Polar buy link.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const manifestPath = path.resolve(root, '..', 'ui-arc-playbook', 'manifest.json');
const controlsPath = path.join(root, 'data', 'property-controls.json');
const outPath = path.join(root, 'data', 'catalog.json');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
let controls = {};
try {
  controls = JSON.parse(fs.readFileSync(controlsPath, 'utf8'));
} catch {
  controls = {};
}

const CATEGORY_META = {
  background: { tags: ['background', 'ambient', 'hero', 'scene'], when: ['Hero backgrounds', 'Ambient section backdrops'] },
  blog: { tags: ['blog', 'article', 'reading', 'content'], when: ['Blog and article pages', 'Long-form reading layouts'] },
  booking: { tags: ['booking', 'calendar', 'quote', 'schedule'], when: ['Booking and reservation pages', 'Service quote flows'] },
  buttons: { tags: ['button', 'cta', 'hover', 'interaction'], when: ['Hero calls to action', 'Contact and conversion buttons'] },
  calculator: { tags: ['calculator', 'roi', 'numbers', 'slider'], when: ['ROI and savings calculators', 'Pricing or value estimators'] },
  card: { tags: ['card', 'hover', 'spotlight', 'feature'], when: ['Feature cards', 'Pricing or service cards'] },
  carousel: { tags: ['carousel', 'slider', 'gallery', 'scroll'], when: ['Image and logo carousels', 'Showcase sliders'] },
  content: { tags: ['content', 'faq', 'tabs', 'section'], when: ['FAQ and feature sections', 'Content blocks with tabs or search'] },
  data: { tags: ['data', 'chart', 'stats', 'metrics'], when: ['Metrics and dashboard sections', 'Reporting and analytics pages'] },
  ecommerce: { tags: ['ecommerce', 'cart', 'order', 'shop'], when: ['Shop and product pages', 'Quick-order flows'] },
  forms: { tags: ['form', 'signup', 'lead', 'email'], when: ['Lead and signup forms', 'Multi-step intake flows'] },
  gallery: { tags: ['gallery', 'grid', 'portfolio', 'filter'], when: ['Portfolio and showcase galleries', 'SaaS feature grids'] },
  layout: { tags: ['layout', 'grid', 'columns', 'switch'], when: ['Grid and column layouts', 'Comparing alternate arrangements'] },
  loader: { tags: ['loader', 'preloader', 'loading', 'transition'], when: ['First-visit loading screens', 'Branded page transitions'] },
  map: { tags: ['map', 'location', 'places', 'store'], when: ['Store and office locators', 'Location lists and maps'] },
  media: { tags: ['media', 'image', 'video', 'compare'], when: ['Image or video showcases', 'Before-and-after comparisons'] },
  navigation: { tags: ['navigation', 'menu', 'scroll', 'nav'], when: ['Site navigation', 'Scroll helpers'] },
  pricing: { tags: ['pricing', 'plans', 'toggle', 'table'], when: ['Pricing sections', 'Plan comparison tables'] },
  sale: { tags: ['sale', 'offer', 'promo', 'conversion'], when: ['Sale and launch campaigns', 'Conversion prompts'] },
  'social-proof': { tags: ['reviews', 'testimonials', 'stars', 'social-proof'], when: ['Testimonial sections', 'Review walls and ratings'] },
  styles: { tags: ['styles', 'tokens', 'design-system'], when: ['Design system audits', 'Style guide generation'] },
  cms: { tags: ['cms', 'content', 'cleanup'], when: ['CMS clean-up', 'Bulk content inspection'] },
  saas: { tags: ['saas', 'landing', 'template'], when: ['SaaS landing pages', 'Startup marketing sites'] },
  text: { tags: ['text', 'headline', 'typing', 'animation'], when: ['Hero headlines', 'Rotating value statements'] },
  utility: { tags: ['utility', 'toggle', 'tooltip', 'theme'], when: ['Site-wide utilities', 'Theme and help controls'] },
  '': { tags: [], when: [] },
};

const DEFAULT_TAGS = { component: ['framer', 'code-component', 'framer-component'], plugin: ['framer', 'plugin'], template: ['framer', 'template'] };

const PLAIN = {
  'text-scramble-button': ['scramble', 'hover', 'button'],
  'magnetic-pull-button': ['magnetic', 'hover', 'button'],
  'typing-effect-text': ['typing', 'headline', 'loop'],
  'dark-mode-toggle': ['dark-mode', 'theme', 'toggle'],
  'info-tooltip': ['tooltip', 'hint', 'tooltip-inline'],
  'synced-hotspots': ['hotspots', 'image', 'markers', 'sync'],
  'synced-accordion': ['accordion', 'panels', 'sync', 'image'],
  'liquid-preloader': ['preloader', 'loader', 'wave', 'counter'],
  'living-landscape': ['landscape', 'background', 'canvas', 'desert'],
};

function tagsFor(item) {
  const meta = CATEGORY_META[item.category] ?? CATEGORY_META[''];
  const words = item.id.split('-').filter((w) => w.length > 2);
  return Array.from(new Set([...(DEFAULT_TAGS[item.kind] ?? []), ...meta.tags, ...words, ...(PLAIN[item.id] ?? [])]));
}

function whenToUse(item) {
  const meta = CATEGORY_META[item.category] ?? CATEGORY_META[''];
  return meta.when;
}

function whenNotToUse(item) {
  if (item.tier === 'free') return 'Skip it if the page has no matching section, or when a static block already does the job.';
  if (item.tier === 'paid') return 'Skip it if the 10 free components cover the job, or if you only need one small effect on one page.';
  return 'Skip it if you do not need this product type.';
}

const items = manifest.map((m) => {
  const base = {
    id: m.id,
    name: m.name,
    kind: m.kind,
    tier: m.tier,
    price_usd: m.price_usd,
    category: m.category || (m.kind === 'plugin' ? 'plugin' : 'general'),
    tags: tagsFor(m),
    summary: m.summary,
    when_to_use: whenToUse(m),
    when_not_to_use: whenNotToUse(m),
    framer_marketplace_url: m.framer_marketplace_url ?? null,
    demo_url: m.demo_url ?? null,
    buy_url: m.buy_url ?? null,
    updated: '2026-12-26',
  };
  if (m.tier === 'free') {
    base.install = { type: 'framer_marketplace', url: m.framer_marketplace_url };
    base.guide = `guides/${m.id}.md`;
    base.property_controls = controls[m.id] ?? null;
  } else {
    base.install = { type: 'after_purchase' };
  }
  return base;
});

// hard check: no internal install key or Framer module URL leaks into catalog
const installKey = ['install', 'url'].join('_');
const moduleUrlPattern = 'framer.com' + '/m/';
const serialized = JSON.stringify(items);
if (serialized.includes(installKey) || serialized.includes(moduleUrlPattern)) {
  throw new Error('GUARDRAIL: catalog would contain a component install URL. Aborting.');
}

const catalog = {
  meta: {
    name: 'joviseo-ui-mcp',
    version: '0.1.0',
    updated: '2026-12-26',
    site: 'https://joviseo.vercel.app',
    marketplace: 'https://www.framer.com/@joviseo-kim/',
    counts: {
      free: items.filter((i) => i.tier === 'free').length,
      paid_components: items.filter((i) => i.tier === 'paid' && i.kind === 'component').length,
      paid_templates: items.filter((i) => i.kind === 'template').length,
      paid_plugins: items.filter((i) => i.kind === 'plugin').length,
    },
    paid_component_value_usd: items.filter((i) => i.tier === 'paid' && i.kind === 'component').reduce((s, i) => s + i.price_usd, 0),
    pass: {
      name: 'Joviseo All-Access Pass',
      price_usd: 79,
      yearly_usd: 49,
      url: 'https://joviseo.vercel.app/#pass',
      summary: '37 components for $79 once, or $49 per year',
    },
  },
  items,
};

fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
console.log(`catalog.json: ${items.length} items (${catalog.meta.counts.free} free, ${catalog.meta.counts.paid_components} paid components, $${catalog.meta.paid_component_value_usd})`);
