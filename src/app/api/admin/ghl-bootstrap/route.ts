import { NextRequest, NextResponse } from 'next/server';
import { bootstrapGhlSchema, getSchemaStatus } from '@/lib/ghl-bootstrap';

/**
 * GET /api/admin/ghl-bootstrap
 * Returns the current schema mapping status
 */
export async function GET(request: NextRequest) {
  try {
    // Optional: Get locationId from query params
    const { searchParams } = new URL(request.url);
    const locationId = searchParams.get('locationId') || undefined;

    const status = await getSchemaStatus(locationId);

    return NextResponse.json({
      success: true,
      data: status,
    });
  } catch (error) {
    console.error('[API] GET /api/admin/ghl-bootstrap error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      {
        success: false,
        message: `Failed to get schema status: ${message}`,
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/ghl-bootstrap
 * Runs the idempotent schema bootstrap
 * 
 * Body (optional):
 * - locationId: string (uses env var if not provided)
 */
export async function POST(request: NextRequest) {
  try {
    // Parse optional body
    let locationId: string | undefined;
    try {
      const body = await request.json();
      locationId = body.locationId;
    } catch {
      // No body provided, use defaults
    }

    console.log('[API] POST /api/admin/ghl-bootstrap - Starting bootstrap');

    const result = await bootstrapGhlSchema(locationId);

    console.log('[API] POST /api/admin/ghl-bootstrap - Complete:', {
      success: result.success,
      created: result.summary.created.length,
      existing: result.summary.existing.length,
      errors: result.summary.errors.length,
    });

    return NextResponse.json({
      success: result.success,
      data: result,
    });
  } catch (error) {
    console.error('[API] POST /api/admin/ghl-bootstrap error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      {
        success: false,
        message: `Bootstrap failed: ${message}`,
      },
      { status: 500 }
    );
  }
}
