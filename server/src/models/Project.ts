import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold' | 'archived';
  progress: number;
  members: Array<{
    userId: mongoose.Types.ObjectId;
    role: 'owner' | 'manager' | 'member';
    joinedAt: Date;
  }>;
  createdBy: mongoose.Types.ObjectId;
  dueDate?: Date;
  startDate?: Date;
  budget?: number;
  tags: string[];
  files: mongoose.Types.ObjectId[];
  tasks: mongoose.Types.ObjectId[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  color?: string;
  isArchived: boolean;
  archivedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: [100, 'Project name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'on-hold', 'archived'],
      default: 'active',
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    members: [
      {
        userId: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        role: {
          type: String,
          enum: ['owner', 'manager', 'member'],
          default: 'member',
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dueDate: Date,
    startDate: Date,
    budget: Number,
    tags: [String],
    files: [
      {
        type: Schema.Types.ObjectId,
        ref: 'File',
      },
    ],
    tasks: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Task',
      },
    ],
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    color: String,
    isArchived: {
      type: Boolean,
      default: false,
    },
    archivedAt: Date,
  },
  {
    timestamps: true,
    indexes: [
      { createdBy: 1, createdAt: -1 },
      { 'members.userId': 1 },
      { status: 1 },
    ],
  }
);

export const Project = mongoose.model<IProject>('Project', projectSchema);
