// /app/fonts.js
import { Inter, JetBrains_Mono, Rajdhani } from 'next/font/google'

// Primary body + heading font
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
})

// Monospace for technical specs & precision data
export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '700'],
  variable: '--font-mono-base',
})

// Industrial display font for hero headlines
export const rajdhani = Rajdhani({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
})
