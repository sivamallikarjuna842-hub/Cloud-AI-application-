import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function initializeSocket(): Socket {
  if (socket && socket.connected) {
    return socket;
  }

  const token = localStorage.getItem('token');
  const socketUrl = (import.meta as any).env.VITE_SOCKET_URL || 'http://localhost:3000';

  socket = io(socketUrl, {
    auth: {
      token,
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
    transports: ['websocket', 'polling'],
  });

  socket.on('connect', () => {
    console.log('✅ Connected to server');
  });

  socket.on('disconnect', () => {
    console.log('❌ Disconnected from server');
  });

  socket.on('error', (error: any) => {
    console.error('⚠️ Socket error:', error);
  });

  socket.on('connect_error', (error: any) => {
    console.error('⚠️ Connection error:', error);
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function isConnected(): boolean {
  return socket !== null && socket.connected;
}

// Chat event handlers
export function onMessageReceived(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('message:received');
    s.on('message:received', callback);
  }
}

export function onMessageTyping(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('message:typing');
    s.on('message:typing', callback);
  }
}

export function onMessageStopTyping(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('message:stop-typing');
    s.on('message:stop-typing', callback);
  }
}

export function emitMessageSend(conversationId: string, content: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('message:send', { conversationId, content });
  }
}

export function emitMessageTyping(conversationId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('message:typing', { conversationId });
  }
}

export function emitMessageStopTyping(conversationId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('message:stop-typing', { conversationId });
  }
}

// File event handlers
export function onFileUploaded(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('file:uploaded');
    s.on('file:uploaded', callback);
  }
}

export function onFileShared(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('file:shared');
    s.on('file:shared', callback);
  }
}

export function emitFileUpload(fileId: string, name: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('file:upload', { fileId, name });
  }
}

export function emitFileShare(fileId: string, sharedWith: string[]): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('file:share', { fileId, sharedWith });
  }
}

// User event handlers
export function onUserOnline(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('user:online');
    s.on('user:online', callback);
  }
}

export function onUserOffline(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('user:offline');
    s.on('user:offline', callback);
  }
}

export function onUserUpdated(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('user:updated');
    s.on('user:updated', callback);
  }
}

// Project event handlers
export function onProjectUpdated(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('project:updated');
    s.on('project:updated', callback);
  }
}

export function onProjectMemberAdded(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('project:member:added');
    s.on('project:member:added', callback);
  }
}

export function emitProjectUpdate(projectId: string, data: any): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('project:update', { projectId, ...data });
  }
}

export function emitProjectMemberAdded(projectId: string, memberId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('project:member:added', { projectId, memberId });
  }
}

// Meeting event handlers
export function onMeetingStarted(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('meeting:started');
    s.on('meeting:started', callback);
  }
}

export function onMeetingParticipantJoined(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('meeting:participant:joined');
    s.on('meeting:participant:joined', callback);
  }
}

export function onMeetingParticipantLeft(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('meeting:participant:left');
    s.on('meeting:participant:left', callback);
  }
}

export function onMeetingRecordingStarted(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('meeting:recording:started');
    s.on('meeting:recording:started', callback);
  }
}

export function onMeetingRecordingStopped(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('meeting:recording:stopped');
    s.on('meeting:recording:stopped', callback);
  }
}

export function emitMeetingStart(meetingId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('meeting:start', { meetingId });
  }
}

export function emitMeetingJoin(meetingId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('meeting:join', { meetingId });
  }
}

export function emitMeetingLeave(meetingId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('meeting:leave', { meetingId });
  }
}

export function emitMeetingRecordingStart(meetingId: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('meeting:recording:start', { meetingId });
  }
}

export function emitMeetingRecordingStop(meetingId: string, recordingUrl: string): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('meeting:recording:stop', { meetingId, recordingUrl });
  }
}

// Notification handlers
export function onNotificationReceived(callback: (data: any) => void): void {
  const s = getSocket();
  if (s) {
    s.off('notification:received');
    s.on('notification:received', callback);
  }
}

export function emitNotificationSend(recipientId: string, data: any): void {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('notification:send', { recipientId, ...data });
  }
}

// Health check
export function ping(): Promise<{ timestamp: string }> {
  return new Promise((resolve, reject) => {
    const s = getSocket();
    if (!s || !s.connected) {
      reject(new Error('Socket not connected'));
      return;
    }

    s.emit('ping');
    s.once('pong', (data: any) => {
      resolve(data);
    });

    setTimeout(() => {
      reject(new Error('Ping timeout'));
    }, 5000);
  });
}
