/**
 * Shared API layer: engine info, tool names and the five runners.
 */

import { catalog, DESIGN_RULE_TOPICS } from './data.js';
import { runListComponents } from './tools/list.js';
import { runGetComponentGuide } from './tools/guide.js';
import { runRecommendForPage } from './tools/recommend.js';
import { runGetDesignRules } from './tools/design-rules.js';
import { runGetInstallSnippet } from './tools/install-snippet.js';

export const ENGINE_INFO = {
  name: 'joviseo-ui-mcp',
  title: 'Joviseo UI MCP',
  version: catalog.meta.version,
  catalogVersion: catalog.meta.version,
  dataUpdated: catalog.meta.updated,
  site: catalog.meta.site,
  deterministic: true,
  counts: catalog.meta.counts,
  designRuleTopics: [...DESIGN_RULE_TOPICS],
};

export const TOOL_NAMES = [
  'list_components',
  'get_component_guide',
  'recommend_for_page',
  'get_design_rules',
  'get_install_snippet',
] as const;

export { runListComponents, runGetComponentGuide, runRecommendForPage, runGetDesignRules, runGetInstallSnippet };
