import { S3Client } from '@aws-sdk/client-s3';

/**
 * Extract region from DigitalOcean Spaces endpoint URL
 * Format: https://{region}.digitaloceanspaces.com
 */
function extractRegionFromEndpoint(endpoint?: string): string | undefined {
  if (!endpoint) return undefined;
  
  // Match pattern: https://{region}.digitaloceanspaces.com
  const match = endpoint.match(/https?:\/\/([^.]+)\.digitaloceanspaces\.com/);
  return match ? match[1] : undefined;
}

/**
 * Get the region for DigitalOcean Spaces
 * Priority: DO_SPACES_REGION env var > extracted from endpoint > default 'sfo3'
 */
function getRegion(): string {
  // First, try the explicit environment variable
  if (process.env.DO_SPACES_REGION) {
    return process.env.DO_SPACES_REGION;
  }
  
  // Second, try to extract from endpoint
  const extractedRegion = extractRegionFromEndpoint(process.env.DO_SPACES_ENDPOINT);
  if (extractedRegion) {
    return extractedRegion;
  }
  
  // Default fallback based on existing middleware pattern
  return 'sfo3';
}

// Validate required environment variables
const requiredEnvVars = {
  DO_SPACES_KEY: process.env.DO_SPACES_KEY,
  DO_SPACES_SECRET: process.env.DO_SPACES_SECRET,
  DO_SPACES_BUCKET: process.env.DO_SPACES_BUCKET,
  DO_SPACES_ENDPOINT: process.env.DO_SPACES_ENDPOINT,
};

const missingVars = Object.entries(requiredEnvVars)
  .filter(([_, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0 && process.env.NODE_ENV !== 'test') {
  console.warn(
    `[spaces.ts] Warning: Missing DigitalOcean Spaces environment variables: ${missingVars.join(', ')}. ` +
    `S3 operations may fail.`
  );
}

export const spacesClient = new S3Client({
  region: getRegion(),
  endpoint: process.env.DO_SPACES_ENDPOINT,
  credentials: {
    accessKeyId: process.env.DO_SPACES_KEY!,
    secretAccessKey: process.env.DO_SPACES_SECRET!,
  },
});
