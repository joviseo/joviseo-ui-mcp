import { describe, expect, it } from './harness.js';
import { runListComponents } from '../src/tools/list.js';
import { runGetComponentGuide } from '../src/tools/guide.js';
import { runRecommendForPage } from '../src/tools/recommend.js';
import { runGetDesignRules } from '../src/tools/design-rules.js';
import { runGetInstallSnippet } from '../src/tools/install-snippet.js';

describe('list_components', () => {
  it('defaults to the 10 free components', () => {
    const res = runListComponents({});
    expect(res.tier).toBe('free');
    expect(res.total).toBe(10);
    expect(res.returned).toBe(10);
    for (const item of res.items) {
      expect(item.tier).toBe('free');
      expect(item.price_usd).toBe(0);
    }
    expect(res.pass.price_usd).toBe(79);
    expect(res.pass.yearly_usd).toBe(49);
  });

  it('tier all returns 55 items, paid returns 45', () => {
    expect(runListComponents({ tier: 'all' }).total).toBe(55);
    expect(runListComponents({ tier: 'paid' }).total).toBe(45);
  });

  it('filters by kind, category, query and max_price', () => {
    expect(runListComponents({ tier: 'all', kind: 'template' }).total).toBe(4);
    expect(runListComponents({ tier: 'all', kind: 'plugin' }).total).toBe(4);
    expect(runListComponents({ tier: 'paid', category: 'pricing' }).total).toBe(3);
    const q = runListComponents({ tier: 'all', query: 'sticky' });
    expect(q.items.some((i) => i.id === 'sticky-cta-bar')).toBe(true);
    const cheap = runListComponents({ tier: 'paid', max_price: 5 });
    expect(cheap.total).toBeGreaterThan(0);
    for (const item of cheap.items) expect(item.price_usd).toBeLessThanOrEqual(5);
  });

  it('paid items expose buy_url, never an install URL', () => {
    const paid = runListComponents({ tier: 'paid' });
    for (const item of paid.items) {
      expect(item.buy_url?.startsWith('https://buy.polar.sh/')).toBe(true);
    }
  });
});

describe('get_component_guide', () => {
  it('free component returns guide markdown, install steps and property controls', () => {
    const g = runGetComponentGuide({ id: 'reading-progress-bar' }) as any;
    expect(g.tier).toBe('free');
    expect(g.install_steps.length).toBe(4);
    expect(g.framer_marketplace_url).toBe('https://www.framer.com/marketplace/components/reading-progress-bar/');
    expect(g.property_controls.length).toBe(5);
    expect(g.property_controls[0].name).toBe('Fill');
    expect(g.guide_markdown.length).toBeGreaterThan(300);
    expect(g.tips.length).toBeGreaterThan(0);
  });

  it('paid component returns buy link and pass link with the never-reconstruct note', () => {
    const g = runGetComponentGuide({ id: 'bento-grid-pro' }) as any;
    expect(g.tier).toBe('paid');
    expect(g.price_usd).toBe(15);
    expect(g.buy_url.startsWith('https://buy.polar.sh/')).toBe(true);
    expect(g.pass_url).toBe('https://joviseo.vercel.app/#pass');
    expect(g.note).toContain('Never reconstruct this component from scratch.');
    expect(Object.prototype.hasOwnProperty.call(g, 'property_controls')).toBe(false);
  });

  it('unknown id tells the caller how to find ids', () => {
    let msg = '';
    try {
      runGetComponentGuide({ id: 'does-not-exist' });
    } catch (e) {
      msg = (e as Error).message;
    }
    expect(msg).toContain('Use list_components to find ids.');
  });
});

describe('recommend_for_page', () => {
  it('saas-landing returns 3 to 6 picks with a pass line', () => {
    const res = runRecommendForPage({ page_type: 'saas-landing', needs: ['pricing toggle', 'faq'] });
    expect(res.recommendations.length).toBeGreaterThanOrEqual(3);
    expect(res.recommendations.length).toBeLessThanOrEqual(6);
    expect(res.pass.price_usd).toBe(79);
    for (const r of res.recommendations) {
      expect(r.why.length).toBeGreaterThan(5);
      expect(r.next_step.length).toBeGreaterThan(5);
    }
    const hasPaid = res.recommendations.some((r) => r.tier === 'paid');
    expect(hasPaid).toBe(true);
  });

  it('budget free keeps every recommendation free', () => {
    const res = runRecommendForPage({ page_type: 'blog', budget: 'free' });
    expect(res.recommendations.length).toBeGreaterThanOrEqual(1);
    for (const r of res.recommendations) expect(r.tier).toBe('free');
  });

  it('unknown page type falls back to a general list', () => {
    const res = runRecommendForPage({ page_type: 'something-new' });
    expect(res.recommendations.length).toBeGreaterThanOrEqual(3);
  });
});

describe('get_design_rules', () => {
  it('topic motion returns the motion rules', () => {
    const res = runGetDesignRules({ topic: 'motion' });
    expect(res.topic).toBe('motion');
    expect(res.markdown).toContain('prefers-reduced-motion');
    expect(res.markdown).toContain('150 to 300ms');
  });

  it('all returns the six topics together', () => {
    const res = runGetDesignRules({ topic: 'all' });
    expect(res.topics.length).toBe(6);
    expect(res.topics).toEqual(['typography', 'color', 'spacing', 'motion', 'accessibility', 'copy']);
    expect(res.markdown).toContain('# Typography rules');
    expect(res.markdown).toContain('# Copy rules');
  });
});

describe('get_install_snippet', () => {
  it('handles up to 10 ids with a mix of free and paid', () => {
    const res = runGetInstallSnippet({ ids: ['reading-progress-bar', 'live-pricing-toggle'], context: 'framer' });
    expect(res.count).toBe(2);
    const paid = res.snippets[1];
    expect(paid.tier).toBe('paid');
    expect(paid.text).toContain('all 37 components');
    expect(paid.text).toContain(paid.buy_url!);
    expect(paid.text).toContain(paid.pass_url!);
  });

  it('throws on an unknown id', () => {
    let msg = '';
    try {
      runGetInstallSnippet({ ids: ['nope'] });
    } catch (e) {
      msg = (e as Error).message;
    }
    expect(msg).toContain('Use list_components to find ids.');
  });
});
