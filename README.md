# LessPerToken MCP server: live LLM API prices

<!-- mcp-name: io.github.florijan12/lesspertoken-mcp -->

Ask Claude, Cursor or any MCP client what a model costs, where it's cheapest and what your workload would cost per month. Prices for Claude, GPT, Gemini and open models (DeepSeek, Qwen, Kimi, GLM and more) on every route, checked twice a day by [LessPerToken](https://lesspertoken.com/).

- **Remote (no install):** `https://lesspertoken.com/mcp`
- **Local (stdio):** `npx -y github:florijan12/lesspertoken-mcp`
- No API key, no account, read-only, zero dependencies.

## Tools

| Tool | What it does |
|---|---|
| `list_models` | Every tracked model, cheapest first, with its cheapest route. Filter by `tier` (`frontier` or `open`) or `maker`. |
| `get_model_prices` | Every route for one model: SayGM, Engy, OpenRouter's cheapest provider (including its card fee), the maker's list price, AWS Bedrock, Google Vertex AI, Azure and direct hosts. USD per 1M input, output and cached-input tokens. |
| `estimate_cost` | What a workload costs on every route for one model, cheapest first. Takes input, output and cached input tokens, plus optional `days_per_month` for a monthly total. |

Example: *"What would 20M input, 50M cached and 2M output tokens a day cost on Kimi K3.1 Pro?"* returns each route per day and per month, cheapest first, with the date of the price check.

## Setup

### Claude Code

```bash
claude mcp add --transport http lesspertoken https://lesspertoken.com/mcp
```

### Claude app

Add a custom connector with the URL `https://lesspertoken.com/mcp`.

### Cursor (`~/.cursor/mcp.json`)

```json
{ "mcpServers": { "lesspertoken": { "url": "https://lesspertoken.com/mcp" } } }
```

### VS Code (`.vscode/mcp.json`)

```json
{ "servers": { "lesspertoken": { "type": "http", "url": "https://lesspertoken.com/mcp" } } }
```

### Any client that only supports stdio

```json
{ "mcpServers": { "lesspertoken": { "command": "npx", "args": ["-y", "github:florijan12/lesspertoken-mcp"] } } }
```

## Data

The local server reads [lesspertoken.com/prices.json](https://lesspertoken.com/prices.json), the same data as the website and the hosted server. You can use that file directly too. Prices are USD per 1M tokens. OpenRouter prices include its card fee. How the prices are checked: [lesspertoken.com/about](https://lesspertoken.com/about/).

## Disclosure

Answers list every route, including ones cheaper than our partners. Each answer ends with one signup link: SayGM for Claude, GPT and Gemini, Engy for open models. LessPerToken earns a referral reward if you sign up through it.

The hosted server counts calls by tool name and stores none of your arguments. The local server sends nothing except the request for `prices.json`.

## License

MIT
