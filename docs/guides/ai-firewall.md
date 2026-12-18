# AI Risk Firewall

TradeArk includes a local AI risk firewall for OpenClaw, Codex, Claude Code, and similar local agent workflows. Its purpose is simple: let AI use the local trading surface without giving the AI unrestricted raw exchange credentials.

## Start in simple mode (development build)

New users start in simple mode. Use the mode switch at the top right to open the full editor. Your browser remembers your choice. If your installed version still opens the original editor, skip to the next section.

1. Start quick setup. Choose AI permissions, account monitoring, or both.
2. Select an assistant and the accounts to protect. Try a demo account first. Live accounts require an additional confirmation at the last step.
3. AI permissions start as read-only. Before allowing trades, review the per-order and daily limits, leverage, and frequency. Account monitoring starts with alerts only. Configure a notification channel for external alerts. Optional duplicate and stale-data checks also apply to manual, bot, and copy orders submitted through TradeArk for that account.
4. Preview the examples. The preview sends no orders. Confirm to add the rules. Use the full editor to change an existing monitor or resolve conflicting modes.

After saving, follow the connection instructions for the new client. The self-check can simulate a blocked request. To verify the assistant is actually using the client, send a read-only query under that identity and check the client name and time in the activity log. Requests made directly at the exchange bypass TradeArk.

## Find the firewall controls in Studio

Select **AI Firewall** at the top. Use the left navigation on wide screens or swipe across the tabs on smaller screens. Select a client or monitor to see its policy in the center and activity on the right. Scroll down on mobile.

| Tab | Task |
| --- | --- |
| Overview | Check enabled clients, monitor health, requests and blocks over 24 hours, pending approvals and recent activity |
| AI Call Guard | Select **+** to add a client and limit its accounts and actions |
| Real-time Guard | Set the account guard to follow AI or use its own mode. Select **+** to choose an account and polling interval |
| Response Actions | Review which actions a rule can trigger |
| Audit Log | Inspect requests by client |
| Blocks & Response | Review blocked requests and follow-up actions |

!!! warning "Check the active mode"
    In the development build, **Simple** and **Advanced** change the layout only. The control below the navigation sets the firewall mode. Overview indicates when the available audit history limits the statistics.

    In the development build, Advanced mode offers three choices. **Observe** logs AI policy matches, **Enforce** blocks violations, and **Off** pauses both AI policies and account monitoring. Switching preserves existing freezes and does not change the exchange account between demo and live. Independently configured account monitors resume their own mode when re-enabled. Check the monitor status under the switch.

    Mode changes save automatically after any requested confirmation. Save pending rule edits first. In older versions, enable the firewall, select **Enforce (block)** and click **Save firewall settings**. Verify on a demo account first.

## Development build protections

!!! warning "Version and scope"
    These features require the updated client and service. Publishing this guide does not upgrade your installation. Save and reload your settings on a demo account first. Switching to Off or Observe leaves existing freezes in place.

- **Modes**. The monitor inherits the global mode unless you override it. Observe records matches without canceling orders, closing positions or freezing accounts. In Enforce, enabled account budgets cover orders submitted through TradeArk by API clients, AI, copy trading and bots. Orders sent directly to an exchange are outside this gate.
- **Budgets**. Set order and daily notional limits, leverage and duplicate limits, reduce-only mode or a freshness requirement. Daily limits use UTC and estimated notional at submission. Rejected or timed-out requests can consume capacity. Dry runs leave counters unchanged.
- **Drawdown and data gaps**. Drawdown uses the recorded peak of estimated equity, calculated from USD, USDT and USDC balances plus unrealized derivatives P&L. Deposits and withdrawals affect this estimate. Missing data interrupts sustained conditions. Enable the freshness check to block new exposure during gaps.
- **Approval and scope**. Approve within five minutes. The next monitor pass checks the conditions again. Restarting clears pending approvals. A single-position close requires an unambiguous symbol and side. An account close may affect every swap position. Verify partial failures and timeouts at the exchange before retrying.
- **Required protection**. A trigger price does not establish attached TP/SL coverage. A mandatory protection rule blocks opening swaps when the order interface cannot verify the required protection. It does not place replacement stops.

## What the firewall is protecting

The firewall sits between an AI client and exchange write actions such as:

- placing an order
- cancelling an order
- cancelling all open orders
- closing positions
- changing leverage or margin mode

Normal reads such as balances, positions, history, symbols, and market data can stay on the same local machine as before. The firewall matters when the workflow moves from "observe" to "write".

## The two layers

TradeArk uses two layers instead of one:

### 1. Pre-trade policy layer

Before a write request is forwarded to the exchange, TradeArk can evaluate:

- which saved accounts the AI client is allowed to touch
- which routes are allowed
- which symbols or market types are allowed
- leverage ceilings
- max quantity or max notional
- daily or rate limits

If the request is out of scope, it is blocked locally before the exchange sees it.

### 2. Post-trade watchdog layer

After exposure exists, a second local layer can keep watching balances, open orders, and positions. Depending on your configuration, it can:

- raise an alert
- cancel open orders
- flatten swap exposure
- freeze the AI client
- freeze the affected account

This means the firewall is not only about blocking bad requests up front. It can also react when a previously accepted workflow starts drifting into unsafe territory.

## Typical setup flow

If you want to connect an external local AI tool, the safest rollout order is:

1. Create a named AI client in the local Web UI.
2. Bind it only to the saved accounts that workflow should use.
3. Keep route scope narrow at first.
4. Set leverage, quantity, notional, and frequency limits before enabling writes.
5. Generate the ready-to-paste prompt or client instructions from the UI.
6. Start in read-only behavior or testnet behavior first.
7. Enable real write routes only after the full path is validated.

## What operators should verify

Before trusting an AI workflow with live writes, confirm:

- the target account is the correct one
- the market type and symbol scope are correct
- the exchange permissions match the intended workflow
- manual orders already succeed in the same environment
- TP / SL behavior has been verified in that exact exchange setup
- watchdog actions are understood before the first live run

## Important boundaries

The firewall improves control, but it does not replace operator judgment.

- It does not turn a bad strategy into a good one.
- It does not fix an exchange account with overly broad permissions.
- It does not remove the need for testnet validation.
- It should not be treated as permission to skip small-size rollout.

## Practical guidance

- Prefer `account_id` and saved local accounts instead of sending raw keys in every request.
- Use one named AI client per workflow, bot, or operator instead of sharing one token across everything.
- Rotate or revoke the client quickly when a workflow changes ownership or purpose.
- If a workflow only needs analysis, keep it read-only and do not expose write routes at all.

## Where to continue

- For model provider setup, continue with [AI Model Center](ai-model-center.md).
- For chart-side AI features, continue with [Bottom-Right AI Analysis](ai-chart-analysis.md).
- For scripted integration details and route behavior, continue with [API Appendix (Advanced)](../reference/api.md).
