# Frontend-Backend Integration Guide

Complete guide for integrating the React frontend with the MERN backend.

## Quick Start

### 1. Start Backend Server

```bash
cd server
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

Server runs at: `http://localhost:3000`

### 2. Start Frontend

```bash
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### 3. Test Connection

The frontend will automatically connect to the backend at `http://localhost:3000`

---

## API Integration

### Update Frontend Environment Variables

Create `.env` in the frontend root:

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

### Update API Base URL

The frontend is already prepared to use environment variables. The API client will automatically use `VITE_API_URL`.

---

## Frontend Features to Connect

### 1. Authentication

**File:** `src/pages/AuthPage.tsx`

Replace the auth store with API calls:

```typescript
// Before (demo)
const { login, logout } = useAuthStore();

// After (with API)
import api from '@/lib/api';

const handleLogin = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  const { accessToken, user } = response.data.data;
  localStorage.setItem('token', accessToken);
  // Redirect to dashboard
};
```

### 2. Dashboard

**File:** `src/pages/Dashboard.tsx`

Connect to analytics API:

```typescript
import api from '@/lib/api';

useEffect(() => {
  const fetchStats = async () => {
    const response = await api.get('/analytics/dashboard');
    // Update state with real data
  };
  fetchStats();
}, []);
```

### 3. Chat

**File:** `src/pages/Chat.tsx`

Connect to chat API and Socket.IO:

```typescript
import io from 'socket.io-client';
import api from '@/lib/api';

// Initialize Socket.IO
const socket = io(import.meta.env.VITE_SOCKET_URL, {
  auth: {
    token: localStorage.getItem('token'),
  },
});

// Send message
const handleSend = async () => {
  await api.post('/chat/messages', {
    conversationId,
    content: input,
  });
  
  socket.emit('message:send', { conversationId, content: input });
};

// Listen for messages
socket.on('message:received', (data) => {
  // Update messages state
});
```

### 4. Files

**File:** `src/pages/Files.tsx`

Connect to files API:

```typescript
import api from '@/lib/api';

const fetchFiles = async () => {
  const response = await api.get('/files');
  setFiles(response.data.data.files);
};

const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
```

### 5. Team

**File:** `src/pages/Team.tsx`

Connect to team API:

```typescript
import api from '@/lib/api';

const fetchTeamMembers = async () => {
  const response = await api.get('/team/members');
  setMembers(response.data.data.members);
};

const inviteMember = async (email: string, role: string) => {
  await api.post('/team/invite', { email, role });
};
```

### 6. Projects

**File:** `src/pages/Projects.tsx`

Connect to projects API:

```typescript
import api from '@/lib/api';

const fetchProjects = async () => {
  const response = await api.get('/projects');
  setProjects(response.data.data.projects);
};

const createProject = async (data: ProjectData) => {
  const response = await api.post('/projects', data);
  return response.data.data.project;
};
```

### 7. Meetings

**File:** `src/pages/Meetings.tsx`

Connect to meetings API and Socket.IO:

```typescript
import api from '@/lib/api';
import io from 'socket.io-client';

const socket = io(import.meta.env.VITE_SOCKET_URL, {
  auth: { token: localStorage.getItem('token') },
});

const createMeeting = async (data: MeetingData) => {
  const response = await api.post('/meetings', data);
  return response.data.data.meeting;
};

const joinMeeting = async (meetingId: string) => {
  await api.post(`/meetings/${meetingId}/join`);
  socket.emit('meeting:join', { meetingId });
};
```

### 8. Analytics

**File:** `src/pages/Analytics.tsx`

Connect to analytics API:

```typescript
import api from '@/lib/api';

const fetchAnalytics = async () => {
  const response = await api.get('/analytics/dashboard');
  setMetrics(response.data.data.metrics);
};
```

---

## Create API Client Library

Create `src/lib/api.ts`:

```typescript
import axios, { AxiosInstance, AxiosError } from 'axios';
import { useAuthStore } from '@/store/authStore';

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 30000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired
      const { logout } = useAuthStore.getState();
      logout();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## Create Socket.IO Client Library

Create `src/lib/socket.ts`:

```typescript
import io, { Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function initializeSocket(): Socket {
  if (socket) return socket;

  const token = localStorage.getItem('token');
  
  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000', {
    auth: { token },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
```

---

## Update Auth Store

Update `src/store/authStore.ts` to use the API:

```typescript
import { create } from 'zustand';
import api from '@/lib/api';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'user' | 'viewer';
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!localStorage.getItem('token'),
  user: null,

  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { accessToken, user } = response.data.data;
    
    localStorage.setItem('token', accessToken);
    set({ isAuthenticated: true, user });
  },

  signup: async (name: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { name, email, password });
    const { accessToken, user } = response.data.data;
    
    localStorage.setItem('token', accessToken);
    set({ isAuthenticated: true, user });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ isAuthenticated: false, user: null });
  },

  fetchCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      set({ user: response.data.data.user });
    } catch (error) {
      // Token might be invalid
      const { logout } = useAuthStore.getState();
      logout();
    }
  },
}));
```

---

## Testing the Integration

### 1. Test Login

```bash
# Backend running at http://localhost:3000
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 2. Test File Upload

```bash
# Make file accessible at /uploads in frontend
# Update backend S3 configuration for production
```

### 3. Test Real-Time Features

Open browser console and test Socket.IO:

```javascript
import { initializeSocket } from '@/lib/socket';

const socket = initializeSocket();
socket.emit('message:send', { conversationId: '123', content: 'Hello' });
socket.on('message:received', (data) => console.log(data));
```

---

## Environment Variables

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
VITE_ENV=development
```

### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/cloudai
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_jwt_secret
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

---

## Database Seeding

Seed initial data for testing:

```bash
cd server
npm run seed
```

This creates:
- 5 sample users
- 3 sample projects
- 10 sample files
- Sample messages and meetings

---

## Using Docker Compose

Run entire stack:

```bash
docker-compose up -d
```

This starts:
- MongoDB (port 27017)
- Redis (port 6379)
- Backend API (port 3000)
- Frontend (port 5173)
- Nginx (port 80)

---

## Troubleshooting

### CORS Errors

1. Check `CORS_ORIGIN` in backend `.env`
2. Ensure it matches frontend URL
3. Restart backend

### Socket.IO Connection Fails

1. Check token in localStorage
2. Verify socket URL is correct
3. Check browser console for errors

### API 401 Errors

1. Token might be expired
2. Call `/auth/refresh` to get new token
3. Ensure token is in Authorization header

### Database Connection Errors

1. Verify MongoDB is running
2. Check connection string
3. Verify credentials

---

## Production Deployment

### Deploy Backend to Heroku

```bash
cd server
heroku create cloudai-api
git push heroku main
```

### Deploy Frontend to Vercel

```bash
npm install -g vercel
vercel
# Set environment variables in Vercel dashboard
```

### Update Environment Variables

```env
# Frontend
VITE_API_URL=https://cloudai-api.herokuapp.com

# Backend
CORS_ORIGIN=https://cloudai.vercel.app
MONGODB_URI=<your_mongodb_atlas_uri>
REDIS_URL=<your_redis_url>
```

---

## Next Steps

1. ✅ Setup backend server
2. ✅ Setup frontend environment
3. ✅ Create API client libraries
4. ✅ Update authentication flow
5. ✅ Connect all API endpoints
6. ✅ Test real-time features
7. ✅ Deploy to production

---

**Integration Complete!** 🚀
