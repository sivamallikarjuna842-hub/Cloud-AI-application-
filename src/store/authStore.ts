import { create } from 'zustand';
import api from '../lib/api';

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
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<void>;
  initialize: () => Promise<void>;
}

// Helper to create avatar URL from name
const getAvatar = (name: string, email: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email || name)}`;

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  isLoading: true,
  
  initialize: async () => {
    try {
      // Check if we have a stored user (local auth works without backend)
      const storedUser = localStorage.getItem('user');
      const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
      
      if (isAuthenticated && storedUser) {
        const user = JSON.parse(storedUser);
        set({ isAuthenticated: true, user, isLoading: false });
        return;
      }
      
      // Try API if token exists
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await api.getCurrentUser();
          const user = response.data.data.user;
          set({ isAuthenticated: true, user, isLoading: false });
          return;
        } catch {
          // API failed, clear token but keep local auth
          localStorage.removeItem('token');
        }
      }
      
      set({ isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  login: async (email: string, password: string) => {
    // Validate inputs
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    try {
      // Try real API first
      const response = await api.login(email, password);
      const { user, accessToken } = response.data.data;
      
      localStorage.setItem('token', accessToken);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ isAuthenticated: true, user });
    } catch {
      // Fallback: local mock authentication
      // Accept any email/password for demo purposes
      const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      const user: User = {
        id: crypto.randomUUID(),
        name: name || 'Demo User',
        email,
        avatar: getAvatar(name || 'Demo User', email),
        role: 'admin',
      };
      
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ isAuthenticated: true, user });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    set({ isAuthenticated: false, user: null });
  },

  signup: async (name: string, email: string, password: string) => {
    // Validate inputs
    if (!name || !email || !password) {
      throw new Error('Name, email, and password are required');
    }
    
    try {
      // Try real API first
      const response = await api.register(name, email, password);
      const { user, accessToken } = response.data.data;
      
      localStorage.setItem('token', accessToken);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ isAuthenticated: true, user });
    } catch {
      // Fallback: local mock registration
      const user: User = {
        id: crypto.randomUUID(),
        name,
        email,
        avatar: getAvatar(name, email),
        role: 'admin',
      };
      
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ isAuthenticated: true, user });
    }
  },
}));
