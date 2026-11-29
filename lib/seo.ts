import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  title: {
    default: "Saeed's 3D Portfolio",
    template: "%s | Saeed's 3D Portfolio",
  },
  description:
    'Interactive 3D architectural portfolio showcasing software engineering skills, experience, and projects in a walkable 3D environment.',
  keywords: [
    'software engineer',
    'web developer',
    'React',
    'Next.js',
    'TypeScript',
    'frontend developer',
    'full-stack developer',
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourportfolio.com',
    siteName: "Saeed's 3D Portfolio",
    title: "Saeed's 3D Portfolio",
    description:
      'Interactive 3D architectural portfolio showcasing software engineering skills, experience, and projects in a walkable 3D environment.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: "Saeed's 3D Portfolio",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Saeed's 3D Portfolio",
    description:
      'Interactive 3D architectural portfolio showcasing software engineering skills, experience, and projects in a walkable 3D environment.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}
