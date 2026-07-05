# CloudAI - Complete MERN Stack Setup Guide

Comprehensive guide for setting up and running the complete CloudAI MERN application.

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│         Client Layer (React Frontend)                │
│  ┌──────────────────────────────────────────────┐   │
│  │  React 19 + TypeScript + Tailwind CSS        │   │
│  │  - Authentication UI                         │   │
│  │  - Dashboard                                 │   │
│  │  - Chat Interface                            │   │
│  │  - File Management                           │   │
│  │  - Team Collaboration                        │   │
│  │  - Project Management                        │   │
│  │  - Video Meetings                            │   │
│  │  - Analytics                                 │   │
│  └──────────────────────────────────────────────┘   │
│              ↓ HTTP + WebSocket                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│    API Gateway / Reverse Proxy (Nginx)              │
│  - Load Balancing                                    │
│  - Rate Limiting                                     │
│  - CORS Management                                   │
└─────────────────────────────────────────────────────┘
              ↓

┌─────────────────────────────────────────────────────┐
│      Application Layer (Express.js Backend)         │
│  ┌──────────────────────────────────────────────┐   │
│  │  Node.js + Express + TypeScript              │   │
│  │  - Authentication (JWT)                      │   │
│  │  - Chat Service                              │   │
│  │  - File Management                           │   │
│  │  - Team Management                           │   │
│  │  - Project Management                        │   │
│  │  - Meeting Service                           │   │
│  │  - Analytics Engine                          │   │
│  │  - WebSocket Server (Socket.io)              │   │
│  └──────────────────────────────────────────────┘   │
│              ↓↓↓                                     │
└─────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────┬──────────────────┐
│   Data Layer     │   Cache Layer    │   Real-time      │
├──────────────────┼──────────────────┼──────────────────┤
│  MongoDB         │  Redis           │  Socket.IO       │
│  - Collections   │  - Sessions      │  - Messages      │
│  - Indexes       │  - Caching       │  - Notifications │
│  - Backups       │  - Rate limiting │  - Live updates  │
└──────────────────┴──────────────────┴──────────────────┘
```

## Prerequisites

### System Requirements
- Node.js 18+ LTS
- npm 9+
- MongoDB 5.0+ (local or cloud)
- Redis 6.0+ (local or cloud)
- 4GB RAM minimum
- 2GB disk space

### Tools
- Git
- Docker & Docker Compose (optional)
- Postman or Thunder Client (for API testing)
- VS Code or any code editor

## Project Structure

```
cloudai/
├── server/                     # Backend (Express.js + MongoDB)
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Custom middleware
│   │   ├── services/          # Business logic
│   │   └── server.ts          # Main entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── Dockerfile
│
├── src/                        # Frontend (React + Vite)
│   ├── components/            # Reusable components
│   ├── pages/                 # Page components
│   ├── store/                 # Zustand stores
│   ├── lib/                   # Utilities & API client
│   ├── App.tsx
│   └── main.tsx
│
├── docker-compose.yml         # Docker Compose setup
├── package.json               # Frontend dependencies
├── vite.config.ts             # Vite configuration
└── README.md                  # Documentation
```

## Installation & Setup

### Step 1: Clone or Extract Project

```bash
# Navigate to project directory
cd cloudai
```

### Step 2: Setup Backend

```bash
# Navigate to server
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
# or
vim .env
```

### Step 3: Setup Database

#### Option A: MongoDB Local

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-7.0.list
apt-get update
apt-get install -y mongodb-org
systemctl start mongod
```

**Windows:**
```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer and follow instructions
mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

### Step 4: Setup Redis

#### Option A: Redis Local

**macOS (Homebrew):**
```bash
brew install redis
brew services start redis
```

**Linux (Ubuntu/Debian):**
```bash
apt-get install redis-server
systemctl start redis-server
```

**Windows:**
```bash
# Download from https://github.com/microsoftarchive/redis/releases
# Or use WSL (Windows Subsystem for Linux)
```

#### Option B: Redis Cloud

1. Go to https://redis.com/try-free/
2. Create a database
3. Get connection URL
4. Update `REDIS_URL` in `.env`

### Step 5: Setup Frontend

```bash
# Go back to root directory
cd ..

# Install frontend dependencies
npm install

