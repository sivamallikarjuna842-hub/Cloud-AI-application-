import { useState } from 'react';
import { Video, Plus, Phone, Share2, Mic, MicOff, Clock, Users, X } from 'lucide-react';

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
  const [meetings, setMeetings] = useState<Meeting[]>([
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
  const [inMeeting, setInMeeting] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    date: '',
    time: '',
    duration: '30',
  });

  const handleScheduleMeeting = () => {
    if (!newMeeting.title || !newMeeting.date || !newMeeting.time) return;
    const meeting: Meeting = {
      id: Date.now(),
      title: newMeeting.title,
      date: newMeeting.date,
      time: newMeeting.time,
      duration: `${newMeeting.duration} min`,
      participants: 1,
      status: 'upcoming',
    };
    setMeetings([meeting, ...meetings]);
    setShowScheduleModal(false);
    setNewMeeting({ title: '', date: '', time: '', duration: '30' });
  };

  const handleStartMeeting = () => {
    setInMeeting(true);
  };

  const handleEndMeeting = () => {
    setInMeeting(false);
    setIsMuted(false);
    setIsVideoOn(true);
  };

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
        <button
          onClick={() => setShowScheduleModal(true)}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700"
        >
          <Plus className="h-5 w-5" />
          Schedule Meeting
        </button>
      </div>

      {/* Active Meeting */}
      {!inMeeting ? (
        <div className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-800/20 backdrop-blur-sm p-8">
          <div className="mb-6">
            <div className="inline-block rounded-full bg-red-500/20 px-4 py-1 text-sm font-medium text-red-400">
              No Active Meeting
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Start or Join a Meeting</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <button
              onClick={handleStartMeeting}
              className="flex items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-800/40 px-6 py-4 font-medium text-white hover:bg-slate-800/60"
            >
              <Video className="h-5 w-5" />
              Start Meeting
            </button>
            <input
              type="text"
              placeholder="Enter meeting code"
              className="rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-3 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
            />
            <button
              onClick={handleStartMeeting}
              className="rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-6 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700"
            >
              Join Meeting
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-800/20 backdrop-blur-sm p-8">
          <div className="mb-6">
            <div className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-sm font-medium text-emerald-400">
              Meeting Active
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-6">You're in a meeting</h2>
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
            <button
              onClick={handleEndMeeting}
              className="rounded-full bg-red-500/20 p-4 text-red-400 hover:bg-red-500/30"
            >
              <Phone className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}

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

      {/* Schedule Meeting Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Schedule Meeting</h2>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-700/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Meeting Title</label>
                <input
                  type="text"
                  value={newMeeting.title}
                  onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
                  placeholder="e.g., Weekly Standup"
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-300">Date</label>
                  <input
                    type="date"
                    value={newMeeting.date}
                    onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300">Time</label>
                  <input
                    type="time"
                    value={newMeeting.time}
                    onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300">Duration (minutes)</label>
                <select
                  value={newMeeting.duration}
                  onChange={(e) => setNewMeeting({ ...newMeeting, duration: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white focus:border-violet-500 focus:outline-none"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="90">90 minutes</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 font-medium text-slate-300 hover:bg-slate-800/60"
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleMeeting}
                  disabled={!newMeeting.title || !newMeeting.date || !newMeeting.time}
                  className="flex-1 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2 font-medium text-white hover:from-violet-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
