import { ListObjectsV2Command } from '@aws-sdk/client-s3';
import { Request, Response } from 'express';
import fs from 'fs';
import { Parser } from 'json2csv';
import path from 'path';
import prisma from '../config/database';
import { uploadToSpaces } from '../config/digitalOceanUpload';
import { spacesClient } from '../config/spaces';
import { ApiResponse } from '../utils/ApiResponse';

const TEMP_RECORDINGS_DIR = path.join(__dirname, '../../temp_recordings');

// Ensure temp directory exists
if (!fs.existsSync(TEMP_RECORDINGS_DIR)) {
  fs.mkdirSync(TEMP_RECORDINGS_DIR, { recursive: true });
}



export const uploadRecording = async (req: Request, res: Response) => {
  try {
    const file = req.file;

    if (!file) {
      return res
        .status(400)
        .json(ApiResponse.error('Recording file is required'));
    }

    const { videoSessionId, fileName, fileSize, duration, recordingType } = req.body;

    // Validate required fields
    if (!videoSessionId) {
      return res.status(400).json(ApiResponse.error('videoSessionId is required'));
    }

    // Validate recordingType if provided
    if (recordingType && recordingType !== 'patient' && recordingType !== 'doctor') {
      return res.status(400).json(ApiResponse.error('recordingType must be either "patient" or "doctor"'));
    }

    // Use provided fileName or derive from original filename
    const finalFileName = fileName || file.originalname || `recording-${Date.now()}.webm`;

    // Validate videoSessionId format
    if (typeof videoSessionId !== 'string' || videoSessionId.length < 10) {
      return res.status(400).json(ApiResponse.error('Invalid videoSessionId format'));
    }

    // Check session exists
    const session = await prisma.videoSession.findUnique({
      where: { id: videoSessionId },
      include: {
        recordings: true,
        consultation: {
          select: {
            id: true,
            memberId: true,
            providerId: true,
          }
        }
      }
    });

    if (!session) {
      console.error(`VideoSession not found: ${videoSessionId}`);
      return res.status(404).json(ApiResponse.error('Invalid videoSessionId - session not found'));
    }

    console.log(`📹 Uploading recording for session ${videoSessionId} (${file.size} bytes)`);

    // Upload to DigitalOcean Spaces
    let fileUrl: string;
    try {
      fileUrl = await uploadToSpaces(file);
      console.log(`✅ File uploaded to Spaces: ${fileUrl}`);
    } catch (uploadError: any) {
      console.error('❌ Failed to upload to Spaces:', uploadError.message);
      return res.status(500).json(ApiResponse.error('Failed to upload file to storage'));
    }

    // Create recording record
    const recording = await prisma.recording.create({
      data: {
        videoSessionId,
        fileName: finalFileName,
        fileUrl,
        fileSize: fileSize ? Number(fileSize) : file.size,
        duration: duration ? Number(duration) : null,
        status: 'Incomplete', // Default status, will be updated when QC review is done
        recordingType: recordingType ? (recordingType === 'patient' ? 'PATIENT' : 'DOCTOR') : null,
      },
    });

    console.log(`✅ Recording record created: ${recording.id}`);

    // If this is the first recording for the session, update the session's recordingUrl
    if (!session.recordingUrl && session.recordings.length === 0) {
      await prisma.videoSession.update({
        where: { id: videoSessionId },
        data: { recordingUrl: fileUrl }
      });
      console.log(`✅ Updated VideoSession recordingUrl`);
    }

    // Return success with recording details
    return res
      .status(201)
      .json(ApiResponse.success({
        ...recording,
        sessionId: videoSessionId,
        consultationId: session.consultationId,
      }, 'Recording uploaded successfully'));
  } catch (error: any) {
    console.error('Upload Recording Error:', error.message || error);
    return res.status(500).json(ApiResponse.error('Failed to upload recording: ' + (error.message || 'Internal server error')));
  }
};

