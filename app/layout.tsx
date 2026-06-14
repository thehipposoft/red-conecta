import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Red Conecta — Tu identidad profesional digital',
  description:
    'Creá tu perfil laboral en menos de 5 minutos. Sin CV en PDF. Una URL que podés compartir por WhatsApp.',
  openGraph: {
    title: 'Red Conecta',
    description: 'Tu carta de presentación digital, siempre actualizada.',
    siteName: 'Red Conecta',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
