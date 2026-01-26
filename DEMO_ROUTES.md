# Demo System Routes

## User-Facing Routes

These routes are public and designed for attendees/customers.

---

### `/book-demo`

**Purpose:** Public booking calendar for scheduling demo sessions

**Features:**
- Embedded GHL calendar widget for self-scheduling
- Sessions are ~1 hour with capacity of 10 people
- Groups encouraged
- UTM tracking preserved from landing

**Use case:** Link from ads, emails, or website CTA to let people book their own demo slot.

**URL:** `https://yoursite.com/book-demo`

---

### `/e/{eventId}/join`

**Purpose:** QR code check-in page for live/guerilla events

**Features:**
- Fetches event details (type, location, time)
- Collects: First name, last name, email, phone (optional)
- Consent checkboxes: liability (required), photo/video (optional)
- Captures UTM attribution from cookies
- Creates contact + booking in database
- Success confirmation with location display

**UI adapts based on event type:**
| Event Type | Badge | Button |
|------------|-------|--------|
| Guerilla (no start time) | "Live Demo" | "Check In Now" |
| Scheduled | Date/time shown | "Confirm My Spot" |

**Use case:** Staff creates a guerilla event in admin → gets QR code URL → attendee scans → fills form → checked in.

**URL:** `https://yoursite.com/e/{eventId}/join`

---

### `/private-demo`

**Purpose:** Request form for private/VIP demo sessions

**Features:**
- Collects: Name, email, phone, preferred date/time, timezone, notes
- Creates/updates contact in GHL with "Private Demo Request" tag
- Sets custom fields for scheduling preferences

**Use case:** High-intent leads who want a personalized private session.

**URL:** `https://yoursite.com/private-demo`

---

## Admin/Staff Routes

These routes are internal, accessed from `/admin`.

| Route | Purpose |
|-------|---------|
| `/admin` | Main dashboard with stats and links |
| `/admin/events` | Create/manage events, get QR codes |
| `/admin/events/{eventId}` | Event detail, view attendees |
| `/admin/outcome/{bookingId}` | Record session outcome (triggers GHL sync) |
| `/admin/followups` | Pending follow-up task queue |
| `/admin/settings` | GHL connection and schema sync |

---

## Quick Reference

| What you want to do | Route |
|---------------------|-------|
| Let someone book their own demo | `/book-demo` |
| Check in attendees at a live event | `/e/{eventId}/join` (via QR) |
| Collect private demo requests | `/private-demo` |
| Manage everything | `/admin` |
