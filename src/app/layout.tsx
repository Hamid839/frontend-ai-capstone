import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hamid-shoukat.vercel.app"),
  title: {
    default: "Hamid Shoukat | Frontend Developer",
    template: "%s · Hamid Shoukat",
  },
  description:
    "Frontend developer and Virtual University student building responsive web applications with React, Next.js, TypeScript and modern web technologies. Explore my projects and development work.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hamid-shoukat.vercel.app/",
    siteName: "Hamid Shoukat Portfolio",
    title: "Hamid Shoukat — Frontend Developer Portfolio",
    description:
      "Explore my frontend projects, real-world development experience and AI-assisted web applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamid Shoukat — Frontend Developer Portfolio",
    description:
      "Explore my frontend projects, real-world development experience and AI-assisted web applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased flex min-h-screen flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
