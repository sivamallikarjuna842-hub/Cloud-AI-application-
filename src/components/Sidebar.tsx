import { Link, useLocation } from 'react-router-dom';
import { 
  Home, FileText, Users, Briefcase, 
  BarChart3, Video, Bot 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/chat', icon: Bot, label: 'AI Chat' },
    { path: '/files', icon: FileText, label: 'Files' },
    { path: '/team', icon: Users, label: 'Team' },
    { path: '/projects', icon: Briefcase, label: 'Projects' },
    { path: '/meetings', icon: Video, label: 'Meetings' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } border-r border-slate-700 bg-slate-800/50 backdrop-blur-sm transition-all duration-300 overflow-y-auto`}
    >
      <div className="flex h-16 items-center justify-between gap-2 border-b border-slate-700 px-4">
        {isOpen && (
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 p-2">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-white">CloudAI</span>
          </div>
        )}
      </div>

      <nav className="space-y-2 p-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
              isActive(item.path)
                ? 'bg-gradient-to-r from-violet-500/20 to-indigo-600/20 text-violet-400 border-l-2 border-violet-500'
                : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
            }`}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {isOpen && (
        <div className="border-t border-slate-700 p-4">
          <div className="rounded-lg bg-gradient-to-br from-violet-500/20 to-indigo-600/20 p-4">
            <p className="text-xs font-semibold text-violet-400 uppercase">Premium</p>
            <p className="mt-2 text-sm text-slate-300">Upgrade to unlock advanced features</p>
            <button className="mt-3 w-full rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white hover:from-violet-600 hover:to-indigo-700">
              Upgrade
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
