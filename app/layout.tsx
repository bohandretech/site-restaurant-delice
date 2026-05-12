import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({ 
  subsets: ["latin"],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Le Délice | Restaurant Ivoirien à Abidjan',
  description: 'Découvrez les saveurs authentiques de la Côte d\'Ivoire au restaurant Le Délice à Abidjan. Cuisine traditionnelle ivoirienne, ambiance chaleureuse et accueil convivial.',
  keywords: ['restaurant', 'ivoirien', 'Abidjan', 'Côte d\'Ivoire', 'cuisine africaine', 'attiéké', 'alloco'],
  openGraph: {
    title: 'Le Délice | Restaurant Ivoirien à Abidjan',
    description: 'Découvrez les saveurs authentiques de la Côte d\'Ivoire',
    locale: 'fr_CI',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
