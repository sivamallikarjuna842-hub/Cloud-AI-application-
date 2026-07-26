import express from 'express';
import { Meeting } from '../models/Meeting';
import { authenticate, AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export const meetingsRouter = express.Router();

// Get meeting statistics (MUST be before /:meetingId to avoid route conflict)
meetingsRouter.get(
  '/stats/summary',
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
          byStatus: [
            { $group: { _id: '$status', count: { $sum: 1 } } },
          ],
          avgParticipants: [
            { $group: { _id: null, avg: { $avg: { $size: '$participants' } } } },
          ],
          upcomingMeetings: [
            { $match: { status: 'scheduled' } },
            { $sort: { startTime: 1 } },
            { $limit: 5 },
            {
              $project: {
                title: 1,
                startTime: 1,
                organizer: 1,
              },
            },
          ],
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        totalMeetings: stats[0].total[0]?.count || 0,
        byStatus: stats[0].byStatus,
        avgParticipants: Math.round(stats[0].avgParticipants[0]?.avg || 0),
        upcomingMeetings: stats[0].upcomingMeetings,
      },
    });
  })
);

// Get all meetings
meetingsRouter.get(
  '/',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { limit = 20, page = 1, status } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const query: any = {
      $or: [
        { organizer: new mongoose.Types.ObjectId(req.userId) },
        { 'participants.userId': new mongoose.Types.ObjectId(req.userId) },
      ],
    };

    if (status) {
      query.status = status;
    }

    const meetings = await Meeting.find(query)
      .populate('organizer', 'name avatar email')
      .populate('participants.userId', 'name avatar email')
      .sort({ startTime: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Meeting.countDocuments(query);

    res.json({
      success: true,
      data: {
        meetings,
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

// Get single meeting
meetingsRouter.get(
  '/:meetingId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { meetingId } = req.params;

    const meeting = await Meeting.findById(meetingId)
      .populate('organizer', 'name avatar email')
      .populate('participants.userId', 'name avatar email');

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: 'Meeting not found',
      });
    }

    res.json({
      success: true,
      data: { meeting },
    });
  })
);

// Create meeting
meetingsRouter.post(
  '/',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { title, description, startTime, participantIds = [] } = req.body;

    if (!title || !startTime) {
      return res.status(400).json({
        success: false,
        message: 'Title and start time are required',
      });
    }

    const meeting = new Meeting({
      title,
      description,
      startTime: new Date(startTime),
      organizer: new mongoose.Types.ObjectId(req.userId),
      meetingUrl: `https://meet.cloudai.com/${uuidv4()}`,
      participants: [
        {
          userId: new mongoose.Types.ObjectId(req.userId),
          status: 'joined',
        },
        ...participantIds.map((id: string) => ({
          userId: new mongoose.Types.ObjectId(id),
          status: 'invited',
        })),
      ],
    });

    await meeting.save();
    await meeting.populate('organizer', 'name avatar email');
    await meeting.populate('participants.userId', 'name avatar email');

    res.status(201).json({
      success: true,
      message: 'Meeting created successfully',
      data: { meeting },
    });
  })
);

// Update meeting
meetingsRouter.put(
  '/:meetingId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { meetingId } = req.params;
    const { title, description, startTime, status } = req.body;

    const meeting = await Meeting.findById(meetingId);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: 'Meeting not found',
      });
    }

    if (meeting.organizer.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized - only organizer can update meeting',
      });
    }

    if (title) meeting.title = title;
    if (description) meeting.description = description;
    if (startTime) meeting.startTime = new Date(startTime);
    if (status) meeting.status = status;

    await meeting.save();

    res.json({
      success: true,
      message: 'Meeting updated successfully',
      data: { meeting },
    });
  })
);

// Join meeting
meetingsRouter.post(
  '/:meetingId/join',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { meetingId } = req.params;

    const meeting = await Meeting.findById(meetingId);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: 'Meeting not found',
      });
    }

    // Update participant status
    const participant = meeting.participants.find(
      (p) => p.userId.toString() === req.userId
    );

    if (participant) {
      participant.status = 'joined';
      participant.joinedAt = new Date();
    } else {
      meeting.participants.push({
        userId: new mongoose.Types.ObjectId(req.userId),
        status: 'joined',
        joinedAt: new Date(),
      });
    }

    // Update meeting status
    if (meeting.status === 'scheduled') {
      meeting.status = 'ongoing';
    }

    await meeting.save();

    res.json({
      success: true,
      message: 'Joined meeting successfully',
      data: { meeting },
    });
  })
);

// Leave meeting
meetingsRouter.post(
  '/:meetingId/leave',
  authenticate,
  asyncHandler(async (req: AuthRequest, res) => {
    const { meetingId } = req.params;

    const meeting = await Meeting.findById(meetingId);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: 'Meeting not found',
      });
    }

    const participant = meeting.participants.find(
      (p) => p.userId.toString() === req.userId
    );

    if (participant) {
      participant.leftAt = new Date();
      participant.status = 'left';
    }

    // Check if all participants have left
    const stillJoined = meeting.participants.some((p) => !p.leftAt);
    if (!stillJoined && meeting.status === 'ongoing') {
      meeting.status = 'completed';
      meeting.endTime = new Date();
      meeting.duration = Math.round(
        (new Date(meeting.endTime).getTime() - new Date(meeting.startTime).getTime()) / 1000 / 60
      );
    }

    await meeting.save();

    res.json({
      success: true,
      message: 'Left meeting successfully',
    });
  })
);

// Get meeting statistics route moved to top (before /:meetingId) to avoid route conflict
