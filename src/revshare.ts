import {
  CreateSplitInput,
  SplitConfig,
  Distribution,
  AgentEarnings,
  SplitEarningsReport,
} from './types';
import { RevShareStore } from './store';
import { distribute } from './distribute';

export interface RevShareOptions {
  beepFeePercent?: number; // Default: 0.1
}

export class RevShare {
  private store: RevShareStore;
  private beepFeePercent: number;

  constructor(options?: RevShareOptions) {
    this.store = new RevShareStore();
    this.beepFeePercent = options?.beepFeePercent ?? 0.1;
  }

  /**
   * Create a revenue split configuration for a multi-agent workflow.
   * All split percentages must sum to 100.
   */
  createSplit(input: CreateSplitInput): SplitConfig {
    const totalPercent = input.splits.reduce((sum, s) => sum + s.percentage, 0);
    if (Math.abs(totalPercent - 100) > 0.01) {
      throw new Error(`Split percentages must sum to 100, got ${totalPercent}`);
    }

    if (input.splits.length === 0) {
      throw new Error('At least one split is required');
    }

    return this.store.createSplit({
      name: input.name,
      description: input.description || '',
      owner: input.owner,
      splits: input.splits,
    });
  }

  /**
   * Get a split configuration by ID.
   */
  getSplit(id: string): SplitConfig | undefined {
    return this.store.getSplit(id);
  }

  /**
   * List all split configurations.
   */
  listSplits(): SplitConfig[] {
    return this.store.getAllSplits();
  }

  /**
   * Distribute a payment amount across all agents in a split.
   * Deducts a small Beep protocol fee (default 0.1%) before splitting.
   */
  distribute(splitId: string, amount: number, currency: string = 'USDC'): Distribution {
    return distribute(this.store, splitId, amount, currency, this.beepFeePercent);
  }

  /**
   * Query total earnings for a specific agent across all splits.
   */
  getAgentEarnings(agentId: string): AgentEarnings {
    return this.store.getAgentEarnings(agentId);
  }

  /**
   * View earnings breakdown for all agents in a split.
   */
  getSplitEarnings(splitId: string): SplitEarningsReport {
    const split = this.store.getSplit(splitId);
    if (!split) {
      throw new Error(`Split not found: ${splitId}`);
    }

    const distributions = this.store.getDistributionsForSplit(splitId);

    const earningsByAgent: Record<
      string,
      { agentId: string; agentName: string; totalEarned: number; percentage: number }
    > = {};

    for (const dist of distributions) {
      for (const payout of dist.payouts) {
        if (!earningsByAgent[payout.agentId]) {
          const agentConfig = split.splits.find((s) => s.agentId === payout.agentId);
          earningsByAgent[payout.agentId] = {
            agentId: payout.agentId,
            agentName: agentConfig?.agentName || 'Unknown',
            totalEarned: 0,
            percentage: agentConfig?.percentage || 0,
          };
        }
        earningsByAgent[payout.agentId].totalEarned =
          Math.round((earningsByAgent[payout.agentId].totalEarned + payout.amount) * 10000) / 10000;
      }
    }

    return {
      splitId,
      splitName: split.name,
      totalDistributed: split.totalDistributed,
      distributionCount: split.distributionCount,
      earnings: Object.values(earningsByAgent),
    };
  }
}
