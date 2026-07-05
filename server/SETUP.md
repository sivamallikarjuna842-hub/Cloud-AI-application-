# CloudAI Backend Server Setup

Complete guide for setting up the MERN stack backend server.

## Prerequisites

- Node.js 18+ 
- MongoDB 5.0+ (local or cloud)
- Redis 6.0+ (local or cloud)
- npm or yarn

## Installation

### 1. Navigate to Server Directory

```bash
cd server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment File

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 4. Configure Environment Variables

Edit `.env` with your configuration:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/cloudai
MONGODB_USER=admin
MONGODB_PASSWORD=password

# JWT
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_secure_refresh_token_secret
REFRESH_TOKEN_EXPIRE=30d

# Server
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# Redis
REDIS_URL=redis://localhost:6379

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=cloudai-files

# AI APIs (optional)
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
```

## Running the Server

### Development Mode

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Production Mode

```bash
npm run build
npm start
```

## Database Setup

### MongoDB Local

```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
mongod
```

### MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/cloudai
```

### Redis Local

```bash
# On macOS with Homebrew
brew services start redis

# On Linux
sudo systemctl start redis-server

# On Windows
redis-server
```

### Redis Cloud

1. Go to https://redis.com/try-free/
2. Create a database
3. Get connection URL
4. Update `REDIS_URL` in `.env`

## API Endpoints

### Authentication

```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login user
GET    /api/auth/me             - Get current user
PUT    /api/auth/profile        - Update profile
POST   /api/auth/change-password - Change password
POST   /api/auth/logout         - Logout
POST   /api/auth/refresh        - Refresh token
```

### Chat

```
GET    /api/chat/conversations          - Get all conversations
GET    /api/chat/messages/:conversationId - Get messages
POST   /api/chat/messages               - Send message
POST   /api/chat/ai                     - Send to AI
DELETE /api/chat/messages/:messageId    - Delete message
PUT    /api/chat/messages/:conversationId/read - Mark as read
```

### Files

```
GET    /api/files                  - Get all files
GET    /api/files/:fileId          - Get file details
POST   /api/files/upload           - Upload file
PUT    /api/files/:fileId          - Update file
DELETE /api/files/:fileId          - Delete file
POST   /api/files/:fileId/share    - Share file
GET    /api/files/stats/summary    - Get file statistics
```

### Team

```
GET    /api/team/members              - Get all members
GET    /api/team/members/:userId      - Get member details
PUT    /api/team/members/:userId      - Update member (admin)
POST   /api/team/invite               - Invite member (admin)
GET    /api/team/stats/summary        - Get team statistics
GET    /api/team/search               - Search members
GET    /api/team/status/:userId       - Get member status
```

### Projects

```
GET    /api/projects                    - Get all projects
GET    /api/projects/:projectId         - Get project details
POST   /api/projects                    - Create project
PUT    /api/projects/:projectId         - Update project
DELETE /api/projects/:projectId         - Delete project
POST   /api/projects/:projectId/members - Add member to project
GET    /api/projects/stats/summary      - Get project statistics
```

### Meetings

```
GET    /api/meetings                      - Get all meetings
GET    /api/meetings/:meetingId           - Get meeting details
POST   /api/meetings                      - Create meeting
PUT    /api/meetings/:meetingId           - Update meeting
POST   /api/meetings/:meetingId/join      - Join meeting
POST   /api/meetings/:meetingId/leave     - Leave meeting
GET    /api/meetings/stats/summary        - Get meeting statistics
```

### Analytics

```
GET    /api/analytics/dashboard      - Get dashboard metrics (admin)
GET    /api/analytics/users          - Get user analytics (admin)
GET    /api/analytics/activity       - Get activity analytics (admin)
GET    /api/analytics/storage        - Get storage analytics
GET    /api/analytics/projects       - Get project analytics
GET    /api/analytics/meetings       - Get meeting analytics
GET    /api/analytics/performance    - Get performance metrics (admin)
```

## Socket.IO Events

### Chat Events

```javascript
// Client to Server
socket.emit('message:send', { conversationId, content })
socket.emit('message:typing', { conversationId })
socket.emit('message:stop-typing', { conversationId })

