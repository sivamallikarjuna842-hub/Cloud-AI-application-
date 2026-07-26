import { Server as SocketIOServer, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import dotenv from 'dotenv';

dotenv.config();

// Extend Socket type to include custom properties
interface AuthenticatedSocket extends Socket {
  userId?: string;
  userData?: any;
}

// Track online users
const onlineUsers = new Map<string, string>();

export function initializeSocketIO(io: SocketIOServer) {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error('No authentication token provided'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as {
        userId: string;
      };
      socket.userId = decoded.userId;

      // Fetch user
      const user = await User.findById(decoded.userId);
      if (!user) {
        return next(new Error('User not found'));
      }

      socket.userData = user;
      next();
    } catch (error) {
      next(error as Error);
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    console.log(`✅ User connected: ${socket.userId}`);

    // Track online user
    if (socket.userId) {
      onlineUsers.set(socket.userId, socket.id);

      // Emit user online event
      io.emit('user:online', {
        userId: socket.userId,
        user: socket.userData,
        timestamp: new Date(),
      });
    }

    // Chat events
    socket.on('message:send', (data) => {
      console.log(`💬 Message from ${socket.userId}:`, data);

      // Emit to all users in the conversation
      io.emit('message:received', {
        ...data,
        senderId: socket.userId,
        timestamp: new Date(),
      });
    });

    socket.on('message:typing', (data) => {
      socket.broadcast.emit('message:typing', {
        userId: socket.userId,
        conversationId: data.conversationId,
        timestamp: new Date(),
      });
    });

    socket.on('message:stop-typing', (data) => {
      socket.broadcast.emit('message:stop-typing', {
        userId: socket.userId,
        conversationId: data.conversationId,
      });
    });

    // File events
    socket.on('file:upload', (data) => {
      console.log(`📁 File upload from ${socket.userId}:`, data.name);

      io.emit('file:uploaded', {
        fileId: data.fileId,
        fileName: data.name,
        uploadedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    socket.on('file:share', (data) => {
      io.emit('file:shared', {
        fileId: data.fileId,
        sharedBy: socket.userId,
        sharedWith: data.sharedWith,
        timestamp: new Date(),
      });
    });

    // Team events
    socket.on('user:update', (data) => {
      socket.broadcast.emit('user:updated', {
        userId: socket.userId,
        ...data,
        timestamp: new Date(),
      });
    });

    socket.on('team:notification', (data) => {
      socket.broadcast.emit('notification:received', {
        from: socket.userId,
        ...data,
        timestamp: new Date(),
      });
    });

    // Project events
    socket.on('project:update', (data) => {
      io.emit('project:updated', {
        projectId: data.projectId,
        updatedBy: socket.userId,
        ...data,
        timestamp: new Date(),
      });
    });

    socket.on('project:member:added', (data) => {
      io.emit('project:member:added', {
        projectId: data.projectId,
        addedBy: socket.userId,
        memberId: data.memberId,
        timestamp: new Date(),
      });
    });

    // Meeting events
    socket.on('meeting:start', (data) => {
      console.log(`📹 Meeting started by ${socket.userId}`);

      io.emit('meeting:started', {
        meetingId: data.meetingId,
        organizer: socket.userId,
        timestamp: new Date(),
      });
    });

    socket.on('meeting:join', (data) => {
      io.emit('meeting:participant:joined', {
        meetingId: data.meetingId,
        userId: socket.userId,
        timestamp: new Date(),
      });
    });

    socket.on('meeting:leave', (data) => {
      io.emit('meeting:participant:left', {
        meetingId: data.meetingId,
        userId: socket.userId,
        timestamp: new Date(),
      });
    });

    socket.on('meeting:recording:start', (data) => {
      io.emit('meeting:recording:started', {
        meetingId: data.meetingId,
        startedAt: new Date(),
      });
    });

    socket.on('meeting:recording:stop', (data) => {
      io.emit('meeting:recording:stopped', {
        meetingId: data.meetingId,
        recordingUrl: data.recordingUrl,
        stoppedAt: new Date(),
      });
    });

    // Notification events
    socket.on('notification:send', (data) => {
      if (data.recipientId) {
        const recipientSocketId = onlineUsers.get(data.recipientId);
        if (recipientSocketId) {
          io.to(recipientSocketId).emit('notification:received', {
            from: socket.userId,
            ...data,
            timestamp: new Date(),
          });
        }
      }
    });

    // Health check
    socket.on('ping', () => {
      socket.emit('pong', { timestamp: new Date() });
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.userId}`);

      if (socket.userId) {
        onlineUsers.delete(socket.userId);

        // Emit user offline event
        io.emit('user:offline', {
          userId: socket.userId,
          timestamp: new Date(),
        });
      }
    });

    // Error handling
    socket.on('error', (error) => {
      console.error(`⚠️ Socket error from ${socket.userId}:`, error);
    });
  });

  // Periodic cleanup of inactive connections
  setInterval(() => {
    io.sockets.sockets.forEach((socket) => {
      if (socket.connected === false) {
        const authSocket = socket as AuthenticatedSocket;
        if (authSocket.userId) {
          onlineUsers.delete(authSocket.userId);
        }
      }
    });
  }, 30000);

  console.log('✅ Socket.IO initialized');
}

export function getOnlineUsers(): Array<{ userId: string; socketId: string }> {
  return Array.from(onlineUsers.entries()).map(([userId, socketId]) => ({
    userId,
    socketId,
  }));
}

export function isUserOnline(userId: string): boolean {
  return onlineUsers.has(userId);
}
