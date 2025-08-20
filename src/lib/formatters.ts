// src/lib/formatters.ts
// Professional formatting utilities for Velpla

// Currency formatter for USD with proper localization
export const formatUSD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// Crypto formatters with appropriate decimal places
export const formatCrypto = (amount: number, currency: 'BTC' | 'ETH'): string => {
  const decimals = currency === 'BTC' ? 6 : 4 // BTC: 6 decimals, ETH: 4 decimals
  return `${amount.toFixed(decimals)} ${currency}`
}

// Percentage formatter for AI confidence and market changes
export const formatPercentage = (value: number, decimals = 1): string => {
  return `${value > 0 ? '+' : ''}${value.toFixed(decimals)}%`
}

// Confidence score formatter (0-1 to percentage)
export const formatConfidence = (confidence: number): string => {
  return `${Math.round(confidence * 100)}%`
}

// Date formatter for transaction history
export const formatTransactionDate = (date: Date): string => {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)

  if (diffHours < 1) return 'Just now'
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  })
}

// Type-safe action label generator
export const getActionLabel = (recommendedType: 'cash' | 'crypto'): string => {
  return recommendedType === 'crypto' 
    ? 'Switch to Crypto Rewards'
    : 'Switch to Cash Rewards'
}