import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "eFaas - Maldives Digital Service",
  description: "eFaas - Login with ID card number, passport number, work permit or mobile number",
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
    <html lang="en" dir="ltr" className="min-h-full">
      <body className="antialiased bg-white text-slate-900 font-sans min-h-screen">
        {children}
      </body>
    </html>
  )
}
