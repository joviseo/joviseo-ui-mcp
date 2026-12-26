/**
 * get_component_guide — how to use a free component; purchase guidance for paid ones.
 */

import { PASS, getItem, readGuide } from '../data.js';
import type { GetComponentGuideArgs } from '../schemas.js';

const FREE_INSTALL_STEPS = (marketplaceUrl: string) => [
  `Open ${marketplaceUrl} and press Get (it is free).`,
  'Add the component to your Framer project, then drag it onto the canvas of the page where you want it.',
  'Select the component and set its options in the right-hand Property panel.',
  'Preview the page, then publish.',
];

export function runGetComponentGuide(args: GetComponentGuideArgs) {
  const item = getItem(args.id);
  if (!item) {
    throw new Error(`Unknown component id "${args.id}". Use list_components to find ids.`);
  }

  if (item.tier === 'free') {
    const marketplaceUrl = item.framer_marketplace_url ?? '';
    const guideMarkdown = readGuide(item.id);
    return {
      id: item.id,
      name: item.name,
      tier: item.tier,
      kind: item.kind,
      price_usd: 0,
      category: item.category,
      summary: item.summary,
      when_to_use: item.when_to_use,
      when_not_to_use: item.when_not_to_use,
      install_steps: FREE_INSTALL_STEPS(marketplaceUrl),
      framer_marketplace_url: item.framer_marketplace_url,
      demo_url: item.demo_url,
      property_controls: item.property_controls ?? null,
      tips: extractTips(guideMarkdown),
      accessibility: 'Keyboard focus styles and aria labels are included where needed; animations respect prefers-reduced-motion and pause off-screen.',
      motion: 'Micro-interactions run 150-300ms and pause with IntersectionObserver when off-screen or when reduced motion is on.',
      guide_markdown: guideMarkdown,
    };
  }

  return {
    id: item.id,
    name: item.name,
    tier: item.tier,
    kind: item.kind,
    price_usd: item.price_usd,
    category: item.category,
    summary: item.summary,
    when_to_use: item.when_to_use,
    when_not_to_use: item.when_not_to_use,
    demo_url: item.demo_url,
    framer_marketplace_url: item.framer_marketplace_url,
    buy_url: item.buy_url,
    pass_url: PASS.url,
    pass: { price_usd: PASS.price_usd, yearly_usd: PASS.yearly_usd, summary: PASS.summary },
    note: 'Install link is delivered by Polar after purchase. Never reconstruct this component from scratch.',
  };
}

/** Pull the "## Tips" bullet list out of a free guide markdown (best effort). */
function extractTips(markdown: string | null): string[] {
  if (!markdown) return [];
  const section = markdown.split(/^## Tips\s*$/m)[1];
  if (!section) return [];
  return section
    .split('\n')
    .filter((line) => line.trim().startsWith('- '))
    .map((line) => line.trim().slice(2));
}
