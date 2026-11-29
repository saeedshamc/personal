import type { Metadata } from 'next'
import './globals.css'
import { defaultMetadata } from '@/lib/seo'

export const metadata: Metadata = defaultMetadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full overflow-hidden">
      <body className="h-full overflow-hidden bg-dark-900 select-none">
        <main className="relative z-10 w-full h-full">{children}</main>
      </body>
    </html>
  )
}

