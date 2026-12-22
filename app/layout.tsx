import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { MotionProvider } from '@/components/motion-provider'
import { SITE_URL, withBasePath } from '@/lib/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  title: {
    default: 'Abdul Moiz — AI/ML Engineer & AI Enthusiast',
    template: '%s | Abdul Moiz',
  },
  description:
    'Portfolio of Abdul Moiz — BS Artificial Intelligence student at UMT Lahore building Machine Learning, Deep Learning, Computer Vision, NLP, and Generative AI systems.',
  keywords: [
    'Abdul Moiz',
    'AI Engineer',
    'Machine Learning Engineer',
    'Artificial Intelligence',
    'Deep Learning',
    'Computer Vision',
    'NLP',
    'Generative AI',
    'UMT Lahore',
    'Python',
    'Who-Moiz',
  ],
  authors: [{ name: 'Abdul Moiz', url: 'https://github.com/Who-Moiz' }],
  creator: 'Abdul Moiz',
  icons: {
    icon: [
      { url: withBasePath('/icon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/icon-light-32x32.png'), sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: withBasePath('/apple-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    title: 'Abdul Moiz — AI/ML Engineer & AI Enthusiast',
    description:
      'Explore dynamic GitHub AI/ML repositories, Computer Vision projects, and engineering work by Abdul Moiz.',
    siteName: 'Abdul Moiz Portfolio',
    images: [
      {
        url: `${SITE_URL}/abdul-moiz.png`,
        width: 800,
        height: 800,
        alt: 'Abdul Moiz portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Moiz — AI/ML Engineer & AI Enthusiast',
    description:
      'Explore dynamic GitHub AI/ML repositories, Computer Vision projects, and engineering work by Abdul Moiz.',
    images: [`${SITE_URL}/abdul-moiz.png`],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#17263A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
