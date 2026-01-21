import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all creatives
export async function GET() {
  try {
    const creatives = await prisma.creative.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ creatives });
  } catch (error) {
    console.error("[Creatives GET Error]", error);
    return NextResponse.json(
      { error: "Failed to fetch creatives" },
      { status: 500 }
    );
  }
}

// POST create a new creative
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate required field
    if (!body.utmContent) {
      return NextResponse.json(
        { error: "utm_content is required" },
        { status: 400 }
      );
    }

    // Check for duplicate
    const existing = await prisma.creative.findUnique({
      where: { utmContent: body.utmContent },
    });

    if (existing) {
      return NextResponse.json(
        { error: "A creative with this utm_content already exists" },
        { status: 409 }
      );
    }

    const creative = await prisma.creative.create({
      data: {
        utmContent: body.utmContent,
        name: body.name || null,
        platform: body.platform || [],
        format: body.format || [],
        lengthSeconds: body.lengthSeconds || null,
        hookType: body.hookType || [],
        hookText: body.hookText || null,
        hookTimestampSeconds: body.hookTimestampSeconds || null,
        tone: body.tone || [],
        angle: body.angle || [],
        visualStylePrimary: body.visualStylePrimary || [],
        visualStyleSecondary: body.visualStyleSecondary || [],
        voiceType: body.voiceType || [],
        voiceSpeaker: body.voiceSpeaker || null,
        ctaType: body.ctaType || [],
        ctaText: body.ctaText || null,
        editingPacing: body.editingPacing || [],
        editingTextOverlays: body.editingTextOverlays ?? false,
        editingCaptions: body.editingCaptions ?? false,
        productionShotType: body.productionShotType || [],
        productionLocation: body.productionLocation || [],
        productionLighting: body.productionLighting || [],
        notes: body.notes || null,
        status: body.status || [],
        tags: body.tags || [],
        assetUrl: body.assetUrl || null,
      },
    });

    return NextResponse.json({ creative }, { status: 201 });
  } catch (error) {
    console.error("[Creatives POST Error]", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to create creative", details: message },
      { status: 500 }
    );
  }
}
