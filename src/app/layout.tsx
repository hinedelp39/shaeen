import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Bank of Maldives - Internet Banking",
  description: "Bank of Maldives Internet Banking Portal",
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
    <html lang="en" dir="ltr" className="h-full overflow-hidden">
      <body className="antialiased bg-white text-slate-900 font-sans h-full overflow-hidden overscroll-none">
        {children}
      </body>
    </html>
  )
}
