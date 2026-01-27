/**
 * GHL Schema Bootstrap Service
 * 
 * Idempotent service for syncing required custom fields to GoHighLevel.
 * Should only be run via admin UI, never during normal booking/outcome flows.
 */

import { prisma } from '@/lib/prisma';
import { getGoHighLevelClient, GoHighLevelCustomField } from '@/lib/gohighlevel';
import { GHL_FIELD_KEYS, GHL_FIELD_DEFINITIONS, GHL_FOLDERS, type GhlFolderKey } from '@/lib/ghl-schema';

// Map our field definitions to GHL data types
const DATA_TYPE_MAP: Record<string, 'TEXT' | 'SINGLE_OPTIONS' | 'DATE'> = {
  dropdown: 'SINGLE_OPTIONS',
  text: 'TEXT',
  date: 'DATE',
  datetime: 'DATE', // GHL uses DATE for both date and datetime
};

export interface BootstrapResult {
  success: boolean;
  locationId: string;
  summary: {
    foldersCreated: string[];
    foldersExisting: string[];
    created: string[];
    existing: string[];
    errors: Array<{ fieldKey: string; error: string }>;
  };
  totalFields: number;
}

/**
 * Find existing GHL custom field by name (case-insensitive)
 */
function findExistingField(
  existingFields: GoHighLevelCustomField[],
  fieldName: string
): GoHighLevelCustomField | undefined {
  const normalizedName = fieldName.toLowerCase().trim();
  return existingFields.find(
    (f) => f.name.toLowerCase().trim() === normalizedName
  );
}

/**
 * Bootstrap GHL custom fields for a location.
 * 
 * This is idempotent:
 * - Creates folders if they don't exist
 * - If a field exists (matched by name), we store its ID
 * - If a field doesn't exist, we create it in the appropriate folder
 * - Never creates duplicates
 * 
 * @param locationId - GHL location/sub-account ID (optional, uses env var if not provided)
 */
export async function bootstrapGhlSchema(
  locationId?: string
): Promise<BootstrapResult> {
  const ghlClient = getGoHighLevelClient();
  const effectiveLocationId = locationId || ghlClient.getLocationId();

  const result: BootstrapResult = {
    success: true,
    locationId: effectiveLocationId,
    summary: {
      foldersCreated: [],
      foldersExisting: [],
      created: [],
      existing: [],
      errors: [],
    },
    totalFields: Object.keys(GHL_FIELD_DEFINITIONS).length,
  };

  // Map to store folder IDs for field creation
  const folderIds: Record<string, string> = {};

  try {
    // Step 1: Fetch all existing custom fields from GHL
    const existingFields = await ghlClient.getCustomFields();
    console.log(`[GHL Bootstrap] Found ${existingFields.length} existing custom fields`);

    // Step 2: Create or find folders
    for (const [folderKey, folderName] of Object.entries(GHL_FOLDERS)) {
      try {
        const existingFolder = findExistingField(existingFields, folderName);
        
        if (existingFolder) {
          folderIds[folderKey] = existingFolder.id;
          result.summary.foldersExisting.push(folderName);
          console.log(`[GHL Bootstrap] Folder "${folderName}" already exists (id: ${existingFolder.id})`);
        } else {
          // Create the folder
          const newFolder = await ghlClient.createCustomFieldFolder({ name: folderName });
          folderIds[folderKey] = newFolder.id;
          result.summary.foldersCreated.push(folderName);
          console.log(`[GHL Bootstrap] Created folder "${folderName}" (id: ${newFolder.id})`);
        }
      } catch (folderError) {
        const errorMessage = folderError instanceof Error ? folderError.message : 'Unknown error';
        console.error(`[GHL Bootstrap] Error creating folder "${folderName}":`, errorMessage);
        // Continue without the folder - fields will go to root
      }
    }

    // Step 3: Process each required field
    for (const [fieldKey, fieldDef] of Object.entries(GHL_FIELD_DEFINITIONS)) {
      try {
        // Check if field already exists in GHL (by name)
        const existingField = findExistingField(existingFields, fieldDef.name);

        if (existingField) {
          // Field exists - store mapping
          await upsertSchemaMapping(effectiveLocationId, fieldKey, existingField.id);
          result.summary.existing.push(fieldKey);
          console.log(`[GHL Bootstrap] Field "${fieldKey}" already exists (id: ${existingField.id})`);
        } else {
          // Field doesn't exist - create it
          const ghlDataType = DATA_TYPE_MAP[fieldDef.dataType];
          if (!ghlDataType) {
            throw new Error(`Unknown data type: ${fieldDef.dataType}`);
          }

          // Get the parent folder ID if specified
          const parentId = fieldDef.folder ? folderIds[fieldDef.folder] : undefined;
          
          const newField = await ghlClient.createCustomField({
            name: fieldDef.name,
            dataType: ghlDataType,
            options: fieldDef.options ? [...fieldDef.options] : undefined,
            parentId,
          });

          // Store mapping
          await upsertSchemaMapping(effectiveLocationId, fieldKey, newField.id);
          result.summary.created.push(fieldKey);
          console.log(`[GHL Bootstrap] Created field "${fieldKey}" in folder "${fieldDef.folder || 'root'}" (id: ${newField.id})`);
        }
      } catch (fieldError) {
        const errorMessage = fieldError instanceof Error ? fieldError.message : 'Unknown error';
        result.summary.errors.push({ fieldKey, error: errorMessage });
        result.success = false;
        console.error(`[GHL Bootstrap] Error processing field "${fieldKey}":`, errorMessage);
      }
    }

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('[GHL Bootstrap] Fatal error:', errorMessage);
    return {
      ...result,
      success: false,
      summary: {
        ...result.summary,
        errors: [{ fieldKey: '_global', error: errorMessage }],
      },
    };
  }
}

