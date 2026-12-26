/**
 * get_design_rules — the six design-rule topics (typography, color, spacing, motion,
 * accessibility, copy). Plain markdown, deterministic.
 */

import { DESIGN_RULE_TOPICS, readDesignRule, type DesignRuleTopic } from '../data.js';
import type { GetDesignRulesArgs } from '../schemas.js';

export function runGetDesignRules(args: GetDesignRulesArgs) {
  const topic = args.topic ?? 'all';

  if (topic === 'all') {
    const parts = DESIGN_RULE_TOPICS.map((t) => readDesignRule(t)).filter((x): x is string => Boolean(x));
    return {
      topic: 'all',
      topics: [...DESIGN_RULE_TOPICS],
      markdown: parts.join('\n\n'),
    };
  }

  const markdown = readDesignRule(topic as DesignRuleTopic);
  if (!markdown) {
    throw new Error(`Unknown design-rule topic "${topic}". Use one of: all, ${DESIGN_RULE_TOPICS.join(', ')}.`);
  }
  return { topic, topics: [topic], markdown };
}
