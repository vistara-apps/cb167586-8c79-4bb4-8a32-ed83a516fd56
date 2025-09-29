# TrackerBurn

A privacy-first browser extension and Base MiniApp that blocks online trackers while rewarding users with tokens for their browsing habits.

## Features

### 🛡️ Real-time Tracker Blocking
- Automatically identifies and blocks third-party tracking scripts
- Prevents unauthorized data collection
- Supports major tracking platforms (Google Analytics, Facebook Pixel, etc.)

### 📊 Privacy Dashboard & Insights
- User-friendly interface displaying blocked trackers per site
- Potential data compromised analysis
- Overall privacy score calculation
- Actionable insights for better privacy

### 🪙 Token Rewards for Privacy
- Earn native tokens for browsing sessions with active tracker blocking
- Tokens managed within the Base ecosystem
- Incentivizes privacy-conscious browsing

### 🌐 Token Ecosystem Integration
- Spend earned tokens within curated privacy-focused services
- Partner apps integration on Base
- Creates sustainable engagement loop

### 📱 Base MiniApp Integration
- Seamless integration with Base Wallet MiniApps
- Native wallet-centric privacy tool
- Social primitives for user engagement

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Blockchain**: Base Network integration

## Design System

### Colors
- **Primary**: Blue tones for Base ecosystem
- **Secondary**: Neutral grays
- **Accent**: Complementary colors
- **Success/Warning/Destructive**: Semantic colors

### Typography
- Clean, modern font stack
- Responsive text sizing
- Proper contrast ratios

### Components
- Card-based layouts
- Consistent spacing and borders
- Accessible interactive elements

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   └── ThemeProvider.tsx
│   ├── globals.css       # Global styles and design tokens
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main TrackerBurn interface
├── hooks/
│   └── useTrackerBurn.ts # Custom hook for app state
├── lib/
│   └── utils.ts          # Utility functions
└── types/
    └── index.ts          # TypeScript type definitions
```

## Data Models

### User
- User ID and wallet address
- Privacy score and token balance
- User settings and preferences

### BrowsingSession
- Session tracking with timestamps
- Blocked trackers and data points
- Token earnings per session

### Tracker
- Tracker identification and categorization
- Risk assessment (Low/Medium/High)
- Blocking status

### TokenTransaction
- Transaction history
- Earn/spend operations
- Blockchain integration points

## API Integration

### Base Network
- Wallet connection via Base Wallet
- Token balance management
- Smart contract interactions

### Browser Extension APIs
- Manifest V3 compatible
- WebRequest API for tracker blocking
- Storage API for user data

### Social Integration
- Farcaster integration (optional)
- ENS identity linking
- Social primitives for engagement

## Business Model

- **Free Tier**: Core privacy blocking features
- **Tokenized Economy**: Earn tokens through privacy-conscious browsing
- **Premium Features**: Advanced analytics and tools
- **Ecosystem**: Partner services and applications

## Contributing

1. Follow the established design system
2. Maintain TypeScript type safety
3. Ensure responsive design
4. Test across different Base wallet integrations
5. Follow Next.js best practices

## License

This project is part of the Base ecosystem and follows Base's licensing terms.

