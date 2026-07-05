import express from 'express';
import { Message } from '../models/Message';
import { authenticate, AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';

export const chatRouter = express.Router();

// Get conversations (with latest message)
chatRouter.get(
  '/conversations',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { limit = 20, page = 1 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    // Get messages grouped by conversation
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: new mongoose.Types.ObjectId(req.userId) },
            { 'readBy.userId': new mongoose.Types.ObjectId(req.userId) },
          ],
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$conversationId',
          latestMessage: { $first: '$$ROOT' },
          messageCount: { $sum: 1 },
        },
      },
      {
        $skip: skip,
      },
      {
        $limit: Number(limit),
      },
      {
        $lookup: {
          from: 'users',
          localField: 'latestMessage.senderId',
          foreignField: '_id',
          as: 'sender',
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        conversations: conversations.map((conv) => ({
          conversationId: conv._id,
          latestMessage: conv.latestMessage.content,
          senderName: conv.sender[0]?.name,
          messageCount: conv.messageCount,
          timestamp: conv.latestMessage.createdAt,
        })),
        pagination: {
          total: conversations.length,
          page,
          limit,
        },
      },
    });
  })
);

// Get messages for a conversation
chatRouter.get(
  '/messages/:conversationId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { conversationId } = req.params;
    const { limit = 50, page = 1 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const messages = await Message.find({
      conversationId,
      isDeleted: false,
    })
      .populate('senderId', 'name avatar email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Message.countDocuments({ conversationId, isDeleted: false });

    res.json({
      success: true,
      data: {
        messages: messages.reverse(),
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  })
);

// Send message
chatRouter.post(
  '/messages',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { conversationId, content, role = 'user' } = req.body;

    if (!conversationId || !content) {
      return res.status(400).json({
        success: false,
        message: 'Conversation ID and content are required',
      });
    }

    const message = new Message({
      conversationId: new mongoose.Types.ObjectId(conversationId),
      senderId: new mongoose.Types.ObjectId(req.userId),
      content,
      role,
    });

    await message.save();
    await message.populate('senderId', 'name avatar email');

    // Emit socket event (handled in socketService)
    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: { message },
    });
  })
);

// Send to AI (placeholder for OpenAI integration)
chatRouter.post(
  '/ai',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { conversationId, messages, model = 'gpt-4', temperature = 0.7 } = req.body;

    if (!conversationId || !messages || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Conversation ID and messages are required',
      });
    }

    // TODO: Integrate with OpenAI API
    const mockResponse = {
      conversationId,
      role: 'assistant',
      content:
        'This is a simulated AI response. Integrate with OpenAI API for real responses.',
      model,
      temperature,
    };

    res.json({
      success: true,
      data: mockResponse,
    });
  })
);

// Delete message
chatRouter.delete(
  '/messages/:messageId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found',
      });
    }

    if (message.senderId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - can only delete own messages',
      });
    }

    message.isDeleted = true;
    await message.save();

    res.json({
      success: true,
      message: 'Message deleted successfully',
    });
  })
);

// Mark as read
chatRouter.put(
  '/messages/:conversationId/read',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { conversationId } = req.params;

    await Message.updateMany(
      { conversationId, isDeleted: false },
      {
        $addToSet: {
          readBy: {
            userId: new mongoose.Types.ObjectId(req.userId),
            readAt: new Date(),
          },
        },
      }
    );

    res.json({
      success: true,
      message: 'Messages marked as read',
    });
  })
);
