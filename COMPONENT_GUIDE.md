# CloudAI - Component Guide

Complete documentation for all components and their usage.

## Components Overview

```
Navbar              - Top navigation bar with notifications and user menu
Sidebar             - Side navigation with menu and premium section
StatCard            - Reusable statistics card component
Dashboard           - Main dashboard page
Chat                - AI chat assistant page
Files               - File management page
Team                - Team management page
Projects            - Project management page
Meetings            - Video meetings page
Analytics           - Analytics dashboard page
AuthPage            - Authentication page (login/signup)
App                 - Main app component with routing
```

---

## 📱 Component Details

### 1. Navbar Component

**Location:** `src/components/Navbar.tsx`

**Props:**
```typescript
interface NavbarProps {
  onSidebarToggle: () => void;
}
```

**Features:**
- Menu toggle button
- Notification bell with badge
- User profile dropdown
- Logout functionality

**Usage:**
```jsx
<Navbar onSidebarToggle={handleToggleSidebar} />
```

**Styling:**
- Backdrop blur effect
- Border bottom separator
- Hover states on buttons
- Dropdown with smooth transitions

---

### 2. Sidebar Component

**Location:** `src/components/Sidebar.tsx`

**Props:**
```typescript
interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}
```

**Features:**
- Navigation links for all pages
- Collapsible menu
- Logo and branding
- Premium upgrade section
- Active link highlighting

**Navigation Links:**
- Dashboard
- AI Chat
- Files
- Team
- Projects
- Meetings
- Analytics

**Usage:**
```jsx
<Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
```

**Responsive:**
- Full width on desktop (256px)
- Icon-only on mobile (80px)
- Smooth collapse animation

---

### 3. StatCard Component

**Location:** `src/components/StatCard.tsx`

**Props:**
```typescript
interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: 'violet' | 'emerald' | 'blue' | 'rose';
}
```

**Features:**
- Displays statistic label and value
- Icon with color-coded background
- Gradient backgrounds
- Responsive layout

**Colors:**
- Violet: from-violet-500 to-indigo-600
- Emerald: from-emerald-500 to-teal-600
- Blue: from-blue-500 to-cyan-600
- Rose: from-rose-500 to-pink-600

**Usage:**
```jsx
<StatCard
  label="Team Members"
  value="12"
  icon={Users}
  color="violet"
/>
```

---

### 4. Dashboard Page

**Location:** `src/pages/Dashboard.tsx`

**Structure:**
```
Welcome Section
  ├── Greeting message
  └── Today's summary

Stats Grid (4 columns)
  ├── StatCard components
  └── Performance metrics

Main Content (2-3 column grid)
  ├── Recent Activity
  │   └── Activity list with timestamps
  ├── Performance Stats
  │   └── Progress bars
  └── Quick Actions
      ├── Start New Project
      ├── AI Chat Assistant
      └── Invite Team Members
```

**Features:**
- Welcome message with user name
- 4 main statistics
- Recent activity feed
- Performance metrics
- Quick action buttons

**Usage:**
```jsx
<Route path="/" element={<Dashboard />} />
```

---

### 5. Chat Page

**Location:** `src/pages/Chat.tsx`

**State:**
```typescript
interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
```

**Features:**
- Message display area
- Message input with send button
- Typing indicators
- Loading states
- Suggested prompts
- File attachment button

**Functions:**
- `handleSend()` - Send message
- `handleChange()` - Input handling

**Suggested Prompts:**
- "Help me debug this code"
- "Write a React component"
- "Explain machine learning"
- "Create a project plan"

**Usage:**
```jsx
<Route path="/chat" element={<Chat />} />
```

---

### 6. Files Page

**Location:** `src/pages/Files.tsx`

**State:**
```typescript
interface FileItem {
  id: number;
  name: string;
  type: string;
  size: string;
  modified: string;
  owner: string;
  shared: boolean;
}
```

**Features:**
- File upload button
- Storage statistics
- File table with columns:
  - Name
  - Type
  - Size
  - Modified date
  - Owner
  - Shared status
- Search functionality
- Download/Share/Delete actions

**Functions:**
- `handleDelete()` - Delete file
- `handleSearch()` - Filter files

**Responsive Table:**
- Horizontal scroll on mobile
- Hover effects on rows
- Action buttons in dropdown

