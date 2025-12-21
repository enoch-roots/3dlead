import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";

/**
 * DM Sans - Primary brand font
 * A geometric sans-serif with excellent readability, used for both display and body text.
 * Provides a modern, approachable feel that balances professionalism with warmth.
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

/**
 * JetBrains Mono - Monospace font for technical elements
 * Used for code snippets, data displays, and technical specifications.
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sound Blanket™ | Vibroacoustic Sleep Technology",
  description:
    "A vibroacoustic sleep system combining therapeutic vibration, brainwave entrainment, grounding, and EMF shielding to support deeper, more restorative rest.",
  keywords: [
    "vibroacoustic sleep",
    "sleep technology",
    "sound therapy sleep",
    "grounding sleep system",
    "EMF shielding sleep",
    "luxury sleep technology",
  ],
  authors: [{ name: "Sound Blanket" }],
  openGraph: {
    title: "Sound Blanket™ | Vibroacoustic Sleep Technology",
    description:
      "A vibroacoustic sleep system combining therapeutic vibration, brainwave entrainment, grounding, and EMF shielding to support deeper, more restorative rest.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased pt-14">
        <TopNav />
        {children}
      </body>
    </html>
  );
}
