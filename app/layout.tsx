import type { Metadata, Viewport } from "next"
import { Bagel_Fat_One, Figtree } from "next/font/google"
import { office } from "@/lib/content"
import "./globals.css"

const display = Bagel_Fat_One({ variable: "--font-bagel", weight: "400", subsets: ["latin"] })
const body = Figtree({ variable: "--font-figtree", subsets: ["latin"] })

export const metadata: Metadata = {
  title: `Merry Christmas from ${office.name}`,
  description: "Light up the office, pull a cracker, swap gifts and send a card.",
}

export const viewport: Viewport = { themeColor: "#0c2b30" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
