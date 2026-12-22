# VibeFather API reference: MCP server, REST API and plain-text prompts

Free templates work without signing in or an API key. Any signed-in user can also create a free personal API token at [vibefather.ai/account](https://vibefather.ai/account) (`Authorization: Bearer vf_live_...`, or `?token=vf_live_...` for MCP clients without custom header support) for dedicated per-account rate limits and direct access to unlocked templates — Pro members unlock every Pro prompt and runnable Build Kit source zip.

| Surface | Address | Best for |
|---|---|---|
| Remote MCP server | `https://mcp.vibefather.ai` (Streamable HTTP, stateless) | AI coding agents: Claude Code, Codex, Cursor, Copilot, Gemini CLI, Windsurf, Claude Desktop, ChatGPT |
| REST API | `https://vibefather.ai/api/v1/…` (JSON and Markdown) | Scripts, CLIs, your own integrations |
| Plain-text prompt | `https://vibefather.ai/templates/<slug>.md` | Pasting into any AI tool, `curl` from an agent |
| Agent Skill | `https://vibefather.ai/skill.md`, `/.well-known/agent-skills/index.json` | `npx skills add https://vibefather.ai` |
| LLM index | `https://vibefather.ai/llms.txt`, `/llms-full.txt` | LLMs, answer engines and crawlers |

## Authentication & rate limits

To prevent bulk scraping while keeping interactive coding workflows smooth, core asset endpoints (`prompt.md` and `DESIGN.md` across MCP and REST) enforce rolling unique-template limits. Fetching the same template's `prompt` + `DESIGN.md` together counts as 1 template, and metadata/search calls (`search_templates`, `get_template`, `GET /api/v1/templates`, `GET /api/v1/templates/<slug>`) do not consume unique-template slots.

| Tier | Auth | Unique templates (prompt / DESIGN.md) | Request burst |
|---|---|---|---|
| Anonymous | None (per IP / IPv6 `/64`) | 30 / hour · 60 / 24h | 30 req/min · 180 req/hour |
| Free account | Personal API token (`vf_live_...`) | 50 / hour · 120 / 24h | 45 req/min · 300 req/hour |
| VibeFather Pro | Personal API token (`vf_live_...`) | 80 / hour · 200 / 24h | 60 req/min · 480 req/hour |

Create up to 5 personal tokens at [vibefather.ai/account](https://vibefather.ai/account). Automated bulk archivers are blocked (`403`).

## MCP server

Endpoint: `https://mcp.vibefather.ai`. Transport: Streamable HTTP (`POST` JSON-RPC, JSON responses). The server is stateless, so every request stands on its own. The `initialize` result carries `instructions` with the full VibeFather workflow (the same text as the Agent Skill), so a model that connects knows how to search, ask for variables and build.

### Tools

#### `search_templates`

Search the library.

| Argument | Type | Notes |
|---|---|---|
| `query` | string, optional | Free words: `"dark saas"`, `"bakery"`, `"3d product configurator"` |
| `tags` | string[], optional | Tag slugs that must all match, e.g. `["landing-page", "dark"]`. Get them from `list_tags`. |
| `limit` | integer 1–30, optional | Default 10 |

Returns one block per template: slug, title, one line, tags, stack and the template page URL.

#### `get_template`

| Argument | Type |
|---|---|
| `slug` | string |

Returns the title, one line, stack, tags, access (free or Pro), page URL, every live demo built from the prompt (with the model that built it and the variable values it used), a preview image, credits for the work that inspired it, and the long description.

#### `get_prompt`

| Argument | Type |
|---|---|
| `slug` | string |
| `lang` | `"en" \| "zh"`, optional (default `"en"`) |

Returns the complete `prompt.md` (or Simplified Chinese `prompt.zh-CN.md` when `lang="zh"`): stack, file structure, pages, sections, copy as `[VARIABLES]`, colors, fonts, spacing, motion, assets and checks. Follow it exactly and replace the variables. For Pro templates, unauthenticated requests stop after the Variables section; pass a personal API token (Pro membership or unlocked template) to receive the full prompt.

#### `get_design_md`

| Argument | Type |
|---|---|
| `slug` | string |
| `lang` | `"en" \| "zh"`, optional (default `"en"`) |

Returns the template's `DESIGN.md` (or Simplified Chinese `DESIGN.zh-CN.md` when `lang="zh"`): color tokens, typography, spacing, radius, components, motion and rules. Use it to restyle an existing project without touching its content.

#### `list_tags`

No arguments. Returns every tag as `facet: slug — Name (count)`. Facets: `type`, `usecase`, `role`, `style`, `effect`, `stack`, `industry`.

#### `get_source`

| Argument | Type |
|---|---|
| `slug` | string |
| `exampleId` | string, optional |

Returns a 5-minute presigned download URL for the runnable Build Kit source zip when authenticated with a personal API token (VibeFather Pro or a template unlocked on your account).

### Prompts

| Prompt | Arguments | What it does |
|---|---|---|
| `build_website` | `what`: what you want to build, or a template slug | Searches, shows 2–4 options with live demo links, asks for the `[VARIABLES]` once, builds exactly as the prompt says. Claude Code shows it as `/mcp__vibefather__build_website`. |
| `apply_design` | `slug` | Fetches the template's `DESIGN.md` and applies it to the current project, keeping your content and routing. |

### Try it with curl

```bash
curl -s https://mcp.vibefather.ai \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_templates","arguments":{"query":"portfolio","tags":["dark"],"limit":3}}}'
```

## REST API

Base URL: `https://vibefather.ai`. Responses are cached for a few minutes. Please keep it to a reasonable rate and set a `user-agent` that names your tool.

### `GET /api/v1/templates`

Search and list templates.

| Parameter | Notes |
|---|---|
| `q` | Free words |
| `tags` | Comma-separated tag slugs that must all match: `tags=landing-page,dark` |
| `type` | One type slug: `landing-page`, `saas`, `portfolio`, `ecommerce`, `dashboard`, `docs`, `explainer`, `game`, `toy`… |
| `style` | One style slug: `dark`, `minimal`, `editorial`, `brutalist`, `retro`, `glass`, `playful`… |
| `sort` | `popular` (default) or `latest` |
| `limit` | 1–50, default 30 |

```bash
curl -s "https://vibefather.ai/api/v1/templates?q=portfolio&tags=dark&limit=2"
```

```jsonc
{
  "templates": [{
    "slug": "kinetic-typography-portfolio",
    "title": "Kinetic Typography Portfolio",
    "tagline": "A motion designer portfolio where giant variable type splits, stretches and re-forms as you scroll.",
    "stack": "Vite 5 + TypeScript + GSAP …",
    "tags": [{ "slug": "portfolio", "facet": "type" }, { "slug": "dark", "facet": "style" }],
    "types": ["portfolio"],
    "styles": ["dark"],
    "model": "claude-opus-5-5",
    "preview": "https://media.vibefather.ai/t/…/poster.webp",
    "url": "https://vibefather.ai/templates/kinetic-typography-portfolio"
  }]
}
```

### `GET /api/v1/templates/<slug>`

One template: `title`, `tagline`, `descriptor`, `description`, `stack`, `pages`, `tags`, `types`, `styles`, `demo` (live demo URL), `media` (`webp` animated preview, `mp4`, `poster`, `shotDesktop`, `shotMobile`, `og`), `credits` (inspiration), `examples` (every demo with its model and tool) and `links` (`page`, `prompt`, `design`, `source`).

### `GET /api/v1/templates/<slug>/prompt`

The prompt as `text/markdown`. Same content as `https://vibefather.ai/templates/<slug>.md`. Pass `?lang=zh&raw=1` for raw Simplified Chinese `prompt.zh-CN.md` (or fetch `https://vibefather.ai/zh/templates/<slug>.md` for the full Chinese GEO Markdown).

### `GET /api/v1/templates/<slug>/design`

The template's `DESIGN.md` as `text/markdown`. Pass `?lang=zh` for Simplified Chinese `DESIGN.zh-CN.md`.

### `GET /api/v1/templates/<slug>/source`

Requires `Authorization: Bearer <vf_live_token>` (or browser session). Returns a 5-minute presigned JSON download link for the runnable Build Kit zip when you have VibeFather Pro or have unlocked that template.

### `GET /api/v1/whoami`

Requires `Authorization: Bearer <vf_live_token>`. Returns the signed-in account email, plan (`free`, `pro_monthly`, `pro_yearly`, `pro_lifetime`), and source download quota.

### `GET /api/v1/badge?m=templates|sites|models`

A [shields.io endpoint](https://shields.io/badges/endpoint-badge) with the live count, for READMEs:

```markdown
![templates](https://img.shields.io/endpoint?url=https%3A%2F%2Fvibefather.ai%2Fapi%2Fv1%2Fbadge%3Fm%3Dtemplates)
```

## Plain-text prompts for any AI tool

Every template page has a Markdown twin. Paste it into Lovable, Bolt, v0, Replit, ChatGPT or any chat, or let an agent fetch it:

```bash
curl -s https://vibefather.ai/templates/interactive-science-explainer.md > prompt.md
```

## License of the content

The API is free to call. The prompts and `DESIGN.md` files it returns are licensed per template: free templates under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (personal and non-commercial use, keep the credit line); commercial use needs [VibeFather Pro](https://vibefather.ai/pricing).
