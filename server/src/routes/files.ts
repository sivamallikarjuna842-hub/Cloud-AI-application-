import express from 'express';
import { File } from '../models/File';
import { authenticate, AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';

export const filesRouter = express.Router();

// Get file statistics (MUST be before /:fileId to avoid route conflict)
filesRouter.get(
  '/stats/summary',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const userId = new mongoose.Types.ObjectId(req.userId);

    const stats = await File.aggregate([
      {
        $match: {
          $or: [{ uploadedBy: userId }, { 'sharedWith.userId': userId }],
          isDeleted: false,
        },
      },
      {
        $facet: {
          totalFiles: [{ $count: 'count' }],
          totalSize: [{ $group: { _id: null, size: { $sum: '$size' } } }],
          byType: [{ $group: { _id: '$type', count: { $sum: 1 } } }],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        totalFiles: stats[0].totalFiles[0]?.count || 0,
        totalSize: stats[0].totalSize[0]?.size || 0,
        byType: stats[0].byType,
      },
    });
  })
);

// Get all files
filesRouter.get(
  '/',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { limit = 20, page = 1, search = '' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const query = {
      isDeleted: false,
      $or: [
        { uploadedBy: new mongoose.Types.ObjectId(req.userId) },
        { 'sharedWith.userId': new mongoose.Types.ObjectId(req.userId) },
      ],
    };

    if (search) {
      Object.assign(query, { name: { $regex: search, $options: 'i' } });
    }

    const files = await File.find(query)
      .populate('uploadedBy', 'name avatar email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await File.countDocuments(query);

    res.json({
      success: true,
      data: {
        files,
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

// Get single file
filesRouter.get(
  '/:fileId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { fileId } = req.params;

    const file = await File.findById(fileId).populate('uploadedBy', 'name avatar email');

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    // Check permissions
    const isOwner = file.uploadedBy._id.toString() === req.userId;
    const isShared = file.sharedWith.some(
      (share) => share.userId.toString() === req.userId
    );

    if (!isOwner && !isShared) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - access denied',
      });
    }

    // Increment downloads
    file.downloads++;
    await file.save();

    res.json({
      success: true,
      data: { file },
    });
  })
);

// Upload file
filesRouter.post(
  '/upload',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { name, type, size, url, projectId } = req.body;

    if (!name || !type || !size || !url) {
      return res.status(400).json({
        success: false,
        message: 'Name, type, size, and URL are required',
      });
    }

    const file = new File({
      name,
      type,
      size,
      url,
      uploadedBy: new mongoose.Types.ObjectId(req.userId),
      projectId: projectId ? new mongoose.Types.ObjectId(projectId) : undefined,
    });

    await file.save();

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      data: { file },
    });
  })
);

// Update file
filesRouter.put(
  '/:fileId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { fileId } = req.params;
    const { name, projectId } = req.body;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    if (file.uploadedBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - can only edit own files',
      });
    }

    if (name) file.name = name;
    if (projectId) file.projectId = new mongoose.Types.ObjectId(projectId);

    await file.save();

    res.json({
      success: true,
      message: 'File updated successfully',
      data: { file },
    });
  })
);

// Delete file
filesRouter.delete(
  '/:fileId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { fileId } = req.params;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    if (file.uploadedBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - can only delete own files',
      });
    }

    file.isDeleted = true;
    file.deletedAt = new Date();
    await file.save();

    res.json({
      success: true,
      message: 'File deleted successfully',
    });
  })
);

// Share file
filesRouter.post(
  '/:fileId/share',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { fileId } = req.params;
    const { userId, permission = 'view' } = req.body;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    if (file.uploadedBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - only owner can share files',
      });
    }

    // Add user to sharedWith if not already there
    const alreadyShared = file.sharedWith.some(
      (share) => share.userId.toString() === userId
    );

    if (!alreadyShared) {
      file.sharedWith.push({
        userId: new mongoose.Types.ObjectId(userId),
        permission,
      });
      file.shared = true;
      await file.save();
    }

    res.json({
      success: true,
      message: 'File shared successfully',
      data: { file },
    });
  })
);

// Get file statistics route moved to top (before /:fileId) to avoid route conflict
