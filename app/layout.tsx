import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.parliamentchai.com"),

  title: "Parliament Chai — Chai Pe Charcha, Ab Parliament Mein",

  description:
    "Parliament Chai: kulhad chai, snacks and franchise opportunities across India. Chai pe charcha, ab Parliament mein.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Parliament Chai — Chai Pe Charcha, Ab Parliament Mein",
    description:
      "Parliament Chai: kulhad chai, snacks and franchise opportunities across India.",
    url: "https://www.parliamentchai.com",
    siteName: "Parliament Chai",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Parliament Chai — Chai Pe Charcha, Ab Parliament Mein",
    description:
      "Parliament Chai: kulhad chai, snacks and franchise opportunities across India.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}