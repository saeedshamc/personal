'use client'

import { useRef } from 'react'
import { configureTextBuilder } from 'troika-three-text'

/**
 * Base URL for unicode-font-resolver data (must be set before first Text render).
 * Put the downloaded "data" folder contents in public/unicode-font-resolver-data/
 */
const UNICODE_FONTS_URL = '/unicode-font-resolver-data'

export default function TroikaTextConfigProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const configured = useRef(false)
  if (typeof window !== 'undefined' && !configured.current) {
    configured.current = true
    configureTextBuilder({ unicodeFontsURL: UNICODE_FONTS_URL })
  }
  return <>{children}</>
}
