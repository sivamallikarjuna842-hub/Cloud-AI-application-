import express from 'express';
import { Project } from '../models/Project';
import { authenticate, AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';

export const projectsRouter = express.Router();

// Get project statistics (MUST be before /:projectId to avoid route conflict)
projectsRouter.get(
  '/stats/summary',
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
          byStatus: [
            { $group: { _id: '$status', count: { $sum: 1 } } },
          ],
          avgProgress: [
            { $group: { _id: null, avg: { $avg: '$progress' } } },
          ],
          recentProjects: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            {
              $project: {
                name: 1,
                status: 1,
                progress: 1,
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
        totalProjects: stats[0].total[0]?.count || 0,
        byStatus: stats[0].byStatus,
        avgProgress: Math.round(stats[0].avgProgress[0]?.avg || 0),
        recentProjects: stats[0].recentProjects,
      },
    });
  })
);

// Get all projects
projectsRouter.get(
  '/',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { limit = 20, page = 1, status } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const query: any = {
      $or: [
        { createdBy: new mongoose.Types.ObjectId(req.userId) },
        { 'members.userId': new mongoose.Types.ObjectId(req.userId) },
      ],
      isArchived: false,
    };

    if (status) {
      query.status = status;
    }

    const projects = await Project.find(query)
      .populate('createdBy', 'name avatar email')
      .populate('members.userId', 'name avatar email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Project.countDocuments(query);

    res.json({
      success: true,
      data: {
        projects,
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

// Get single project
projectsRouter.get(
  '/:projectId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { projectId } = req.params;

    const project = await Project.findById(projectId)
      .populate('createdBy', 'name avatar email')
      .populate('members.userId', 'name avatar email')
      .populate('files')
      .populate('tasks');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user has access
    const isOwner = project.createdBy._id.toString() === req.userId;
    const isMember = project.members.some(
      (member) => member.userId._id.toString() === req.userId
    );

    if (!isOwner && !isMember) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - access denied',
      });
    }

    res.json({
      success: true,
      data: { project },
    });
  })
);

// Create project
projectsRouter.post(
  '/',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { name, description, dueDate, priority = 'medium', color } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Project name is required',
      });
    }

    const project = new Project({
      name,
      description,
      dueDate,
      priority,
      color,
      createdBy: new mongoose.Types.ObjectId(req.userId),
      members: [
        {
          userId: new mongoose.Types.ObjectId(req.userId),
          role: 'owner',
        },
      ],
    });

    await project.save();
    await project.populate('createdBy', 'name avatar email');

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: { project },
    });
  })
);

// Update project
projectsRouter.put(
  '/:projectId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { projectId } = req.params;
    const { name, description, status, progress, dueDate, priority, color } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user is owner or manager
    const member = project.members.find(
      (m) => m.userId.toString() === req.userId
    );

    if (!member || !['owner', 'manager'].includes(member.role)) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - insufficient permissions',
      });
    }

    if (name) project.name = name;
    if (description) project.description = description;
    if (status) project.status = status;
    if (progress !== undefined) project.progress = progress;
    if (dueDate) project.dueDate = dueDate;
    if (priority) project.priority = priority;
    if (color) project.color = color;

    await project.save();

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: { project },
    });
  })
);

// Delete project
projectsRouter.delete(
  '/:projectId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    if (project.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - only owner can delete project',
      });
    }

    project.isArchived = true;
    project.archivedAt = new Date();
    await project.save();

    res.json({
      success: true,
      message: 'Project deleted successfully',
    });
  })
);

// Add member to project
projectsRouter.post(
  '/:projectId/members',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { projectId } = req.params;
    const { userId, role = 'member' } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user is owner or manager
    const currentMember = project.members.find(
      (m) => m.userId.toString() === req.userId
    );

    if (!currentMember || !['owner', 'manager'].includes(currentMember.role)) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - insufficient permissions',
      });
    }

    // Check if member already added
    const alreadyAdded = project.members.some(
      (m) => m.userId.toString() === userId
    );

    if (!alreadyAdded) {
      project.members.push({
        userId: new mongoose.Types.ObjectId(userId),
        role,
        joinedAt: new Date(),
      });
      await project.save();
    }

    res.json({
      success: true,
      message: 'Member added successfully',
      data: { project },
    });
  })
);

// Get project statistics route moved to top (before /:projectId) to avoid route conflict
