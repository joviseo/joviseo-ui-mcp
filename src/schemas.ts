/**
 * Zod input schemas for the 5 Joviseo UI MCP tools.
 */

import { z } from 'zod';

export const listComponentsShape = {
  tier: z
    .enum(['free', 'paid', 'all'])
    .default('free')
    .describe('"free" (default, the 10 free components), "paid" (all paid products) or "all".'),
  kind: z.enum(['component', 'plugin', 'template']).optional().describe('Filter by product kind.'),
  category: z.string().optional().describe('Filter by category slug (e.g. "blog", "pricing", "forms", "sale", "map").'),
  query: z.string().optional().describe('Free-text search over name, id, summary and tags.'),
  max_price: z.number().nonnegative().optional().describe('Only items whose price is at or below this USD amount.'),
} as const;

export const getComponentGuideShape = {
  id: z.string().describe('Component id from list_components (e.g. "reading-progress-bar", "bento-grid-pro").'),
} as const;

export const recommendForPageShape = {
  page_type: z
    .string()
    .describe('What you are building: "saas-landing", "pricing", "blog", "portfolio", "ecommerce-sale", "guesthouse-booking", "docs", "agency", "event".'),
  needs: z.array(z.string()).optional().describe('Optional needs, e.g. ["testimonials", "faq", "pricing toggle"].'),
  budget: z.enum(['free', 'any']).default('any').describe('"free" keeps the list to free components only.'),
} as const;

export const getDesignRulesShape = {
  topic: z
    .enum(['all', 'typography', 'color', 'spacing', 'motion', 'accessibility', 'copy'])
    .default('all')
    .describe('Rule topic; "all" returns the six topics together.'),
} as const;

export const getInstallSnippetShape = {
  ids: z.array(z.string()).min(1).max(10).describe('1 to 10 component ids from list_components.'),
  context: z.enum(['framer']).default('framer').describe('Where the component is installed; only "framer" is supported.'),
} as const;

export type ListComponentsArgs = {
  tier?: 'free' | 'paid' | 'all';
  kind?: 'component' | 'plugin' | 'template';
  category?: string;
  query?: string;
  max_price?: number;
};
export type GetComponentGuideArgs = { id: string };
export type RecommendForPageArgs = { page_type: string; needs?: string[]; budget?: 'free' | 'any' };
export type GetDesignRulesArgs = { topic?: 'all' | 'typography' | 'color' | 'spacing' | 'motion' | 'accessibility' | 'copy' };
export type GetInstallSnippetArgs = { ids: string[]; context?: 'framer' };
