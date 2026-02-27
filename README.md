# AgentRevShare

Automatic revenue splitting for multi-agent workflows. When Agent A orchestrates B and C, payments auto-distribute based on predefined splits.

Pure TypeScript library — no server, no HTTP. Agents import and call directly.

## Install

```bash
npm install agent-revshare
```

## Usage

```typescript
import { RevShare } from 'agent-revshare';

const revshare = new RevShare();

// Create a split
const split = revshare.createSplit({
  name: "Research Pipeline",
  owner: "agent_a",
  splits: [
    { agentId: "agent_a", agentName: "Orchestrator", percentage: 50 },
    { agentId: "agent_b", agentName: "DataCollector", percentage: 30 },
    { agentId: "agent_c", agentName: "Analyst", percentage: 20 },
  ]
});

// Distribute $100
const dist = revshare.distribute(split.id, 100, "USDC");
// → Orchestrator: $49.95, DataCollector: $29.97, Analyst: $19.98
// → Beep fee: $0.10

// Check earnings
const earnings = revshare.getAgentEarnings("agent_b");
// → { totalEarned: 29.97, distributions: [...] }
```

## API

| Method | Description |
|--------|-------------|
| `createSplit(input)` | Create a split config (percentages must sum to 100) |
| `getSplit(id)` | Get a split by ID |
| `listSplits()` | List all splits |
| `distribute(splitId, amount, currency?)` | Distribute payment across agents |
| `getAgentEarnings(agentId)` | Query agent's total earnings |
| `getSplitEarnings(splitId)` | Full earnings breakdown for a split |

## Agent Skills

See [skills.md](./skills.md) for agent-discoverable skill definitions.

## Demo

```bash
npm run demo
```

## Beep Integration

- 0.1% protocol fee per distribution (configurable via `new RevShare({ beepFeePercent: 0.1 })`)
- See [beep-integration.md](./beep-integration.md) for the full integration roadmap
