import { SplitConfig, Distribution, Payout } from './types';
import { RevShareStore } from './store';

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function distribute(
  store: RevShareStore,
  splitId: string,
  totalAmount: number,
  currency: string,
  beepFeePercent: number
): Distribution {
  const split = store.getSplit(splitId);
  if (!split) {
    throw new Error(`Split not found: ${splitId}`);
  }

  const totalPercent = split.splits.reduce((sum, s) => sum + s.percentage, 0);
  if (Math.abs(totalPercent - 100) > 0.01) {
    throw new Error(`Split percentages must sum to 100, got ${totalPercent}`);
  }

  if (totalAmount <= 0) {
    throw new Error('Amount must be positive');
  }

  const beepFee = round4(totalAmount * (beepFeePercent / 100));
  const distributableAmount = round4(totalAmount - beepFee);

  const payouts: Payout[] = split.splits.map((s) => ({
    agentId: s.agentId,
    agentName: s.agentName,
    amount: round4(distributableAmount * (s.percentage / 100)),
    percentage: s.percentage,
  }));

  const distribution: Distribution = {
    id: `dist_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    splitConfigId: splitId,
    totalAmount,
    beepFee,
    distributableAmount,
    currency,
    timestamp: new Date().toISOString(),
    payouts,
  };

  store.recordDistribution(distribution);
  return distribution;
}
