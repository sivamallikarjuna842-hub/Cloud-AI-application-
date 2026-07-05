import mongoose, { Schema, Document } from 'mongoose';

export interface IFile extends Document {
  name: string;
  type: string;
  size: number;
  url: string;
  s3Key?: string;
  uploadedBy: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  shared: boolean;
  sharedWith: Array<{
    userId: mongoose.Types.ObjectId;
    permission: 'view' | 'edit' | 'admin';
  }>;
  metadata?: {
    width?: number;
    height?: number;
    duration?: number;
    pages?: number;
  };
  downloads: number;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const fileSchema = new Schema<IFile>(
  {
    name: {
      type: String,
      required: [true, 'File name is required'],
      trim: true,
    },
    type: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    s3Key: String,
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    shared: {
      type: Boolean,
      default: false,
    },
    sharedWith: [
      {
        userId: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        permission: {
          type: String,
          enum: ['view', 'edit', 'admin'],
          default: 'view',
        },
      },
    ],
    metadata: {
      width: Number,
      height: Number,
      duration: Number,
      pages: Number,
    },
    downloads: {
      type: Number,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: Date,
  },
  {
    timestamps: true,
    indexes: [
      { uploadedBy: 1, createdAt: -1 },
      { projectId: 1 },
      { 'sharedWith.userId': 1 },
    ],
  }
);

export const File = mongoose.model<IFile>('File', fileSchema);
