import { NextRequest, NextResponse } from 'next/server';
import { joinEvent } from '@/lib/booking-service';
import { z } from 'zod';

// =============================================================================
// VALIDATION
// =============================================================================

const joinEventSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  consentPhoto: z.boolean(),
  consentLiability: z.boolean(),
  // UTM fields
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmContent: z.string().optional(),
  utmTerm: z.string().optional(),
});

// =============================================================================
// POST /api/events/[eventId]/join - Join an event
// =============================================================================

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> }
) {
  try {
    const { eventId } = await params;
    const body = await request.json();
    const validated = joinEventSchema.parse(body);

    const result = await joinEvent({
      eventId,
      ...validated,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('[API] POST /api/events/[eventId]/join error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Invalid input', errors: error.errors },
        { status: 400 }
      );
    }

    const message = error instanceof Error ? error.message : 'Unknown error';
    const status = message === 'Event not found' ? 404 : 500;
    
    return NextResponse.json(
      { success: false, message },
      { status }
    );
  }
}