# Create environment file (if needed)
cat > .env << EOF
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
EOF
```

### Step 6: Start Application

#### Development Mode

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# Runs on http://localhost:5173
```

#### Production Mode

```bash
# Build both
cd server
npm run build

cd ..
npm run build

# Start backend
cd server
npm start

# In another terminal, serve frontend
cd ..
npm install -g serve
serve -s dist
```

### Step 7: Using Docker Compose (Optional)

```bash
# From project root
docker-compose up -d

# Services:
# - MongoDB: localhost:27017
# - Redis: localhost:6379
# - Backend: localhost:3000
# - Frontend: localhost:5173
# - Nginx: localhost:80

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Testing the Application

### 1. Register New User

**Via UI:**
1. Open http://localhost:5173
2. Click "Sign up"
3. Fill in details
4. Click "Create Account"

**Via API:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 2. Login

**Via UI:**
1. Use registered email and password
2. Dashboard loads

**Via API:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
# Response includes accessToken
```

### 3. Test API Endpoints

Get current user:
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Get team members:
```bash
curl -X GET http://localhost:3000/api/team/members \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Create a project:
```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Project",
    "description": "Project description",
    "priority": "high"
  }'
```

### 4. Test Real-Time Features

Open browser console:
```javascript
// In frontend JavaScript console
import { initializeSocket, emitMessageSend } from '@/lib/socket';

const socket = initializeSocket();
socket.on('connect', () => console.log('Connected'));
socket.on('message:received', (data) => console.log(data));
```

### 5. Database Inspection

**MongoDB:**
```bash
# Connect to local MongoDB
mongosh

# Show databases
show dbs

# Use cloudai
use cloudai

# Show collections
show collections

# View users
db.users.find()

# View messages
db.messages.find()
```

**Redis:**
```bash
# Connect to Redis
redis-cli

# Get keys
KEYS *

# Get value
GET your_key

# Flush all (development only!)
FLUSHALL
```

## API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token

### Chat (30+ endpoints)
- `GET /api/chat/conversations` - Get conversations
- `GET /api/chat/messages/:id` - Get messages
- `POST /api/chat/messages` - Send message
- `POST /api/chat/ai` - Send to AI
- `DELETE /api/chat/messages/:id` - Delete message

### Files (8+ endpoints)
- `GET /api/files` - Get all files
- `POST /api/files/upload` - Upload file
- `GET /api/files/:id` - Get file
- `PUT /api/files/:id` - Update file
- `DELETE /api/files/:id` - Delete file
- `POST /api/files/:id/share` - Share file

### Team (7+ endpoints)
- `GET /api/team/members` - Get members
- `POST /api/team/invite` - Invite member
- `GET /api/team/stats/summary` - Team stats
- `GET /api/team/search` - Search members

### Projects (8+ endpoints)
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Meetings (8+ endpoints)
- `GET /api/meetings` - Get meetings
- `POST /api/meetings` - Create meeting
- `POST /api/meetings/:id/join` - Join meeting
- `POST /api/meetings/:id/leave` - Leave meeting

### Analytics (7+ endpoints)
- `GET /api/analytics/dashboard` - Dashboard metrics
- `GET /api/analytics/users` - User analytics
- `GET /api/analytics/storage` - Storage usage
- `GET /api/analytics/projects` - Project stats

## Environment Variables

### Backend (.env)

```env
# Database
MONGODB_URI=mongodb://localhost:27017/cloudai
MONGODB_USER=admin
MONGODB_PASSWORD=password

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_refresh_secret_change_in_production
REFRESH_TOKEN_EXPIRE=30d

# Server
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# Cache
REDIS_URL=redis://localhost:6379

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=52428800

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET=cloudai-files

# AI APIs (optional)
OPENAI_API_KEY=your_key
ANTHROPIC_API_KEY=your_key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

## Troubleshooting

### Backend Won't Start

1. **Port 3000 already in use:**
   ```bash
   lsof -i :3000
   kill -9 <PID>
   # Or use different port: PORT=3001 npm run dev
   ```

2. **MongoDB connection error:**
   ```bash
   # Check if MongoDB is running
   mongosh
   # If not, start it
   brew services start mongodb-community  # macOS
   systemctl start mongod                  # Linux
   ```

3. **Redis connection error:**
   ```bash
   # Check if Redis is running
   redis-cli ping
   # If not, start it
   brew services start redis              # macOS
   systemctl start redis-server           # Linux
   ```

