import { Request } from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary";
import { ApiResponse } from "../utils/ApiResponse";

// Use memory storage (no temp files)
const storage = multer.memoryStorage();

// Only allow image files
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("audio/") ||
    file.mimetype.startsWith("video/")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only image, audio, or video files are allowed"));
  }
};

// Multer config (5MB limit)
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Cloudinary upload helper
export const uploadToCloudinary = (
  buffer: Buffer,
  folder: string,
  fileName: string
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `telemedicine/${folder}`,
        public_id: fileName,
        transformation: [
          { width: 500, height: 500, crop: "limit" },
          { quality: "auto" },
          { fetch_format: "auto" },
        ],
      },
      (error: any, result: any) => {
        if (error) reject(error);
        else resolve(result!.secure_url);
      }
    );

    uploadStream.end(buffer);
  });
};

// Middleware for single-file upload
export const uploadSingle = (fieldName: string) => {
  return async (req: Request, res: any, next: any) => {
    const multerSingle = upload.single(fieldName);

    multerSingle(req, res, async (err: any) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === "LIMIT_FILE_SIZE") {
            return res
              .status(400)
              .json(ApiResponse.error("File size too large. Maximum size is 5MB"));
          }
          return res.status(400).json(ApiResponse.error(`Upload error: ${err.message}`));
        }
        return res.status(400).json(ApiResponse.error(err.message));
      }

      if (req.file) {
        try {
          const fileName = `${Date.now()}-${req.file.originalname}`;
          const cloudinaryUrl = await uploadToCloudinary(req.file.buffer, fieldName, fileName);

          // Attach Cloudinary URL to request
          (req as any).cloudinaryUrl = cloudinaryUrl;
          next();
        } catch (error: any) {
          return res
            .status(500)
            .json(ApiResponse.error("Failed to upload to Cloudinary", error.message));
        }
      } else {
        next(); // no file, continue
      }
    });
  };
};

// Multer config for DigitalOcean Spaces (larger files - 500MB limit for recordings)
const recordingStorage = multer.memoryStorage();
const recordingUpload = multer({
  storage: recordingStorage,
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    // Allow audio and video files for recordings
    // Also allow application/octet-stream since browsers sometimes set this for blobs
    const allowedMimeTypes = [
      'audio/',
      'video/',
      'application/octet-stream', // Generic binary - browsers often use this for blobs
      'application/x-webm',
    ];

    // Check file extension for webm, mp4, ogg, etc.
    const allowedExtensions = ['.webm', '.mp4', '.ogg', '.wav', '.mp3', '.m4a', '.mkv'];
    const hasAllowedExtension = allowedExtensions.some(ext =>
      file.originalname.toLowerCase().endsWith(ext)
    );

    const hasMimeMatch = allowedMimeTypes.some(type =>
      file.mimetype.startsWith(type)
    );

    console.log(`📁 Upload file check: name=${file.originalname}, mime=${file.mimetype}, allowed=${hasMimeMatch || hasAllowedExtension}`);

    if (hasMimeMatch || hasAllowedExtension) {
      cb(null, true);
    } else {
      cb(new Error(`File type not allowed: ${file.mimetype}. Only audio/video files allowed.`));
    }
  },
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB limit for recordings
});

export const uploadSingleDigitalOceanSpace = (fieldName: string) =>
  recordingUpload.single(fieldName);

// Chunked upload config for streaming recordings
const chunkUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB per chunk (supports 30-second chunks)
});

/**
 * Wrapper for chunk upload middleware with proper error handling
 * Handles multer errors and returns user-friendly error messages
 */
export const uploadRecordingChunk = (fieldName: string) => {
  const multerMiddleware = chunkUpload.single(fieldName);

  return (req: Request, res: any, next: any) => {
    multerMiddleware(req, res, (err: any) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json(
              ApiResponse.error('Chunk size too large. Maximum size is 50MB per chunk')
            );
          }
          if (err.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json(
              ApiResponse.error(`Unexpected file field. Expected field name: ${fieldName}`)
            );
          }
          return res.status(400).json(
            ApiResponse.error(`Upload error: ${err.message}`)
          );
        }

        // Handle non-multer errors (e.g., from fileFilter)
        if (err.message) {
          return res.status(400).json(ApiResponse.error(err.message));
        }

        return res.status(500).json(
          ApiResponse.error('Failed to process file upload')
        );
      }

      // No error, continue to next middleware
      next();
    });
  };
};