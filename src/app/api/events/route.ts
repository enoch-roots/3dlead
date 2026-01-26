import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EventType } from '@prisma/client';
import { z } from 'zod';

// =============================================================================
// VALIDATION SCHEMAS
// =============================================================================

const createEventSchema = z.object({
  type: z.enum(['demo', 'session', 'followup']),
  startAt: z.string().datetime().optional().nullable(),
  endAt: z.string().datetime().optional().nullable(),
  locationName: z.string().optional().nullable(),
  locationLat: z.number().optional().nullable(),
  locationLng: z.number().optional().nullable(),
  createdByUserId: z.string().optional().nullable(),
});

// =============================================================================
// GET /api/events - List events
// =============================================================================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const type = searchParams.get('type') as EventType | null;

    const events = await prisma.event.findMany({
      where: type ? { type } : undefined,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        _count: {
          select: {
            bookings: {
              where: { status: { notIn: ['cancelled'] } },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: events,
    });
  } catch (error) {
    console.error('[API] GET /api/events error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

// =============================================================================
// POST /api/events - Create event
// =============================================================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = createEventSchema.parse(body);

    const event = await prisma.event.create({
      data: {
        type: validated.type as EventType,
        startAt: validated.startAt ? new Date(validated.startAt) : null,
        endAt: validated.endAt ? new Date(validated.endAt) : null,
        locationName: validated.locationName,
        locationLat: validated.locationLat,
        locationLng: validated.locationLng,
        createdByUserId: validated.createdByUserId,
      },
    });

    return NextResponse.json({
      success: true,
      data: event,
    });
  } catch (error) {
    console.error('[API] POST /api/events error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Invalid input', errors: error.errors },
        { status: 400 }
      );
    }

    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
