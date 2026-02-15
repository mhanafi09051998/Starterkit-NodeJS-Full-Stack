import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { assertEnv } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

assertEnv();

export const metadata: Metadata = {
  title: "Starterkit Full-Stack Node.js",
  description: "Starterkit Next.js App Router dengan NextAuth, Lucide, dan Turbopack.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
