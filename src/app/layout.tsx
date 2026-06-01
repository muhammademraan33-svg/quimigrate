import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Elegant high-contrast serif for display headings, mirroring Quimigrate.com.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quimigrate.ai"),
  title: {
    default: "Quimigrate.AI — AI-guided immigration form preparation",
    template: "%s · Quimigrate.AI",
  },
  description:
    "Quimigrate.AI is a friendly chatbot that guides individuals and law firms through immigration-form preparation — accurate, complete, and filing-ready in a fraction of the time.",
  keywords: [
    "immigration forms",
    "USCIS",
    "AI immigration assistant",
    "law firm intake",
    "Quimigrate",
  ],
  openGraph: {
    title: "Quimigrate.AI — AI-guided immigration form preparation",
    description:
      "A friendly chatbot that streamlines immigration-form preparation for individuals and law firms.",
    type: "website",
    url: "https://quimigrate.ai",
    siteName: "Quimigrate.AI",
    images: [{ url: "/logo.png", width: 2048, height: 671, alt: "Quimigrate.AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quimigrate.AI",
    description:
      "AI-guided immigration form preparation for individuals and law firms.",
    images: ["/logo.png"],
  },
};

export const viewport = {
  themeColor: "#07100e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
