import { Menu, Bell, User, LogOut, Settings } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

interface NavbarProps {
  onSidebarToggle: () => void;
}

export default function Navbar({ onSidebarToggle }: NavbarProps) {
  const { user, logout } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm px-6 py-4">
      <div className="flex items-center justify-between">
        <button
          onClick={onSidebarToggle}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div className="flex items-center gap-4">
          <button className="relative rounded-full p-2 text-slate-400 hover:bg-slate-700">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-700"
            >
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-8 w-8 rounded-full"
              />
              <span className="hidden text-sm font-medium text-slate-200 md:inline">
                {user?.name}
              </span>
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-slate-700 bg-slate-800 shadow-xl">
                <div className="border-b border-slate-700 p-3">
                  <p className="text-sm font-medium text-slate-200">{user?.name}</p>
                  <p className="text-xs text-slate-400">{user?.email}</p>
                </div>
                <div className="space-y-1 p-2">
                  <button className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-slate-300 hover:bg-slate-700">
                    <User className="h-4 w-4" />
                    Profile
                  </button>
                  <button className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-slate-300 hover:bg-slate-700">
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-400 hover:bg-slate-700"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
