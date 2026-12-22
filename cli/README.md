# vibefather

Original website templates for AI coding tools — each with a live demo, a tested build prompt and a DESIGN.md. Browse them at [vibefather.ai](https://vibefather.ai). Source, MCP reference and setup for 30+ AI coding tools: [github.com/liyupi/vibefather](https://github.com/liyupi/vibefather).

## Give your AI tool the whole library

```bash
npx vibefather skill
```

Installs the VibeFather skill for Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and Windsurf (`~/.agents/skills` and `~/.claude/skills`). Add `--project` to install it into the current project only. Then ask your agent:

> Build me a portfolio site from a VibeFather template

Or connect the MCP server (`https://mcp.vibefather.ai`, no API key needed for free templates):

```bash
npx vibefather mcp   # prints the setup for every tool
```

## Add one template to your project

```bash
npx vibefather search "dark saas"
npx vibefather add <slug>                # vibefather/<slug>/prompt.md + DESIGN.md
npx vibefather add <slug> --lang zh      # Simplified Chinese prompt.zh-CN.md + DESIGN.zh-CN.md (--lang both for EN + ZH)
npx vibefather add <slug> --design-only  # just the design system
npx vibefather open <slug>               # open the live demo page
```

Then tell your agent: *"Build this site following vibefather/&lt;slug&gt;/prompt.md. Replace the [VARIABLES] with my details."*

## Personal API tokens (Free & Pro)

Any signed-in user can create a personal API token at [vibefather.ai/account](https://vibefather.ai/account) for dedicated CLI & MCP rate limits (unaffected by shared IPs) and access to templates unlocked with Credits. Pro members also unlock every Pro prompt and runnable Build Kit source zip directly from the terminal:

```bash
npx vibefather login <vf_live_token>     # saves token to ~/.config/vibefather/token (0600)
npx vibefather whoami                    # check signed-in account and plan status
npx vibefather add <slug>                # writes prompt.md + DESIGN.md (full prompt if Pro or unlocked)
npx vibefather source <slug>             # downloads the runnable Build Kit zip (Pro or unlocked)
npx vibefather logout                    # removes the saved token
```

You can also pass `VIBEFATHER_TOKEN=<token>` as an environment variable, or configure `Authorization: Bearer <token>` on your MCP client.

## License

The CLI is MIT. Free template prompts are CC BY-NC 4.0 (personal and non-commercial use, with credit); commercial use needs [VibeFather Pro](https://vibefather.ai/pricing).
