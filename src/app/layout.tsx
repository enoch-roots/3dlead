import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import MetaPixel from "@/components/MetaPixel";
import AttributionCapture from "@/components/AttributionCapture";
import { PostHogProvider } from "@/components/PostHogProvider";

/**
 * DM Sans - Primary brand font
 * A geometric sans-serif with excellent readability, used for both display and body text.
 * Provides a modern, approachable feel that balances professionalism with warmth.
 * Only load essential weights to reduce font file size
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "600", "700"], // Reduced from 4 to 3 weights
  preload: true,
});

/**
 * Cormorant Garamond - Elegant serif for editorial moments
 * A refined serif with beautiful italics, used for taglines and emphasis.
 * Loads only critical weight/style
 */
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: ["400", "500"], // Reduced from 3 to 2 weights
  style: ["normal"], // Removed italic - rarely used
  preload: false, // Don't preload - not critical path
});

/**
 * JetBrains Mono - Monospace font for technical elements
 * Used for code snippets, data displays, and technical specifications.
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400"], // Reduced to single weight
  preload: false, // Don't preload - not critical path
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
  icons: {
    icon: "/images/sb_logo_short.png",
    shortcut: "/images/sb_logo_short.png",
    apple: "/images/sb_logo_short.png",
  },
  openGraph: {
    title: "Sound Blanket™ | Vibroacoustic Sleep Technology",
    description:
      "A vibroacoustic sleep system combining therapeutic vibration, brainwave entrainment, grounding, and EMF shielding to support deeper, more restorative rest.",
    type: "website",
    siteName: "Sound Blanket",
    url: "https://soundblanket.io",
    images: [
      {
        url: "https://soundblanket.io/images/hero1.jpg",
        width: 1200,
        height: 630,
        alt: "Sound Blanket - Vibroacoustic Sleep Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sound Blanket™ | Vibroacoustic Sleep Technology",
    description:
      "A vibroacoustic sleep system combining therapeutic vibration, brainwave entrainment, grounding, and EMF shielding to support deeper, more restorative rest.",
    images: ["https://soundblanket.io/images/hero1.jpg"],
  },
  // Facebook App ID for Insights (same as Pixel ID)
  other: {
    "fb:app_id": "866059692847691",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable}`}
      // Prevent white flash before CSS loads
      style={{ backgroundColor: "#1a0938" }}
    >
      <body
        className="font-body antialiased pt-14"
        // Ensure dark background is immediate
        style={{ backgroundColor: "#1a0938" }}
      >
        <PostHogProvider>
          <MetaPixel />
          <AttributionCapture />
          <TopNav />
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}