import { useState } from 'react';
import { Briefcase, Plus, Calendar, Users, MoreVertical } from 'lucide-react';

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

export default function Projects() {
  const [projects] = useState<Project[]>([
    {
      id: 1,
      name: 'Mobile App Redesign',
      description: 'Complete redesign of the mobile application UI/UX',
      status: 'active',
      progress: 75,
      team: 5,
      dueDate: '2024-04-15',
      color: 'from-violet-500 to-indigo-600',
    },
    {
      id: 2,
      name: 'AI Integration',
      description: 'Integrate AI chat and analytics features',
      status: 'active',
      progress: 60,
      team: 8,
      dueDate: '2024-05-01',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 3,
      name: 'Cloud Migration',
      description: 'Migrate all services to cloud infrastructure',
      status: 'active',
      progress: 45,
      team: 6,
      dueDate: '2024-06-01',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 4,
      name: 'Security Audit',
      description: 'Comprehensive security audit and improvements',
      status: 'completed',
      progress: 100,
      team: 4,
      dueDate: '2024-02-28',
      color: 'from-rose-500 to-pink-600',
    },
    {
      id: 5,
      name: 'API Development',
      description: 'Build new REST API endpoints',
      status: 'on-hold',
      progress: 30,
      team: 3,
      dueDate: '2024-07-15',
      color: 'from-orange-500 to-amber-600',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'completed':
        return 'bg-blue-500/20 text-blue-400';
      case 'on-hold':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-slate-700/50 text-slate-400';
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Projects</h1>
          <p className="mt-2 text-slate-400">Manage and track all your projects</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700">
          <Plus className="h-5 w-5" />
          New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Total Projects</p>
          <p className="mt-1 text-2xl font-bold text-white">{projects.length}</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Active</p>
          <p className="mt-1 text-2xl font-bold text-emerald-400">
            {projects.filter((p) => p.status === 'active').length}
          </p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Completed</p>
          <p className="mt-1 text-2xl font-bold text-blue-400">
            {projects.filter((p) => p.status === 'completed').length}
          </p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">On Hold</p>
          <p className="mt-1 text-2xl font-bold text-yellow-400">
            {projects.filter((p) => p.status === 'on-hold').length}
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6 hover:bg-slate-800/60 transition-all duration-200"
          >
            {/* Header */}
            <div className="mb-4 flex items-start justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${project.color} p-3`}>
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <button className="rounded-lg p-2 opacity-0 group-hover:opacity-100 text-slate-400 hover:bg-slate-700/50">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <h3 className="mb-2 text-lg font-bold text-white">{project.name}</h3>
            <p className="mb-4 text-sm text-slate-400">{project.description}</p>

            {/* Progress */}
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">Progress</span>
                <span className="text-xs font-bold text-slate-300">{project.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${project.color}`}
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Status and Details */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(project.status)}`}>
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
              </span>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-700/50 pt-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <Users className="h-4 w-4" />
                <span>{project.team} members</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <Calendar className="h-4 w-4" />
                <span>{new Date(project.dueDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
