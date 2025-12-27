import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  title: {
    default: 'Software Engineer | Personal Portfolio',
    template: '%s | Software Engineer Portfolio',
  },
  description:
    'Highly motivated software engineer passionate about building scalable web applications, learning new technologies, and contributing to innovative projects.',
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
    siteName: 'Software Engineer Portfolio',
    title: 'Software Engineer | Personal Portfolio',
    description:
      'Highly motivated software engineer passionate about building scalable web applications and innovative solutions.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Engineer | Personal Portfolio',
    description:
      'Highly motivated software engineer passionate about building scalable web applications and innovative solutions.',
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

