import { describe, expect, it, beforeAll, afterAll } from './harness.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const EXPECTED_TOOLS = [
  'get_component_guide',
  'get_design_rules',
  'get_install_snippet',
  'list_components',
  'recommend_for_page',
];

function parseText(result: { content?: Array<{ type: string; text?: string }> }): any {
  const text = result.content?.find((c) => c.type === 'text')?.text ?? '';
  return JSON.parse(text);
}

describe('MCP stdio protocol smoke test (real child process)', () => {
  let client: Client;
  let transport: StdioClientTransport;

  beforeAll(async () => {
    transport = new StdioClientTransport({
      command: process.execPath,
      args: ['dist/stdio.js'],
      cwd: projectRoot,
      stderr: 'pipe',
    });
    client = new Client({ name: 'joviseo-ui-smoke-test', version: '1.0.0' });
    await client.connect(transport);
  }, 30000);

  afterAll(async () => {
    await client?.close();
  });

  it('lists exactly the 5 Joviseo UI tools with descriptions and input schemas', async () => {
    const list = await client.listTools();
    const names = list.tools.map((t) => t.name).sort();
    expect(names).toEqual(EXPECTED_TOOLS);
    for (const tool of list.tools) {
      expect(tool.description && tool.description.length).toBeGreaterThan(30);
      expect(tool.inputSchema.type).toBe('object');
    }
  });

  it('calls all 5 tools over stdio', async () => {
    const listed = await client.callTool({ name: 'list_components', arguments: {} });
    const listedJson = parseText(listed as any);
    expect(listedJson.total).toBe(10);
    expect(listedJson.items.length).toBe(10);

    const guide = await client.callTool({ name: 'get_component_guide', arguments: { id: 'reading-progress-bar' } });
    const guideJson = parseText(guide as any);
    expect(guideJson.tier).toBe('free');
    expect(guideJson.property_controls.length).toBeGreaterThan(0);

    const rec = await client.callTool({
      name: 'recommend_for_page',
      arguments: { page_type: 'saas-landing', needs: ['pricing toggle', 'faq'] },
    });
    const recJson = parseText(rec as any);
    expect(recJson.recommendations.length).toBeGreaterThanOrEqual(3);
    expect(recJson.pass.price_usd).toBe(79);

    const rules = await client.callTool({ name: 'get_design_rules', arguments: { topic: 'motion' } });
    const rulesJson = parseText(rules as any);
    expect(rulesJson.markdown).toContain('prefers-reduced-motion');

    const snippet = await client.callTool({
      name: 'get_install_snippet',
      arguments: { ids: ['reading-progress-bar', 'bento-grid-pro'] },
    });
    const snippetJson = parseText(snippet as any);
    expect(snippetJson.count).toBe(2);
    expect(snippetJson.snippets[1].buy_url.startsWith('https://buy.polar.sh/')).toBe(true);
  });

  it('returns an error message with the list hint for an unknown id', async () => {
    const res = await client.callTool({ name: 'get_component_guide', arguments: { id: 'nope-not-real' } });
    expect((res as any).isError).toBe(true);
    const json = parseText(res as any);
    expect(json.error).toContain('Use list_components to find ids.');
  });

  it('paid component guide never contains a Framer module URL', async () => {
    const g = await client.callTool({ name: 'get_component_guide', arguments: { id: 'bento-grid-pro' } });
    const text = JSON.stringify(parseText(g as any));
    expect(text.includes('framer.com' + '/m/')).toBe(false);
  });
});
