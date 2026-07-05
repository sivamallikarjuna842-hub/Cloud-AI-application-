# CloudAI - Backend Integration Guide

This document provides a complete guide for integrating the CloudAI frontend with a backend API.

## Backend Technology Stack

```
MongoDB          - Database
Express.js       - API Framework
Node.js          - Runtime
Socket.io        - Real-time Communication
Redis            - Caching & Session Store
```

## Architecture Overview

```
┌─────────────────────┐
│   React Frontend    │  (This Application)
│   (CloudAI)         │
└──────────┬──────────┘
           │ HTTP/WebSocket
           ↓
┌─────────────────────┐
│  Express.js API     │
│  (Backend Server)   │
└──────────┬──────────┘
           │
      ┌────┴─────┬──────────┬─────────┐
      ↓          ↓          ↓         ↓
   MongoDB    Redis    Socket.io   AI APIs
```

## API Endpoints

### Authentication Endpoints

```
POST   /api/auth/register      - User registration
POST   /api/auth/login         - User login
POST   /api/auth/logout        - User logout
POST   /api/auth/refresh       - Refresh token
GET    /api/auth/me            - Get current user
PUT    /api/auth/profile       - Update profile
```

### Chat Endpoints

```
GET    /api/chat/messages              - Get chat history
POST   /api/chat/messages              - Send message
POST   /api/chat/ai                    - Send to AI
GET    /api/chat/conversations         - List conversations
POST   /api/chat/conversations         - Create conversation
DELETE /api/chat/messages/{id}         - Delete message
PUT    /api/chat/messages/{id}         - Edit message
```

### File Endpoints

```
POST   /api/files/upload               - Upload file
GET    /api/files                      - List files
GET    /api/files/{id}                 - Get file details
DELETE /api/files/{id}                 - Delete file
POST   /api/files/{id}/share           - Share file
GET    /api/files/{id}/download        - Download file
PUT    /api/files/{id}                 - Update file
```

### Team Endpoints

```
GET    /api/team/members               - List team members
POST   /api/team/members               - Add member
GET    /api/team/members/{id}          - Get member details
PUT    /api/team/members/{id}          - Update member
DELETE /api/team/members/{id}          - Remove member
POST   /api/team/invite                - Send invite
PUT    /api/team/members/{id}/role     - Update role
GET    /api/team/roles                 - List available roles
```

### Project Endpoints

```
GET    /api/projects                   - List projects
POST   /api/projects                   - Create project
GET    /api/projects/{id}              - Get project details
PUT    /api/projects/{id}              - Update project
DELETE /api/projects/{id}              - Delete project
POST   /api/projects/{id}/members      - Add project member
GET    /api/projects/{id}/tasks        - Get project tasks
POST   /api/projects/{id}/tasks        - Create task
```

### Meeting Endpoints

```
GET    /api/meetings                   - List meetings
POST   /api/meetings                   - Create meeting
GET    /api/meetings/{id}              - Get meeting details
PUT    /api/meetings/{id}              - Update meeting
DELETE /api/meetings/{id}              - Delete meeting
POST   /api/meetings/{id}/join         - Join meeting
POST   /api/meetings/{id}/recordings   - Get recordings
```

### Analytics Endpoints

```
GET    /api/analytics/dashboard        - Dashboard metrics
GET    /api/analytics/users            - User analytics
GET    /api/analytics/activity         - Activity logs
GET    /api/analytics/performance      - System performance
GET    /api/analytics/usage            - Feature usage
POST   /api/analytics/events           - Log event
```

## Request/Response Examples

### Authentication

**Login Request:**
```javascript
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user123",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "admin",
    "avatar": "https://..."
  }
}
```

### Chat

**Send Message:**
```javascript
POST /api/chat/messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "conversationId": "conv123",
  "content": "Hello, what is AI?"
}
```

**Send to AI:**
```javascript
POST /api/chat/ai
Authorization: Bearer {token}
Content-Type: application/json

{
  "messages": [
    {
      "role": "user",
      "content": "Explain machine learning"
    }
  ],
  "model": "gpt-4",
  "temperature": 0.7
}
```

### File Upload

**Upload File:**
```javascript
POST /api/files/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

FormData:
- file: [file object]
- projectId: "proj123"
- description: "Project documentation"
```

**File Response:**
```json
{
  "success": true,
  "file": {
    "id": "file123",
    "name": "document.pdf",
    "size": 2400000,
    "type": "application/pdf",
    "url": "https://cdn.example.com/files/file123",
    "uploadedBy": "user123",
    "uploadedAt": "2024-01-15T10:30:00Z",
    "shared": false
  }
}
```

## Real-Time Communication (Socket.io)

### Events

