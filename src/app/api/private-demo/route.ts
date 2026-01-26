import { NextRequest, NextResponse } from 'next/server'
import { privateDemoSchema } from '@/types/private-demo'
import { getGoHighLevelClient } from '@/lib/gohighlevel'
import { ZodError } from 'zod'

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json()
    const validatedData = privateDemoSchema.parse(body)

    // Extract attribution data if provided
    const { attribution, fbc, fbp, eventId, ...contactData } = body

    // Initialize GoHighLevel client
    const ghlClient = getGoHighLevelClient()

    // Check if contact already exists
    const existingContact = await ghlClient.findContactByEmail(validatedData.email)

    // Build custom fields for scheduling preferences
    const customFields: Record<string, string> = {}
    if (validatedData.preferredDate) {
      customFields['preferred_demo_date'] = validatedData.preferredDate
    }
    if (validatedData.preferredTime) {
      customFields['preferred_demo_time'] = validatedData.preferredTime
    }
    if (validatedData.timezone) {
      customFields['timezone'] = validatedData.timezone
    }
    if (validatedData.notes) {
      customFields['demo_notes'] = validatedData.notes
    }

    // Add attribution data to custom fields if provided
    if (attribution) {
      if (attribution.utm_source) customFields['utm_source'] = attribution.utm_source
      if (attribution.utm_medium) customFields['utm_medium'] = attribution.utm_medium
      if (attribution.utm_campaign) customFields['utm_campaign'] = attribution.utm_campaign
    }

    let contactId: string

    if (existingContact) {
      // Update existing contact with demo request
      const updatedContact = await ghlClient.updateContact(existingContact.id, {
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone,
        customFields: Object.keys(customFields).length > 0 ? customFields : undefined,
        tags: ['private-demo-request'],
      })
      contactId = updatedContact.id
    } else {
      // Create new contact with demo request
      const newContact = await ghlClient.createContact({
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        customFields: Object.keys(customFields).length > 0 ? customFields : undefined,
        source: 'Private Demo Sign Up',
        tags: ['private-demo-request', 'web-lead'],
      })
      contactId = newContact.id
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for requesting a private demo! We\'ll be in touch soon to schedule.',
        contactId,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing private demo request:', error)

    // Handle validation errors
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid form data',
          errors: error.errors,
        },
        { status: 400 }
      )
    }

    // Handle GoHighLevel API errors
    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          message: 'Failed to process your request. Please try again later.',
          error: process.env.NODE_ENV === 'development' ? error.message : undefined,
        },
        { status: 500 }
      )
    }

    // Generic error response
    return NextResponse.json(
      {
        success: false,
        message: 'An unexpected error occurred. Please try again later.',
      },
      { status: 500 }
    )
  }
}
