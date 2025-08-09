import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ninfa Marieth Perez Carrascal - Administradora de Empresas",
  description:
    "Portafolio profesional de Ninfa Marieth Perez Carrascal, Administradora de Empresas especializada en gestión administrativa y atención al cliente.",
  keywords: "administradora, empresas, gestión, administrativa, Santa Marta, Magdalena",
  authors: [{ name: "Ninfa Marieth Perez Carrascal" }],
  openGraph: {
    title: "Ninfa Marieth Perez Carrascal - Administradora de Empresas",
    description: "Portafolio profesional de Ninfa Marieth Perez Carrascal",
    url: "https://ninfa-marieth-perez-carrascal.es",
    siteName: "Ninfa Marieth Perez Carrascal",
    locale: "es_ES",
    type: "website",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
