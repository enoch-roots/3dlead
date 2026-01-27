import { NextRequest, NextResponse } from 'next/server';
import { getGoHighLevelClient, getContactCustomFieldValue } from '@/lib/gohighlevel';
import { getGhlFieldId } from '@/lib/ghl-bootstrap';
import { 
  LIFECYCLE_STAGES, 
  LIFECYCLE_STAGE_ORDER,
  GHL_FIELD_KEYS,
  type LifecycleStage 
} from '@/lib/ghl-schema';

/**
 * PATCH /api/admin/lifecycle/[contactId]
 * 
 * Transition a GHL contact to a new lifecycle stage.
 * Updates the lifecycle_stage custom field directly in GHL.
 * 
 * Body:
 * - stage: LifecycleStage (required)
 * - allowBackward: boolean (optional, for admin override)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ contactId: string }> }
) {
  try {
    const { contactId } = await params;
    const body = await request.json();
    const { stage, allowBackward } = body;

    // Validate stage
    if (!stage || !LIFECYCLE_STAGES.includes(stage as LifecycleStage)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid stage. Must be one of: ${LIFECYCLE_STAGES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const ghlClient = getGoHighLevelClient();
    
    // Get the GHL custom field IDs
    const lifecycleFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage);
    const lifecycleUpdatedAtFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage_updated_at);

    if (!lifecycleFieldId) {
      return NextResponse.json(
        {
          success: false,
          message: 'Lifecycle stage field not set up in GHL. Run schema bootstrap first.',
        },
        { status: 400 }
      );
    }

    // Get current contact to check current stage
    const contact = await ghlClient.getContact(contactId);
    
    if (!contact) {
      return NextResponse.json(
        { success: false, message: 'Contact not found in GHL' },
        { status: 404 }
      );
    }

    // Get current lifecycle stage from custom field
    const currentStage = getContactCustomFieldValue(contact, lifecycleFieldId);

    // Validate forward-only transition
    if (currentStage && !allowBackward) {
      const currentOrder = LIFECYCLE_STAGE_ORDER[currentStage as LifecycleStage] ?? -1;
      const newOrder = LIFECYCLE_STAGE_ORDER[stage as LifecycleStage];

      // Allow moving to inactive from anywhere
      if (stage !== 'inactive' && newOrder <= currentOrder) {
        return NextResponse.json(
          {
            success: false,
            message: `Cannot move backward from "${currentStage}" to "${stage}". Use allowBackward: true for admin override.`,
          },
          { status: 400 }
        );
      }
    }

    // Update the custom fields in GHL
    const now = new Date();
    const updateFields: Record<string, string> = {
      [lifecycleFieldId]: stage,
    };

    if (lifecycleUpdatedAtFieldId) {
      updateFields[lifecycleUpdatedAtFieldId] = now.toISOString();
    }

    await ghlClient.setCustomFields(contactId, updateFields);

    console.log(`[Lifecycle] Transitioned GHL contact ${contactId}: ${currentStage || 'unset'} → ${stage}`);

    return NextResponse.json({
      success: true,
      data: {
        contactId,
        previousStage: currentStage || null,
        newStage: stage,
        updatedAt: now.toISOString(),
      },
    });
  } catch (error) {
    console.error('[API] PATCH /api/admin/lifecycle/[contactId] error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

/**
 * GET /api/admin/lifecycle/[contactId]
 * 
 * Get a single contact's lifecycle info from GHL
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ contactId: string }> }
) {
  try {
    const { contactId } = await params;
    const ghlClient = getGoHighLevelClient();
    
    const lifecycleFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage);
    const lifecycleUpdatedAtFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage_updated_at);

    const contact = await ghlClient.getContact(contactId);
    
    if (!contact) {
      return NextResponse.json(
        { success: false, message: 'Contact not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: contact.id,
        email: contact.email,
        phone: contact.phone,
        firstName: contact.firstName,
        lastName: contact.lastName,
        lifecycleStage: lifecycleFieldId ? getContactCustomFieldValue(contact, lifecycleFieldId) : null,
        lifecycleStageUpdatedAt: lifecycleUpdatedAtFieldId ? getContactCustomFieldValue(contact, lifecycleUpdatedAtFieldId) : null,
        tags: contact.tags || [],
      },
    });
  } catch (error) {
    console.error('[API] GET /api/admin/lifecycle/[contactId] error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
