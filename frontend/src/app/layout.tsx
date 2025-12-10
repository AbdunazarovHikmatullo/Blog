import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ilmy - Discover Insights & Stories',
    template: '%s | Ilmy',
  },
  description: "Your premier source for the latest news, expert insights, and engaging stories across technology, business, lifestyle, travel, and health. Join the Ilmy community today.",
  keywords: ["ilmy", "blog", "news", "technology", "business", "lifestyle", "travel", "health", "education", "insights"],
  authors: [{ name: 'Ilmy Team' }],
  creator: 'Ilmy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Ilmy - Discover Insights & Stories',
    description: "Your premier source for the latest news, expert insights, and engaging stories.",
    siteName: 'Ilmy',
    images: [
      {
        url: '/logo.svg', // Ideally a larger OG image
        width: 1200,
        height: 630,
        alt: 'Ilmy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ilmy - Discover Insights & Stories',
    description: "Your premier source for the latest news, expert insights, and engaging stories.",
    images: ['/logo.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <Suspense fallback={null}>
              <Header />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
