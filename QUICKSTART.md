# CloudAI - Quick Start Guide

Get up and running with CloudAI in 5 minutes!

## Prerequisites

- Node.js 16.x or higher
- npm or yarn
- Git

## Installation

### 1. Clone and Install

```bash
# Install dependencies
npm install

# or with yarn
yarn install
```

### 2. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Login

Use any email to sign up or login (demo mode):
- **Email:** demo@example.com
- **Password:** anything

## Features Overview

### Dashboard
- View statistics and recent activity
- Performance metrics
- Quick action buttons

### AI Chat
- Chat with AI assistant
- Get instant help with coding, writing, analysis
- Message history and suggestions

### File Management
- Upload and organize files
- Share with team
- Track storage usage
- Download and share files

### Team Management
- Invite team members
- Manage roles and permissions
- View team activity
- See user status (online/offline/away)

### Projects
- Create and manage projects
- Track progress
- Assign team members
- Set deadlines

### Meetings
- Schedule video meetings
- Join meetings
- View recordings
- Manage participants

### Analytics
- Real-time performance metrics
- User growth tracking
- Feature usage statistics
- System health monitoring

## Navigation

### Sidebar
- Toggle sidebar with menu button
- Click any menu item to navigate
- Premium upgrade option

### Top Navigation
- Notifications bell
- User profile dropdown
- Logout option

## Demo Data

The application comes with sample data:

- **Team Members:** 5 pre-configured members
- **Files:** 5 sample files in storage
- **Projects:** 5 projects in different statuses
- **Meetings:** Upcoming and completed meetings

## Customization

### Change Colors

Edit `src/index.css` or update Tailwind colors in `tailwind.config.js`

### Update Branding

Update logo and text in:
- `src/components/Sidebar.tsx` - Application name
- `index.html` - Page title
- `src/pages/AuthPage.tsx` - Branding section

### Add Your Logo

Replace avatar URLs with your logo:
- Search for `api.dicebear.com` in components
- Replace with your CDN or local image path

## Building for Production

```bash
# Build optimized production version
npm run build

# Preview production build
npm run preview
```

Build output will be in the `dist/` folder.

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Backend Integration

To connect to a real backend:

1. Create `.env` file:
```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

2. Update API calls in stores and pages
3. See `BACKEND_INTEGRATION.md` for detailed guide

## Common Tasks

### Adding a New Page

1. Create file: `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`
3. Add sidebar link in `src/components/Sidebar.tsx`

```typescript
// Example page structure
export default function NewPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold text-white">New Page</h1>
      {/* Content */}
    </div>
  );
}
```

### Adding a New Component

1. Create file: `src/components/NewComponent.tsx`
2. Export component
3. Import and use in pages

```typescript
export default function NewComponent() {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-6">
      {/* Component content */}
    </div>
  );
}
```

### Updating State

Uses Zustand for state management:

```typescript
import { create } from 'zustand';

interface MyStore {
  count: number;
  increment: () => void;
}

export const useMyStore = create<MyStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

## Troubleshooting

### Port Already in Use

```bash
# Use different port
npm run dev -- --port 3001
```

### Node Modules Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Clear dist folder and rebuild
rm -rf dist
npm run build
```

## Environment Variables

Create `.env` file in project root:

```env
# API
VITE_API_URL=http://localhost:3000
VITE_API_TIMEOUT=30000

# Socket.io
VITE_SOCKET_URL=http://localhost:3000

# AI
VITE_AI_API_KEY=your_key_here

# Environment
VITE_ENV=development
```

## File Structure

```
cloudai/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/           # Page components
│   ├── store/           # Zustand stores
│   ├── App.tsx          # Main component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── dist/                # Build output
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
└── vite.config.ts       # Vite config
```

## Performance Tips

1. **Code Splitting**
   - Lazy load routes with React.lazy()
   - Import heavy libraries only when needed

2. **Image Optimization**
   - Use WebP format
   - Compress images
   - Use CDN for serving

3. **Caching**
   - Set cache headers
   - Use service workers
   - Cache API responses

4. **Monitoring**
   - Add error tracking (Sentry)
   - Monitor performance (Google Analytics)
   - Set up alerting

## Security Checklist

- [ ] Environment variables secured
- [ ] API authentication implemented
- [ ] Input validation added
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Error messages don't leak info
- [ ] Dependencies regularly updated

## Next Steps

1. **Connect Backend**
   - Set up Express.js server
   - Configure database (MongoDB)
   - Implement authentication

2. **Add Real-Time Features**
   - Set up Socket.io
   - Implement WebSocket connections
   - Add real-time notifications

3. **Implement AI**
   - Integrate OpenAI/Claude API
   - Add AI chat capabilities
   - Build AI analytics

4. **Deploy**
   - Choose hosting platform
   - Set up CI/CD
   - Monitor performance

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Router](https://reactrouter.com)

## Support

For issues and questions:
1. Check the documentation
2. Review the code comments
3. Check the error messages
4. See BACKEND_INTEGRATION.md for API details

---

**Happy coding! 🚀**
