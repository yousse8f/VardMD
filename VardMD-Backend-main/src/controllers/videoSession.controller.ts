import { Request, Response } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';

/**
 * VideoSession Controller
 * Manages video/audio call sessions and their lifecycle
 */
export class VideoSessionController {
  /**
   * Create a new VideoSession when a call starts
   * Called by the caller (provider) when initiating a call
   */
  static async createVideoSession(req: Request, res: Response) {
    try {
      const userId = req.user?.id;
      const { consultationId, memberId, callType } = req.body;

      if (!consultationId || !memberId) {
        return res.status(400).json(
          ApiResponse.error('consultationId and memberId are required')
        );
      }

      // Verify consultation exists
      const consultation = await prisma.consultation.findUnique({
        where: { id: consultationId },
        include: {
          provider: true,
          member: true,
        },
      });

      if (!consultation) {
        return res.status(404).json(
          ApiResponse.error('Consultation not found')
        );
      }

      // Verify the user is the provider for this consultation
      const careProvider = await prisma.careProvider.findFirst({
        where: { userId: userId },
      });

      if (!careProvider || careProvider.id !== consultation.providerId) {
        return res.status(403).json(
          ApiResponse.error('Only the assigned provider can start a video session')
        );
      }

      // Create the video session
      const videoSession = await prisma.videoSession.create({
        data: {
          consultationId,
          providerId: consultation.providerId,
          memberId,
          providerJoinedAt: new Date(),
        },
      });

      // Update consultation to indicate call is active
      await prisma.consultation.update({
        where: { id: consultationId },
        data: {
          videoCall: callType === 'video',
          audioCall: callType === 'audio',
        },
      });

      return res.status(201).json(
        ApiResponse.success(videoSession, 'Video session created successfully')
      );
    } catch (error: any) {
      console.error('Create VideoSession Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to create video session')
      );
    }
  }

  /**
   * Update VideoSession when member joins
   */
  static async memberJoined(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      // Verify session exists
      const session = await prisma.videoSession.findUnique({
        where: { id },
        include: { member: true },
      });

      if (!session) {
        return res.status(404).json(
          ApiResponse.error('Video session not found')
        );
      }

      // Verify the user is the member for this session
      if (session.member.userId !== userId) {
        return res.status(403).json(
          ApiResponse.error('Only the session member can mark as joined')
        );
      }

      const updatedSession = await prisma.videoSession.update({
        where: { id },
        data: {
          memberJoinedAt: new Date(),
        },
      });

      return res.status(200).json(
        ApiResponse.success(updatedSession, 'Member joined successfully')
      );
    } catch (error: any) {
      console.error('Member Joined Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to update video session')
      );
    }
  }

  /**
   * End the VideoSession
   */
  static async endSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      // Verify session exists
      const session = await prisma.videoSession.findUnique({
        where: { id },
        include: {
          member: true,
          provider: true,
        },
      });

      if (!session) {
        return res.status(404).json(
          ApiResponse.error('Video session not found')
        );
      }

      // Verify the user is either the provider or member
      const isProvider = session.provider.userId === userId;
      const isMember = session.member.userId === userId;

      if (!isProvider && !isMember) {
        return res.status(403).json(
          ApiResponse.error('Only session participants can end the session')
        );
      }

      const updatedSession = await prisma.videoSession.update({
        where: { id },
        data: {
          endedAt: new Date(),
        },
      });

      return res.status(200).json(
        ApiResponse.success(updatedSession, 'Video session ended successfully')
      );
    } catch (error: any) {
      console.error('End Session Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to end video session')
      );
    }
  }

  /**
   * Get VideoSession details
   */
  static async getSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      const session = await prisma.videoSession.findUnique({
        where: { id },
        include: {
          member: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
            },
          },
          provider: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
            },
          },
          consultation: true,
          recordings: true,
        },
      });

      if (!session) {
        return res.status(404).json(
          ApiResponse.error('Video session not found')
        );
      }

      // Verify user is a participant or admin
      const isProvider = session.provider.userId === userId;
      const isMember = session.member.userId === userId;
      const isAdmin = req.user?.role === 'SUPER_ADMIN' || req.user?.role === 'TENANT_ADMIN';

      if (!isProvider && !isMember && !isAdmin) {
        return res.status(403).json(
          ApiResponse.error('Access denied')
        );
      }

      return res.status(200).json(
        ApiResponse.success(session, 'Video session retrieved successfully')
      );
    } catch (error: any) {
      console.error('Get Session Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to retrieve video session')
      );
    }
  }

  /**
   * Get active session for a consultation
   */
  static async getActiveSessionByConsultation(req: Request, res: Response) {
    try {
      const { consultationId } = req.params;

      const session = await prisma.videoSession.findFirst({
        where: {
          consultationId,
          endedAt: null,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      if (!session) {
        return res.status(404).json(
          ApiResponse.error('No active video session found for this consultation')
        );
      }

      return res.status(200).json(
        ApiResponse.success(session, 'Active session found')
      );
    } catch (error: any) {
      console.error('Get Active Session Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to retrieve active session')
      );
    }
  }

  /**
   * List sessions for a consultation
   */
  static async listSessionsByConsultation(req: Request, res: Response) {
    try {
      const { consultationId } = req.params;

      const sessions = await prisma.videoSession.findMany({
        where: { consultationId },
        include: {
          recordings: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      return res.status(200).json(
        ApiResponse.success(sessions, 'Video sessions retrieved successfully')
      );
    } catch (error: any) {
      console.error('List Sessions Error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to retrieve video sessions')
      );
    }
  }
}

export default VideoSessionController;

