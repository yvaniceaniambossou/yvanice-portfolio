import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Marie-Conceptia ANIAMBOSSOU | Développeuse Data IA",
  description:
    "Portfolio professionnel de Marie-Conceptia ANIAMBOSSOU - Développeuse Data IA, spécialisée en Machine Learning, développement web et mobile.",
  keywords: ["Data Science", "IA", "Machine Learning", "Développement Web", "Laravel", "Flutter", "Portfolio"],
  authors: [{ name: "Marie-Conceptia ANIAMBOSSOU" }],
  generator: "v0.app",
  openGraph: {
    title: "Marie-Conceptia ANIAMBOSSOU | Développeuse Data IA",
    description: "Portfolio professionnel - Développeuse Data IA & Web",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marie-Conceptia ANIAMBOSSOU | Développeuse Data IA",
    description: "Portfolio professionnel - Développeuse Data IA & Web",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  themeColor: "#00d9ff",
  width: "device-width",
  initialScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