**Usage:**
```jsx
<Route path="/files" element={<Files />} />
```

---

### 7. Team Page

**Location:** `src/pages/Team.tsx`

**State:**
```typescript
interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Developer' | 'Designer' | 'Manager';
  status: 'active' | 'away' | 'offline';
  avatar: string;
  joinedDate: string;
}
```

**Features:**
- Team member list
- Member status indicators
- Role display
- Invite modal
- Permission management
- Member statistics

**Modal:**
- Email input
- Role dropdown
- Send/Cancel buttons

**Status Colors:**
- Active: Green
- Away: Yellow
- Offline: Gray

**Functions:**
- `handleInvite()` - Send invite
- `getStatusColor()` - Get status badge color

**Usage:**
```jsx
<Route path="/team" element={<Team />} />
```

---

### 8. Projects Page

**Location:** `src/pages/Projects.tsx`

**State:**
```typescript
interface Project {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
  team: number;
  dueDate: string;
  color: string;
}
```

**Features:**
- Project grid layout (3 columns)
- Progress bars
- Status badges
- Team member count
- Deadline tracking
- Color-coded cards

**Card Layout:**
- Icon with gradient
- Project name
- Description
- Progress bar
- Status badge
- Footer with team/date

**Functions:**
- `getStatusColor()` - Get status badge color

**Status Colors:**
- Active: Green
- Completed: Blue
- On-hold: Yellow

**Usage:**
```jsx
<Route path="/projects" element={<Projects />} />
```

---

### 9. Meetings Page

**Location:** `src/pages/Meetings.tsx`

**State:**
```typescript
interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  duration: string;
  participants: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  recordingUrl?: string;
}
```

**Features:**
- Join/Start meeting section
- Meeting controls (mic, video, share, hang up)
- Upcoming meetings grid
- Completed meeting recordings
- Participant tracking

**Controls:**
- Mic toggle (muted/unmuted)
- Video toggle (on/off)
- Screen share button
- Hang up button

**Functions:**
- `handleJoinMeeting()` - Join meeting
- `getStatusColor()` - Get status badge color

**Usage:**
```jsx
<Route path="/meetings" element={<Meetings />} />
```

---

### 10. Analytics Page

**Location:** `src/pages/Analytics.tsx`

**Features:**
- Key metrics cards (4 columns)
- Activity bar chart
- User growth line chart
- Most used features
- System performance metrics

**Charts (Recharts):**
- Bar Chart: Platform activity
- Line Chart: User growth
- Progress bars: Feature usage

**Metrics:**
- Total Users
- Avg Messages/Day
- Files Stored
- API Requests

**Usage:**
```jsx
<Route path="/analytics" element={<Analytics />} />
```

---

### 11. AuthPage Component

**Location:** `src/pages/AuthPage.tsx`

**State:**
```typescript
interface FormData {
  name: string;
  email: string;
  password: string;
}
```

**Features:**
- Sign up form
- Login form
- Toggle between modes
- Branding section (desktop)
- Social login buttons
- Form validation

**Form Fields:**
- Name (signup only)
- Email
- Password

**Buttons:**
- Sign In/Create Account
- Google login
- GitHub login
- Toggle sign up/login

**Functions:**
- `handleSubmit()` - Submit form
- `handleChange()` - Input change

**Responsive:**
- Branding on left (desktop)
- Form on right/center

**Usage:**
```jsx
// Rendered when not authenticated
{!isAuthenticated && <AuthPage />}
```

---

### 12. App Component

**Location:** `src/App.tsx`

**Structure:**
```
App
├── BrowserRouter
├── Sidebar
├── Main Content Area
│   ├── Navbar
│   └── Routes
│       ├── Dashboard
│       ├── Chat
│       ├── Files
│       ├── Team
│       ├── Projects
│       ├── Meetings
│       └── Analytics
```

**State Management:**
- Sidebar open/close state
- Auth state (Zustand)

**Routing:**
Uses React Router v6:
- "/" → Dashboard
- "/chat" → Chat
- "/files" → Files
- "/team" → Team
- "/projects" → Projects
- "/meetings" → Meetings
- "/analytics" → Analytics

---

## 🎨 Styling Patterns

### Color Schemes

