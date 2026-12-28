#!/usr/bin/env node
// VibeFather CLI: find website templates, pull prompt.md + DESIGN.md, and download Pro Build Kits.
// Zero dependencies: only Node's built-in fetch, fs and child_process.
import { spawn } from "node:child_process";
import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

const API = (process.env.VIBEFATHER_API_URL ?? "https://vibefather.ai").replace(/\/$/, "");
const MCP_URL = process.env.VIBEFATHER_MCP_URL ?? "https://mcp.vibefather.ai";
const TOKEN_FILE = path.join(homedir(), ".config", "vibefather", "token");
const [cmd, ...rest] = process.argv.slice(2);

const flags = new Map<string, string | true>();
const args: string[] = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i]!;
  if (a.startsWith("--")) {
    const next = rest[i + 1];
    if (next && !next.startsWith("--")) {
      flags.set(a.slice(2), next);
      i++;
    } else flags.set(a.slice(2), true);
  } else args.push(a);
}

const dim = (s: string) => (process.stdout.isTTY ? `\x1b[2m${s}\x1b[0m` : s);
const bold = (s: string) => (process.stdout.isTTY ? `\x1b[1m${s}\x1b[0m` : s);

async function readToken(): Promise<string | null> {
  const envTok = process.env.VIBEFATHER_TOKEN?.trim();
  if (envTok) return envTok;
  try {
    const saved = (await readFile(TOKEN_FILE, "utf8")).trim();
    return saved || null;
  } catch {
    return null;
  }
}

function authHeaders(token: string | null): Record<string, string> {
  return {
    "user-agent": "vibefather-cli",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };
}

