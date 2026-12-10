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

### Test Credentials
