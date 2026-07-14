import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Deodatus Bijengsi — Portfolio',
  description:
    'Full Stack Developer & Technical Educator focused on building practical digital products for learning, publishing, and business automation. Next.js, TypeScript, Node.js, EdTech, Africa Tech.',
  keywords: ['Deodatus Bijengsi', 'Bichesq', 'Full Stack Developer', 'EdTech', 'Next.js', 'TypeScript', 'Cameroon'],
  authors: [{ name: 'Deodatus Bijengsi', url: 'https://github.com/bichesq' }],
  openGraph: {
    title: 'Deodatus Bijengsi — Portfolio',
    description: 'Full Stack Developer & Technical Educator / EdTech Engineer',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Lets the mobile shell draw behind the notch/home bar; safe areas are
  // handled with env(safe-area-inset-*) in globals.css
  viewportFit: 'cover',
  themeColor: '#050508',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ overflow: 'hidden', background: '#050508' }}>{children}</body>
    </html>
  )
}
