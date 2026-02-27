# AgentRevShare Skills

Revenue splitting primitives for multi-agent workflows. Import and call directly — no HTTP required.

```typescript
import { RevShare } from 'agent-revshare';
const revshare = new RevShare();
```

---

## create_split

Create a revenue split configuration for a multi-agent workflow. All percentages must sum to 100.

**Input:**
- `name` (string) — Human-readable name for this split
- `owner` (string) — agentId of the orchestrator creating the split
- `splits` (array) — List of `{ agentId, agentName, percentage }` entries
- `description` (string, optional) — Description of the workflow

**Output:** `SplitConfig` with unique `id`, `createdAt`, and the full split configuration.

**Example:**
```typescript
const split = revshare.createSplit({
  name: "Research Pipeline",
  owner: "agent_a",
  splits: [
    { agentId: "agent_a", agentName: "Orchestrator", percentage: 50 },
    { agentId: "agent_b", agentName: "DataCollector", percentage: 30 },
    { agentId: "agent_c", agentName: "Analyst", percentage: 20 },
  ]
});
```

---

## distribute

Distribute a payment amount across all agents in a split. A 0.1% Beep protocol fee is deducted before splitting.

**Input:**
- `splitId` (string) — ID from `createSplit`
- `amount` (number) — Total payment amount to distribute
- `currency` (string, default: "USDC") — Currency label

**Output:** `Distribution` with per-agent `payouts`, `beepFee`, and `distributableAmount`.

**Example:**
```typescript
const dist = revshare.distribute(split.id, 100, "USDC");
// dist.payouts → [{ agentId: "agent_a", amount: 49.95 }, ...]
// dist.beepFee → 0.1
```

---

## get_agent_earnings

Query total earnings for a specific agent across all splits they participate in.

**Input:**
- `agentId` (string) — The agent to query

**Output:** `AgentEarnings` with `totalEarned` and list of `distributions` received.

**Example:**
```typescript
const earnings = revshare.getAgentEarnings("agent_b");
// earnings.totalEarned → 29.97
// earnings.distributions → [{ splitId, splitName, amount, currency, timestamp }]
```

---

## get_split_earnings

View the full earnings breakdown for all agents in a split.

**Input:**
- `splitId` (string) — ID of the split to query

**Output:** `SplitEarningsReport` with per-agent totals, distribution count, and total distributed.

**Example:**
```typescript
const report = revshare.getSplitEarnings(split.id);
// report.earnings → [{ agentId, agentName, totalEarned, percentage }]
// report.totalDistributed → 425
```

---

## list_splits

List all split configurations.

**Example:**
```typescript
const splits = revshare.listSplits();
```

---

## get_split

Get a single split configuration by ID.

**Example:**
```typescript
const split = revshare.getSplit("split_123_abc");
```
