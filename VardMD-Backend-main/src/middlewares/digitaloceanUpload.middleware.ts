import { Request, Response, NextFunction } from 'express';
// @ts-ignore - aws-sdk types not available, but this file is not actively used
import AWS from 'aws-sdk';
import multer from 'multer';
import { randomUUID } from 'crypto';

// Configure AWS SDK for DigitalOcean Spaces
const spacesEndpoint = new AWS.Endpoint('https://sfo3.digitaloceanspaces.com');
const s3 = new AWS.S3({
  endpoint: spacesEndpoint,
  accessKeyId: 'allbuckets-1763633174426',
  secretAccessKey: 'DO00D3WTWMUH799VGBPT',
  region: 'sfo3',
  signatureVersion: 'v4',
});

// Multer memory storage for file upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

export const uploadToSpaces = [
  upload.single('file'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('uploadToSpaces middleware: req.file =', req.file);
      console.log('uploadToSpaces middleware: req.body =', req.body);
      if (!req.file) {
        console.error('No file found in request');
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const file = req.file;
      const fileExtension = file.originalname.split('.').pop();
      const key = `recordings/${randomUUID()}.${fileExtension}`;

      const params = {
        Bucket: 'main-vardmd-storage',
        Key: key,
        Body: file.buffer,
        ACL: 'public-read',
        ContentType: file.mimetype,
      };

      const uploadResult = await s3.upload(params).promise();

      console.log('File uploaded to DigitalOcean Spaces:', uploadResult.Location);

      // Attach the file URL to the request for the controller to use
      (req as any).spacesFileUrl = uploadResult.Location;

      next();
    } catch (error) {
      console.error('Error uploading file to DigitalOcean Spaces:', error);
      return res.status(500).json({ error: 'Failed to upload file' });
    }
  }
];