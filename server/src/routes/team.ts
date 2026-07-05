import express from 'express';
import { User } from '../models/User';
import { authenticate, AuthRequest, authorize } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';

export const teamRouter = express.Router();

// Get all team members
teamRouter.get(
  '/members',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { limit = 20, page = 1, status } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const query: any = { status: 'active' };
    if (status) {
      query.status = status;
    }

    const members = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: {
        members,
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

// Get single member
teamRouter.get(
  '/members/:userId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { userId } = req.params;

    const member = await User.findById(userId).select('-password');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    res.json({
      success: true,
      data: { member },
    });
  })
);

// Update member (admin only)
teamRouter.put(
  '/members/:userId',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const { userId } = req.params;
    const { name, role, status } = req.body;

    const member = await User.findByIdAndUpdate(
      userId,
      {
        ...(name && { name }),
        ...(role && { role }),
        ...(status && { status }),
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    res.json({
      success: true,
      message: 'Member updated successfully',
      data: { member },
    });
  })
);

// Invite member
teamRouter.post(
  '/invite',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const { email, role = 'user' } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists',
      });
    }

    // In a real app, send invitation email
    // For now, just return success
    res.json({
      success: true,
      message: 'Invitation sent successfully',
      data: {
        invitedEmail: email,
        role,
      },
    });
  })
);

// Get team statistics
teamRouter.get(
  '/stats/summary',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const stats = await User.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          active: [
            { $match: { status: 'active' } },
            { $count: 'count' },
          ],
          byRole: [
            { $group: { _id: '$role', count: { $sum: 1 } } },
          ],
          recentJoined: [
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
            {
              $project: {
                name: 1,
                email: 1,
                role: 1,
                createdAt: 1,
              },
            },
          ],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        totalMembers: stats[0].total[0]?.count || 0,
        activeMembers: stats[0].active[0]?.count || 0,
        byRole: stats[0].byRole,
        recentJoined: stats[0].recentJoined,
      },
    });
  })
);

// Search members
teamRouter.get(
  '/search',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { q, limit = 10 } = req.query;

    if (!q || typeof q !== 'string' || q.length < 2) {
      return res.json({
        success: true,
        data: { members: [] },
      });
    }

    const members = await User.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
      ],
      status: 'active',
    })
      .select('-password')
      .limit(Number(limit));

    res.json({
      success: true,
      data: { members },
    });
  })
);

// Get team member status
teamRouter.get(
  '/status/:userId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { userId } = req.params;

    const member = await User.findById(userId).select('lastLogin status name email avatar');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    const isOnline = member.lastLogin
      ? new Date().getTime() - new Date(member.lastLogin).getTime() < 5 * 60 * 1000
      : false;

    res.json({
      success: true,
      data: {
        member: {
          id: member._id,
          name: member.name,
          email: member.email,
          avatar: member.avatar,
          status: isOnline ? 'active' : 'offline',
          lastLogin: member.lastLogin,
        },
      },
    });
  })
);
