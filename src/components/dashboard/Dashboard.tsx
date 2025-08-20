// src/components/dashboard/Dashboard.tsx
'use client'

import { DashboardData } from '@/types'
import { 
  formatUSD, 
  formatCrypto, 
  formatPercentage, 
  formatConfidence, 
  formatTransactionDate,
  getActionLabel 
} from '@/lib/formatters'

// Mock data for development - we'll replace with real data later
const mockDashboardData: DashboardData = {
  user: {
    id: '1',
    email: 'user@velpla.com',
    fullName: 'Alex Chen',
    preferredRewardType: 'crypto',
    riskTolerance: 'medium',
    createdAt: new Date()
  },
  balance: {
    totalRewards: 127.50,
    cashAvailable: 37.90,
    cryptoBalance: {
      bitcoin: 0.0032,
      ethereum: 0.156,
      value: 89.60
    }
  },
  recentTransactions: [
    {
      id: '1',
      userId: '1',
      amount: 2.50,
      type: 'reward',
      currency: 'USD',
      description: 'Coffee purchase at Starbucks',
      status: 'completed',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: '2',
      userId: '1',
      amount: 25.00,
      type: 'payout',
      currency: 'USD',
      description: 'Cash withdrawal to bank',
      status: 'completed',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
    },
    {
      id: '3',
      userId: '1',
      amount: 0.0001,
      type: 'reward',
      currency: 'BTC',
      description: 'Gas purchase - crypto reward',
      status: 'completed',
      createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000) // 2 days ago
    }
  ],
  aiRecommendation: {
    recommendedType: 'crypto',
    confidence: 0.85,
    reasoning: 'Bitcoin is up 5.2% today with strong momentum. Market sentiment is bullish.',
    marketData: {
      btcChange24h: 5.2,
      ethChange24h: 3.8,
      marketSentiment: 'bullish'
    }
  }
}

export default function Dashboard() {
  const data = mockDashboardData

  return (
    <div className="min-h-screen bg-[#0F1C2E] text-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#433bff] to-[#dedcff] bg-clip-text text-transparent">
            Welcome back, {data.user.fullName}!
          </h1>
          <p className="text-[#838eaf] mt-2">
            Smart rewards, your way. Here's your financial overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Rewards Card */}
          <div className="bg-[#838eaf]/5 border border-[#838eaf]/10 rounded-2xl p-6">
            <h3 className="text-[#dedcff] text-sm font-medium mb-2">Total Rewards</h3>
            <div className="text-3xl font-bold text-[#433bff]">
              {formatUSD.format(data.balance.totalRewards)}
            </div>
            <p className="text-[#838eaf] text-sm mt-1">+{formatUSD.format(23.40)} this week</p>
          </div>

          {/* Crypto Balance Card */}
          <div className="bg-[#838eaf]/5 border border-[#838eaf]/10 rounded-2xl p-6">
            <h3 className="text-[#dedcff] text-sm font-medium mb-2">Crypto Balance</h3>
            <div className="text-3xl font-bold text-[#433bff]">
              {formatCrypto(data.balance.cryptoBalance.bitcoin, 'BTC')}
            </div>
            <p className="text-[#838eaf] text-sm mt-1">
              ≈ {formatUSD.format(data.balance.cryptoBalance.value)}
            </p>
          </div>

          {/* Cash Available Card */}
          <div className="bg-[#838eaf]/5 border border-[#838eaf]/10 rounded-2xl p-6">
            <h3 className="text-[#dedcff] text-sm font-medium mb-2">Cash Available</h3>
            <div className="text-3xl font-bold text-[#433bff]">
              {formatUSD.format(data.balance.cashAvailable)}
            </div>
            <p className="text-[#838eaf] text-sm mt-1">Ready to withdraw</p>
          </div>
        </div>

        {/* SmartRewards AI Section */}
        <div className="bg-gradient-to-r from-[#433bff]/10 to-[#dedcff]/5 border border-[#433bff]/20 rounded-2xl p-6 mb-8">
          <h3 className="text-[#dedcff] text-lg font-semibold mb-3 flex items-center gap-2">
            <span>🤖</span>
            SmartRewards AI™ Recommendation
          </h3>
          <p className="text-[#838eaf] mb-4">
            {data.aiRecommendation.reasoning}
          </p>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-sm">
              <span className="text-[#dedcff]">Confidence:</span>
              <span className="text-[#433bff] font-semibold ml-2">
                {formatConfidence(data.aiRecommendation.confidence)}
              </span>
            </div>
            <div className="text-sm">
              <span className="text-[#dedcff]">Market:</span>
              <span className="text-green-400 font-semibold ml-2">
                BTC {formatPercentage(data.aiRecommendation.marketData.btcChange24h)}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="bg-[#433bff] hover:bg-[#6b5eff] text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-200">
              {getActionLabel(data.aiRecommendation.recommendedType)}
            </button>
            <button className="border border-[#838eaf]/30 text-[#dedcff] px-6 py-2 rounded-full text-sm font-medium hover:border-[#433bff]/50 transition-all duration-200">
              Keep Current Setting
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-[#838eaf]/5 border border-[#838eaf]/10 rounded-2xl p-6">
          <h3 className="text-[#dedcff] text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {data.recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex justify-between items-center py-3 border-b border-[#838eaf]/10 last:border-b-0">
                <div>
                  <p className="text-[#dedcff] font-medium">{transaction.description}</p>
                  <p className="text-[#838eaf] text-sm">
                    {formatTransactionDate(transaction.createdAt)} • {transaction.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'reward' ? 'text-green-400' : 'text-[#433bff]'
                  }`}>
                    {transaction.type === 'reward' ? '+' : '-'}
                    {transaction.currency === 'USD' 
                      ? formatUSD.format(transaction.amount)
                      : formatCrypto(transaction.amount, transaction.currency as 'BTC' | 'ETH')
                    }
                  </p>
                  <p className="text-[#838eaf] text-sm capitalize">{transaction.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}