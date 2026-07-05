import express from 'express';
import { User } from '../models/User';
import { Message } from '../models/Message';
import { File } from '../models/File';
import { Project } from '../models/Project';
import { Meeting } from '../models/Meeting';
import { authenticate, AuthRequest, authorize } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';

export const analyticsRouter = express.Router();

// Get dashboard metrics
analyticsRouter.get(
  '/dashboard',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const metrics = await Promise.all([
      // Total users
      User.countDocuments({ status: 'active' }),
      // Total messages
      Message.countDocuments(),
      // Total files
      File.countDocuments({ isDeleted: false }),
      // Total projects
      Project.countDocuments({ isArchived: false }),
      // Total meetings
      Meeting.countDocuments(),
    ]);

    res.json({
      success: true,
      data: {
        metrics: {
          totalUsers: metrics[0],
          totalMessages: metrics[1],
          totalFiles: metrics[2],
          totalProjects: metrics[3],
          totalMeetings: metrics[4],
        },
      },
    });
  })
);

// Get user analytics
analyticsRouter.get(
  '/users',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    const data = await User.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          activeThisMonth: [
            {
              $match: {
                lastLogin: { $gte: lastMonth },
              },
            },
            { $count: 'count' },
          ],
          byRole: [{ $group: { _id: '$role', count: { $sum: 1 } } }],
          growthByDay: [
            {
              $match: {
                createdAt: { $gte: lastMonth },
              },
            },
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: '%Y-%m-%d',
                    date: '$createdAt',
                  },
                },
                count: { $sum: 1 },
              },
            },
            { $sort: { _id: 1 } },
          ],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        ...data[0],
      },
    });
  })
);

// Get activity analytics
analyticsRouter.get(
  '/activity',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    const data = await Promise.all([
      // Messages by day
      Message.aggregate([
        {
          $match: {
            createdAt: { $gte: lastMonth },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$createdAt',
              },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      // Files by day
      File.aggregate([
        {
          $match: {
            createdAt: { $gte: lastMonth },
            isDeleted: false,
          },
        },
        {
          $group: {
            _id: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$createdAt',
              },
            },
            count: { $sum: 1 },
            size: { $sum: '$size' },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        messages: data[0],
        files: data[1],
      },
    });
  })
);

// Get storage analytics
analyticsRouter.get(
  '/storage',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const stats = await File.aggregate([
      {
        $match: {
          uploadedBy: new mongoose.Types.ObjectId(req.userId),
          isDeleted: false,
        },
      },
      {
        $facet: {
          totalSize: [{ $group: { _id: null, size: { $sum: '$size' } } }],
          byType: [
            {
              $group: {
                _id: '$type',
                count: { $sum: 1 },
                size: { $sum: '$size' },
              },
            },
          ],
          recentFiles: [
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
            {
              $project: {
                name: 1,
                type: 1,
                size: 1,
                createdAt: 1,
              },
            },
          ],
        },
      },
    ]);

    const totalSize = stats[0].totalSize[0]?.size || 0;
    const storageLimit = 52428800; // 50GB in bytes

    res.json({
      success: true,
      data: {
        totalSize,
        storageLimit,
        percentageUsed: Math.round((totalSize / storageLimit) * 100),
        byType: stats[0].byType,
        recentFiles: stats[0].recentFiles,
      },
    });
  })
);

// Get project analytics
analyticsRouter.get(
  '/projects',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const userId = new mongoose.Types.ObjectId(req.userId);

    const stats = await Project.aggregate([
      {
        $match: {
          $or: [
            { createdBy: userId },
            { 'members.userId': userId },
          ],
        },
      },
      {
        $facet: {
          total: [{ $count: 'count' }],
          byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
          avgProgress: [
            {
              $group: {
                _id: null,
                avg: { $avg: '$progress' },
              },
            },
          ],
          progressDistribution: [
            {
              $bucket: {
                groupBy: '$progress',
                boundaries: [0, 25, 50, 75, 100],
                default: 'other',
                output: {
                  count: { $sum: 1 },
                },
              },
            },
          ],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        ...stats[0],
      },
    });
  })
);

// Get meeting analytics
analyticsRouter.get(
  '/meetings',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const userId = new mongoose.Types.ObjectId(req.userId);

    const stats = await Meeting.aggregate([
      {
        $match: {
          $or: [
            { organizer: userId },
            { 'participants.userId': userId },
          ],
        },
      },
      {
        $facet: {
          total: [{ $count: 'count' }],
          byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
          avgParticipants: [
            {
              $group: {
                _id: null,
                avg: { $avg: { $size: '$participants' } },
              },
            },
          ],
          totalDuration: [
            {
              $match: { duration: { $exists: true } },
            },
            {
              $group: {
                _id: null,
                total: { $sum: '$duration' },
              },
            },
          ],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        ...stats[0],
      },
    });
  })
);

// Get performance metrics
analyticsRouter.get(
  '/performance',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req: AuthRequest, res) => {
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();

    res.json({
      success: true,
      data: {
        uptime: `${Math.round(uptime / 60)} minutes`,
        memory: {
          heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
          heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
          external: `${Math.round(memoryUsage.external / 1024 / 1024)} MB`,
        },
        timestamp: new Date().toISOString(),
      },
    });
  })
);
