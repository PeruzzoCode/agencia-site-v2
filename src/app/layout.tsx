import type { Metadata } from 'next'
import '@fontsource-variable/geist'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { studio } from '../content/studio'
import './globals.css'

export const metadata: Metadata = {
  title: 'VELORA Studio — Criativos publicitários e produção audiovisual',
  description: studio.description,
  metadataBase: studio.url ? new URL(studio.url) : undefined,
  alternates: studio.url ? { canonical: '/' } : undefined,
  openGraph: {
    title: 'VELORA Studio — Criativos que capturam atenção.',
    description: studio.description,
    siteName: studio.name,
    locale: 'pt_BR',
    type: 'website',
    url: studio.url,
    images: [{ url: '/media/og.jpg', width: 1200, height: 630, alt: 'VELORA Studio — Perfume NOIR em contraluz laranja' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VELORA Studio — Criativos que capturam atenção.',
    description: studio.description,
    images: ['/media/og.jpg'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
