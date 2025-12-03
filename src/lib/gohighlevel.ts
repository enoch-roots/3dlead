import axios, { AxiosInstance } from "axios";

interface GoHighLevelConfig {
  apiKey: string;
  locationId: string;
}

interface CreateContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName?: string;
  customFields?: Record<string, string>;
  source?: string;
  tags?: string[];
}

interface GoHighLevelContact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  // Add other fields as needed
}

interface GoHighLevelCustomField {
  id: string;
  name: string;
  fieldKey: string;
  dataType: string;
  position: number;
  placeholder?: string;
  // Add other fields as needed
}

export class GoHighLevelClient {
  private client: AxiosInstance;
  private locationId: string;

  constructor(config: GoHighLevelConfig) {
    if (!config.apiKey) {
      throw new Error("GoHighLevel API key is required");
    }
    if (!config.locationId) {
      throw new Error("GoHighLevel Location ID is required");
    }

    this.locationId = config.locationId;

    this.client = axios.create({
      baseURL: "https://rest.gohighlevel.com/v1",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      timeout: 10000,
    });
  }

  /**
   * Create a new contact in GoHighLevel
   */
  async createContact(
    payload: CreateContactPayload
  ): Promise<GoHighLevelContact> {
    try {
      const response = await this.client.post<{ contact: GoHighLevelContact }>(
        `/contacts/`,
        {
          ...payload,
          locationId: this.locationId,
        }
      );

      return response.data.contact;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to create contact in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Search for existing contact by email
   */
  async findContactByEmail(email: string): Promise<GoHighLevelContact | null> {
    try {
      const response = await this.client.get<{
        contacts: GoHighLevelContact[];
      }>(`/contacts/`, {
        params: {
          locationId: this.locationId,
          email,
        },
      });

      return response.data.contacts[0] || null;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to search contact in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Update an existing contact
   */
  async updateContact(
    contactId: string,
    payload: Partial<CreateContactPayload>
  ): Promise<GoHighLevelContact> {
    try {
      const response = await this.client.put<{ contact: GoHighLevelContact }>(
        `/contacts/${contactId}`,
        payload
      );

      return response.data.contact;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to update contact in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Get all custom fields
   * Note: For private integration API keys, locationId is implicit in the key
   */
  async getCustomFields(): Promise<GoHighLevelCustomField[]> {
    try {
      const response = await this.client.get<{
        customFields: GoHighLevelCustomField[];
      }>(`/custom-fields/`);

      return response.data.customFields;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(
          `Failed to fetch custom fields from GoHighLevel: ${message}`
        );
      }
      throw error;
    }
  }
}

// Singleton instance
let ghlClient: GoHighLevelClient | null = null;

export function getGoHighLevelClient(): GoHighLevelClient {
  if (!ghlClient) {
    const apiKey = process.env.GOHIGHLEVEL_API_KEY;
    const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;

    if (!apiKey) {
      throw new Error("GOHIGHLEVEL_API_KEY environment variable is not set");
    }
    if (!locationId) {
      throw new Error(
        "GOHIGHLEVEL_LOCATION_ID environment variable is not set"
      );
    }

    ghlClient = new GoHighLevelClient({ apiKey, locationId });
  }

  return ghlClient;
}

/**
 * Fetch custom fields using Private Integration Token
 * Uses the LeadConnector API (v2) for private integrations
 */
export async function fetchCustomFields(): Promise<GoHighLevelCustomField[]> {
  const apiKey = process.env.GOHIGHLEVEL_API_KEY;
  const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;

  if (!apiKey) {
    throw new Error("GOHIGHLEVEL_API_KEY environment variable is not set");
  }
  if (!locationId) {
    throw new Error("GOHIGHLEVEL_LOCATION_ID environment variable is not set");
  }

  try {
    // Private Integration Tokens use services.leadconnectorhq.com
    // Location ID is required to specify which location's custom fields to fetch
    const response = await axios.get<{
      customFields: GoHighLevelCustomField[];
    }>(
      `https://services.leadconnectorhq.com/locations/${locationId}/customFields`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Version: "2021-07-28",
        },
        timeout: 10000,
      }
    );

    return response.data.customFields;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      const status = error.response?.status;
      throw new Error(
        `Failed to fetch custom fields from GoHighLevel (${status}): ${message}`
      );
    }
    throw error;
  }
}

// Export the custom field type
export type { GoHighLevelCustomField };
