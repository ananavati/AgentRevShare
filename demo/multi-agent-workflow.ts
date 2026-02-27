import { RevShare } from '../src';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ─── Colors ──────────────────────────────────────────────
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';
const GREEN = '\x1b[32m';
const BLUE = '\x1b[34m';
const YELLOW = '\x1b[33m';
const CYAN = '\x1b[36m';
const DIM = '\x1b[2m';

function header(text: string) {
  console.log();
  console.log(`${GREEN}${BOLD}${'═'.repeat(60)}${RESET}`);
  console.log(`${GREEN}${BOLD}  ${text}${RESET}`);
  console.log(`${GREEN}${BOLD}${'═'.repeat(60)}${RESET}`);
  console.log();
}

function step(label: string, detail?: string) {
  console.log(`${YELLOW}${BOLD}[Step ${label}]${RESET} ${detail || ''}`);
}

function agent(name: string, action: string) {
  console.log(`  ${CYAN}${name}${RESET} ${DIM}→${RESET} ${action}`);
}

function json(obj: unknown) {
  console.log(`${DIM}${JSON.stringify(obj, null, 2)}${RESET}`);
  console.log();
}

function table(rows: { label: string; value: string }[]) {
  const maxLabel = Math.max(...rows.map((r) => r.label.length));
  for (const row of rows) {
    console.log(`  ${BLUE}${row.label.padEnd(maxLabel)}${RESET}  ${row.value}`);
  }
  console.log();
}

// ─── Demo ────────────────────────────────────────────────

async function main() {
  header('AgentRevShare — Multi-Agent Revenue Splitting');
  await sleep(1500);

  console.log('Scenario: Agent A orchestrates a research pipeline.');
  console.log('Agent B collects data. Agent C performs analysis.');
  console.log('Revenue is split automatically: 50% / 30% / 20%.');
  console.log();
  await sleep(2000);

  const revshare = new RevShare();

  // Step 1: Create split
  step('1', 'Orchestrator creates a revenue split');
  await sleep(800);
  agent('Agent A', 'createSplit({ 50% Orchestrator, 30% DataCollector, 20% Analyst })');
  console.log();
  await sleep(1000);

  const split = revshare.createSplit({
    name: 'Research Pipeline v1',
    description: 'Agent A orchestrates research using B (data) and C (analysis)',
    owner: 'agent_a',
    splits: [
      { agentId: 'agent_a', agentName: 'Orchestrator', percentage: 50 },
      { agentId: 'agent_b', agentName: 'DataCollector', percentage: 30 },
      { agentId: 'agent_c', agentName: 'Analyst', percentage: 20 },
    ],
  });

  json({ splitId: split.id, name: split.name, participants: split.splits.length });
  await sleep(2000);

  // Step 2: First customer payment
  step('2', 'Customer pays $100 for research task');
  await sleep(800);
  agent('Agent A', `distribute(splitId, 100, "USDC")`);
  console.log();
  await sleep(1000);

  const dist1 = revshare.distribute(split.id, 100);
  json({
    distributed: `$${dist1.totalAmount}`,
    beepFee: `$${dist1.beepFee}`,
    payouts: dist1.payouts.map((p) => `${p.agentName}: $${p.amount}`),
  });
  await sleep(2500);

  // Step 3: More customers
  step('3', 'Two more customers use the pipeline ($250, $75)');
  console.log();
  await sleep(1000);

  const dist2 = revshare.distribute(split.id, 250);
  agent('Payment 2', `$250 distributed across ${dist2.payouts.length} agents`);
  await sleep(800);

  const dist3 = revshare.distribute(split.id, 75);
  agent('Payment 3', `$75 distributed across ${dist3.payouts.length} agents`);
  console.log();
  await sleep(2000);

  // Step 4: Each agent checks earnings
  step('4', 'Each agent queries their earnings');
  console.log();
  await sleep(800);

  for (const id of ['agent_a', 'agent_b', 'agent_c']) {
    const earnings = revshare.getAgentEarnings(id);
    agent(
      id,
      `totalEarned: $${earnings.totalEarned} across ${earnings.distributions.length} distributions`
    );
    await sleep(600);
  }
  console.log();
  await sleep(2000);

  // Step 5: Full split report
  step('5', 'Split earnings report');
  console.log();
  await sleep(800);

  const report = revshare.getSplitEarnings(split.id);

  table([
    { label: 'Split', value: report.splitName },
    { label: 'Total distributed', value: `$${report.totalDistributed}` },
    { label: 'Distributions', value: `${report.distributionCount}` },
  ]);
  await sleep(1000);

  console.log(`  ${BOLD}Agent Earnings:${RESET}`);
  for (const e of report.earnings) {
    console.log(
      `  ${CYAN}${e.agentName.padEnd(15)}${RESET} ${e.percentage}% → ${GREEN}$${e.totalEarned.toFixed(4)}${RESET}`
    );
    await sleep(500);
  }
  await sleep(1500);

  header('Powered by Beep Protocol — 0.1% fee per distribution');
  await sleep(2000);
}

main();
