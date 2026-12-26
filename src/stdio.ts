#!/usr/bin/env node
/**
 * stdio entry point — the default transport for local MCP clients
 * (Claude Code, Claude Desktop, Cursor, Windsurf, Smithery, Glama, …).
 *
 * Logs go to stderr only; stdout is reserved for the MCP protocol.
 */

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createMcpServer } from './mcp.js';
import { ENGINE_INFO, TOOL_NAMES } from './api.js';

async function main() {
  const server = createMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write(`[joviseo-ui-mcp] v${ENGINE_INFO.version} ready on stdio (${TOOL_NAMES.length} tools)\n`);
}

main().catch((error) => {
  process.stderr.write(`[joviseo-ui-mcp] fatal: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}\n`);
  process.exit(1);
});
