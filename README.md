# paymos-mcp (Snap Package)

Official Snapcraft package definition for the [Paymos](https://paymos.io) Model Context Protocol (MCP) server CLI (`@paymos/mcp`).

Paymos is a custodial crypto payment gateway accepting four stablecoins (`USDT`, `USDC`, `USD1`, `DAI`) and the gold-backed asset `XAUT` across 13 mainnet networks for deposits and 11 networks for withdrawals (`NEAR` and `Sui` are deposit-only).

## Install on Linux

```bash
sudo snap install paymos-mcp
```

## Usage

Inspect available commands and flags:

```bash
paymos-mcp --help
```

Start the local stdio bridge (supporting remote OAuth 2.1 PKCE and offline documentation / integration-advisor mode):

```bash
paymos-mcp connect
```

Configure `paymos-mcp` in your MCP client (Claude Code, Claude Desktop, OpenAI Codex, Cursor, Windsurf, VS Code, Cline, or Zed):

```json
{
  "mcpServers": {
    "paymos": {
      "command": "paymos-mcp",
      "args": ["connect"]
    }
  }
}
```

## Package Details

- **Base:** `core24` (strict confinement, `network` and `network-bind` plugs — `network-bind` is used for the loopback OAuth 2.1 PKCE callback)
- **Bundled runtime:** Node.js `22.12.0` + `@paymos/mcp@1.12.1`
- **Architectures:** `amd64`, `arm64`
- **Capabilities:** Remote OAuth 2.1 Merchant MCP, local stdio bridge, invoices, Payment Channels, refunds, withdrawals, balances, webhook signature verification, offline documentation resources, and Sandbox simulation.

## Building Locally

```bash
snapcraft pack
```

## Links

- Website: [paymos.io](https://paymos.io)
- MCP Documentation: [paymos.io/docs/mcp](https://paymos.io/docs/mcp)
- Product Overview: [paymos.io/docs/overview](https://paymos.io/docs/overview)
- MCP Source Repository: [Paymos-labs/mcp](https://github.com/Paymos-labs/mcp)
- Issues: [Paymos-labs/mcp/issues](https://github.com/Paymos-labs/mcp/issues)

## License

MIT — Copyright (c) 2026 Paymos Labs
