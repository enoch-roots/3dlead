import { NextRequest, NextResponse } from 'next/server';
import {
  getPendingFollowups,
  getFollowupStats,
} from '@/lib/followup-service';

/**
 * GET /api/followups
 * List pending followups or get stats
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const view = searchParams.get('view');

    if (view === 'stats') {
      const stats = await getFollowupStats();
      return NextResponse.json({
        success: true,
        data: stats,
      });
    }

    const followups = await getPendingFollowups();
    return NextResponse.json({
      success: true,
      data: followups,
    });
  } catch (error) {
    console.error('[API] GET /api/followups error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
