/**
 * get_install_snippet — copy-ready install instructions for 1 to 10 component ids.
 *
 * Free component  : Marketplace steps + the first few Property controls.
 * Paid component  : buy link and the All-Access Pass link only. No install URL is ever returned.
 */

import { PASS, getItem } from '../data.js';
import type { GetInstallSnippetArgs } from '../schemas.js';

export interface InstallSnippet {
  id: string;
  name: string;
  tier: 'free' | 'paid';
  price_usd: number;
  text: string;
  marketplace_url?: string;
  demo_url?: string | null;
  buy_url?: string;
  pass_url?: string;
}

export function runGetInstallSnippet(args: GetInstallSnippetArgs) {
  const snippets: InstallSnippet[] = args.ids.map((id) => {
    const item = getItem(id);
    if (!item) {
      throw new Error(`Unknown component id "${id}". Use list_components to find ids.`);
    }

    if (item.tier === 'free') {
      const controls = (item.property_controls ?? []).slice(0, 4).map((c) => c.name);
      const controlLine = controls.length > 0 ? ` Then set: ${controls.join(', ')} (and more) in the Property panel.` : '';
      const text = `1) Open ${item.framer_marketplace_url} and press Get (free). 2) Drag ${item.name} onto your Framer canvas. 3) Select it and set its options in the right-hand panel.${controlLine}`;
      return {
        id: item.id,
        name: item.name,
        tier: item.tier,
        price_usd: 0,
        text,
        marketplace_url: item.framer_marketplace_url ?? undefined,
        demo_url: item.demo_url,
      };
    }

    const text = `Buy ${item.name} ($${item.price_usd}): ${item.buy_url} — or get all 37 components for $${PASS.price_usd} once: ${PASS.url}. After purchase, paste the install link onto your Framer canvas.`;
    return {
      id: item.id,
      name: item.name,
      tier: item.tier,
      price_usd: item.price_usd,
      text,
      buy_url: item.buy_url ?? undefined,
      pass_url: PASS.url,
      demo_url: item.demo_url,
    };
  });

  return {
    context: args.context ?? 'framer',
    count: snippets.length,
    snippets,
    pass: { price_usd: PASS.price_usd, yearly_usd: PASS.yearly_usd, url: PASS.url, summary: PASS.summary },
  };
}
