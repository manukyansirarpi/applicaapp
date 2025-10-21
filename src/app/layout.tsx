import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NextThemeProvider from "@/frontend/providers/theme/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";

import "../styles/globals.css";
import Header from "@/frontend/components/Header/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ApplicaApp",
  description: "All-in-one assistant for your job search",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextThemeProvider>
          <Header />
          {children}
          <Analytics/>
        </NextThemeProvider>
      </body>
    </html>
  );
}
