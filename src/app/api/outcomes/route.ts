import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import {
  ExperienceLevel,
  EventEnvironment,
  EventFormat,
  EventIntimacy,
} from '@prisma/client';
import { syncOutcomeToGhl } from '@/lib/ghl-sync';

// =============================================================================
// VALIDATION
// =============================================================================

const createOutcomeSchema = z.object({
  bookingId: z.string().uuid(),
  submittedByUserId: z.string().optional(),
  experience: z.enum(['not_tried', 'demo_short', 'full_session', 'repeat']),
  reactions: z.array(z.string()).default([]),
  eventEnv: z.enum(['public', 'private']),
  eventFormat: z.enum(['guerilla', 'scheduled', 'group', 'solo']),
  eventIntimacy: z.enum(['low', 'medium', 'high']),
  followups: z.array(z.string()).default([]),
  notes: z.string().optional(),
});

// =============================================================================
// POST /api/outcomes - Create outcome for a booking
// =============================================================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = createOutcomeSchema.parse(body);

    // Verify booking exists
    const booking = await prisma.booking.findUnique({
      where: { id: validated.bookingId },
      include: { contact: true, event: true },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, message: 'Booking not found' },
        { status: 404 }
      );
    }

    // Check if outcome already exists for this booking
    const existingOutcome = await prisma.outcome.findFirst({
      where: { bookingId: validated.bookingId },
    });

    if (existingOutcome) {
      // Update existing outcome
      const updated = await prisma.outcome.update({
        where: { id: existingOutcome.id },
        data: {
          experience: validated.experience as ExperienceLevel,
          reactions: validated.reactions,
          eventEnv: validated.eventEnv as EventEnvironment,
          eventFormat: validated.eventFormat as EventFormat,
          eventIntimacy: validated.eventIntimacy as EventIntimacy,
          followups: validated.followups,
          notes: validated.notes,
          submittedByUserId: validated.submittedByUserId,
        },
      });

      // Update booking status to attended if not already
      if (booking.status !== 'attended') {
        await prisma.booking.update({
          where: { id: booking.id },
          data: { status: 'attended' },
        });
      }

      // Trigger GHL sync (async, don't wait for it)
      syncOutcomeToGhl(updated.id).catch((err) => {
        console.error('[API] GHL sync failed for outcome update:', err);
      });

      return NextResponse.json({
        success: true,
        data: updated,
        isUpdate: true,
      });
    }

    // Create new outcome
    const outcome = await prisma.outcome.create({
      data: {
        bookingId: validated.bookingId,
        submittedByUserId: validated.submittedByUserId,
        experience: validated.experience as ExperienceLevel,
        reactions: validated.reactions,
        eventEnv: validated.eventEnv as EventEnvironment,
        eventFormat: validated.eventFormat as EventFormat,
        eventIntimacy: validated.eventIntimacy as EventIntimacy,
        followups: validated.followups,
        notes: validated.notes,
      },
    });

    // Update booking status to attended
    if (booking.status !== 'attended') {
      await prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'attended' },
      });
    }

    // Trigger GHL sync (async, don't wait for it)
    syncOutcomeToGhl(outcome.id).catch((err) => {
      console.error('[API] GHL sync failed for new outcome:', err);
    });

    return NextResponse.json({
      success: true,
      data: outcome,
      isUpdate: false,
    });
  } catch (error) {
    console.error('[API] POST /api/outcomes error:', error);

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

// =============================================================================
// GET /api/outcomes - Get outcomes (with optional filters)
// =============================================================================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const bookingId = searchParams.get('bookingId');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    const outcomes = await prisma.outcome.findMany({
      where: bookingId ? { bookingId } : undefined,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        booking: {
          include: {
            contact: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
            event: {
              select: {
                id: true,
                type: true,
                startAt: true,
                locationName: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: outcomes,
    });
  } catch (error) {
    console.error('[API] GET /api/outcomes error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
