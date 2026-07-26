import { Users, FileText, MessageSquare, TrendingUp, Clock, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { useAuthStore } from '../store/authStore';

export default function Dashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const stats: Array<{label: string; value: string; icon: typeof Users; color: 'violet' | 'emerald' | 'blue' | 'rose'}> = [
    { label: 'Team Members', value: '12', icon: Users, color: 'violet' },
    { label: 'Active Projects', value: '5', icon: Zap, color: 'emerald' },
    { label: 'Files Shared', value: '248', icon: FileText, color: 'blue' },
    { label: 'Messages Today', value: '1.2K', icon: MessageSquare, color: 'rose' },
  ];

  const recentActivity = [
    { action: 'Created new project "AI Dashboard"', time: '2 hours ago', user: 'You' },
    { action: 'Shared presentation with team', time: '5 hours ago', user: 'You' },
    { action: 'Completed video meeting', time: '1 day ago', user: 'Team' },
    { action: 'Uploaded project files', time: '2 days ago', user: 'You' },
  ];

  return (
    <div className="space-y-8 p-8">
      {/* Welcome Section */}
      <div className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-800/20 backdrop-blur-sm p-8">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">{user?.name}</span>!
        </h1>
        <p className="mt-2 text-slate-400">Here's what's happening with your workspace today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            <button className="text-sm text-violet-400 hover:text-violet-300">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-4 border-b border-slate-700/50 pb-4 last:border-0">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500/30 to-indigo-600/30 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-violet-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200">{activity.action}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Performance</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Productivity</span>
                <span className="text-sm font-bold text-violet-400">87%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                <div className="h-full w-[87%] bg-gradient-to-r from-violet-500 to-indigo-600"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Team Collaboration</span>
                <span className="text-sm font-bold text-emerald-400">92%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                <div className="h-full w-[92%] bg-gradient-to-r from-emerald-500 to-teal-600"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">File Sync</span>
                <span className="text-sm font-bold text-blue-400">98%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                <div className="h-full w-[98%] bg-gradient-to-r from-blue-500 to-cyan-600"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">API Usage</span>
                <span className="text-sm font-bold text-rose-400">45%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                <div className="h-full w-[45%] bg-gradient-to-r from-rose-500 to-pink-600"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <button
          onClick={() => navigate('/projects')}
          className="rounded-lg border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-4 text-left hover:bg-slate-800/60 transition-colors"
        >
          <TrendingUp className="mb-2 h-6 w-6 text-violet-400" />
          <p className="font-semibold text-white">Start New Project</p>
          <p className="text-sm text-slate-400">Create and manage new projects</p>
        </button>
        <button
          onClick={() => navigate('/chat')}
          className="rounded-lg border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-4 text-left hover:bg-slate-800/60 transition-colors"
        >
          <MessageSquare className="mb-2 h-6 w-6 text-emerald-400" />
          <p className="font-semibold text-white">AI Chat Assistant</p>
          <p className="text-sm text-slate-400">Get instant AI-powered help</p>
        </button>
        <button
          onClick={() => navigate('/team')}
          className="rounded-lg border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-4 text-left hover:bg-slate-800/60 transition-colors"
        >
          <Users className="mb-2 h-6 w-6 text-blue-400" />
          <p className="font-semibold text-white">Invite Team Members</p>
          <p className="text-sm text-slate-400">Collaborate with your team</p>
        </button>
      </div>
    </div>
  );
}
