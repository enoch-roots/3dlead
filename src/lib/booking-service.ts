/**
 * Booking Service
 * 
 * Handles contact creation/lookup and booking management.
 * This is the app's system of record - GHL sync happens separately.
 */

import { prisma } from '@/lib/prisma';
import { BookingStatus } from '@prisma/client';

// =============================================================================
// TYPES
// =============================================================================

export interface CreateContactInput {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  ghlContactId?: string;
}

export interface CreateBookingInput {
  eventId: string;
  contactId: string;
  status?: BookingStatus;
  consentPhoto?: boolean;
  consentLiability?: boolean;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

export interface JoinEventInput {
  eventId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  consentPhoto: boolean;
  consentLiability: boolean;
  // UTM attribution
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

export interface JoinEventResult {
  contact: {
    id: string;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
  };
  booking: {
    id: string;
    status: BookingStatus;
  };
  isNewContact: boolean;
}

// =============================================================================
// CONTACT OPERATIONS
// =============================================================================

/**
 * Find or create a contact by email.
 * If contact exists, updates name if provided.
 */
export async function findOrCreateContact(
  input: CreateContactInput
): Promise<{ contact: Awaited<ReturnType<typeof prisma.contact.upsert>>; isNew: boolean }> {
  if (!input.email && !input.phone) {
    throw new Error('Either email or phone is required');
  }

  // Try to find by email first
  if (input.email) {
    const existing = await prisma.contact.findUnique({
      where: { email: input.email },
    });

    if (existing) {
      // Update name if provided and different
      const needsUpdate =
        (input.firstName && input.firstName !== existing.firstName) ||
        (input.lastName && input.lastName !== existing.lastName);

      if (needsUpdate) {
        const updated = await prisma.contact.update({
          where: { id: existing.id },
          data: {
            firstName: input.firstName || existing.firstName,
            lastName: input.lastName || existing.lastName,
          },
        });
        return { contact: updated, isNew: false };
      }

      return { contact: existing, isNew: false };
    }
  }

  // Create new contact
  const newContact = await prisma.contact.create({
    data: {
      email: input.email,
      phone: input.phone,
      firstName: input.firstName,
      lastName: input.lastName,
      ghlContactId: input.ghlContactId,
    },
  });

  return { contact: newContact, isNew: true };
}

/**
 * Update a contact's GHL ID after syncing
 */
export async function linkContactToGhl(
  contactId: string,
  ghlContactId: string
): Promise<void> {
  await prisma.contact.update({
    where: { id: contactId },
    data: { ghlContactId },
  });
}

// =============================================================================
// BOOKING OPERATIONS
// =============================================================================

/**
 * Create a booking for a contact at an event.
 * Prevents duplicate bookings for the same contact/event.
 */
export async function createBooking(
  input: CreateBookingInput
): Promise<{ booking: Awaited<ReturnType<typeof prisma.booking.create>>; isNew: boolean }> {
  // Check for existing booking
  const existing = await prisma.booking.findFirst({
    where: {
      eventId: input.eventId,
      contactId: input.contactId,
      status: { notIn: ['cancelled'] },
    },
  });

  if (existing) {
    // Update consents if provided
    const updated = await prisma.booking.update({
      where: { id: existing.id },
      data: {
        consentPhoto: input.consentPhoto ?? existing.consentPhoto,
        consentLiability: input.consentLiability ?? existing.consentLiability,
      },
    });
    return { booking: updated, isNew: false };
  }

  // Create new booking
  const newBooking = await prisma.booking.create({
    data: {
      eventId: input.eventId,
      contactId: input.contactId,
      status: input.status || 'requested',
      consentPhoto: input.consentPhoto || false,
      consentLiability: input.consentLiability || false,
      utmSource: input.utmSource,
      utmMedium: input.utmMedium,
      utmCampaign: input.utmCampaign,
      utmContent: input.utmContent,
      utmTerm: input.utmTerm,
    },
  });

  return { booking: newBooking, isNew: true };
}

/**
 * Update booking status
 */
export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
): Promise<void> {
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  });
}

// =============================================================================
// JOIN EVENT (Combined Flow)
// =============================================================================

/**
 * Handle a contact joining an event.
 * Creates contact (or finds existing), creates booking.
 * 
 * For guerilla events: status = 'attended' (they're already there)
 * For scheduled events: status = 'confirmed' (they've signed up)
 */
export async function joinEvent(input: JoinEventInput): Promise<JoinEventResult> {
  // 1. Verify event exists and get its type
  const event = await prisma.event.findUnique({
    where: { id: input.eventId },
  });

  if (!event) {
    throw new Error('Event not found');
  }

  // 2. Find or create contact
  const { contact, isNew: isNewContact } = await findOrCreateContact({
    email: input.email,
    phone: input.phone,
    firstName: input.firstName,
    lastName: input.lastName,
  });

  // 3. Determine booking status based on event context
  // For guerilla events (no scheduled time), they're already attending
  // For scheduled events, they're confirming attendance
  const isGuerilla = !event.startAt;
  const bookingStatus: BookingStatus = isGuerilla ? 'attended' : 'confirmed';

  // 4. Create booking
  const { booking } = await createBooking({
    eventId: input.eventId,
    contactId: contact.id,
    status: bookingStatus,
    consentPhoto: input.consentPhoto,
    consentLiability: input.consentLiability,
    utmSource: input.utmSource,
    utmMedium: input.utmMedium,
    utmCampaign: input.utmCampaign,
    utmContent: input.utmContent,
    utmTerm: input.utmTerm,
  });

  return {
    contact: {
      id: contact.id,
      email: contact.email,
      firstName: contact.firstName,
      lastName: contact.lastName,
    },
    booking: {
      id: booking.id,
      status: booking.status,
    },
    isNewContact,
  };
}

// =============================================================================
// QUERIES
// =============================================================================

/**
 * Get event with bookings count
 */
export async function getEventWithStats(eventId: string) {
  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      _count: {
        select: {
          bookings: {
            where: { status: { notIn: ['cancelled'] } },
          },
        },
      },
      bookings: {
        where: { status: { notIn: ['cancelled'] } },
        include: {
          contact: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  return event;
}

/**
 * Get recent events
 */
export async function getRecentEvents(limit = 20) {
  return prisma.event.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: {
      _count: {
        select: {
          bookings: {
            where: { status: { notIn: ['cancelled'] } },
          },
        },
      },
    },
  });
}
