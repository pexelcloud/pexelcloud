import type { Metadata, Viewport } from 'next'
import './globals.css'
import WhatsAppChat from '../components/WhatsAppChat'

export const metadata: Metadata = {
  title: 'PexelCloud - Servicios de Infraestructura y Tecnología Cloud',
  description: 'PexelCloud ofrece servicios de infraestructura cloud, desarrollo web, automatizaciones IA y UX para empresas pequeñas, medianas y negocios pequeños.',
  keywords: 'infraestructura cloud, desarrollo web, automatización IA, UX, tecnología, empresas',
  authors: [{ name: 'PexelCloud' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="PexelCloud - Servicios de Infraestructura y Tecnología Cloud" />
        <meta property="og:description" content="Transformamos tu negocio con tecnología cloud, desarrollo web, automatizaciones IA y UX excepcional." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        fontFamily: 'Poppins, system-ui, sans-serif',
        backgroundColor: '#f8fafc',
        color: '#000000'
      }}>
        {children}
        <WhatsAppChat />
      </body>
    </html>
  )
}