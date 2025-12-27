import type { Metadata } from 'next'
import './globals.css'
import { defaultMetadata } from '@/lib/seo'
import Footer from './components/Footer'

export const metadata: Metadata = defaultMetadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="overflow-x-hidden">
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

