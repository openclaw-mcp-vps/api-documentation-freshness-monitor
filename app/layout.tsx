import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Docs Freshness Monitor — Detect Documentation Drift',
  description: 'Continuously tests API endpoints against documentation to detect drift and outdated examples. Built for API product managers and developer relations teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51cc2eeb-ba80-4a87-946e-4ad9bf514832"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