// In-memory chunk storage (for development - use Redis or similar in production)
// Using Map with chunk index as key for dynamic/streaming uploads
interface ChunkUpload {
  chunks: Map<number, Buffer>;  // Map of chunkIndex -> buffer for dynamic storage
  fileName: string;
  mimeType: string;
  videoSessionId: string;
  recordingType?: string; // 'patient' or 'doctor'
  createdAt: number;
}
const chunkStorage: Map<string, ChunkUpload> = new Map();

// Cleanup stale chunk uploads (older than 1 hour)
const CHUNK_STORAGE_TIMEOUT = 60 * 60 * 1000; // 1 hour in milliseconds
const MAX_CHUNK_SIZE = 10 * 1024 * 1024; // 10MB per chunk

const cleanupStaleChunks = () => {
  const now = Date.now();
  const staleUploadIds: string[] = [];

  for (const [uploadId, upload] of chunkStorage.entries()) {
    if (now - upload.createdAt > CHUNK_STORAGE_TIMEOUT) {
      staleUploadIds.push(uploadId);
    }
  }

  staleUploadIds.forEach(uploadId => {
    chunkStorage.delete(uploadId);
    console.log(`🧹 Cleaned up stale chunk upload: ${uploadId}`);
  });

  return staleUploadIds.length;
};

// Run cleanup every 30 minutes
setInterval(cleanupStaleChunks, 30 * 60 * 1000);

/**
 * Upload a recording chunk during the call
 * This allows streaming uploads so data isn't lost if tab is closed
 * Supports streaming mode where total chunks is unknown (-1)
 */
/**
 * Upload a recording chunk during the call
 * SAVES TO DISK (Reliable) instead of RAM (Volatile)
 */
export const uploadRecordingChunk = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    const { videoSessionId, chunkIndex, uploadId, fileName, mimeType, recordingType } = req.body;

    // Validate file exists
    if (!file) {
      return res.status(400).json(ApiResponse.error('Chunk data is required'));
    }

    // Validate required fields
    if (!videoSessionId || chunkIndex === undefined || !uploadId) {
      return res.status(400).json(ApiResponse.error('videoSessionId, chunkIndex, and uploadId are required'));
    }

    const chunkIdx = parseInt(chunkIndex, 10);

    // Validate chunkIndex is a valid number
    if (isNaN(chunkIdx) || chunkIdx < 0) {
      return res.status(400).json(ApiResponse.error('Invalid chunkIndex: must be a non-negative number'));
    }

    // Initialize tracking for this upload if new
    // We utilize the file system for data, but keep lightweight metadata in memory
    if (!chunkStorage.has(uploadId)) {
      chunkStorage.set(uploadId, {
        chunks: new Map(), // We don't store data here anymore, just tracking
        fileName: fileName || `recording-${videoSessionId}.webm`,
        mimeType: mimeType || 'video/webm',
        videoSessionId,
        recordingType: recordingType,
        createdAt: Date.now(),
      });
      console.log(`📦 New upload started (Disk): ${uploadId}`);
    }

    const upload = chunkStorage.get(uploadId)!; // Safe because we just set it

    // Validate session match
    if (upload.videoSessionId !== videoSessionId) {
      return res.status(400).json(ApiResponse.error('Upload ID mismatch'));
    }

    // Define temp file path
    const tempFilePath = path.join(TEMP_RECORDINGS_DIR, `${uploadId}.webm`);

    // APPEND chunk to file
    await fs.promises.appendFile(tempFilePath, file.buffer);

    // Track that we received this chunk index (logic only)
    upload.chunks.set(chunkIdx, Buffer.alloc(0)); // Placeholder

    console.log(`📦 Written chunk ${chunkIdx} to disk for ${uploadId} (${file.buffer.length} bytes)`);

    return res.status(200).json(ApiResponse.success({
      uploadId,
      chunkIndex: chunkIdx,
      received: upload.chunks.size,
      chunkSize: file.buffer.length,
    }, 'Chunk received'));

  } catch (error: any) {
    console.error('Upload Chunk Error:', error);
    return res.status(500).json(
      ApiResponse.error('Failed to upload chunk: ' + (error.message || 'Internal server error'))
    );
  }
};

