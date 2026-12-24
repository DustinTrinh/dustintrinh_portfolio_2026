import { Rethink_Sans, Spline_Sans_Mono } from 'next/font/google'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { site } from '@/data/site'

import '@/styles/tailwind.css'
import '@/styles/hero.css'
import '@/styles/sections.css'

const rethink = Rethink_Sans({ subsets: ['latin'], variable: '--font-rethink' })
const spline = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-spline',
})

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s | ${site.name}`,
    default: `${site.name}, ${site.role} in Toronto`,
  },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_CA' },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#efd8bd' }

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${rethink.variable} ${spline.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-30 focus:rounded-xl focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
