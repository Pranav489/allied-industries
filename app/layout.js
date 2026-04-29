// /app/layout.js
import { inter, jetbrainsMono, rajdhani } from './fonts'
import { siteSEO, jsonLd } from '@/utils/seoConfig'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import './globals.css'

export const metadata = {
  title: {
    template: `%s | Allied Industries Nashik`,
    default: siteSEO.defaultTitle,
  },
  description: siteSEO.defaultDescription,
  metadataBase: new URL(siteSEO.baseUrl),
  keywords: siteSEO.keywords,
  openGraph: {
    siteName: siteSEO.siteName,
    locale: siteSEO.locale,
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: siteSEO.siteName }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-image.jpg'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${rajdhani.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd.organization) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
