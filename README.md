# Loom Video URL: https://1drv.ms/v/c/a31a48d9ebe29384/IQBERXXLekfZRZd7k9dYIo2NAW8UIWuHpXgtuGZXi5tIUkI?e=Cy7oKd
# 1. Clone
git clone <repo-url>
cd Event-Management

# 3. Env files
cp backend(server)/.env.example server/.env
cp client/.env.example client/.env
# Fill MONGO_URI JWT_SECRET in server/.env

# 4. Run both
npm run dev
# Server: http://localhost:5000
# Client: http://localhost:5173

## Authentication

Organizations can sign up, log in, and log out. Sessions are managed with JWT stored in httpOnly cookies.

### Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Register a new organization |
| POST | `/api/auth/login` | No | Login with email and password |
| POST | `/api/auth/logout` | No | Clear auth cookie |
| GET | `/api/auth/me` | Yes | Get current organization |

### Organization Model

| Field | Type | Notes |
|-------|------|-------|
| name | String | Required |
| email | String | Required, unique, lowercase |
| phone | String | Optional |
| passwordHash | String | bcrypt hash, never returned in API |
| logoUrl | String | Optional |
| description | String | Optional |
| isActive | Boolean | Default true |
| role | String | `org` or `admin` |

### Security

- Passwords hashed with bcrypt (10 rounds)
- JWT stored in httpOnly cookie (XSS-safe)
- `sameSite: lax` cookie for CSRF protection
- `passwordHash` stripped from all API responses
- Generic "Invalid email or password" message (no email enumeration)
- `isActive` checked on login and every authenticated request
- Server-side Zod validation on all auth inputs


## Event CRUD (Phase 3)

Organizations can create, view, and edit their own events. Banner and logo images are uploaded to **ImageKit** (cloud storage) instead of a local folder, so files survive deployments and server restarts.

> **Note:** Delete event (client UI) is not implemented yet — planned for a later phase.

### Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/events` | Yes | Create event (multipart: banner, logo) |
| GET | `/api/events` | Yes | List current org's events |
| GET | `/api/events/:id` | Yes | Get one event (ownership enforced) |
| PUT | `/api/events/:id` | Yes | Update event (multipart optional) |
| PATCH | `/api/events/:id/status` | Yes | Update status (`draft`/`published`/`closed`/`cancelled`) |

### Event Fields

| Field | Type | Notes |
|-------|------|-------|
| name | String | Required, min 2 chars |
| slug | String | Auto-generated, unique |
| description | String | Optional |
| category | String | Optional |
| eventDate | Date | Required |
| startTime / endTime | String | Optional |
| venue | String | Optional |
| mode | String | `online` or `offline` |
| bannerUrl / logoUrl | String | ImageKit CDN URLs |
| bannerFileId / logoFileId | String | ImageKit file IDs for cleanup |
| status | String | `draft` (default), `published`, `closed`, `cancelled` |
| orgId | ObjectId | Owner organization |

### ImageKit Integration

- Images uploaded via **Multer memoryStorage** → sent to ImageKit as base64
- No local disk write (avoids ephemeral disk issues on Render/Railway)
- Old banner/logo deleted from ImageKit when replaced during edit
- `bannerFileId` and `logoFileId` stored for cleanup

### Security

- All event routes require auth (`requireAuth`)
- Ownership enforced (`requireEventOwnership`) — org A cannot access org B's events (403)
- Only image files accepted (MIME check)
- 5 MB file size limit

## Event Detail, Delete & Public Preview

Organizations can now view a full event detail page, publish/close/cancel events, delete events with confirmation, and preview the public event page.

### New Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/events/:id/stats` | Yes | Registrations count + per-category seats booked/remaining |
| GET | `/api/public/events/:slug` | No | Public event data (only `published` events) |

### Event Detail Page Features

