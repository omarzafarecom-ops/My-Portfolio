import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Omar Zafar — E-Commerce Operations Manager',
  description: 'Strategic E-commerce Leader scaling multi-channel operations across global marketplaces.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}