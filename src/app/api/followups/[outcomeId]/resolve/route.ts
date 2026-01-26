import { NextRequest, NextResponse } from 'next/server';
import {
  resolveFollowups,
  resolveSpecificFollowup,
} from '@/lib/followup-service';

/**
 * POST /api/followups/[outcomeId]/resolve
 * Resolve followups for an outcome
 * 
 * Body (optional):
 * - followup: string - Resolve only this specific followup
 * - resolvedBy: string - Who resolved it
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ outcomeId: string }> }
) {
  try {
    const { outcomeId } = await params;
    
    let body: { followup?: string; resolvedBy?: string } = {};
    try {
      body = await request.json();
    } catch {
      // No body provided
    }

    let result;

    if (body.followup) {
      // Resolve specific followup
      result = await resolveSpecificFollowup(
        outcomeId,
        body.followup,
        body.resolvedBy
      );
    } else {
      // Resolve all followups
      result = await resolveFollowups(outcomeId, body.resolvedBy);
    }

    return NextResponse.json({
      success: result.success,
      data: result,
    });
  } catch (error) {
    console.error('[API] POST /api/followups/[outcomeId]/resolve error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
