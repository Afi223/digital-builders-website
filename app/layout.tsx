import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Digital Builders | Learn to Code & Build Real Projects",
  description:
    "Join Digital Builders coding program. Learn programming fundamentals, build real projects, and shape the future. Now accepting applications for Summer cohort.",
  icons: {
    icon: "/digital-builder.png",
    apple: "/digital-builder.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
