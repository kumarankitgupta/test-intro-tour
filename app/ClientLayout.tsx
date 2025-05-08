"use client"

import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css" />
        <style jsx global>{`
          /* Custom Intro.js Styles */
          .introjs-tooltip {
            background-color: white;
            color: #333;
            min-width: 300px;
          }
          
          .introjs-tooltiptext {
            padding: 15px 20px;
          }
          
          .introjs-helperLayer {
            background-color: rgba(255, 255, 255, 0.1);
          }
          
          .introjs-tooltip-title {
            color: hsl(var(--primary));
          }
        `}</style>
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
