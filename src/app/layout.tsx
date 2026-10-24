import type { Metadata } from "next"
import "./globals.css"
import Header from "../components/layout/Header"
import localFont from "next/font/local"
import { Afacad } from "next/font/google"
import Footer from "../components/layout/Footer"
import Hero from "../components/ui/Hero"

export const metadata: Metadata = {
  title: "Lusive",
}

const conthrax = localFont({
  src: "../fonts/Conthrax-SemiBold.otf",
  variable: "--font-conthrax",
  display: "swap",
})

const afacad = Afacad({
  subsets: ["latin"],
  variable: "--font-afacad",
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${conthrax.variable} ${afacad.variable}`}>
      <body className="bg-[#070D22]">
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  )
}
