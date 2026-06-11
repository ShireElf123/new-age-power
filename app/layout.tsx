import type { Metadata } from 'next'
import { Barlow_Condensed, JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300","400","600","700","800","900"],
  variable: "--font-barlow",
  display: "swap",
})
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400","600","700"],
  variable: "--font-jetbrains",
  display: "swap",
})
const inter = Inter({
  subsets: ["latin"],
  weight: ["300","400","500"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: 'New Age Power | Transformers & Miniature Substations',
  description: 'End-to-end transformer and miniature substation solutions for Eskom, municipalities, and industrial operators. Locally sourced. Fully compliant.',
  keywords: ['transformer', 'miniature substation', 'RMU', 'Eskom', 'South Africa', 'SANS 780', 'B-BBEE'],
  openGraph: {
    title: 'New Age Power (Pty) Ltd',
    description: 'SA transformer and substation specialists. Boksburg, Gauteng.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${jetbrainsMono.variable} ${inter.variable}`}
      style={{ background: "#07080a" }}>
      <body className="antialiased" style={{ background: "#07080a", overflowX: "hidden" }}>
        {children}
      </body>
    </html>
  )
}
