import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Team Task Scheduler AI',
  description: 'AI-powered team task scheduling and management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
