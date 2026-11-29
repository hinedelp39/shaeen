import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "eFaas — Maldives Digital Service",
  description: "Login with ID card number or passport number or work permit or mobile number",
  itunes: {
    appId: "518802910",
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  interactiveWidget: 'overlays-content',
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className="min-h-full h-full">
      <body className="antialiased bg-white text-slate-900 font-sans min-h-full h-full">
        {children}
      </body>
    </html>
  )
}
