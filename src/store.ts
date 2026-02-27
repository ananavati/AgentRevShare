import { SplitConfig, Distribution, AgentEarnings } from './types';

export class RevShareStore {
  private splits: Map<string, SplitConfig> = new Map();
  private distributions: Distribution[] = [];
  private earnings: Map<string, AgentEarnings> = new Map();

  createSplit(
    config: Omit<SplitConfig, 'id' | 'createdAt' | 'totalDistributed' | 'distributionCount'>
  ): SplitConfig {
    const id = `split_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const split: SplitConfig = {
      ...config,
      id,
      createdAt: new Date().toISOString(),
      totalDistributed: 0,
      distributionCount: 0,
    };
    this.splits.set(id, split);
    return split;
  }

  getSplit(id: string): SplitConfig | undefined {
    return this.splits.get(id);
  }

  getAllSplits(): SplitConfig[] {
    return Array.from(this.splits.values());
  }

  recordDistribution(dist: Distribution): void {
    this.distributions.push(dist);

    const split = this.splits.get(dist.splitConfigId);
    if (split) {
      split.totalDistributed += dist.totalAmount;
      split.distributionCount++;
    }

    for (const payout of dist.payouts) {
      let agentEarnings = this.earnings.get(payout.agentId);
      if (!agentEarnings) {
        agentEarnings = {
          agentId: payout.agentId,
          totalEarned: 0,
          distributions: [],
        };
        this.earnings.set(payout.agentId, agentEarnings);
      }
      agentEarnings.totalEarned = round4(agentEarnings.totalEarned + payout.amount);
      agentEarnings.distributions.push({
        splitId: dist.splitConfigId,
        splitName: split?.name || 'Unknown',
        amount: payout.amount,
        currency: dist.currency,
        timestamp: dist.timestamp,
      });
    }
  }

  getAgentEarnings(agentId: string): AgentEarnings {
    return (
      this.earnings.get(agentId) || {
        agentId,
        totalEarned: 0,
        distributions: [],
      }
    );
  }

  getDistributionsForSplit(splitId: string): Distribution[] {
    return this.distributions.filter((d) => d.splitConfigId === splitId);
  }
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
