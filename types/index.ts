// Data models for TrackerBurn

export interface User {
  userId: string
  walletAddress: string
  privacyScore: number
  tokenBalance: number
  settings: UserSettings
}

export interface UserSettings {
  autoBlock: boolean
  notifications: boolean
  dataCollection: boolean
}

export interface BrowsingSession {
  sessionId: string
  userId: string
  timestampStart: Date
  timestampEnd: Date
  siteUrl: string
  blockedTrackers: Tracker[]
  dataAccessed: DataPoint[]
  tokensEarned: number
}

export interface Tracker {
  id: string
  name: string
  category: 'Analytics' | 'Social' | 'Advertising' | 'Affiliate' | 'Other'
  risk: 'Low' | 'Medium' | 'High'
  blocked: boolean
  domain: string
}

export interface DataPoint {
  type: 'Cookie' | 'Fingerprint' | 'IP' | 'UserAgent' | 'Referrer'
  value: string
  risk: 'Low' | 'Medium' | 'High'
}

export interface TokenTransaction {
  transactionId: string
  userId: string
  type: 'earn' | 'spend'
  amount: number
  timestamp: Date
  destinationWallet?: string
  description: string
}

export interface PrivacyInsights {
  totalTrackersBlocked: number
  dataPointsProtected: number
  tokensEarnedToday: number
  privacyScore: number
  riskLevel: 'Low' | 'Medium' | 'High'
}

export interface EcosystemService {
  id: string
  name: string
  description: string
  cost: number
  category: 'Analytics' | 'Tools' | 'VPN' | 'Premium'
  available: boolean
}

