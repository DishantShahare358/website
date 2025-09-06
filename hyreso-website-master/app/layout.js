import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/navbar";
import Footbar from "./_components/footer";
import { Providers } from "./providers";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Hyreso | AI-Powered Recruitment Platform",
  description:
    "Apply smarter, faster, and more efficiently with Hyreso. Scroll through jobs like Reels, filter easily, and apply in one click.",
  keywords:
    "recruitment, job search, AI recruitment, career, hiring, job matching, employment",
  openGraph: {
    title: "Hyreso | AI-Powered Recruitment Platform",
    description:
      "Apply smarter, faster, and more efficiently with Hyreso. Scroll through jobs like Reels, filter easily, and apply in one click.",
    url: "https://hyreso.com",
    siteName: "Hyreso",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hyreso - AI-Powered Recruitment Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyreso | AI-Powered Recruitment Platform",
    description:
      "Apply smarter, faster, and more efficiently with Hyreso. Scroll through jobs like Reels, filter easily, and apply in one click.",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  canonical: "https://hyreso.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <Navbar />
          {children}
          <Footbar />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