/**
 * Upsert a schema mapping record
 */
async function upsertSchemaMapping(
  locationId: string,
  fieldKey: string,
  ghlCustomFieldId: string
): Promise<void> {
  await prisma.ghlSchemaMap.upsert({
    where: {
      locationId_fieldKey: {
        locationId,
        fieldKey,
      },
    },
    update: {
      ghlCustomFieldId,
    },
    create: {
      locationId,
      fieldKey,
      ghlCustomFieldId,
    },
  });
}

/**
 * Get the current schema mapping status for a location
 */
export async function getSchemaStatus(locationId?: string): Promise<{
  locationId: string;
  mappedFields: Array<{ fieldKey: string; ghlCustomFieldId: string; createdAt: Date }>;
  missingFields: string[];
  isComplete: boolean;
}> {
  const ghlClient = getGoHighLevelClient();
  const effectiveLocationId = locationId || ghlClient.getLocationId();

  const mappings = await prisma.ghlSchemaMap.findMany({
    where: { locationId: effectiveLocationId },
    select: {
      fieldKey: true,
      ghlCustomFieldId: true,
      createdAt: true,
    },
  });

  const mappedFieldKeys = new Set(mappings.map((m) => m.fieldKey));
  const requiredFieldKeys = Object.values(GHL_FIELD_KEYS);
  const missingFields = requiredFieldKeys.filter((key) => !mappedFieldKeys.has(key));

  return {
    locationId: effectiveLocationId,
    mappedFields: mappings,
    missingFields,
    isComplete: missingFields.length === 0,
  };
}

/**
 * Get the GHL custom field ID for a given field key
 * Used during sync operations
 */
export async function getGhlFieldId(
  fieldKey: string,
  locationId?: string
): Promise<string | null> {
  const ghlClient = getGoHighLevelClient();
  const effectiveLocationId = locationId || ghlClient.getLocationId();

  const mapping = await prisma.ghlSchemaMap.findUnique({
    where: {
      locationId_fieldKey: {
        locationId: effectiveLocationId,
        fieldKey,
      },
    },
  });

  return mapping?.ghlCustomFieldId || null;
}
