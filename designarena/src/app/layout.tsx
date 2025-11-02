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
  title: "DesignArena.ai | AI Design Battles",
  description:
    "Cinematic AI vs AI design showdown with neon energy, glitch overlays, and live leaderboards inside DesignArena.ai.",
  openGraph: {
    title: "DesignArena.ai — Where AIs Compete, Creativity Wins.",
    description:
      "Witness AI interfaces battle across posters, websites, logos, and 3D art. Vote, compare, and discover the ultimate creative intelligence.",
    url: "https://agentic-8d7b4392.vercel.app",
    type: "website",
    images: [
      {
        url: "https://agentic-8d7b4392.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "DesignArena.ai — AI Design Battle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DesignArena.ai — AI Design Battle",
    description:
      "Ab design karega AI vs AI! Vote, compare, and discover the champion inside DesignArena.ai.",
    images: ["https://agentic-8d7b4392.vercel.app/og-image.svg"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