/**
 * Finalize a chunked upload - assemble chunks and upload to storage
 */
/**
 * Finalize a chunked upload - Stream from disk to DO Spaces
 */
export const finalizeRecordingUpload = async (req: Request, res: Response) => {
  try {
    const { videoSessionId, uploadId, duration } = req.body;

    if (!videoSessionId || !uploadId) {
      return res.status(400).json(ApiResponse.error('videoSessionId and uploadId are required'));
    }

    // Get metadata
    const upload = chunkStorage.get(uploadId);
    if (!upload) {
      return res.status(404).json(ApiResponse.error('Upload session not found'));
    }

    const tempFilePath = path.join(TEMP_RECORDINGS_DIR, `${uploadId}.webm`);

    // Verify temp file exists
    if (!fs.existsSync(tempFilePath)) {
      return res.status(404).json(ApiResponse.error('Recording file not found on server'));
    }

    const fileStats = fs.statSync(tempFilePath);
    console.log(`🔧 Finalizing upload ${uploadId} from disk (${fileStats.size} bytes)...`);

    // Create a read stream for the file
    const fileStream = fs.createReadStream(tempFilePath);

    // Fake Multer File object to satisfy uploadToSpaces signature, forcing stream usage inside if possible
    // Or we manually upload using PutObjectCommand which supports streams directly

    // NOTE: uploadToSpaces helper expects a buffer basically, or stream. 
    // Let's modify logic to use PutObjectCommand directly with stream for efficiency

    const fileKey = `recordings/${Date.now()}-${upload.fileName}`;
    const bucketParams = {
      Bucket: process.env.DO_SPACES_BUCKET!,
      Key: fileKey,
      Body: fileStream,
      ACL: 'public-read' as const,
      ContentType: upload.mimeType,
      ContentLength: fileStats.size,
    };

    let fileUrl: string;

    try {
      // Use the S3 client directly to support streaming
      // (Assuming spacesClient is an S3Client instance)
      const { PutObjectCommand } = require('@aws-sdk/client-s3');
      await spacesClient.send(new PutObjectCommand(bucketParams));

      fileUrl = `https://${process.env.DO_SPACES_BUCKET}.${process.env.DO_SPACES_REGION}.digitaloceanspaces.com/${fileKey}`;
      console.log(`✅ Recording streamed to Spaces: ${fileUrl}`);
    } catch (uploadError: any) {
      console.error('❌ Failed to stream to Spaces:', uploadError);
      return res.status(500).json(ApiResponse.error('Failed to upload recording to storage'));
    }

    // Create recording record
    const recording = await prisma.recording.create({
      data: {
        videoSessionId,
        fileName: upload.fileName,
        fileUrl,
        fileSize: fileStats.size,
        duration: duration ? Number(duration) : null,
        status: 'Incomplete',
        recordingType: upload.recordingType ? (upload.recordingType === 'patient' ? 'PATIENT' : 'DOCTOR') : null,
      },
    });

    // Clean up
    chunkStorage.delete(uploadId);
    fs.unlinkSync(tempFilePath); // Delete temp file

    return res.status(201).json(ApiResponse.success({
      ...recording,
      sessionId: videoSessionId,
    }, 'Recording finalized successfully'));

  } catch (error: any) {
    console.error('Finalize Recording Error:', error);
    return res.status(500).json(ApiResponse.error('Failed to finalize recording'));
  }
};

// Clean up old chunks periodically (every 10 minutes, delete chunks older than 30 minutes)
setInterval(() => {
  const now = Date.now();
  const MAX_AGE_MS = 30 * 60 * 1000; // 30 minutes
  let cleanedCount = 0;

  for (const [uploadId, upload] of chunkStorage.entries()) {
    if (now - upload.createdAt > MAX_AGE_MS) {
      chunkStorage.delete(uploadId);
      cleanedCount++;
    }
  }

  if (cleanedCount > 0 || chunkStorage.size > 0) {
    console.log(`🧹 Chunk cleanup: removed ${cleanedCount} old uploads, ${chunkStorage.size} remaining`);
  }
}, 10 * 60 * 1000);


