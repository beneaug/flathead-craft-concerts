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
  title: "Timber & Tone | Flathead Valley, Montana",
  description:
    "High-end custom carpentry and live concert experiences in the heart of Montana's Flathead Valley. Where craft meets sound.",
  keywords: [
    "carpentry",
    "custom furniture",
    "concerts",
    "Flathead County",
    "Montana",
    "live music",
    "woodworking",
    "artisan",
  ],
  openGraph: {
    title: "Timber & Tone | Flathead Valley, Montana",
    description:
      "High-end custom carpentry and live concert experiences in the heart of Montana's Flathead Valley.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased grain`}
      >
        {children}
      </body>
    </html>
  );
}
