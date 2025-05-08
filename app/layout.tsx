import type React from "react"
import ClientLayout from "./ClientLayout"

export const metadata = {
  title: "ShopEasy - Your Online Store",
  description: "Find the best products at affordable prices",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientLayout>{children}</ClientLayout>
}


import './globals.css'