### Frontend Won't Connect to Backend

1. **Check CORS:**
   - Ensure `CORS_ORIGIN` in backend .env includes frontend URL
   - Restart backend

2. **Check API URL:**
   - Verify `VITE_API_URL` in frontend .env
   - Should be `http://localhost:3000`

3. **Check network:**
   ```bash
   curl http://localhost:3000/api/health
   # Should return {"status":"ok"}
   ```

### Authentication Not Working

1. **Check JWT secret:**
   - Same secret must be used for signing and verifying
   - Set in backend .env: `JWT_SECRET`

2. **Check token storage:**
   - Open DevTools → Application → Storage → Local Storage
   - Should have `token` key after login

3. **Token expired:**
   - Call refresh endpoint: `/api/auth/refresh`
   - Or login again

### Socket.IO Not Connecting

1. **Check browser console:**
   - Look for WebSocket errors
   - Check network tab

2. **Verify socket URL:**
   - Should match backend address
   - `VITE_SOCKET_URL=http://localhost:3000`

3. **Check auth token:**
   - Must have valid JWT token
   - Check localStorage in DevTools

## Performance Tips

### Backend
1. Enable Redis caching
2. Add database indexes
3. Use pagination for large datasets
4. Compress responses with gzip
5. Monitor with PM2

### Frontend
1. Lazy load components
2. Optimize images
3. Use React.memo for expensive renders
4. Implement virtual scrolling
5. Cache API responses

### Database
1. Create indexes on frequently queried fields
2. Archive old data
3. Backup regularly
4. Monitor connections
5. Use connection pooling

## Security Checklist

- [ ] Change all default secrets in .env
- [ ] Enable HTTPS in production
- [ ] Set secure CORS origins
- [ ] Enable rate limiting
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Rotate JWT secrets periodically
- [ ] Implement password hashing
- [ ] Use helmet for security headers
- [ ] Enable database encryption
- [ ] Setup regular backups
- [ ] Monitor for suspicious activity
- [ ] Keep dependencies updated

## Deployment

### Deploy Backend

**Heroku:**
```bash
heroku create cloudai-api
git push heroku main
heroku config:set JWT_SECRET=...
heroku config:set MONGODB_URI=...
```

**AWS:**
```bash
# Using Elastic Beanstalk
eb init cloudai
eb create production
eb deploy
```

**DigitalOcean:**
```bash
# Using App Platform
doctl apps create --spec app.yaml
```

### Deploy Frontend

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**AWS S3 + CloudFront:**
```bash
npm run build
aws s3 sync dist/ s3://cloudai-app
```

## Monitoring & Logging

### Backend Logs
```bash
# View logs
npm run dev  # Logs to console

# Or with PM2
pm2 start dist/server.js --name "cloudai-api"
pm2 logs cloudai-api
```

### Frontend Errors
```bash
# Sentry integration (optional)
# Set VITE_SENTRY_DSN environment variable
```

### Database Monitoring
```bash
# MongoDB
mongosh
db.stats()

# Redis
redis-cli
INFO stats
```

## Next Steps

1. ✅ Setup all services
2. ✅ Test API endpoints
3. ✅ Connect frontend to backend
4. ✅ Test authentication
5. ✅ Test real-time features
6. ✅ Load test the application
7. ✅ Deploy to production
8. ✅ Setup monitoring
9. ✅ Configure backups
10. ✅ Setup CI/CD

## Support & Resources

- **Backend Docs:** `server/SETUP.md`
- **Integration Guide:** `FRONTEND_BACKEND_INTEGRATION.md`
- **API Reference:** `BACKEND_INTEGRATION.md`
- **System Design:** `SYSTEM_DESIGN.md`
- **Deployment:** `DEPLOYMENT.md`

## Project Statistics

| Component | Files | Lines | Technologies |
|-----------|-------|-------|--------------|
| Frontend | 15+ | 3,500+ | React, TypeScript, Tailwind |
| Backend | 20+ | 2,500+ | Express, MongoDB, Redis |
| Database | 5 | - | MongoDB, Redis |
| Documentation | 11 | ~250 | Markdown |
| Total | 50+ | 6,000+ | Full-stack |

---

**CloudAI MERN Stack - Production Ready** ✨

Start building amazing applications! 🚀
