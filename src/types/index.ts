// src/types/index.ts
// Velpla Core Data Types - Copy this entire code block

export interface User {
  id: string;
  email: string;
  fullName: string;
  preferredRewardType: 'cash' | 'crypto';
  riskTolerance: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export interface Balance {
  totalRewards: number;
  cashAvailable: number;
  cryptoBalance: {
    bitcoin: number;
    ethereum: number;
    value: number; // USD equivalent
  };
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: 'reward' | 'payout' | 'transfer';
  currency: 'USD' | 'BTC' | 'ETH';
  description: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

export interface AIRecommendation {
  recommendedType: 'cash' | 'crypto';
  confidence: number; // 0-1 scale
  reasoning: string;
  marketData: {
    btcChange24h: number;
    ethChange24h: number;
    marketSentiment: 'bullish' | 'bearish' | 'neutral';
  };
}

export interface DashboardData {
  user: User;
  balance: Balance;
  recentTransactions: Transaction[];
  aiRecommendation: AIRecommendation;
}