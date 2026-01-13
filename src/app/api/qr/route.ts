import { NextResponse } from "next/server";
import QRCode from "qrcode";

const DEFAULT_URL = "https://soundblanket.io?utm_source=qr";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  // Allow custom URL via query param, default to the standard QR URL
  const url = searchParams.get("url") || DEFAULT_URL;
  const format = searchParams.get("format") || "png"; // png, svg, or dataurl
  const size = Math.min(Math.max(parseInt(searchParams.get("size") || "300"), 100), 1000);
  
  try {
    if (format === "svg") {
      const svg = await QRCode.toString(url, {
        type: "svg",
        width: size,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      
      return new NextResponse(svg, {
        headers: {
          "Content-Type": "image/svg+xml",
          "Cache-Control": "public, max-age=31536000",
        },
      });
    } else if (format === "dataurl") {
      const dataUrl = await QRCode.toDataURL(url, {
        width: size,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      
      return NextResponse.json({ 
        url: DEFAULT_URL,
        dataUrl,
        size,
      });
    } else {
      // PNG format (default)
      const buffer = await QRCode.toBuffer(url, {
        width: size,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      
      // Convert Buffer to Uint8Array for NextResponse compatibility
      return new NextResponse(new Uint8Array(buffer), {
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=31536000",
        },
      });
    }
  } catch (error) {
    console.error("QR code generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate QR code" },
      { status: 500 }
    );
  }
}
