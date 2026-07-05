import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: 'violet' | 'emerald' | 'blue' | 'rose';
}

const colorMap = {
  violet: 'from-violet-500/30 to-indigo-600/30 text-violet-400',
  emerald: 'from-emerald-500/30 to-teal-600/30 text-emerald-400',
  blue: 'from-blue-500/30 to-cyan-600/30 text-blue-400',
  rose: 'from-rose-500/30 to-pink-600/30 text-rose-400',
};

export default function StatCard({ label, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`rounded-lg bg-gradient-to-br ${colorMap[color]} p-3`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
