import { v2 as cloudinary } from 'cloudinary';
import { config } from './env';
import { logger } from '../utils/logger';

export const configureCloudinary = () => {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret
  });

  logger.info('✅ Cloudinary configured successfully');
};

// export default { cloudinary };
export default cloudinary ;