**Chat Events:**
```javascript
// Client -> Server
socket.emit('message:send', {
  conversationId: 'conv123',
  content: 'Hello',
  timestamp: Date.now()
});

// Server -> Client
socket.on('message:received', (data) => {
  // Handle new message
});

socket.on('message:typing', (data) => {
  // User is typing
});
```

**Notification Events:**
```javascript
socket.on('notification:new', (notification) => {
  // Handle new notification
});
```

**Presence Events:**
```javascript
socket.on('user:online', (userId) => {
  // User came online
});

socket.on('user:offline', (userId) => {
  // User went offline
});
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:3000
VITE_API_TIMEOUT=30000

# Socket.io
VITE_SOCKET_URL=http://localhost:3000
VITE_SOCKET_PATH=/socket.io

# AI Configuration
VITE_AI_API_KEY=your_ai_api_key
VITE_AI_MODEL=gpt-4

# Firebase (optional)
VITE_FIREBASE_CONFIG=...

# Authentication
VITE_AUTH_TIMEOUT=3600000
```

## API Client Setup

### Axios Configuration

```typescript
// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: import.meta.env.VITE_API_TIMEOUT,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Refresh token or redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
```

### Socket.io Setup

```typescript
// src/lib/socket.ts
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_SOCKET_URL, {
  path: import.meta.env.VITE_SOCKET_PATH,
  auth: {
    token: localStorage.getItem('token'),
  },
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5,
});

export default socket;
```

## Database Schema

### Users
```javascript
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  name: String,
  avatar: String,
  role: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Messages
```javascript
{
  _id: ObjectId,
  conversationId: ObjectId,
  senderId: ObjectId,
  content: String,
  attachments: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Files
```javascript
{
  _id: ObjectId,
  name: String,
  size: Number,
  type: String,
  uploadedBy: ObjectId,
  projectId: ObjectId,
  shared: Boolean,
  sharedWith: [ObjectId],
  url: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Projects
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  status: String,
  progress: Number,
  members: [ObjectId],
  dueDate: Date,
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication Flow

```
1. User enters credentials
   ↓
2. Frontend: POST /api/auth/login
   ↓
3. Backend: Validate credentials
   ↓
4. Backend: Generate JWT tokens
   ↓
5. Frontend: Store token in localStorage
   ↓
6. Frontend: Set auth header for API calls
   ↓
7. Backend: Validate token on each request
   ↓
8. Frontend: Redirect to dashboard
```

## Error Handling

### Standard Error Response

```json
{
  "success": false,
  "error": {
    "code": "INVALID_EMAIL",
    "message": "Please provide a valid email",
    "statusCode": 400
  }
}
```

### Client-Side Error Handling

```typescript
try {
  await api.post('/auth/login', credentials);
} catch (error) {
  if (error.response?.status === 401) {
    // Handle unauthorized
  } else if (error.response?.status === 404) {
    // Handle not found
  } else {
    // Handle other errors
  }
}
```

## Performance Optimization

### Caching Strategy
```typescript
// Cache API responses with Redis
GET /api/team/members?cache=true
// Backend caches for 5 minutes
```

### Pagination
```javascript
GET /api/files?page=1&limit=20
```

### Real-time Updates
Use Socket.io instead of polling for:
- New messages
- File uploads
- User status changes

## Security Best Practices

1. **Authentication**
   - Use JWT tokens
   - Implement refresh tokens
   - Secure token storage

2. **Authorization**
   - Role-based access control (RBAC)
   - Check permissions on backend
   - Validate file access

3. **Data Protection**
   - Encrypt sensitive data
   - Use HTTPS/TLS
   - Sanitize user inputs

4. **Rate Limiting**
   - Implement rate limits per user
   - API key validation
   - DDoS protection

## Testing

### API Testing with Postman

1. Create environment variables
2. Set up authentication flow
3. Test all endpoints
4. Create test collections

### Unit Testing

```typescript
import { describe, it, expect } from 'vitest';
import api from '@/lib/api';

describe('Chat API', () => {
  it('should send message', async () => {
    const response = await api.post('/chat/messages', {
      content: 'Test message'
    });
    expect(response.status).toBe(200);
  });
});
```

## Deployment Checklist

- [ ] Environment variables configured
- [ ] API endpoint updated for production
- [ ] Database migrations completed
- [ ] Cache (Redis) configured
- [ ] Socket.io properly configured
- [ ] SSL certificates installed
- [ ] Rate limiting enabled
- [ ] Monitoring and logging setup
- [ ] Backup strategy implemented
- [ ] CDN configured for files

## Support & Resources

- Express.js Documentation: https://expressjs.com
- MongoDB Documentation: https://docs.mongodb.com
- Socket.io Documentation: https://socket.io
- JWT Guide: https://jwt.io