export const getRecordingPlaybackUrl = async (req: Request, res: Response) => {
  try {
    const { recordingId } = req.params;

    if (!recordingId) {
      return res
        .status(400)
        .json(ApiResponse.error('recordingId is required'));
    }

    // 🔍 Fetch recording
    const recording = await prisma.recording.findUnique({
      where: { id: recordingId }
    });

    if (!recording) {
      return res
        .status(404)
        .json(ApiResponse.error('Recording not found'));
    }

    if (!recording.fileUrl) {
      return res
        .status(400)
        .json(ApiResponse.error('Recording file URL not found'));
    }

    // ✅ Return direct URL (Simple & Working)
    return res.status(200).json(
      ApiResponse.success(
        { playbackUrl: recording.fileUrl },
        'Playback URL retrieved successfully'
      )
    );
  } catch (error) {
    console.error('[getRecordingPlaybackUrl] Error:', error);
    return res
      .status(500)
      .json(ApiResponse.error('Internal server error'));
  }
};

export const downloadRecording = async (req: Request, res: Response) => {
  try {
    const { recordingId } = req.params;

    if (!recordingId) {
      return res
        .status(400)
        .json(ApiResponse.error('recordingId is required'));
    }

    // 🔍 Fetch recording
    const recording = await prisma.recording.findUnique({
      where: { id: recordingId }
    });

    if (!recording) {
      return res
        .status(404)
        .json(ApiResponse.error('Recording not found'));
    }

    if (!recording.fileUrl) {
      return res
        .status(400)
        .json(ApiResponse.error('Recording file URL not available'));
    }

    // ✅ Return direct URL for download
    return res.status(200).json(
      ApiResponse.success(
        { downloadUrl: recording.fileUrl },
        'Download URL retrieved successfully'
      )
    );
  } catch (error) {
    console.error('[downloadRecording] Error:', error);
    return res
      .status(500)
      .json(ApiResponse.error('Internal server error'));
  }
};


export const getRecordingDetails = async (req: Request, res: Response) => {
  try {
    const { recordingId } = req.params;

    if (!recordingId) {
      return res.status(400).json({ error: 'Recording ID is required' });
    }

    // Fetch recording with all related details
    const recording = await prisma.recording.findUnique({
      where: { id: recordingId },
      include: {
        videoSession: {
          include: {
            member: {
              include: {
                user: true, // Includes full user info
              },
            },
            provider: {
              include: {
                user: true, // Includes full provider info
              },
            },
            consultation: true, // If you have consultation relation
            // add any other videoSession relations if needed
          },
        },
        // Add any other recording relations if required
      },
    });

    if (!recording) {
      return res.status(404).json({ error: 'Recording not found' });
    }

    // Prepare response
    const response = {
      recordingId: recording.id,
      sessionId: recording.videoSession?.id,
      startTime: recording.videoSession?.createdAt,
      endTime: recording.videoSession?.endedAt,
      duration: recording.duration,
      patient: recording.videoSession?.member?.user || null,
      provider: recording.videoSession?.provider?.user || null,
      // mode: recording.mode,
      fileSize: recording.fileSize,
      status: recording.videoSession.consultation.status,
      qcScore: recording.qcScore,
      fileName: recording.fileName,
      fileUrl: recording.fileUrl,
      recordedAt: recording.recordedAt,
      // Add any other metadata you want to include
      // metadata: recording.metadata || null,
    };

    return res.json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};



export const submitQCReview = async (req: Request, res: Response) => {
  const { recordingId } = req.params;
  const { score, comments, reviewedBy } = req.body;

  try {
    // Validate input
    if (!score || !reviewedBy) {
      return res.status(400).json({
        success: false,
        message: "QC score and reviewer ID are required",
      });
    }

    const recording = await prisma.recording.findUnique({
      where: { id: recordingId },
    });

    if (!recording) {
      return res.status(404).json({ error: 'Recording not found' });
    }

    // Update recording with QC info
    const updatedRecording = await prisma.recording.update({
      where: { id: recordingId },
      data: {
        qcScore: score,
        qcComments: comments || "",
        qcReviewedBy: reviewedBy,
        qcReviewedAt: new Date(),
      },
    });

    return res.status(200).json({
      success: true,
      message: "QC review submitted successfully",
      data: updatedRecording,
    });
  } catch (error: any) {
    console.error("QC Review Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to submit QC review",
      error: error.message,
    });
  }
};


