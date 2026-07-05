import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  conversationId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  content: string;
  role: 'user' | 'assistant';
  attachments: Array<{
    type: string;
    url: string;
    name: string;
  }>;
  metadata?: {
    model?: string;
    temperature?: number;
    tokens?: number;
  };
  isDeleted: boolean;
  readBy: Array<{
    userId: mongoose.Types.ObjectId;
    readAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Message content is required'],
      trim: true,
    },
    role: {
      type: String,
      enum: ['user', 'assistant'],
      default: 'user',
    },
    attachments: [
      {
        type: String,
        url: String,
        name: String,
      },
    ],
    metadata: {
      model: String,
      temperature: Number,
      tokens: Number,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    readBy: [
      {
        userId: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        readAt: Date,
      },
    ],
  },
  {
    timestamps: true,
    indexes: [
      { conversationId: 1, createdAt: -1 },
      { senderId: 1, createdAt: -1 },
    ],
  }
);

export const Message = mongoose.model<IMessage>('Message', messageSchema);
