import { PutObjectCommand } from '@aws-sdk/client-s3';
import { spacesClient } from './spaces';

export const uploadToSpaces = async (
  file: Express.Multer.File,
  folder = 'recordings'
) => {
  const fileKey = `${folder}/${Date.now()}-${file.originalname}`;

  const command = new PutObjectCommand({
    Bucket: process.env.DO_SPACES_BUCKET!,
    Key: fileKey,
    Body: file.buffer,
    ACL: 'public-read',
    ContentType: file.mimetype,
  });

  await spacesClient.send(command);

  return `https://${process.env.DO_SPACES_BUCKET}.${process.env.DO_SPACES_REGION}.digitaloceanspaces.com/${fileKey}`;
};