export const advancedSearchRecordings = async (req: Request, res: Response) => {
  try {
    const {
      statuses,
      providerRoles,
      dateRange,
      durationRange,
      fileSizeRange,
      page = 1,
      limit = 50,
      sort = "recordedAt",
      order = "desc",
    } = req.body;

    // Build where clause
    const where: any = {};

    // Filter by recording status
    if (statuses?.length) {
      where.status = { in: statuses };
    }

    // Filter by recordedAt date range
    if (dateRange?.from || dateRange?.to) {
      where.recordedAt = {};
      if (dateRange.from) where.recordedAt.gte = new Date(dateRange.from);
      if (dateRange.to) where.recordedAt.lte = new Date(dateRange.to);
    }

    // Filter by duration
    if (durationRange?.min || durationRange?.max) {
      where.duration = {};
      if (durationRange.min) where.duration.gte = durationRange.min;
      if (durationRange.max) where.duration.lte = durationRange.max;
    }

    // Filter by file size
    if (fileSizeRange?.min || fileSizeRange?.max) {
      where.fileSize = {};
      if (fileSizeRange.min) where.fileSize.gte = fileSizeRange.min;
      if (fileSizeRange.max) where.fileSize.lte = fileSizeRange.max;
    }

    // Include related models
    const include = {
      videoSession: {
        include: {
          member: true,
          provider: true,
        },
      },
    };

    // Fetch recordings
    let recordings = await prisma.recording.findMany({
      where,
      include,
      skip: (page - 1) * limit,
      take: Number(limit),
      orderBy: { [sort]: order },
    });

    // Filter by provider role (optional, after fetching)
    if (providerRoles?.length) {
      recordings = recordings.filter((r: any) =>
        providerRoles.includes(r.videoSession.provider.profession)
      );
    }

    return res.json({
      success: true,
      message: "Recordings fetched successfully",
      data: recordings,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: recordings.length,
      },
    });
  } catch (error: any) {
    console.error("Advanced Search Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch recordings",
      error: error.message || error,
    });
  }
};


export const flagRecordingForQA = async (req: Request, res: Response) => {
  try {
    const { recordingId } = req.params;

    // Check if recording exists
    const recording = await prisma.recording.findUnique({
      where: { id: recordingId },
    });

    if (!recording) {
      return res.status(404).json({
        success: false,
        message: "Recording not found",
      });
    }

    // Update status to "FlaggedQA"
    const updatedRecording = await prisma.recording.update({
      where: { id: recordingId },
      data: { status: "FlaggedQA" },
    });

    return res.json({
      success: true,
      message: "Recording flagged for QA successfully",
      recording: updatedRecording,
    });
  } catch (error: any) {
    console.error("Flag Recording Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to flag recording for QA",
      error: error.message || error,
    });
  }
};


