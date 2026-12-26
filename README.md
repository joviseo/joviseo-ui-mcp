# Joviseo UI MCP

Free Framer components, the full Joviseo catalog, and the design rules behind
them, for Claude Code, Cursor and Windsurf.

No API key. No LLM. Same input, same output. MIT.

## Install

```bash
claude mcp add joviseo-ui -- npx -y github:joviseo/joviseo-ui-mcp
```

Cursor (`mcp.json`):

```json
{
  "mcpServers": {
    "joviseo-ui": {
      "command": "npx",
      "args": ["-y", "github:joviseo/joviseo-ui-mcp"]
    }
  }
}
```

Windsurf uses the same stdio command. Local run from a clone: `npm install && npm run build && node dist/stdio.js`.

## Tools

| Tool | What it does |
| --- | --- |
| `list_components` | Browse the catalog. Defaults to the 10 free components. Filters: `tier` (free/paid/all), `kind`, `category`, `query`, `max_price`. |
| `get_component_guide` | Free component: summary, when to use, install steps, Marketplace URL, Property Controls, tips and the full guide. Paid: price, demo, buy link, pass link. |
| `recommend_for_page` | Rule-based picks (3 to 6) for a page type such as `saas-landing`, `pricing`, `blog`, `portfolio`, `ecommerce-sale`, `guesthouse-booking`, `docs`, with optional `needs` and `budget`. |
| `get_design_rules` | The Joviseo design rules: `typography`, `color`, `spacing`, `motion`, `accessibility`, `copy` (or `all`). |
| `get_install_snippet` | Copy-ready install text for 1 to 10 ids (`context: "framer"`). |

Example prompt:

```
> Recommend Framer components for a SaaS landing page pricing section and tell me how to install the free ones.
```

```
recommend_for_page { "page_type": "saas-landing", "needs": ["pricing toggle", "comparison table", "faq"] }
```

## What is free, what is paid

- The **10 free components** include their Framer Marketplace URL and Property
  Control guide. Install them from the Marketplace at no cost.
- **Paid components** (37, $425 bought separately) show price, live demo and the
  Polar buy link. Their install links and source are never included here.
  Buy one at https://joviseo.vercel.app or get all 37 with the
  **All-Access Pass ($79 once, or $49 per year)**: https://joviseo.vercel.app/#pass
- Templates (4) and plugins (4) are listed with price, demo and buy link.

The server never returns a paid install link: after purchase, Polar delivers
the install link in the buyer's customer portal.

## Data

- `data/catalog.json` — 55 items: 10 free components, 37 paid components, 4 templates, 4 plugins (prices in USD, updated 2026-12-26).
- `guides/*.md` — guides for the 10 free components (install steps, Property Controls, tips).
- `data/design-rules/*.md` — six design-rule topics.

Property Controls of the free components are read from their public Marketplace
modules (`scripts/fetch_property_controls.py`); the catalog is generated from the
store manifest with `scripts/build-catalog.mjs` (paid install links are dropped
before writing).

## Development

```bash
npm install
npm run build
npm test        # guard tests + tool tests + real stdio smoke test
npm run guard   # scans the repo for install URLs and secrets
npm run start:http   # optional: POST /mcp (stateless Streamable HTTP), GET /health
```

## License

MIT. Joviseo is an independent product and is not affiliated with Framer B.V.
