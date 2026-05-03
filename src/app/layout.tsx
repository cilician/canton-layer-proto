import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Canton Ecosystem by Gybernaty — Institutional DeFi Platform",
  description:
    "Production-ready institutional DeFi platform built on Canton Network by Gybernaty. OTC trading, compliance, and digital asset management.",
  keywords: [
    "Canton Network",
    "Gybernaty",
    "Canton Ecosystem",
    "OTC Trading",
    "DeFi",
    "Institutional",
    "DAML",
    "Blockchain",
    "Compliance",
    "Digital Assets",
  ],
  openGraph: {
    title: "Canton Ecosystem by Gybernaty — Institutional DeFi Platform",
    description:
      "Production-ready institutional DeFi platform on Canton Network. Full compliance. Built by Gybernaty.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-cyber-void text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