// Server to Client
socket.on('message:received', (data) => {})
socket.on('message:typing', (data) => {})
socket.on('message:stop-typing', (data) => {})
```

### File Events

```javascript
// Client to Server
socket.emit('file:upload', { fileId, name })
socket.emit('file:share', { fileId, sharedWith })

// Server to Client
socket.on('file:uploaded', (data) => {})
socket.on('file:shared', (data) => {})
```

### User Events

```javascript
// Server to Client
socket.on('user:online', (data) => {})
socket.on('user:offline', (data) => {})
socket.on('user:updated', (data) => {})
```

### Meeting Events

```javascript
// Client to Server
socket.emit('meeting:start', { meetingId })
socket.emit('meeting:join', { meetingId })
socket.emit('meeting:leave', { meetingId })

// Server to Client
socket.on('meeting:started', (data) => {})
socket.on('meeting:participant:joined', (data) => {})
socket.on('meeting:participant:left', (data) => {})
```

## Testing API

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get current user
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman

1. Download Postman: https://www.postman.com/downloads/
2. Import the API collection from `postman_collection.json`
3. Set up environment variables
4. Test endpoints

### Using Thunder Client (VS Code)

1. Install Thunder Client extension
2. Use provided `.http` files for testing
3. Run requests directly from VS Code

## Database Seeding

Create initial data:

```bash
npm run seed
```

This will create:
- Sample users
- Sample projects
- Sample files
- Sample messages

## Running Tests

```bash
npm run test
```

Run with watch mode:

```bash
npm run test:watch
```

## Production Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create cloudai-api

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Deploy to AWS

```bash
# Using AWS Elastic Beanstalk
eb init cloudai-api
eb create production
eb deploy
```

### Deploy to DigitalOcean

```bash
# Using DigitalOcean App Platform
doctl apps create --spec app.yaml
```

### Deploy to Docker

```bash
# Build Docker image
docker build -t cloudai-api .

# Run container
docker run -p 3000:3000 -e MONGODB_URI=... cloudai-api
```

## Monitoring

### Logging

View server logs:

```bash
npm run dev
```

### Performance Monitoring

Use Sentry for error tracking:

1. Create account at https://sentry.io
2. Create project
3. Set `SENTRY_DSN` in `.env`

### Database Monitoring

Monitor MongoDB:

```bash
# Using MongoDB Compass
# Download: https://www.mongodb.com/products/compass
# Connect to: mongodb://localhost:27017
```

Monitor Redis:

```bash
# Using Redis Commander
npm install -g redis-commander
redis-commander
```

## Troubleshooting

### MongoDB Connection Error

```
Check if MongoDB is running:
- macOS: brew services list
- Linux: sudo systemctl status mongod
- Windows: Check Services

Reset connection:
- Restart MongoDB service
- Check connection string in .env
```

### Redis Connection Error

```
Check if Redis is running:
- macOS: brew services list
- Linux: sudo systemctl status redis-server

Restart Redis:
- macOS: brew services restart redis
- Linux: sudo systemctl restart redis-server
```

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### JWT Token Expired

- Refresh token using POST /api/auth/refresh
- Update frontend to handle 401 responses
- Implement token refresh logic

## Environment Variable Reference

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | localhost:27017 |
| JWT_SECRET | JWT signing secret | secret |
| JWT_EXPIRE | JWT expiration time | 7d |
| PORT | Server port | 3000 |
| NODE_ENV | Environment | development |
| CORS_ORIGIN | CORS allowed origin | http://localhost:5173 |
| REDIS_URL | Redis connection URL | localhost:6379 |
| RATE_LIMIT_WINDOW | Rate limit window (minutes) | 15 |
| RATE_LIMIT_MAX_REQUESTS | Max requests per window | 100 |
| MAX_FILE_SIZE | Max file upload size (bytes) | 52428800 |

## Next Steps

1. ✅ Setup MongoDB and Redis
2. ✅ Configure environment variables
3. ✅ Run `npm run dev`
4. ✅ Test API endpoints
5. ✅ Connect frontend to backend
6. ✅ Implement remaining features
7. ✅ Deploy to production

## Support

For issues, check:
1. Server logs for errors
2. Environment variables are set correctly
3. Database and Redis are running
4. API endpoints are correct
5. Authentication tokens are valid

---

**Server Setup Complete!** 🚀
