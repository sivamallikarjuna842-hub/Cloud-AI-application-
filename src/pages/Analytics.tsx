import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, MessageSquare, FileText } from 'lucide-react';

const analyticsData = [
  { name: 'Jan', users: 400, messages: 240, files: 120 },
  { name: 'Feb', users: 500, messages: 350, files: 180 },
  { name: 'Mar', users: 520, messages: 420, files: 220 },
  { name: 'Apr', users: 650, messages: 580, files: 300 },
  { name: 'May', users: 750, messages: 680, files: 420 },
  { name: 'Jun', users: 850, messages: 750, files: 520 },
];

const userGrowth = [
  { name: 'Week 1', value: 120 },
  { name: 'Week 2', value: 150 },
  { name: 'Week 3', value: 180 },
  { name: 'Week 4', value: 220 },
  { name: 'Week 5', value: 280 },
  { name: 'Week 6', value: 350 },
];

export default function Analytics() {
  const metrics = [
    { label: 'Total Users', value: '2,485', change: '+12.5%', icon: Users, color: 'violet' },
    { label: 'Avg Messages/Day', value: '1,247', change: '+8.2%', icon: MessageSquare, color: 'emerald' },
    { label: 'Files Stored', value: '12.4GB', change: '+4.3%', icon: FileText, color: 'blue' },
    { label: 'API Requests', value: '45.2K', change: '+23.1%', icon: TrendingUp, color: 'rose' },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
        <p className="mt-2 text-slate-400">Real-time insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div key={i} className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">{metric.label}</p>
                  <p className="mt-2 text-3xl font-bold text-white">{metric.value}</p>
                  <p className="mt-1 text-xs text-emerald-400">{metric.change} this month</p>
                </div>
                <div className={`rounded-lg bg-gradient-to-br p-3 ${
                  metric.color === 'violet' ? 'from-violet-500/30 to-indigo-600/30' :
                  metric.color === 'emerald' ? 'from-emerald-500/30 to-teal-600/30' :
                  metric.color === 'blue' ? 'from-blue-500/30 to-cyan-600/30' :
                  'from-rose-500/30 to-pink-600/30'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    metric.color === 'violet' ? 'text-violet-400' :
                    metric.color === 'emerald' ? 'text-emerald-400' :
                    metric.color === 'blue' ? 'text-blue-400' :
                    'text-rose-400'
                  }`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Activity Chart */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Platform Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Legend />
              <Bar dataKey="users" fill="#a78bfa" name="Users" />
              <Bar dataKey="messages" fill="#34d399" name="Messages" />
              <Bar dataKey="files" fill="#60a5fa" name="Files" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth Chart */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <h2 className="mb-6 text-xl font-bold text-white">User Growth Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#a78bfa"
                strokeWidth={2}
                dot={{ fill: '#a78bfa', r: 4 }}
                activeDot={{ r: 6 }}
                name="New Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Top Features */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Most Used Features</h2>
          <div className="space-y-4">
            {[
              { feature: 'AI Chat', usage: 85, color: 'from-violet-500 to-indigo-600' },
              { feature: 'File Sharing', usage: 72, color: 'from-emerald-500 to-teal-600' },
              { feature: 'Team Chat', usage: 68, color: 'from-blue-500 to-cyan-600' },
              { feature: 'Project Management', usage: 61, color: 'from-rose-500 to-pink-600' },
            ].map((item, i) => (
              <div key={i}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">{item.feature}</span>
                  <span className="text-sm font-bold text-slate-400">{item.usage}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color}`}
                    style={{ width: `${item.usage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
          <h2 className="mb-6 text-xl font-bold text-white">System Performance</h2>
          <div className="space-y-4">
            {[
              { metric: 'Uptime', value: 99.98, color: 'emerald' },
              { metric: 'API Response Time', value: 45, unit: 'ms', color: 'blue' },
              { metric: 'Database Health', value: 98.5, color: 'violet' },
              { metric: 'Cache Hit Ratio', value: 94.2, color: 'rose' },
            ].map((item, i) => (
              <div key={i}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">{item.metric}</span>
                  <span className="text-sm font-bold text-slate-400">{item.value}%{item.unit ? ` (${item.unit})` : ''}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${
                      item.color === 'emerald' ? 'from-emerald-500 to-teal-600' :
                      item.color === 'blue' ? 'from-blue-500 to-cyan-600' :
                      item.color === 'violet' ? 'from-violet-500 to-indigo-600' :
                      'from-rose-500 to-pink-600'
                    }`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
