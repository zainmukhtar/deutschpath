import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkWrapper } from "@/providers/clerk-provider";
import { QueryProvider } from "@/providers/query-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeutschPath - German Learning PWA",
  description: "A modern German language learning PWA powered by rep12.com API. Master vocabulary, grammar, and sentences from A1 to C1 CEFR levels.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DeutschPath",
  },
  formatDetection: {
    telephone: false,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: "cover",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://deutschpath.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://deutschpath.vercel.app",
    siteName: "DeutschPath",
    title: "DeutschPath - German Learning PWA",
    description: "Master German with AI-powered lessons and spaced repetition",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DeutschPath - German Learning PWA",
    description: "Master German with AI-powered lessons and spaced repetition",
    images: ["/og-image.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkWrapper>
          <QueryProvider>
            {children}
          </QueryProvider>
        </ClerkWrapper>
      </body>
    </html>
  );
}
