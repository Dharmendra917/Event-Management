# 1. Clone
git clone <repo-url>
cd Event-Management

# 3. Env files
cp server/.env.example server/.env
cp client/.env.example client/.env
# Fill MONGO_URI JWT_SECRET in server/.env

# 4. Run both
npm run dev
# Server: http://localhost:5000
# Client: http://localhost:5173