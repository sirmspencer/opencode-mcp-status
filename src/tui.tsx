import { Plugin } from "@opencode/plugin/tui"
import { createMemo, Match, Show, Switch } from "solid-js"

// Adapted from the built-in home footer's MCP indicator (opencode.home.footer), which only renders on the home screen.
function Mcp(props: { context: Plugin.Context; sessionID: string }) {
  const theme = props.context.theme
  const location = () => props.context.data.session.get(props.sessionID)?.location ?? props.context.location
  const list = createMemo(() => props.context.data.location.mcp.server.list(location()) ?? [])
  // Disabled servers are left out of the total so a server turned off on purpose does not read as missing.
  const enabled = createMemo(() => list().filter((item) => item.status.status !== "disabled"))
  const connected = createMemo(() => enabled().filter((item) => item.status.status === "connected").length)
  const failed = createMemo(() => enabled().filter((item) => item.status.status === "failed").length)
  const needsAuth = createMemo(() => enabled().filter((item) => item.status.status === "needs_auth").length)
  const dot = () =>
    failed()
      ? theme.text.feedback.error.base
      : needsAuth()
        ? theme.text.feedback.warning.base
        : connected() > 0
          ? theme.text.feedback.success.base
          : theme.text.muted

  return (
    <Show when={enabled().length}>
      <box flexDirection="row" flexShrink={0} onMouseUp={() => props.context.keymap.dispatch("mcp.list")}>
        <text fg={theme.text.muted} wrapMode="none">
          <span style={{ fg: dot() }}>⊙ </span>
          <Switch>
            <Match when={failed()}>
              {failed()} MCP failed
            </Match>
            <Match when={true}>
              {connected()}/{enabled().length} MCP
            </Match>
          </Switch>
        </text>
      </box>
    </Show>
  )
}

export default Plugin.define({
  id: "mcp-status",
  setup(context) {
    context.ui.slot({
      append: "prompt.footer.status",
      // The home screen's prompt has no session; the built-in home footer already covers it.
      render: (input) => (
        <Show when={input.sessionID}>{(sessionID) => <Mcp context={context} sessionID={sessionID()} />}</Show>
      ),
    })
  },
})
