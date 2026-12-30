# opencode-mcp-status

*README generated with LLM assistance*

A TUI plugin for OpenCode that shows MCP server status in the prompt footer of a session. OpenCode displays a similar indicator on the home screen only; this plugin provides it while a session is open.

![MCP status in the session prompt footer](docs/mcp-status.png)

## Installation

### From GitHub

Add the repository to the `plugins` array in `~/.config/opencode/cli.json`. OpenCode installs Git sources through npm, so no clone is required.

```json
{
  "plugins": ["github:sirmspencer/opencode-mcp-status"]
}
```

Append `#<tag>` or `#<commit>` to pin a version.

### From a local clone

```sh
git clone https://github.com/sirmspencer/opencode-mcp-status.git ~/opencode-mcp-status
```

```json
{
  "plugins": ["/Users/you/opencode-mcp-status"]
}
```

## Behavior

The indicator reads `⊙ connected/total MCP`, for example `⊙ 3/4 MCP`. When any server has failed, it reads `⊙ N MCP failed` instead. Clicking the indicator opens the MCP menu, the same as `/mcps`.

The dot is drawn in the theme's error color when a server has failed, the warning color when a server needs authentication, the success color when at least one server is connected, and the muted color otherwise.

Disabled servers are excluded from the total. The indicator is hidden when no enabled servers are configured and on the home screen, where OpenCode's own indicator applies.
