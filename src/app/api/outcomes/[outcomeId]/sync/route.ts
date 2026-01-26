import { NextRequest, NextResponse } from 'next/server';
import { syncOutcomeToGhl } from '@/lib/ghl-sync';
import { prisma } from '@/lib/prisma';

/**
 * POST /api/outcomes/[outcomeId]/sync
 * Manually trigger a GHL sync for an outcome (for retries/debugging)
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ outcomeId: string }> }
) {
  try {
    const { outcomeId } = await params;

    // Verify outcome exists
    const outcome = await prisma.outcome.findUnique({
      where: { id: outcomeId },
    });

    if (!outcome) {
      return NextResponse.json(
        { success: false, message: 'Outcome not found' },
        { status: 404 }
      );
    }

    // Run sync
    const result = await syncOutcomeToGhl(outcomeId);

    return NextResponse.json({
      success: result.success,
      data: result,
    });
  } catch (error) {
    console.error('[API] POST /api/outcomes/[outcomeId]/sync error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

/**
 * GET /api/outcomes/[outcomeId]/sync
 * Get sync audit log for an outcome
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ outcomeId: string }> }
) {
  try {
    const { outcomeId } = await params;

    const logs = await prisma.syncAuditLog.findMany({
      where: { outcomeId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      data: logs,
    });
  } catch (error) {
    console.error('[API] GET /api/outcomes/[outcomeId]/sync error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