async function getJson<T>(url: string, token: string | null = null): Promise<T> {
  const res = await fetch(url, { headers: authHeaders(token) });
  if (res.status === 404) throw new Error("Template not found. Try: npx vibefather search <query>");
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(data?.message ?? `Request failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

async function getText(url: string, token: string | null = null): Promise<{ text: string; access: string | null }> {
  const res = await fetch(url, { headers: authHeaders(token) });
  if (res.status === 404) throw new Error("Template not found. Try: npx vibefather search <query>");
  if (!res.ok) {
    const body = (await res.text().catch(() => "")).trim();
    throw new Error(body || `Request failed: ${res.status}`);
  }
  return { text: await res.text(), access: res.headers.get("x-vibefather-access") };
}

type Item = { slug: string; title?: string; name: string; descriptor: string; tagline: string; assetKind?: string; stack: string; url: string };
type WhoAmI = {
  email: string;
  name: string;
  pro: boolean;
  plan: string;
  downloadsLeft: number;
  dailyLimit: number;
  cycleLimit: number | null;
  usedCycle: number;
  unlimited: boolean;
};

async function search() {
  const q = args.join(" ");
  const kindRaw = flags.get("kind");
  const kind = kindRaw === "site" || kindRaw === "component" || kindRaw === "motion" ? kindRaw : undefined;
  const token = await readToken();
  const params = new URLSearchParams({ limit: "20" });
  if (q) params.set("q", q);
  if (kind) params.set("kind", kind);
  const { templates } = await getJson<{ templates: Item[] }>(
    `${API}/api/v1/templates?${params}`,
    token,
  );
  if (!templates.length) return console.log("No templates matched.");
  for (const t of templates) {
    const tag = t.assetKind && t.assetKind !== "site" ? dim(` [${t.assetKind}]`) : "";
    console.log(`${bold(t.slug.padEnd(28))} ${t.title ?? `${t.name} — ${t.descriptor}`}${tag}`);
    console.log(`${" ".repeat(29)}${dim(t.stack)}`);
  }
  console.log(dim(`\nAdd one: npx vibefather add <slug>  (or npx shadcn@latest add ${API}/r/<slug>.json)`));
}

async function add() {
  const slug = args[0];
  if (!slug) throw new Error("Usage: npx vibefather add <slug> [--lang en|zh|both] [--dir <path>] [--design-only]");
  const dir = path.resolve(String(flags.get("dir") ?? path.join("vibefather", slug)));
  const designOnly = flags.has("design-only");
  const rawLang = String(flags.get("lang") ?? "en").toLowerCase();
  const lang: "en" | "zh" | "both" = rawLang === "zh" || rawLang === "zh-cn" ? "zh" : rawLang === "both" ? "both" : "en";
  const wantEn = lang === "en" || lang === "both";
  const wantZh = lang === "zh" || lang === "both";
  const token = await readToken();
  const [meta, designEnRes, promptEnRes, designZhRes, promptZhRes] = await Promise.all([
    getJson<{ title?: string; name: string; descriptor: string; demo: string | null; links: { page: string } }>(
      `${API}/api/v1/templates/${encodeURIComponent(slug)}`,
      token,
    ),
    wantEn ? getText(`${API}/api/v1/templates/${encodeURIComponent(slug)}/design`, token) : Promise.resolve(null),
    wantEn && !designOnly ? getText(`${API}/api/v1/templates/${encodeURIComponent(slug)}/prompt?via=cli`, token) : Promise.resolve(null),
    wantZh ? getText(`${API}/api/v1/templates/${encodeURIComponent(slug)}/design?lang=zh`, token) : Promise.resolve(null),
    wantZh && !designOnly ? getText(`${API}/api/v1/templates/${encodeURIComponent(slug)}/prompt?lang=zh&raw=1&via=cli`, token) : Promise.resolve(null),
  ]);
  await mkdir(dir, { recursive: true });
  const written: string[] = [];
  if (designEnRes) {
    await writeFile(path.join(dir, "DESIGN.md"), designEnRes.text);
    written.push("DESIGN.md");
  }
  if (promptEnRes) {
    await writeFile(path.join(dir, "prompt.md"), promptEnRes.text);
    written.push("prompt.md");
  }
  if (designZhRes) {
    await writeFile(path.join(dir, "DESIGN.zh-CN.md"), designZhRes.text);
    written.push("DESIGN.zh-CN.md");
  }
  if (promptZhRes) {
    await writeFile(path.join(dir, "prompt.zh-CN.md"), promptZhRes.text);
    written.push("prompt.zh-CN.md");
  }
  const rel = path.relative(process.cwd(), dir) || ".";
  const access = promptEnRes?.access ?? promptZhRes?.access ?? null;
  const badge = access === "pro" ? dim("  [Pro unlocked]") : access === "unlocked" ? dim("  [Unlocked]") : "";
  console.log(bold(meta.title ?? `${meta.name} — ${meta.descriptor}`) + badge);
  for (const f of written) console.log(`  ${rel}/${f}`);
  console.log(`  live demo: ${meta.demo ?? meta.links.page}`);
  const primaryPrompt = lang === "zh" ? `${rel}/prompt.zh-CN.md` : `${rel}/prompt.md`;
  const primaryDesign = lang === "zh" ? `${rel}/DESIGN.zh-CN.md` : `${rel}/DESIGN.md`;
  console.log(
    designOnly
      ? `\nNext: ask your agent "Apply the design system in ${primaryDesign} to this project."`
      : `\nNext: ask your agent "Build this site following ${primaryPrompt}. Replace the [VARIABLES] with my details."`,
  );
}

async function source() {
  const slug = args[0];
  if (!slug) throw new Error("Usage: npx vibefather source <slug> [--out <file.zip>] [--example <id>]");
  const token = await readToken();
  if (!token) {
    throw new Error(
      `Sign in with a personal API token first (Pro membership or a template you've unlocked):\n  1. Create a token at ${API}/account\n  2. Run: npx vibefather login <token>`,
    );
  }
  const example = flags.get("example");
  const query = typeof example === "string" ? `?example=${encodeURIComponent(example)}` : "";
  const info = await getJson<{ url: string; filename: string; license?: string }>(`${API}/api/v1/templates/${encodeURIComponent(slug)}/source${query}`, token);
  const outPath = path.resolve(String(flags.get("out") ?? info.filename ?? `${slug}.zip`));
  const zipRes = await fetch(info.url);
  if (!zipRes.ok) throw new Error(`Failed to download Build Kit zip: ${zipRes.status}`);
  const buf = Buffer.from(await zipRes.arrayBuffer());
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, buf);
  const rel = path.relative(process.cwd(), outPath) || outPath;
  console.log(`${bold("Downloaded")} ${rel} ${dim(`(${Math.round(buf.length / 1024)} KB)`)}`);
  if (info.license === "pro") console.log(dim("License: VibeFather Pro Commercial License"));
}

async function open() {
  const slug = args[0];
  const url = slug ? `${API}/templates/${slug}` : API;
  const opener = process.platform === "darwin" ? "open" : process.platform === "win32" ? "start" : "xdg-open";
  spawn(opener, [url], { stdio: "ignore", detached: true, shell: process.platform === "win32" }).unref();
  console.log(url);
}

// Installs the Agent Skill. ~/.agents/skills is read by Codex, Cursor, GitHub Copilot, Gemini CLI and Windsurf;
// Claude Code reads ~/.claude/skills.
async function skill() {
  const project = flags.has("project");
  const root = project ? process.cwd() : homedir();
  const { text: md } = await getText(`${API}/.well-known/agent-skills/vibefather/SKILL.md`);
  const targets = [path.join(root, ".agents", "skills", "vibefather"), path.join(root, ".claude", "skills", "vibefather")];
  for (const dir of targets) {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "SKILL.md"), md);
    console.log(`  ${dir.replace(homedir(), "~")}/SKILL.md`);
  }
  console.log(`\n${bold("VibeFather skill installed")} ${dim(project ? "(this project)" : "(all projects)")}`);
  console.log(dim("Works in Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and Windsurf. Restart the tool, then ask:"));
  console.log(`  "Build me a portfolio site from a VibeFather template"`);
}

