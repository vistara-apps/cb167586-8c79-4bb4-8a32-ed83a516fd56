'use client'

import { Shield, Eye, Coins, TrendingUp, Settings, Zap, Power } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { useTrackerBurn } from '../hooks/useTrackerBurn'

export default function TrackerBurn() {
  const {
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
  } = useTrackerBurn()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">TrackerBurn</h1>
                <p className="text-sm text-muted-foreground">Browse freely, earn tokens, reclaim privacy</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {!isWalletConnected ? (
                <Button
                  onClick={connectWallet}
                  className="flex items-center space-x-2"
                >
                  <Zap className="h-4 w-4" />
                  <span>Connect Base Wallet</span>
                </Button>
              ) : (
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Token Balance</div>
                    <div className="text-lg font-semibold text-foreground">
                      {user?.tokenBalance.toFixed(2)} TKN
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {user?.walletAddress}
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Coins className="h-5 w-5 text-primary" />
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={disconnectWallet}
                      className="text-xs"
                    >
                      <Power className="h-3 w-3 mr-1" />
                      Disconnect
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Privacy Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Privacy Score */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-5 w-5" />
                    <span>Privacy Dashboard</span>
                  </CardTitle>
                  <div className="text-3xl font-bold text-primary">{insights.privacyScore}%</div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Trackers Blocked Today</span>
                    <span className="font-semibold">{insights.totalTrackersBlocked}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Data Points Protected</span>
                    <span className="font-semibold">{insights.dataPointsProtected.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tokens Earned Today</span>
                    <span className="font-semibold text-primary">+{insights.tokensEarnedToday.toFixed(1)} TKN</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Browsing Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sessions.map((session) => (
                    <div key={session.sessionId} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium">{session.siteUrl}</div>
                        <div className="text-sm text-muted-foreground">
                          {session.blockedTrackers.length} trackers blocked
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-primary">+{session.tokensEarned} TKN</div>
                        <div className="text-xs text-muted-foreground">
                          {session.timestampStart.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tracker List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Active Trackers</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trackers.slice(0, 5).map((tracker) => (
                    <div key={tracker.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{tracker.name}</div>
                        <div className="text-xs text-muted-foreground">{tracker.category}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={
                          tracker.risk === 'High' ? 'destructive' :
                          tracker.risk === 'Medium' ? 'warning' :
                          'secondary'
                        }>
                          {tracker.risk}
                        </Badge>
                        {tracker.blocked && <Shield className="h-4 w-4 text-primary" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Token Ecosystem */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Coins className="h-5 w-5" />
                  <span>Token Ecosystem</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ecosystemServices.map((service) => (
                    <div
                      key={service.id}
                      className={`p-3 rounded-lg border ${
                        service.available
                          ? 'bg-primary/5 border-primary/20'
                          : 'bg-secondary/50 border-secondary/20'
                      }`}
                    >
                      <div className="font-medium text-sm">{service.name}</div>
                      <div className="text-xs text-muted-foreground">{service.description}</div>
                      <div className={`text-sm font-semibold mt-1 ${
                        service.available ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        {service.cost} TKN
                      </div>
                      {service.available && user && user.tokenBalance >= service.cost && (
                        <Button
                          size="sm"
                          className="mt-2 w-full"
                          onClick={() => purchaseService(service.id)}
                        >
                          Purchase
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="text-sm">
              TrackerBurn - Protecting your privacy while rewarding your browsing habits on Base
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <button className="text-xs hover:text-primary transition-colors">Privacy Policy</button>
              <button className="text-xs hover:text-primary transition-colors">Terms of Service</button>
              <button className="text-xs hover:text-primary transition-colors">Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
