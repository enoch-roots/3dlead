import { NextRequest, NextResponse } from 'next/server';
import { getEventWithStats } from '@/lib/booking-service';

// =============================================================================
// GET /api/events/[eventId] - Get single event with bookings
// =============================================================================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> }
) {
  try {
    const { eventId } = await params;
    
    const event = await getEventWithStats(eventId);

    if (!event) {
      return NextResponse.json(
        { success: false, message: 'Event not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: event,
    });
  } catch (error) {
    console.error('[API] GET /api/events/[eventId] error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
