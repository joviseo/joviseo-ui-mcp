/**
 * MCP server wiring: 5 tools over the shared API layer.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  getComponentGuideShape,
  getDesignRulesShape,
  getInstallSnippetShape,
  listComponentsShape,
  recommendForPageShape,
  type GetComponentGuideArgs,
  type GetDesignRulesArgs,
  type GetInstallSnippetArgs,
  type ListComponentsArgs,
  type RecommendForPageArgs,
} from './schemas.js';
import {
  ENGINE_INFO,
  runGetComponentGuide,
  runGetDesignRules,
  runGetInstallSnippet,
  runListComponents,
  runRecommendForPage,
} from './api.js';

const INSTRUCTIONS = [
  'Joviseo UI MCP — free Framer components, the full Joviseo catalog, and the design rules behind them, for Claude Code, Cursor and Windsurf.',
  'No API key, no LLM: the same input always returns the same output.',
  'list_components browses the catalog (defaults to the 10 free components); get_component_guide explains how to use a free component or how to buy a paid one;',
  'recommend_for_page suggests components for a page type; get_design_rules returns the typography, color, spacing, motion, accessibility and copy rules;',
  'get_install_snippet returns copy-ready install steps for free components and buy links for paid components.',
  'Paid components never expose an install URL: after purchase, the install link is delivered by Polar.',
].join(' ');

function jsonResult(value: unknown) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(value, null, 2) }],
  };
}

function errorResult(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return {
    isError: true,
    content: [{ type: 'text' as const, text: JSON.stringify({ error: message }) }],
  };
}

function run<T>(fn: () => T) {
  try {
    return jsonResult(fn());
  } catch (error) {
    return errorResult(error);
  }
}

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

export function createMcpServer(): McpServer {
  const server = new McpServer({ name: 'joviseo-ui', version: ENGINE_INFO.version }, { instructions: INSTRUCTIONS });

  server.registerTool(
    'list_components',
    {
      title: 'List Joviseo Framer components',
      description:
        'Browse the Joviseo catalog: 10 free Framer components, 37 paid components, 4 templates and 4 plugins. ' +
        'Defaults to tier "free". Filter by tier (free|paid|all), kind (component|plugin|template), category, free-text query or max_price. ' +
        'Returns up to 50 items with id, name, tier, kind, price_usd, category, summary, marketplace/demo/buy links, plus the All-Access Pass summary ($79 once, 37 components).',
      inputSchema: listComponentsShape,
      annotations: { ...READ_ONLY, title: 'List Joviseo Framer components' },
    },
    (args: ListComponentsArgs) => run(() => runListComponents(args)),
  );

  server.registerTool(
    'get_component_guide',
    {
      title: 'Get a component guide',
      description:
        'For a free component: summary, when to use, install steps, Framer Marketplace URL, Property Controls (names, types, defaults), tips and the full guide markdown. ' +
        'For a paid component: summary, price, live demo, Marketplace listing (when known), Polar buy link and the All-Access Pass link. ' +
        'Paid install links are never returned: they are delivered by Polar after purchase.',
      inputSchema: getComponentGuideShape,
      annotations: { ...READ_ONLY, title: 'Get a component guide' },
    },
    (args: GetComponentGuideArgs) => run(() => runGetComponentGuide(args)),
  );

  server.registerTool(
    'recommend_for_page',
    {
      title: 'Recommend components for a page',
      description:
        'Rule-based recommendations (no LLM) for a page type such as "saas-landing", "pricing", "blog", "portfolio", "ecommerce-sale", "guesthouse-booking", "docs". ' +
        'Optional needs (["testimonials", "faq", "pricing toggle"]) and budget ("free" keeps it to free components). ' +
        'Returns 3 to 6 items with a why line and a next step, plus the All-Access Pass link.',
      inputSchema: recommendForPageShape,
      annotations: { ...READ_ONLY, title: 'Recommend components for a page' },
    },
    (args: RecommendForPageArgs) => run(() => runRecommendForPage(args)),
  );

  server.registerTool(
    'get_design_rules',
    {
      title: 'Get Joviseo design rules',
      description:
        'Return the Joviseo design rules as markdown: topic "typography", "color", "spacing", "motion", "accessibility", "copy", or "all" (default). ' +
        'These are the rules the Joviseo components follow: type scale, semantic color tokens, spacing steps, motion timing, keyboard and aria requirements, copy style.',
      inputSchema: getDesignRulesShape,
      annotations: { ...READ_ONLY, title: 'Get Joviseo design rules' },
    },
    (args: GetDesignRulesArgs) => run(() => runGetDesignRules(args)),
  );

  server.registerTool(
    'get_install_snippet',
    {
      title: 'Get copy-ready install snippet',
      description:
        'Return copy-ready install text for 1 to 10 component ids from list_components, in the "framer" context. ' +
        'Free components get numbered Marketplace steps and their first Property controls. ' +
        'Paid components get only the Polar buy link and the All-Access Pass link ($79 once, 37 components).',
      inputSchema: getInstallSnippetShape,
      annotations: { ...READ_ONLY, title: 'Get copy-ready install snippet' },
    },
    (args: GetInstallSnippetArgs) => run(() => runGetInstallSnippet(args)),
  );

  return server;
}
