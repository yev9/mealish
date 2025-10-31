import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Mealish - Fresh, Delicious Mealishes',
  description: 'Join the #mealishmovement with our fresh, chef-prepared meals. Available for pickup at Boca Raton Farmers Market.',
  keywords: 'mealish, prepared meals, food delivery, Boca Raton, fresh meals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
