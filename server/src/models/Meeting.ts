import mongoose, { Schema, Document } from 'mongoose';

export interface IMeeting extends Document {
  title: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  organizer: mongoose.Types.ObjectId;
  participants: Array<{
    userId: mongoose.Types.ObjectId;
    joinedAt?: Date;
    leftAt?: Date;
    status: 'invited' | 'joined' | 'declined' | 'left';
  }>;
  meetingUrl?: string;
  recordingUrl?: string;
  recordingId?: string;
  metadata?: {
    duration?: number;
    participants?: number;
    recording?: boolean;
  };
  isRecorded: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const meetingSchema = new Schema<IMeeting>(
  {
    title: {
      type: String,
      required: [true, 'Meeting title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    startTime: {
      type: Date,
      required: [true, 'Start time is required'],
    },
    endTime: Date,
    duration: Number,
    status: {
      type: String,
      enum: ['scheduled', 'ongoing', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    organizer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    participants: [
      {
        userId: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        joinedAt: Date,
        leftAt: Date,
        status: {
          type: String,
          enum: ['invited', 'joined', 'declined', 'left'],
          default: 'invited',
        },
      },
    ],
    meetingUrl: String,
    recordingUrl: String,
    recordingId: String,
    metadata: {
      duration: Number,
      participants: Number,
      recording: Boolean,
    },
    isRecorded: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    indexes: [
      { organizer: 1, startTime: -1 },
      { 'participants.userId': 1 },
      { status: 1 },
    ],
  }
);

export const Meeting = mongoose.model<IMeeting>('Meeting', meetingSchema);