**Primary Gradient:**
```css
from-violet-500 to-indigo-600
hover:from-violet-600 hover:to-indigo-700
```

**Success:**
```css
from-emerald-500 to-teal-600
text-emerald-400
bg-emerald-500/20
```

**Info:**
```css
from-blue-500 to-cyan-600
text-blue-400
bg-blue-500/20
```

**Danger:**
```css
from-rose-500 to-pink-600
text-rose-400
bg-rose-500/20
```

### Common Classes

**Card Styling:**
```jsx
className="rounded-lg border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6"
```

**Button - Primary:**
```jsx
className="rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2 text-white hover:from-violet-600 hover:to-indigo-700"
```

**Button - Secondary:**
```jsx
className="rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 text-slate-300 hover:bg-slate-800/60"
```

**Input:**
```jsx
className="rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
```

---

## 🔌 Integration Points

### Auth Store Integration

```typescript
import { useAuthStore } from '@/store/authStore';

const { user, isAuthenticated, login, logout } = useAuthStore();
```

### API Calls (Ready for)

```typescript
import api from '@/lib/api';

// Example: Send chat message
const response = await api.post('/api/chat/messages', {
  conversationId: 'conv123',
  content: message
});
```

### Real-Time Events (Ready for)

```typescript
import socket from '@/lib/socket';

// Listen for new messages
socket.on('message:received', (data) => {
  // Handle new message
});
```

---

## 📊 Component Relationships

```
App (Router)
├── AuthPage
└── Main Layout
    ├── Navbar
    │   ├── Notifications
    │   └── User Menu
    ├── Sidebar
    │   └── Navigation Links
    └── Pages
        ├── Dashboard (StatCard × 4)
        ├── Chat
        ├── Files
        ├── Team
        ├── Projects
        ├── Meetings
        └── Analytics (Charts)
```

---

## 🧩 Reusable Patterns

### Form Pattern

```typescript
const [formData, setFormData] = useState({
  field1: '',
  field2: ''
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = (e) => {
  e.preventDefault();
  // Submit logic
};
```

### Modal Pattern

```typescript
const [showModal, setShowModal] = useState(false);

{showModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
      {/* Modal content */}
    </div>
  </div>
)}
```

### List Pattern

```typescript
const items = useState<Item[]>([...]);

{items.map((item) => (
  <div key={item.id} className="...">
    {/* Item content */}
  </div>
))}
```

---

## 🔍 Component Props Reference

| Component | Props | Required |
|-----------|-------|----------|
| Navbar | `onSidebarToggle` | Yes |
| Sidebar | `isOpen`, `onToggle` | Yes |
| StatCard | `label`, `value`, `icon`, `color` | Yes |
| Dashboard | None | - |
| Chat | None | - |
| Files | None | - |
| Team | None | - |
| Projects | None | - |
| Meetings | None | - |
| Analytics | None | - |
| AuthPage | None | - |

---

## 🎯 Component Checklist

- [x] Navbar - Complete
- [x] Sidebar - Complete
- [x] StatCard - Complete
- [x] Dashboard - Complete
- [x] Chat - Complete
- [x] Files - Complete
- [x] Team - Complete
- [x] Projects - Complete
- [x] Meetings - Complete
- [x] Analytics - Complete
- [x] AuthPage - Complete
- [x] App - Complete

---

## 📝 Adding New Components

### Step 1: Create Component File
```typescript
// src/components/NewComponent.tsx
export default function NewComponent() {
  return (
    <div className="...">
      {/* Content */}
    </div>
  );
}
```

### Step 2: Add Exports
```typescript
// src/components/index.ts
export { default as NewComponent } from './NewComponent';
```

### Step 3: Use in App
```typescript
import NewComponent from '@/components/NewComponent';

// In your component
<NewComponent />
```

---

## 🧪 Testing Components

### Component Testing Example

```typescript
import { render, screen } from '@testing-library/react';
import Dashboard from '@/pages/Dashboard';

describe('Dashboard', () => {
  it('renders dashboard page', () => {
    render(<Dashboard />);
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
  });
});
```

---

## 📚 Resources

- React Documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Lucide Icons: https://lucide.dev
- Recharts: https://recharts.org
- React Router: https://reactrouter.com

---

**Component Guide Complete** ✅
