# Private Demo System - Complete Documentation

This document covers the private demo booking and outcome tracking system built for Sound Blanket.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Database Schema](#database-schema)
3. [GHL Integration](#ghl-integration)
4. [Event Management](#event-management)
5. [Booking Flow](#booking-flow)
6. [Outcome Capture](#outcome-capture)
7. [GHL Sync Pipeline](#ghl-sync-pipeline)
8. [Followup Task Queue](#followup-task-queue)
9. [Admin Pages](#admin-pages)
10. [API Reference](#api-reference)
11. [Setup & Migration](#setup--migration)

---

## Architecture Overview

### Data Ownership Model

```
┌─────────────────────────────────────────────────────────────────────┐
│                    YOUR APP (Next.js + Prisma)                      │
│                    System of Record for Data                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  contacts ──── events ──── bookings ──── outcomes                   │
│      │                         │             │                      │
│      └─────────────────────────┴─────────────┘                      │
│                         │                                           │
│                  sync_audit_log                                     │
│                         │                                           │
└─────────────────────────┼───────────────────────────────────────────┘
                          │
                          ▼ ONE-WAY SYNC
┌─────────────────────────────────────────────────────────────────────┐
│                    GoHighLevel (CRM)                                │
│                Human-Facing + Automations                           │
├─────────────────────────────────────────────────────────────────────┤
│  • Tags (trigger automations)                                       │
│  • Custom Fields (last-known context)                               │
│  • Notes (human-readable session summaries)                         │
└─────────────────────────────────────────────────────────────────────┘
```

### What Lives Where

| Data | Owner | Why |
|------|-------|-----|
| Events (scheduled + guerilla) | App | Full history, complex queries |
| Bookings | App | Lifecycle tracking, analytics |
| Outcomes (structured) | App | Reporting, cohort analysis |
| Contact identity | GHL | CRM workflows, deduplication |
| Automation triggers | GHL | Tags fire workflows |
| "Last-known" context | GHL | Quick CRM glance via custom fields |
| Session notes | GHL | Human-readable for sales/support |

---

## Database Schema

### New Tables (Prisma)

```
contacts
├── id (uuid)
├── email (unique, nullable)
├── phone (nullable)
├── first_name, last_name
├── ghl_contact_id (nullable) ←── links to GHL
├── created_at, updated_at

events
├── id (uuid)
├── type (enum: demo | session | followup)
├── start_at, end_at (nullable for guerilla)
├── location_name, location_lat, location_lng
├── created_by_user_id
├── created_at, updated_at

bookings
├── id (uuid)
├── event_id (fk) ───────────────┐
├── contact_id (fk) ─────────────┤
├── status (enum: requested | confirmed | attended | no_show | cancelled)
├── consent_photo, consent_liability (bool)
├── utm_source, utm_medium, utm_campaign, utm_content, utm_term
├── created_at, updated_at

outcomes
├── id (uuid)
├── booking_id (fk) ─────────────┘
├── submitted_by_user_id
├── experience (enum: not_tried | demo_short | full_session | repeat)
├── reactions (text[])
├── event_env (enum: public | private)
├── event_format (enum: guerilla | scheduled | group | solo)
├── event_intimacy (enum: low | medium | high)
├── followups (text[])
├── followups_resolved_at, followups_resolved_by
├── notes (text)
├── created_at

ghl_schema_map
├── id (uuid)
├── location_id ←── GHL sub-account
├── field_key (e.g., "last_event_env")
├── ghl_custom_field_id ←── actual GHL ID
├── created_at
├── UNIQUE(location_id, field_key)

sync_audit_log
├── id (uuid)
├── contact_id (fk)
├── booking_id (fk, nullable)
├── outcome_id (fk, nullable)
├── action (enum: upsert_contact | apply_tags | set_fields | create_note)
├── payload_json
├── status (enum: success | error)
├── error_message (nullable)
├── created_at
```

---

## GHL Integration

### Tag Schema (Exact Strings)

**Experience Tags** (mutually exclusive - remove old before applying new):
```
experience:not_tried
experience:demo_short
experience:full_session
experience:repeat
```

**Reaction Tags** (multi-select - append only, never remove):
```
reaction:deep_relaxation
reaction:emotional_release
reaction:energized
reaction:sleepy
reaction:curious_but_unsure
reaction:overstimulated
```

**Followup Tags** (multi-select - trigger automation workflows):
```
followup:requested_info
followup:requested_pricing
followup:requested_booking
followup:needs_partner_approval
followup:needs_time
followup:needs_longer_session
followup:keep_warm
followup:not_a_fit
```

### Custom Fields

Created in GHL via the bootstrap process:

| Field Key | GHL Type | Values |
|-----------|----------|--------|
| `last_event_env` | Dropdown | public, private |
| `last_event_format` | Dropdown | guerilla, scheduled, group, solo |
| `last_event_intimacy` | Dropdown | low, medium, high |
| `last_experience` | Dropdown | not_tried, demo_short, full_session, repeat |
| `last_experience_at` | Date | ISO date |

### Schema Bootstrap

The `ghl_schema_map` table stores the mapping between our field keys and GHL's custom field IDs (which are unique per location).

**To bootstrap:**
1. Go to `/admin/settings`
2. Click "Sync CRM Schema"
3. System creates missing fields in GHL and stores their IDs

**Idempotent:** Can run multiple times safely - matches by name, never creates duplicates.

---

## Event Management

### Event Types

| Type | `start_at` | Use Case |
|------|------------|----------|
| **Scheduled** | Set | Planned demos with specific time/location |
| **Guerilla** | NULL | Walk-up demos, pop-ups, spontaneous sessions |

### Creating Events

**Scheduled Event:**
```
POST /api/events
{
  "type": "demo",
  "startAt": "2026-01-26T14:00:00Z",
  "endAt": "2026-01-26T15:00:00Z",
  "locationName": "Showroom"
}
```

**Guerilla Event:**
```
POST /api/events
{
  "type": "demo"
  // No startAt = guerilla mode
}
```

### QR Code Flow

```
Admin creates guerilla event
         │
         ▼
System generates join URL: /e/{eventId}/join
         │
         ▼
Generate QR code (external tool)
         │
         ▼
Visitor scans → fills form → booking created
```

---

## Booking Flow

### Public Join Page (`/e/[eventId]/join`)

When someone visits the join page:

1. **Page loads event info** - Shows "Live Demo" vs "Scheduled Demo" badge
2. **User fills form:**
   - First name, last name (required)
   - Email (required)
   - Phone (optional)
   - Liability waiver checkbox (required)
   - Photo consent checkbox (optional)
3. **On submit:**
   - Contact created (or found by email)
   - Booking created with status based on event type:
     - Guerilla → `attended` (they're already there)
     - Scheduled → `confirmed` (signed up for future event)
   - UTM attribution captured automatically

### Booking Statuses

```
requested ──→ confirmed ──→ attended
                  │              │
                  ▼              ▼
              cancelled       no_show
```

---

## Outcome Capture

### Accessing the Form

1. Go to `/admin/events`
2. Click into an event
3. Click "Outcome" button next to any attendee
4. Mobile-first form appears at `/admin/outcome/[bookingId]`

### Form Sections

| Section | Type | Required | Options |
|---------|------|----------|---------|
| **Experience** | Single | ✅ | Not Tried, Short Demo, Full Session, Repeat |
| **Reactions** | Multi | ❌ | Deep Relaxation, Emotional Release, Energized, Sleepy, Curious but Unsure, Overstimulated |
| **Event Environment** | Single | ✅ | Public, Private |
| **Event Format** | Single | ✅ | Guerilla, Scheduled, Group, Solo |
| **Event Intimacy** | Single | ✅ | Low, Medium, High |
| **Follow-ups** | Multi | ❌ | Wants Info, Wants Pricing, Wants to Book, Needs Partner OK, Needs Time, Wants Longer Session, Keep Warm, Not a Fit |
| **Notes** | Text | ❌ | Free-form staff notes |

### On Submit

1. Outcome saved to database
2. Booking status updated to `attended`
3. **GHL sync triggered automatically** (async, non-blocking)

---

## GHL Sync Pipeline

When an outcome is saved, the system runs these steps in order:

### Step A: Upsert Contact

```
Load outcome → booking → contact
         │
         ▼
contact.ghl_contact_id exists?
    │
    ├── YES → Update contact in GHL
    │
    └── NO → Search GHL by email/phone
                 │
                 ├── Found → Link + update
                 │
                 └── Not found → Create new
         │
         ▼
Store ghl_contact_id in local DB
Write audit log
```

### Step B: Apply Tags

```
1. Get current tags from GHL contact

2. Experience (mutually exclusive):
   - Remove any existing experience:* tags
   - Add new experience:<value> tag

3. Reactions (append only):
   - Add all selected reaction:* tags
   - Never remove existing reactions

4. Followups:
   - Add all selected followup:* tags

Write audit log
```

### Step C: Set Custom Fields

```
Using ghl_schema_map to get field IDs:
  - last_event_env = outcome.eventEnv
  - last_event_format = outcome.eventFormat  
  - last_event_intimacy = outcome.eventIntimacy
  - last_experience = outcome.experience
  - last_experience_at = outcome.createdAt

Write audit log
```

### Step D: Create Note

```
Create formatted note in GHL:

═══════════════════════════════════
🎵 SOUND BLANKET — SESSION OUTCOME
═══════════════════════════════════

📅 Date: 1/26/2026 at 2:30 PM
👤 Contact: John Doe

─── EXPERIENCE ───
Level: Full Session

─── REACTIONS ───
• Deep Relaxation
• Sleepy

─── EVENT CONTEXT ───
Environment: Private
Format: Scheduled
Intimacy: High

─── FOLLOW-UP ACTIONS ───
• Requested Pricing
• Needs Partner Approval

─── STAFF NOTES ───
Very interested, spouse needs to try it first...

─── REFERENCE IDs ───
Event: abc123...
Booking: def456...
Outcome: ghi789...

Write audit log (with idempotency check)
```

### Idempotency

- Note creation checks if already created for this outcome
- Tag operations are naturally idempotent (adding existing = no-op)
- Custom field updates overwrite (safe to re-run)
- All operations logged to `sync_audit_log`

### Manual Resync

```
POST /api/outcomes/[outcomeId]/sync
```

Use when sync failed or you need to re-push data to GHL.

---

## Followup Task Queue

### Purpose

Followup tags (like `followup:requested_pricing`) trigger automations in GHL. But they need to be removed once the followup is complete, or they'll trigger forever.

### Viewing Pending Followups

Go to `/admin/followups` to see:

- **Stats:** Pending count, Resolved today
- **Task list:** Contacts with active followups
- **Per-contact:** List of specific followup items

### Resolving Followups

**Resolve All** for a contact:
- Removes all `followup:*` tags from GHL
- Creates resolution note in GHL
- Marks outcome as resolved in DB

**Resolve Single** followup:
- Removes just that tag from GHL
- Creates note for that specific resolution
- Updates followups array in DB

### What Happens in GHL

```
Before: Contact has tags [followup:requested_pricing, followup:needs_time]
         │
         ▼
Staff clicks "Resolve All"
         │
         ▼
After:  Tags removed
        Note created: "✅ Followup resolved: Requested Pricing, Needs Time"
```

---

## Admin Pages

| URL | Purpose |
|-----|---------|
| `/admin/settings` | GHL connection, schema bootstrap |
| `/admin/events` | List events, create scheduled/guerilla |
| `/admin/events/[eventId]` | Event detail, attendee list |
| `/admin/outcome/[bookingId]` | Record outcome for attendee |
| `/admin/followups` | Followup task queue |

---

## API Reference

### Events

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/events` | GET | List events with booking counts |
| `/api/events` | POST | Create event |
| `/api/events/[eventId]` | GET | Get event with bookings |
| `/api/events/[eventId]/join` | POST | Public: join an event |

### Bookings

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/bookings/[bookingId]` | GET | Get booking with contact/event |

### Outcomes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/outcomes` | GET | List outcomes |
| `/api/outcomes` | POST | Create/update outcome (triggers sync) |
| `/api/outcomes/[outcomeId]/sync` | GET | Get sync audit logs |
| `/api/outcomes/[outcomeId]/sync` | POST | Manual resync to GHL |

### Followups

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/followups` | GET | List pending followups |
| `/api/followups?view=stats` | GET | Get followup stats |
| `/api/followups/[outcomeId]/resolve` | POST | Resolve followups |

### Admin

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/admin/ghl-bootstrap` | GET | Schema mapping status |
| `/api/admin/ghl-bootstrap` | POST | Run schema bootstrap |

---

## Setup & Migration

### 1. Run Database Migration

```bash
npx prisma migrate dev --name add_private_demo_system
```

### 2. Bootstrap GHL Schema

1. Ensure environment variables are set:
   ```
   GOHIGHLEVEL_API_KEY=your_key
   GOHIGHLEVEL_LOCATION_ID=your_location_id
   ```

2. Go to `/admin/settings`

3. Click "Sync CRM Schema"

4. Verify all 5 fields show as "mapped"

### 3. Test the Flow

1. **Create a guerilla event:** `/admin/events` → "Quick Guerilla Event"
2. **Copy join URL** and open in new tab
3. **Fill the form** as a test contact
4. **Go back to event detail** and click "Outcome"
5. **Fill outcome form** and submit
6. **Check GHL** - contact should have tags, custom fields, and note
7. **Check followup queue** at `/admin/followups`

---

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── events/
│   │   │   ├── page.tsx              # Event list
│   │   │   └── [eventId]/page.tsx    # Event detail
│   │   ├── followups/page.tsx        # Followup queue
│   │   ├── outcome/[bookingId]/page.tsx  # Outcome form
│   │   └── settings/page.tsx         # GHL settings
│   ├── api/
│   │   ├── admin/ghl-bootstrap/route.ts
│   │   ├── bookings/[bookingId]/route.ts
│   │   ├── events/
│   │   │   ├── route.ts
│   │   │   └── [eventId]/
│   │   │       ├── route.ts
│   │   │       └── join/route.ts
│   │   ├── followups/
│   │   │   ├── route.ts
│   │   │   └── [outcomeId]/resolve/route.ts
│   │   └── outcomes/
│   │       ├── route.ts
│   │       └── [outcomeId]/sync/route.ts
│   ├── e/[eventId]/join/page.tsx     # Public join page
│   └── private-demo/page.tsx         # Original signup form
├── lib/
│   ├── booking-service.ts            # Contact/booking operations
│   ├── followup-service.ts           # Followup queue logic
│   ├── ghl-bootstrap.ts              # Schema bootstrap
│   ├── ghl-schema.ts                 # Tag/field definitions
│   ├── ghl-sync.ts                   # Outcome → GHL sync
│   └── gohighlevel.ts                # GHL API client
├── types/
│   └── private-demo.ts               # Form types
└── prisma/
    └── schema.prisma                 # Database models
```

---

## Summary

This system provides:

1. **Event management** for both scheduled and guerilla demos
2. **QR code check-in** via public join pages
3. **Structured outcome capture** with mobile-first UI
4. **Automatic GHL sync** with tags, fields, and notes
5. **Followup task queue** to prevent trigger tags from lingering
6. **Full audit trail** of all GHL operations

The app is the source of truth for all data. GHL receives a "read replica" of key context to power automations and give sales/support quick visibility.