export const updateRecordingStatus = async (req: Request, res: Response) => {
  const { recordingId } = req.params;
  const { status } = req.body;


  const recording = await prisma.recording.findUnique({
    where: { id: recordingId },
  });

  if (!recording) {
    return res.status(404).json({ error: 'Recording not found' });
  }

  // Optional: validate status
  const allowedStatuses = ['Complete', 'Incomplete', 'Saved for Review', 'FlaggedQA', 'Corrupted'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed values: ${allowedStatuses.join(', ')}`
    });
  }

  try {
    const updatedRecording = await prisma.recording.update({
      where: { id: recordingId },
      data: { status },
    });

    res.json({
      success: true,
      message: 'Recording status updated successfully',
      data: updatedRecording
    });
  } catch (error: any) {
    console.error('Update Recording Status Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update recording status',
      error: error.message
    });
  }
};


export const getStorageSummary = async (req: Request, res: Response) => {
  try {
    /* -----------------------------
       1️⃣ Try to fetch storage from DO Spaces (optional)
    ------------------------------*/
    let totalStorageFromSpaces = 0;
    let totalFilesFromSpaces = 0;
    const hasDoSpacesConfig = !!(process.env.DO_SPACES_BUCKET && process.env.DO_SPACES_ENDPOINT);

    if (hasDoSpacesConfig) {
      try {
        let continuationToken: string | undefined;
        do {
          const command = new ListObjectsV2Command({
            Bucket: process.env.DO_SPACES_BUCKET!,
            Prefix: 'recordings/',
            ContinuationToken: continuationToken,
          });

          const response = await spacesClient.send(command);

          response.Contents?.forEach(obj => {
            totalFilesFromSpaces++;
            totalStorageFromSpaces += obj.Size || 0;
          });

          continuationToken = response.IsTruncated
            ? response.NextContinuationToken
            : undefined;

        } while (continuationToken);
      } catch (s3Error: any) {
        console.error('[getStorageSummary] S3 Error:', s3Error);
        // For S3 errors, log but continue with DB data
        console.warn('[getStorageSummary] S3 operation failed, continuing with DB data only');
      }
    }

    /* -----------------------------
       2️⃣ DB-based analytics (required)
    ------------------------------*/
    try {
      // Get total recordings count
      const totalRecordings = await prisma.recording.count();

      // Get storage stats from DB
      const storageStats = await prisma.recording.aggregate({
        _sum: {
          fileSize: true,
        },
        _avg: {
          fileSize: true,
          duration: true,
        },
        _max: {
          fileSize: true,
        },
      });

      // Get storage by status with file sizes
      const byStatusRaw = await prisma.recording.groupBy({
        by: ['status'],
        _count: {
          status: true,
        },
        _sum: {
          fileSize: true,
        },
      });

      // Get largest recording
      const largestRecording = await prisma.recording.findFirst({
        orderBy: {
          fileSize: 'desc',
        },
        select: {
          id: true,
          fileName: true,
          fileSize: true,
        },
      });

      // Get recent uploads (last 30 days, grouped by date)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const recentRecordings = await prisma.recording.findMany({
        where: {
          recordedAt: {
            gte: thirtyDaysAgo,
          },
        },
        select: {
          recordedAt: true,
          fileSize: true,
        },
        orderBy: {
          recordedAt: 'desc',
        },
      });

      // Group recent uploads by date
      const recentUploadsMap = new Map<string, { count: number; storageUsed: number }>();
      recentRecordings.forEach(recording => {
        const date = new Date(recording.recordedAt).toISOString().split('T')[0];
        const existing = recentUploadsMap.get(date) || { count: 0, storageUsed: 0 };
        existing.count++;
        existing.storageUsed += recording.fileSize || 0;
        recentUploadsMap.set(date, existing);
      });

      const recentUploads = Array.from(recentUploadsMap.entries())
        .map(([date, data]) => ({
          date,
          count: data.count,
          storageUsed: data.storageUsed,
        }))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 30); // Limit to 30 most recent days

      // Use DO Spaces storage if available, otherwise use DB storage
      const totalStorageUsed = hasDoSpacesConfig && totalStorageFromSpaces > 0
        ? totalStorageFromSpaces
        : (storageStats._sum.fileSize || 0);

      // Transform response to match frontend expectations
      const responseData = {
        totalRecordings,
        totalStorageUsed,
        storageByStatus: byStatusRaw.map((item: any) => ({
          status: item.status,
          count: item._count.status,
          storageUsed: item._sum.fileSize || 0,
        })),
        recentUploads,
        averageFileSize: storageStats._avg.fileSize || 0,
        largestRecording: largestRecording ? {
          id: largestRecording.id,
          fileName: largestRecording.fileName,
          fileSize: largestRecording.fileSize || 0,
        } : null,
      };

      res.json({
        success: true,
        data: responseData,
      });
    } catch (dbError: any) {
      // Check if it's a database connection error
      if (dbError.code === 'P1001') {
        // If we have DO Spaces data, use it as fallback
        if (hasDoSpacesConfig && totalStorageFromSpaces > 0) {
          console.warn('[getStorageSummary] Database unreachable, using DO Spaces data only');
          const responseData = {
            totalRecordings: totalFilesFromSpaces, // Use file count from DO Spaces
            totalStorageUsed: totalStorageFromSpaces,
            storageByStatus: [], // Can't get status breakdown without DB
            recentUploads: [], // Can't get recent uploads without DB
            averageFileSize: totalStorageFromSpaces / totalFilesFromSpaces || 0,
            largestRecording: null, // Can't get largest recording without DB
          };
          return res.json({
            success: true,
            data: responseData,
          });
        }
        return res.status(503).json({
          success: false,
          message: 'Database server is unreachable. Please check your database connection.',
        });
      }

      // Check if it's a table missing error
      if (dbError.code === 'P2021' || dbError.message?.includes('does not exist')) {
        return res.status(500).json({
          success: false,
          message: 'Recordings table does not exist. Please run database migrations: npx prisma migrate deploy',
        });
      }
      // Re-throw other database errors
      throw dbError;
    }
  } catch (error) {
    console.error('[getStorageSummary] Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch storage summary',
    });
  }
};

export const exportRecordingsCSV = async (req: Request, res: Response) => {
  try {
    // Fetch all recordings with necessary details
    let recordings;
    try {
      recordings = await prisma.recording.findMany({
        include: {
          videoSession: {
            include: {
              member: true,    // or patient depending on your schema
              provider: true,
            },
          },
        },
      });
    } catch (dbError: any) {
      // Check if it's a table missing error
      if (dbError.code === 'P2021' || dbError.message?.includes('does not exist')) {
        return res.status(500).json({
          success: false,
          message: 'Recordings table does not exist. Please run database migrations: npx prisma migrate deploy',
          error: 'Table "public.recordings" does not exist',
        });
      }
      // Re-throw other database errors
      throw dbError;
    }

    // Map data for CSV
    const data = recordings.map((rec: any) => ({
      recordingId: rec.id,
      sessionId: rec.videoSessionId,
      startTime: rec.videoSession?.createdAt,
      endTime: rec.videoSession?.endedAt,
      duration: rec.duration,
      patient: rec.videoSession?.member?.userId || 'N/A',
      provider: rec.videoSession?.provider?.userId || 'N/A',
      // mode: rec.mode,
      fileSize: rec.fileSize,
      status: rec.status,
      qcScore: rec.qcScore || 'N/A',
      comments: rec.qcComments || 'N/A'
    }));

    // Convert JSON to CSV
    const parser = new Parser();
    const csv = parser.parse(data);

    // Set headers and send CSV
    res.header('Content-Type', 'text/csv');
    res.attachment('recordings_export.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export CSV Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export recordings',
      error,
    });
  }
};



export const listRecordings = async (req: Request, res: Response) => {
  try {
    const {
      providerId,
      patientId,
      dateFrom,
      dateTo,
      durationMin,
      durationMax,
      fileSizeMin,
      fileSizeMax,
      mode,
      qcStatus,
      page = 1,
      limit = 20,
      sort = 'recordedAt',
      order = 'desc',
    } = req.query;

    // Build filters
    let where: any = {};
    // Handle both 'status' and 'statuses' query parameters
    if (req.query.status) {
      where.status = req.query.status;
    } else if (req.query.statuses) {
      const statusesArray = Array.isArray(req.query.statuses) ? req.query.statuses : [req.query.statuses];
      if (statusesArray.length > 0) {
        where.status = { in: statusesArray };
      }
    }
    if (mode) where.mode = mode;
    if (qcStatus) where.qcScore = qcStatus;
    if (durationMin || durationMax) {
      where.duration = {};
      if (durationMin) where.duration.gte = Number(durationMin);
      if (durationMax) where.duration.lte = Number(durationMax);
    }
    if (fileSizeMin || fileSizeMax) {
      where.fileSize = {};
      if (fileSizeMin) where.fileSize.gte = Number(fileSizeMin);
      if (fileSizeMax) where.fileSize.lte = Number(fileSizeMax);
    }
    if (dateFrom || dateTo) {
      where.recordedAt = {};
      if (dateFrom) where.recordedAt.gte = new Date(dateFrom as string);
      if (dateTo) where.recordedAt.lte = new Date(dateTo as string);
    }

    // Include nested relations
    const include = {
      videoSession: {
        include: {
          member: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
          provider: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
        },
      },
    };

    // Get total count for pagination
    const totalCount = await prisma.recording.count({ where });

    // Fetch recordings with DB-level sorting
    let recordings;
    try {
      recordings = await prisma.recording.findMany({
        where,
        include,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: sort === 'videoSession.startedAt'
          ? { videoSession: { createdAt: order as any } }
          : { [sort as string]: order as any }
      });
    } catch (dbError: any) {
      // Check if it's a table missing error
      if (dbError.code === 'P2021' || dbError.message?.includes('does not exist')) {
        return res.status(500).json({
          success: false,
          message: 'Recordings table does not exist. Please run database migrations: npx prisma migrate deploy',
          error: 'Table "public.recordings" does not exist',
        });
      }
      // Re-throw other database errors
      throw dbError;
    }

    // Apply sorting for nested fields if needed
    if (sort === 'videoSession.startedAt') {
      recordings.sort((a: any, b: any) => {
        const dateA = new Date(a.videoSession?.createdAt).getTime() || 0;
        const dateB = new Date(b.videoSession?.createdAt).getTime() || 0;
        return order === 'asc' ? dateA - dateB : dateB - dateA;
      });
    } else {
      // Default sort by recording field
      recordings.sort((a: any, b: any) => {
        const valA = a[sort as keyof typeof a] || 0;
        const valB = b[sort as keyof typeof b] || 0;
        if (typeof valA === 'number' && typeof valB === 'number') {
          return order === 'asc' ? valA - valB : valB - valA;
        }
        if (valA instanceof Date && valB instanceof Date) {
          return order === 'asc'
            ? valA.getTime() - valB.getTime()
            : valB.getTime() - valA.getTime();
        }
        return 0;
      });
    }

    const currentPage = Number(page);
    const pageLimit = Number(limit);
    const totalPages = Math.ceil(totalCount / pageLimit);
    const hasNextPage = currentPage < totalPages;
    const hasPrevPage = currentPage > 1;

    // Prepare response data in the format expected by frontend
    const responseData = recordings.map((rec: any) => ({
      id: rec.id,
      videoSessionId: rec.videoSessionId,
      fileName: rec.fileName,
      fileSize: rec.fileSize || 0,
      fileUrl: rec.fileUrl,
      duration: rec.duration || 0,
      status: rec.status,
      providerId: rec.videoSession?.provider?.id,
      providerName: rec.videoSession?.provider?.user
        ? `${rec.videoSession.provider.user.firstName} ${rec.videoSession.provider.user.lastName}`
        : undefined,
      providerRole: rec.videoSession?.provider?.profession,
      patientId: rec.videoSession?.member?.id,
      patientName: rec.videoSession?.member?.user
        ? `${rec.videoSession.member.user.firstName} ${rec.videoSession.member.user.lastName}`
        : undefined,
      uploadedAt: rec.recordedAt.toISOString(),
      createdAt: rec.recordedAt.toISOString(),
      updatedAt: rec.recordedAt.toISOString(),
      flaggedForQA: rec.status === 'FlaggedQA',
      qcReview: rec.qcReviewedBy ? {
        recordingId: rec.id,
        score: rec.qcScore || 0,
        comments: rec.qcComments || '',
        reviewedBy: rec.qcReviewedBy,
        reviewedAt: rec.qcReviewedAt?.toISOString() || new Date().toISOString(),
      } : undefined,
    }));

    return res.json({
      data: responseData,
      meta: {
        total: totalCount,
        page: currentPage,
        limit: pageLimit,
        totalPages,
        hasNextPage,
        hasPrevPage,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

