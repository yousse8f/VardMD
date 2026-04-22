import express from 'express';
import { uploadSingleDigitalOceanSpace, uploadRecordingChunk } from '../middlewares/upload.middleware';
import * as superAdminController from '../controllers/superAdmin.controller';

const router = express.Router();

// Full recording upload (for small recordings or final upload)
router.post(
  '/upload-recording',
  uploadSingleDigitalOceanSpace('recording'),
  superAdminController.uploadRecording
);

// Chunked upload endpoints for streaming recordings during calls
router.post(
  '/recordings/chunk',
  uploadRecordingChunk('chunk'),
  superAdminController.uploadRecordingChunk
);

router.post(
  '/recordings/finalize',
  superAdminController.finalizeRecordingUpload
);

router.get(
  '/recordings/:recordingId/playback-url',
  superAdminController.getRecordingPlaybackUrl
);

router.get(
  '/recordings/:recordingId/download',
  superAdminController.downloadRecording
);

router.get(
  '/recordings',
  superAdminController.listRecordings
);

router.get(
  '/recordings/:recordingId',
  superAdminController.getRecordingDetails
)

router.post(
  '/recordings/advanced-search',
  superAdminController.advancedSearchRecordings
)

router.post(
  '/recordings/:recordingId/qc',
  superAdminController.submitQCReview
)

router.post(
  '/recordings/:recordingId/flag',
  superAdminController.flagRecordingForQA
)


router.patch(
  '/recordings/:recordingId/status',
  superAdminController.updateRecordingStatus
);

router.get(
  '/storage/recordings/summary',
  superAdminController.getStorageSummary
);

router.get(
  '/recordings/export/csv',
  superAdminController.exportRecordingsCSV
);



export default router;