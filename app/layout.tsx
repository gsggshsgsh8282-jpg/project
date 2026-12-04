import type { Metadata, Viewport } from 'next'
import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google'
import './globals.css'

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
})

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'سَكِينَة — أذكار وأدعية من القرآن والسنة',
  description:
    'مجموعة موثّقة من الأذكار والأدعية من القرآن الكريم والسنة النبوية: الاستغفار، التوبة، تفريج الهم، الرزق، أذكار الصباح والمساء، والصلاة على النبي ﷺ.',
  keywords: ['أذكار', 'أدعية', 'أذكار الصباح والمساء', 'الاستغفار', 'دعاء الكرب', 'الصلاة على النبي'],
  openGraph: {
    title: 'سَكِينَة — أذكار وأدعية',
    description: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    locale: 'ar_AR',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#1d4744',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${plexArabic.variable} bg-background`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
