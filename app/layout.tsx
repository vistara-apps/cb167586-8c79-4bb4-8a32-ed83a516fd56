import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'

export const metadata: Metadata = {
  title: 'TrackerBurn - Privacy-First Browser Extension',
  description: 'Browse freely, earn tokens, and reclaim your online privacy with TrackerBurn on Base',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider defaultTheme="base">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
