import { NextRequest, NextResponse } from 'next/server'
import { leadSchema } from '@/types/lead'
import { getGoHighLevelClient } from '@/lib/gohighlevel'
import { ZodError } from 'zod'

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json()
    const validatedData = leadSchema.parse(body)

    // Initialize GoHighLevel client
    const ghlClient = getGoHighLevelClient()

    // Check if contact already exists
    const existingContact = await ghlClient.findContactByEmail(validatedData.email)

    let contactId: string

    if (existingContact) {
      // Update existing contact
      const updatedContact = await ghlClient.updateContact(existingContact.id, {
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone,
        companyName: validatedData.company,
        customFields: validatedData.message
          ? { message: validatedData.message }
          : undefined,
      })
      contactId = updatedContact.id
    } else {
      // Create new contact
      const newContact = await ghlClient.createContact({
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        companyName: validatedData.company,
        customFields: validatedData.message
          ? { message: validatedData.message }
          : undefined,
        source: '3D Lead Capture Form',
        tags: ['web-lead'],
      })
      contactId = newContact.id
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your submission! We\'ll be in touch soon.',
        contactId,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing lead:', error)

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
          message: 'Failed to process your submission. Please try again later.',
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

