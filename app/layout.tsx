import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Unitro - Free Online Tools & Calculators",
    template: "%s | Unitro",
  },
  description:
    "Free online unit converters, currency converters, calculators and timers for everyday tasks.",
  metadataBase: new URL("https://unitro.cloud"),
  openGraph: {
    title: "Unitro - Free Online Tools",
    description: "Simple and reliable tools for everyday tasks.",
    url: "https://unitro.cloud",
    siteName: "Unitro",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
