/**
 * Creative Analytics Data Store
 * 
 * Stores and manages creative performance data locally.
 * Data persists in localStorage and can be exported/imported as JSON.
 */

// =============================================================================
// TYPES
// =============================================================================

export interface CreativeData {
  id: string;                    // utm_content value (creative identifier)
  name?: string;                 // Human-readable name
  platform?: string;             // meta, tiktok, google, etc.
  type?: string;                 // video, image, carousel, ugc
  
  // Spend tracking (manual input)
  spend: number;
  spendHistory?: Array<{
    date: string;                // YYYY-MM-DD
    amount: number;
  }>;
  
  // Performance (can be auto-populated from GHL data)
  leads?: number;
  vips?: number;
  vipRate?: number;
  cpl?: number;
  cpv?: number;
  
  // Decision tracking
  status?: "testing" | "scaling" | "holding" | "paused" | "killed";
  score?: number;                // Creative score (0-3)
  
  // Notes and metadata
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  
  // Link to actual creative asset
  assetUrl?: string;
  thumbnailUrl?: string;
}

export interface AudienceData {
  id: string;                    // utm_term value (audience identifier)
  name?: string;                 // Human-readable name
  platform?: string;
  type?: "broad" | "interest" | "lookalike" | "retarget" | "custom";
  