function mcp() {
  const json = (o: unknown) => JSON.stringify(o, null, 2);
  console.log(`${bold("VibeFather MCP server")}  ${MCP_URL}  ${dim("(no API key needed for free templates)")}

${bold("Claude Code")}
  claude mcp add --transport http vibefather ${MCP_URL}
  ${dim(`# Pro members: add --header "Authorization: Bearer <your-vf_live-token>"`)}

${bold("Codex")}
  codex mcp add vibefather --url ${MCP_URL}

${bold("Gemini CLI")}
  gemini mcp add --transport http vibefather ${MCP_URL}

${bold("Cursor")} ${dim(".cursor/mcp.json")}
${json({ mcpServers: { vibefather: { url: MCP_URL } } })}

${bold("VS Code / GitHub Copilot")} ${dim(".vscode/mcp.json")}
${json({ servers: { vibefather: { type: "http", url: MCP_URL } } })}

${bold("Windsurf")} ${dim("~/.codeium/windsurf/mcp_config.json")}
${json({ mcpServers: { vibefather: { serverUrl: MCP_URL } } })}

${bold("Claude.ai / ChatGPT")}
  Settings → Connectors → Add custom connector → ${MCP_URL}

${dim(`Sign in at ${API}/account to create a personal API token (dedicated rate limits & unlocked templates; Pro unlocks all Pro prompts and get_source). Pass via Authorization: Bearer <token> or ?token=<token>.`)}
One-click buttons for each tool: ${API}/ai`);
}

async function login() {
  const raw = args[0]?.trim();
  if (!raw) {
    console.log(`${bold("Sign in to VibeFather CLI")}
  1. Open ${API}/account and create a personal API token (starts with vf_live_).
  2. Run: npx vibefather login <token>

${dim("Free accounts get dedicated rate limits and access to unlocked templates; Pro unlocks every Pro prompt and Build Kit zip.")}
${dim("You can also pass VIBEFATHER_TOKEN=... in your environment.")}`);
    return;
  }
  const me = await getJson<WhoAmI>(`${API}/api/v1/whoami`, raw);
  await mkdir(path.dirname(TOKEN_FILE), { recursive: true });
  await writeFile(TOKEN_FILE, `${raw}\n`, { mode: 0o600 });
  await chmod(TOKEN_FILE, 0o600).catch(() => undefined);
  console.log(`${bold("Signed in")} as ${me.email} ${dim(`(${me.plan})`)}`);
  console.log(dim(`Token saved to ${TOKEN_FILE.replace(homedir(), "~")}`));
  if (me.pro) {
    const quota = me.unlimited
      ? "unlimited downloads"
      : `${me.downloadsLeft}/${me.dailyLimit} downloads left today${me.cycleLimit ? ` (${me.usedCycle}/${me.cycleLimit} in 30d)` : ""}`;
    console.log(dim(`Pro active · ${quota}`));
  } else {
    console.log(dim("Free account · dedicated CLI/MCP rate limits enabled"));
  }
}

async function logout() {
  await rm(TOKEN_FILE, { force: true });
  console.log("Removed saved VibeFather CLI token.");
}

async function whoami() {
  const token = await readToken();
  if (!token) {
    console.log(`Not signed in. Run \`npx vibefather login <token>\` with a personal API token from ${API}/account`);
    return;
  }
  const me = await getJson<WhoAmI>(`${API}/api/v1/whoami`, token);
  console.log(`${bold(me.email)} ${dim(`(${me.plan})`)}`);
  console.log(`  Pro: ${me.pro ? "active" : "no (free account)"}`);
  if (me.pro) {
    const quota = me.unlimited
      ? "unlimited"
      : `${me.downloadsLeft}/${me.dailyLimit} today${me.cycleLimit ? ` · ${me.usedCycle}/${me.cycleLimit} in 30 days` : ""}`;
    console.log(`  Source downloads: ${quota}`);
  }
}

function help() {
  console.log(`${bold("vibefather")} — original website templates for AI coding tools

  npx vibefather skill [--project]          install the VibeFather skill for Claude Code, Codex, Cursor and more
  npx vibefather mcp                        show how to connect the MCP server to your tool
  npx vibefather search [query]             find templates
  npx vibefather add <slug> [--dir d]       write prompt.md + DESIGN.md into your project
  npx vibefather add <slug> --lang zh       write Simplified Chinese prompt.zh-CN.md + DESIGN.zh-CN.md (or --lang both)
  npx vibefather add <slug> --design-only
  npx vibefather source <slug> [--out f]    download the runnable Build Kit zip (Pro or unlocked)
  npx vibefather login [token]              save your personal API token from ${API}/account
  npx vibefather whoami                     show signed-in account and plan status
  npx vibefather logout                     remove the saved CLI token
  npx vibefather open [slug]                open a template in your browser

Browse all templates: ${API}/templates`);
}

const commands: Record<string, () => unknown> = { skill, mcp, search, add, source, open, login, logout, whoami, help, "--help": help, "-h": help };

try {
  await (commands[cmd ?? "help"] ?? help)();
} catch (err) {
  console.error(`✗ ${(err as Error).message}`);
  process.exit(1);
}
