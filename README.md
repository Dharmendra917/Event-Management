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