  spend: number;
  leads?: number;
  vips?: number;
  
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignData {
  id: string;                    // utm_campaign value
  name?: string;
  platform?: string;
  objective?: string;            // conversions, traffic, awareness
  
  spend: number;
  budget?: number;               // Daily or total budget
  
  startDate?: string;
  endDate?: string;
  status?: "active" | "paused" | "completed";
  
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlatformSpend {
  platform: string;              // Meta, TikTok, Google, etc.
  spend: number;
  period: string;                // e.g., "2026-01" for monthly
}

export interface CreativeAnalyticsStore {
  version: number;
  lastUpdated: string;
  
  creatives: Record<string, CreativeData>;
  audiences: Record<string, AudienceData>;
  campaigns: Record<string, CampaignData>;
  platformSpend: PlatformSpend[];
  
  // Global settings
  settings: {
    currency: string;
    targets: {
      cpl: number;
      cpv: number;
      vipRate: number;
    };
  };
}

// =============================================================================
// STORAGE KEYS
// =============================================================================

const STORAGE_KEY = "sb_creative_analytics";
const STORAGE_VERSION = 1;

// =============================================================================
// DEFAULT DATA
// =============================================================================

const defaultStore: CreativeAnalyticsStore = {
  version: STORAGE_VERSION,
  lastUpdated: new Date().toISOString(),
  creatives: {},
  audiences: {},
  campaigns: {},
  platformSpend: [],
  settings: {
    currency: "USD",
    targets: {
      cpl: 5.00,
      cpv: 15.00,
      vipRate: 40,
    },
  },
};

// =============================================================================
// CORE FUNCTIONS
// =============================================================================

/**
 * Load analytics data from localStorage
 */
export function loadAnalytics(): CreativeAnalyticsStore {
  if (typeof window === "undefined") return defaultStore;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultStore;
    
    const data = JSON.parse(stored) as CreativeAnalyticsStore;
    
    // Handle version migrations if needed
    if (data.version < STORAGE_VERSION) {
      return migrateData(data);
    }
    
    return data;
  } catch (error) {
    console.error("[CreativeAnalytics] Failed to load:", error);
    return defaultStore;
  }
}

/**
 * Save analytics data to localStorage
 */
export function saveAnalytics(data: CreativeAnalyticsStore): void {
  if (typeof window === "undefined") return;
  
  try {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("[CreativeAnalytics] Failed to save:", error);
  }
}

/**
 * Migrate data from older versions
 */
function migrateData(data: CreativeAnalyticsStore): CreativeAnalyticsStore {
  // Add migration logic here as versions evolve
  return { ...defaultStore, ...data, version: STORAGE_VERSION };
}

// =============================================================================
// CREATIVE FUNCTIONS
// =============================================================================

/**
 * Get or create a creative entry
 */
export function getCreative(store: CreativeAnalyticsStore, id: string): CreativeData {
  if (store.creatives[id]) {
    return store.creatives[id];
  }
  
  const now = new Date().toISOString();
  return {
    id,
    spend: 0,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Update a creative entry
 */
export function updateCreative(
  store: CreativeAnalyticsStore,
  id: string,
  updates: Partial<CreativeData>
): CreativeAnalyticsStore {
  const existing = getCreative(store, id);
  
  return {
    ...store,
    creatives: {
      ...store.creatives,
      [id]: {
        ...existing,
        ...updates,
        id, // Ensure ID is preserved
        updatedAt: new Date().toISOString(),
      },
    },
  };
}

/**
 * Update spend for a creative
 */
export function updateCreativeSpend(
  store: CreativeAnalyticsStore,
  id: string,
  spend: number,
  date?: string
): CreativeAnalyticsStore {
  const existing = getCreative(store, id);
  const today = date || new Date().toISOString().split("T")[0];
  
  // Update spend history
  const spendHistory = existing.spendHistory || [];
  const existingEntry = spendHistory.find(h => h.date === today);
  
  if (existingEntry) {
    existingEntry.amount = spend;
  } else {
    spendHistory.push({ date: today, amount: spend });
  }
  
  return updateCreative(store, id, { spend, spendHistory });
}

/**
 * Set creative status
 */
export function setCreativeStatus(
  store: CreativeAnalyticsStore,
  id: string,
  status: CreativeData["status"]
): CreativeAnalyticsStore {
  return updateCreative(store, id, { status });
}

/**
 * Add note to creative
 */
export function addCreativeNote(
  store: CreativeAnalyticsStore,
  id: string,
  note: string
): CreativeAnalyticsStore {
  const existing = getCreative(store, id);
  const existingNotes = existing.notes || "";
  const timestamp = new Date().toISOString().split("T")[0];
  const newNote = existingNotes 
    ? `${existingNotes}\n\n[${timestamp}] ${note}`
    : `[${timestamp}] ${note}`;
  
  return updateCreative(store, id, { notes: newNote });
}

// =============================================================================
// AUDIENCE FUNCTIONS
// =============================================================================

export function getAudience(store: CreativeAnalyticsStore, id: string): AudienceData {
  if (store.audiences[id]) {
    return store.audiences[id];
  }
  
  const now = new Date().toISOString();
  return {
    id,
    spend: 0,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateAudience(
  store: CreativeAnalyticsStore,
  id: string,
  updates: Partial<AudienceData>
): CreativeAnalyticsStore {
  const existing = getAudience(store, id);
  
  return {
    ...store,
    audiences: {
      ...store.audiences,
      [id]: {
        ...existing,
        ...updates,
        id,
        updatedAt: new Date().toISOString(),
      },
    },
  };
}

// =============================================================================
// CAMPAIGN FUNCTIONS
// =============================================================================

export function getCampaign(store: CreativeAnalyticsStore, id: string): CampaignData {
  if (store.campaigns[id]) {
    return store.campaigns[id];
  }
  
  const now = new Date().toISOString();
  return {
    id,
    spend: 0,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateCampaign(
  store: CreativeAnalyticsStore,
  id: string,
  updates: Partial<CampaignData>
): CreativeAnalyticsStore {
  const existing = getCampaign(store, id);
  
  return {
    ...store,
    campaigns: {
      ...store.campaigns,
      [id]: {
        ...existing,
        ...updates,
        id,
        updatedAt: new Date().toISOString(),
      },
    },
  };
}

// =============================================================================
// EXPORT / IMPORT
// =============================================================================

/**
 * Export all analytics data as JSON string
 */
export function exportAnalytics(store: CreativeAnalyticsStore): string {
  return JSON.stringify(store, null, 2);
}

/**
 * Import analytics data from JSON string
 */
export function importAnalytics(json: string): CreativeAnalyticsStore | null {
  try {
    const data = JSON.parse(json) as CreativeAnalyticsStore;
    
    // Validate basic structure
    if (!data.version || !data.creatives) {
      throw new Error("Invalid data structure");
    }
    
    return data;
  } catch (error) {
    console.error("[CreativeAnalytics] Failed to import:", error);
    return null;
  }
}

/**
 * Merge imported data with existing data
 */
export function mergeAnalytics(
  existing: CreativeAnalyticsStore,
  imported: CreativeAnalyticsStore
): CreativeAnalyticsStore {
  return {
    ...existing,
    creatives: { ...existing.creatives, ...imported.creatives },
    audiences: { ...existing.audiences, ...imported.audiences },
    campaigns: { ...existing.campaigns, ...imported.campaigns },
    platformSpend: [...existing.platformSpend, ...imported.platformSpend],
    lastUpdated: new Date().toISOString(),
  };
}

// =============================================================================
// BULK UPDATE FROM GHL DATA
// =============================================================================

interface GHLContact {
  id: string;
  tags?: string[];
  customFields?: Array<{ id: string; value: string | string[] }>;
}

/**
 * Sync performance data from GHL contacts
 * Call this after fetching contacts to update lead/VIP counts
 */
export function syncFromContacts(
  store: CreativeAnalyticsStore,
  contacts: GHLContact[],
  fieldIds: {
    utm_content: string;
    utm_term: string;
    utm_campaign: string;
  }
): CreativeAnalyticsStore {
  // Count leads and VIPs per creative/audience/campaign
  const creativeCounts: Record<string, { leads: number; vips: number }> = {};
  const audienceCounts: Record<string, { leads: number; vips: number }> = {};
  const campaignCounts: Record<string, { leads: number; vips: number }> = {};
  
  for (const contact of contacts) {
    const isVip = contact.tags?.includes("vip-survey-complete");
    
    // Get UTM values
    const getFieldValue = (fieldId: string): string | undefined => {
      const field = contact.customFields?.find(f => f.id === fieldId);
      if (field) {
        return Array.isArray(field.value) ? field.value[0] : field.value;
      }
      return undefined;
    };
    
    const creative = getFieldValue(fieldIds.utm_content);
    const audience = getFieldValue(fieldIds.utm_term);
    const campaign = getFieldValue(fieldIds.utm_campaign);
    
    if (creative) {
      if (!creativeCounts[creative]) creativeCounts[creative] = { leads: 0, vips: 0 };
      creativeCounts[creative].leads++;
      if (isVip) creativeCounts[creative].vips++;
    }
    
    if (audience) {
      if (!audienceCounts[audience]) audienceCounts[audience] = { leads: 0, vips: 0 };
      audienceCounts[audience].leads++;
      if (isVip) audienceCounts[audience].vips++;
    }
    
    if (campaign) {
      if (!campaignCounts[campaign]) campaignCounts[campaign] = { leads: 0, vips: 0 };
      campaignCounts[campaign].leads++;
      if (isVip) campaignCounts[campaign].vips++;
    }
  }
  
  // Update store with counts
  let updatedStore = { ...store };
  
  for (const [id, counts] of Object.entries(creativeCounts)) {
    const vipRate = counts.leads > 0 ? Math.round((counts.vips / counts.leads) * 100) : 0;
    const existing = getCreative(updatedStore, id);
    const cpl = existing.spend > 0 && counts.leads > 0 ? existing.spend / counts.leads : undefined;
    const cpv = existing.spend > 0 && counts.vips > 0 ? existing.spend / counts.vips : undefined;
    
    updatedStore = updateCreative(updatedStore, id, {
      leads: counts.leads,
      vips: counts.vips,
      vipRate,
      cpl,
      cpv,
    });
  }
  
  for (const [id, counts] of Object.entries(audienceCounts)) {
    updatedStore = updateAudience(updatedStore, id, {
      leads: counts.leads,
      vips: counts.vips,
    });
  }
  
  for (const [id, _counts] of Object.entries(campaignCounts)) {
    updatedStore = updateCampaign(updatedStore, id, {
      // campaigns don't have leads/vips in the type, but we could add them
      // _counts contains { leads, vips } if needed in the future
    });
  }
  
  return updatedStore;
}
