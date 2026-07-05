import { useState } from 'react';
import { Video, Plus, Phone, Share2, Mic, MicOff, Clock, Users } from 'lucide-react';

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

export default function Meetings() {
  const [meetings] = useState<Meeting[]>([
    {
      id: 1,
      title: 'Team Standup',
      date: '2024-01-15',
      time: '09:00 AM',
      duration: '30 min',
      participants: 8,
      status: 'upcoming',
    },
    {
      id: 2,
      title: 'Client Presentation',
      date: '2024-01-15',
      time: '02:00 PM',
      duration: '60 min',
      participants: 12,
      status: 'upcoming',
    },
    {
      id: 3,
      title: 'Project Planning Session',
      date: '2024-01-14',
      time: '11:00 AM',
      duration: '90 min',
      participants: 6,
      status: 'completed',
      recordingUrl: '#',
    },
    {
      id: 4,
      title: 'Sprint Review',
      date: '2024-01-12',
      time: '03:30 PM',
      duration: '45 min',
      participants: 10,
      status: 'completed',
      recordingUrl: '#',
    },
  ]);

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing':
        return 'bg-red-500/20 text-red-400';
      case 'upcoming':
        return 'bg-blue-500/20 text-blue-400';
      case 'completed':
        return 'bg-slate-700/50 text-slate-400';
      default:
        return 'bg-slate-700/50 text-slate-400';
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Video Meetings</h1>
          <p className="mt-2 text-slate-400">Schedule and manage your meetings</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700">
          <Plus className="h-5 w-5" />
          Schedule Meeting
        </button>
      </div>

      {/* Active Meeting */}
      <div className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-800/20 backdrop-blur-sm p-8">
        <div className="mb-6">
          <div className="inline-block rounded-full bg-red-500/20 px-4 py-1 text-sm font-medium text-red-400">
            No Active Meeting
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Start or Join a Meeting</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <button className="flex items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-800/40 px-6 py-4 font-medium text-white hover:bg-slate-800/60">
            <Video className="h-5 w-5" />
            Start Meeting
          </button>
          <input
            type="text"
            placeholder="Enter meeting code"
            className="rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-3 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
          />
          <button className="rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-6 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700">
            Join Meeting
          </button>
        </div>
      </div>

      {/* Meeting Controls (when in meeting) */}
      <div className="hidden rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`rounded-full p-4 ${
              isMuted
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>
          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`rounded-full p-4 ${
              isVideoOn
                ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
            }`}
          >
            <Video className="h-6 w-6" />
          </button>
          <button className="rounded-full bg-slate-700/50 p-4 text-slate-300 hover:bg-slate-700">
            <Share2 className="h-6 w-6" />
          </button>
          <button className="rounded-full bg-red-500/20 p-4 text-red-400 hover:bg-red-500/30">
            <Phone className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Upcoming Meetings */}
      <div className="grid gap-6 md:grid-cols-2">
        {meetings
          .filter((m) => m.status === 'upcoming')
          .map((meeting) => (
            <div
              key={meeting.id}
              className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6 hover:bg-slate-800/60 transition-colors"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{meeting.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{meeting.date} at {meeting.time}</p>
                </div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(meeting.status)}`}>
                  Upcoming
                </span>
              </div>

              <div className="mb-4 flex items-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {meeting.duration}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  {meeting.participants} participants
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-700/50">
                <button className="flex-1 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white hover:from-violet-600 hover:to-indigo-700">
                  Join Now
                </button>
                <button className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800/60">
                  Reschedule
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Meeting Recordings */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Recent Recordings</h2>
        <div className="space-y-4">
          {meetings
            .filter((m) => m.status === 'completed' && m.recordingUrl)
            .map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-center justify-between rounded-lg border border-slate-700/50 bg-slate-800/50 p-4 hover:bg-slate-800/70 transition-colors"
              >
                <div>
                  <p className="font-medium text-white">{meeting.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{meeting.date} • {meeting.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800/60">
                    <Video className="h-4 w-4 inline mr-2" />
                    Watch
                  </button>
                  <button className="rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800/60">
                    Download
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
