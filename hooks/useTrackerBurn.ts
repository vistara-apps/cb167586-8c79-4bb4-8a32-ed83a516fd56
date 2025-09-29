import { useState, useEffect } from 'react'
import { User, BrowsingSession, Tracker, PrivacyInsights, EcosystemService } from '@/types'

// Mock data - in production this would come from APIs
const mockTrackers: Tracker[] = [
  { id: '1', name: 'Google Analytics', category: 'Analytics', risk: 'Medium', blocked: true, domain: 'google-analytics.com' },
  { id: '2', name: 'Facebook Pixel', category: 'Social', risk: 'High', blocked: true, domain: 'facebook.com' },
  { id: '3', name: 'Twitter Ads', category: 'Advertising', risk: 'High', blocked: true, domain: 't.co' },
  { id: '4', name: 'Amazon Associates', category: 'Affiliate', risk: 'Low', blocked: false, domain: 'amazon.com' },
  { id: '5', name: 'Hotjar', category: 'Analytics', risk: 'Medium', blocked: true, domain: 'hotjar.com' },
  { id: '6', name: 'LinkedIn Insight', category: 'Social', risk: 'Medium', blocked: true, domain: 'linkedin.com' },
  { id: '7', name: 'DoubleClick', category: 'Advertising', risk: 'High', blocked: true, domain: 'doubleclick.net' },
]

const mockSessions: BrowsingSession[] = [
  {
    sessionId: '1',
    userId: 'user1',
    timestampStart: new Date(Date.now() - 3600000),
    timestampEnd: new Date(Date.now() - 3500000),
    siteUrl: 'example.com',
    blockedTrackers: mockTrackers.slice(0, 3),
    dataAccessed: [],
    tokensEarned: 2.5,
  },
  {
    sessionId: '2',
    userId: 'user1',
    timestampStart: new Date(Date.now() - 7200000),
    timestampEnd: new Date(Date.now() - 7100000),
    siteUrl: 'news-site.com',
    blockedTrackers: mockTrackers.slice(1, 4),
    dataAccessed: [],
    tokensEarned: 1.8,
  },
]

const mockEcosystemServices: EcosystemService[] = [
  {
    id: '1',
    name: 'Premium Analytics',
    description: 'Advanced privacy insights and detailed reports',
    cost: 50,
    category: 'Analytics',
    available: true,
  },
  {
    id: '2',
    name: 'VPN Access',
    description: 'Secure browsing anywhere with encrypted connection',
    cost: 100,
    category: 'VPN',
    available: false,
  },
  {
    id: '3',
    name: 'Privacy Tools',
    description: 'Advanced blocking features and custom rules',
    cost: 25,
    category: 'Tools',
    available: true,
  },
]

export function useTrackerBurn() {
  const [user, setUser] = useState<User | null>(null)
  const [sessions, setSessions] = useState<BrowsingSession[]>(mockSessions)
  const [trackers, setTrackers] = useState<Tracker[]>(mockTrackers)
  const [insights, setInsights] = useState<PrivacyInsights>({
    totalTrackersBlocked: 47,
    dataPointsProtected: 1234,
    tokensEarnedToday: 4.2,
    privacyScore: 87,
    riskLevel: 'Low',
  })
  const [ecosystemServices, setEcosystemServices] = useState<EcosystemService[]>(mockEcosystemServices)
  const [isWalletConnected, setIsWalletConnected] = useState(false)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate occasional tracker blocking
      if (Math.random() > 0.8) {
        setInsights(prev => ({
          ...prev,
          totalTrackersBlocked: prev.totalTrackersBlocked + 1,
          tokensEarnedToday: prev.tokensEarnedToday + 0.1,
        }))
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const connectWallet = async () => {
    // Mock wallet connection
    setIsWalletConnected(true)
    setUser({
      userId: 'user1',
      walletAddress: '0x1234...abcd',
      privacyScore: 87,
      tokenBalance: 15.7,
      settings: {
        autoBlock: true,
        notifications: true,
        dataCollection: false,
      },
    })
  }

  const disconnectWallet = () => {
    setIsWalletConnected(false)
    setUser(null)
  }

  const toggleTrackerBlock = (trackerId: string) => {
    setTrackers(prev =>
      prev.map(tracker =>
        tracker.id === trackerId
          ? { ...tracker, blocked: !tracker.blocked }
          : tracker
      )
    )
  }

  const purchaseService = (serviceId: string) => {
    if (!user) return

    const service = ecosystemServices.find(s => s.id === serviceId)
    if (!service || user.tokenBalance < service.cost) return

    setUser(prev => prev ? {
      ...prev,
      tokenBalance: prev.tokenBalance - service.cost
    } : null)

    // In a real app, this would trigger a blockchain transaction
    console.log(`Purchased ${service.name} for ${service.cost} tokens`)
  }

  return {
    user,
    sessions,
    trackers,
    insights,
    ecosystemServices,
    isWalletConnected,
    connectWallet,
    disconnectWallet,
    toggleTrackerBlock,
    purchaseService,
  }
}

