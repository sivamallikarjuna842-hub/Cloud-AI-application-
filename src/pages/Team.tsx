import { useState } from 'react';
import { Users, UserPlus, Mail, ShieldCheck, Clock } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Developer' | 'Designer' | 'Manager';
  status: 'active' | 'away' | 'offline';
  avatar: string;
  joinedDate: string;
}

export default function Team() {
  const [members] = useState<TeamMember[]>([
    {
      id: 1,
      name: 'You',
      email: 'you@example.com',
      role: 'Admin',
      status: 'active',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you@example.com',
      joinedDate: '3 months ago',
    },
    {
      id: 2,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      role: 'Developer',
      status: 'active',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice@example.com',
      joinedDate: '2 months ago',
    },
    {
      id: 3,
      name: 'Bob Smith',
      email: 'bob@example.com',
      role: 'Designer',
      status: 'away',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob@example.com',
      joinedDate: '1 month ago',
    },
    {
      id: 4,
      name: 'Carol White',
      email: 'carol@example.com',
      role: 'Manager',
      status: 'active',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carol@example.com',
      joinedDate: '2 weeks ago',
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david@example.com',
      role: 'Developer',
      status: 'offline',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david@example.com',
      joinedDate: '1 week ago',
    },
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const handleInvite = () => {
    if (inviteEmail) {
      // In a real app, this would send an invitation
      setInviteEmail('');
      setShowInviteModal(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Team Management</h1>
          <p className="mt-2 text-slate-400">Manage team members and permissions</p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700"
        >
          <UserPlus className="h-5 w-5" />
          Invite Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Total Members</p>
          <p className="mt-1 text-2xl font-bold text-white">{members.length}</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Active Now</p>
          <p className="mt-1 text-2xl font-bold text-emerald-400">{members.filter((m) => m.status === 'active').length}</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Roles</p>
          <p className="mt-1 text-2xl font-bold text-white">4</p>
        </div>
      </div>

      {/* Team Members */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/30">
        <div className="border-b border-slate-700 bg-slate-800/50 px-6 py-4">
          <h2 className="flex items-center gap-2 font-bold text-white">
            <Users className="h-5 w-5" />
            Team Members
          </h2>
        </div>

        <div className="divide-y divide-slate-700">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between border-b border-slate-700/50 px-6 py-4 hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-12 w-12 rounded-full"
                  />
                  <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-800 ${getStatusColor(member.status)}`}></div>
                </div>
                <div>
                  <p className="font-medium text-white">{member.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Mail className="h-3 w-3 text-slate-500" />
                    <p className="text-sm text-slate-400">{member.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="inline-block rounded-full bg-slate-700/50 px-3 py-1 text-xs font-medium text-slate-300">
                    {member.role}
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3 w-3" />
                    {member.joinedDate}
                  </div>
                </div>

                <button className="rounded-lg border border-slate-700 bg-slate-800/40 p-2 text-slate-400 hover:bg-slate-800/60">
                  <ShieldCheck className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6 w-full max-w-md">
            <h2 className="mb-4 text-xl font-bold text-white">Invite Team Member</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Email Address</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="member@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300">Role</label>
                <select className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white focus:border-violet-500 focus:outline-none">
                  <option>Developer</option>
                  <option>Designer</option>
                  <option>Manager</option>
                  <option>Viewer</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 font-medium text-slate-300 hover:bg-slate-800/60"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  className="flex-1 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2 font-medium text-white hover:from-violet-600 hover:to-indigo-700"
                >
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