- Banner, name, status badge, description
- Date, time, venue, mode (online/offline)
- Stats strip: registrations, ticket categories, seats remaining
- Ticket category breakdown (if any)
- Edit button → `/dashboard/events/:id/edit`
- Delete button → confirmation modal

### Status Actions

| Current Status | Available Actions |
|----------------|-------------------|
| `draft` | Publish event |
| `published` | Close registrations, Cancel event, View public page |
| `closed` | Reopen registrations |
| `cancelled` | (no actions) |

### Delete Event

- Confirmation modal required
- Deletes event document from MongoDB
- Removes `banner` and `logo` files from ImageKit
- Redirects to `/dashboard/events` after success

### Public Event Page

- URL: `/event/:slug`
- Only accessible when event status is `published`
- Returns 404 for draft/closed/cancelled events
- Shows banner, name, date, venue, mode, description
- Registration form will be added in Phase 5

### Test Flow

1. Open event from `/dashboard/events` → detail page
2. Click **Publish** → badge turns green, "View public page" appears
3. Click **View public page** → opens `/event/:slug` in new tab
4. Click **Close registrations** → badge turns amber, "Reopen" appears
5. Click **Cancel event** → confirmation → badge turns red
6. Click **Delete** → confirmation → event removed, ImageKit files deleted
7. Cross-org access to another org's event → `403 Forbidden`

### Security

- All dashboard routes enforce `requireEventOwnership`
- Public route only returns `published` events with limited fields (no orgId, no file IDs)
- Delete removes ImageKit files before deleting the MongoDB document
- Confirmation modals prevent accidental deletions

## Dynamic Registration Form Builder (Phase 5)

Organizations can build custom registration forms for their events. Each event has its own set of fields — label, type, required flag, placeholder, and options for choice fields. The form renders automatically on the public event page.

### Field Types

| Type | Description |
|------|-------------|
| text | Short text input |
| textarea | Long text input |
| email | Email input with format validation |
| phone | Phone input with format validation |
| number | Numeric input |
| dropdown | Select with custom options |
| radio | Radio buttons with custom options |
| checkbox | Multiple checkboxes with custom options |
| date | Date picker |

### Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/events/:id/form-fields` | Yes | List all fields for an event (ordered) |
| PUT | `/api/events/:id/form-fields` | Yes | Replace all fields for an event |

### FormField Model

| Field | Type | Notes |
|-------|------|-------|
| eventId | ObjectId | Owner event |
| label | String | Display label, required |
| fieldKey | String | Unique per event, used as answer key |
| type | String | One of the 9 field types |
| required | Boolean | Default false |
| placeholder | String | Optional |
| options | [String] | Used by dropdown, radio, checkbox |
| order | Number | Field order in the form |
| validation | Object | min, max, minLength, maxLength, pattern |

### Builder Features

- Quick-add presets (Full Name, Email, Phone, College, Course, Year, Company, Designation, Age, Gender, Address)
- Add custom fields
- Reorder fields with up/down buttons
- Mark required / optional
- Custom options for dropdown, radio, checkbox
- Live preview of the form
- Save replaces all fields for the event (transaction-safe)

### Public Registration Form

- Renders automatically on `/event/:slug` when the event has form fields
- Client-side validation: required fields, email format, phone format
- Submission API wired in Phase 8 (participant registration)

### Security

- Form builder routes enforce `requireAuth` + `requireEventOwnership`
- Duplicate `fieldKey` rejected server-side
- `fieldKey` validated with regex (letters, numbers, underscore only)
- Public form only renders for `published` events
- Public event response includes sorted `formFields`

### Test Flow

1. Open event → **Build form**
2. Quick-add "Full Name", "Email" → fields appear in editor and preview
3. Change type to dropdown → add options
4. Mark "Email" as required → Save
5. Publish event → open `/event/:slug`
6. "Register for this event" section shows the form
7. Submit with empty required field → validation error
8. Fill and submit → placeholder toast (registration API in leter)