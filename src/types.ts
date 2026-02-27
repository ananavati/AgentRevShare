export interface AgentSplit {
  agentId: string;
  agentName: string;
  percentage: number; // 0-100, all splits must sum to 100
  walletAddress?: string;
}

export interface SplitConfig {
  id: string;
  name: string;
  description: string;
  owner: string; // agentId of the orchestrator who created this split
  splits: AgentSplit[];
  createdAt: string;
  totalDistributed: number;
  distributionCount: number;
}

export interface CreateSplitInput {
  name: string;
  description?: string;
  owner: string;
  splits: AgentSplit[];
}

export interface Payout {
  agentId: string;
  agentName: string;
  amount: number;
  percentage: number;
}

export interface Distribution {
  id: string;
  splitConfigId: string;
  totalAmount: number;
  beepFee: number;
  distributableAmount: number;
  currency: string;
  timestamp: string;
  payouts: Payout[];
}

export interface AgentEarnings {
  agentId: string;
  totalEarned: number;
  distributions: {
    splitId: string;
    splitName: string;
    amount: number;
    currency: string;
    timestamp: string;
  }[];
}

export interface SplitEarningsReport {
  splitId: string;
  splitName: string;
  totalDistributed: number;
  distributionCount: number;
  earnings: {
    agentId: string;
    agentName: string;
    totalEarned: number;
    percentage: number;
  }[];
}
