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
  tags?: string[];
  customField?: Record<string, string>;
  // Add other fields as needed
}

interface GoHighLevelNote {
  id: string;
  body: string;
  contactId: string;
  createdAt: string;
}

interface GoHighLevelCustomField {
  id: string;
  name: string;
  fieldKey: string;
  dataType: string;
  position: number;
  placeholder?: string;
  options?: string[];
  // Add other fields as needed
}

interface CreateCustomFieldPayload {
  name: string;
  dataType: 'TEXT' | 'LARGE_TEXT' | 'NUMERICAL' | 'PHONE' | 'MONETORY' | 'CHECKBOX' | 'SINGLE_OPTIONS' | 'MULTIPLE_OPTIONS' | 'FLOAT' | 'TIME' | 'DATE' | 'TEXTBOX_LIST' | 'FILE_UPLOAD' | 'SIGNATURE';
  placeholder?: string;
  options?: string[]; // For dropdown fields
  position?: number;
  acceptedFormat?: string[];
  isMultipleFile?: boolean;
}

export class GoHighLevelClient {
  private client: AxiosInstance;
  private locationId: string;
  private isV2: boolean;

  constructor(config: GoHighLevelConfig) {
    if (!config.apiKey) {
      throw new Error("GoHighLevel API key is required");
    }
    if (!config.locationId) {
      throw new Error("GoHighLevel Location ID is required");
    }

    this.locationId = config.locationId;

    // Detect if using PIT token (v2 API) or legacy location key (v1 API)
    this.isV2 = config.apiKey.startsWith('pit-');
    const baseURL = this.isV2 
      ? "https://services.leadconnectorhq.com"
      : "https://rest.gohighlevel.com/v1";

    this.client = axios.create({
      baseURL,
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        // v2 API requires version header
        ...(this.isV2 && { Version: "2021-07-28" }),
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
      if (this.isV2) {
        // v2 API uses POST /contacts/search
        const response = await this.client.post<{
          contacts: GoHighLevelContact[];
        }>(`/contacts/search`, {
          locationId: this.locationId,
          query: email,
        });
        return response.data.contacts[0] || null;
      } else {
        // v1 API uses GET /contacts/ with query params
        const response = await this.client.get<{
          contacts: GoHighLevelContact[];
        }>(`/contacts/`, {
          params: {
            locationId: this.locationId,
            email,
          },
        });
        return response.data.contacts[0] || null;
      }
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
   */
  async getCustomFields(): Promise<GoHighLevelCustomField[]> {
    try {
      // v2 API uses /locations/{locationId}/customFields
      // v1 API uses /custom-fields/
      const endpoint = this.isV2 
        ? `/locations/${this.locationId}/customFields`
        : `/custom-fields/`;
      
      const response = await this.client.get<{
        customFields: GoHighLevelCustomField[];
      }>(endpoint);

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

  /**
   * Create a custom field in GoHighLevel
   */
  async createCustomField(
    payload: CreateCustomFieldPayload
  ): Promise<GoHighLevelCustomField> {
    try {
      // v2 API uses /locations/{locationId}/customFields
      // v1 API uses /custom-fields/
      const endpoint = this.isV2 
        ? `/locations/${this.locationId}/customFields`
        : `/custom-fields/`;
      
      const response = await this.client.post<{ customField: GoHighLevelCustomField }>(
        endpoint,
        payload
      );

      return response.data.customField;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to create custom field in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Get location ID for this client
   */
  getLocationId(): string {
    return this.locationId;
  }

  /**
   * Get a contact by ID (includes tags)
   */
  async getContact(contactId: string): Promise<GoHighLevelContact | null> {
    try {
      const response = await this.client.get<{ contact: GoHighLevelContact }>(
        `/contacts/${contactId}`
      );
      return response.data.contact;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to get contact from GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Search for existing contact by phone
   */
  async findContactByPhone(phone: string): Promise<GoHighLevelContact | null> {
    try {
      if (this.isV2) {
        // v2 API uses POST /contacts/search
        const response = await this.client.post<{
          contacts: GoHighLevelContact[];
        }>(`/contacts/search`, {
          locationId: this.locationId,
          query: phone,
        });
        return response.data.contacts[0] || null;
      } else {
        // v1 API uses GET /contacts/ with query params
        const response = await this.client.get<{
          contacts: GoHighLevelContact[];
        }>(`/contacts/`, {
          params: {
            locationId: this.locationId,
            phone,
          },
        });
        return response.data.contacts[0] || null;
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to search contact in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Add tags to a contact
   */
  async addTags(contactId: string, tags: string[]): Promise<void> {
    if (tags.length === 0) return;
    
    try {
      await this.client.post(`/contacts/${contactId}/tags`, { tags });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to add tags in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Remove a tag from a contact
   */
  async removeTag(contactId: string, tag: string): Promise<void> {
    try {
      await this.client.delete(`/contacts/${contactId}/tags`, {
        data: { tags: [tag] },
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to remove tag in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Remove multiple tags from a contact
   */
  async removeTags(contactId: string, tags: string[]): Promise<void> {
    if (tags.length === 0) return;
    
    try {
      await this.client.delete(`/contacts/${contactId}/tags`, {
        data: { tags },
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to remove tags in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Create a note for a contact
   */
  async createNote(contactId: string, body: string): Promise<GoHighLevelNote> {
    try {
      const response = await this.client.post<{ note: GoHighLevelNote }>(
        `/contacts/${contactId}/notes`,
        { body }
      );
      return response.data.note;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to create note in GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Get notes for a contact
   */
  async getNotes(contactId: string): Promise<GoHighLevelNote[]> {
    try {
      const response = await this.client.get<{ notes: GoHighLevelNote[] }>(
        `/contacts/${contactId}/notes`
      );
      return response.data.notes || [];
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to get notes from GoHighLevel: ${message}`);
      }
      throw error;
    }
  }

  /**
   * Update contact with custom fields (using field IDs as keys)
   */
  async setCustomFields(
    contactId: string,
    customFields: Record<string, string>
  ): Promise<GoHighLevelContact> {
    try {
      const response = await this.client.put<{ contact: GoHighLevelContact }>(
        `/contacts/${contactId}`,
        { customField: customFields }
      );
      return response.data.contact;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(`Failed to set custom fields in GoHighLevel: ${message}`);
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
