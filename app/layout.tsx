import type { Metadata } from 'next'
import './globals.css'
import { defaultMetadata } from '@/lib/seo'
import Scene3D from './components/three/Scene3D'
import Navigation from './components/Navigation'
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
        <Scene3D />
        <Navigation />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

