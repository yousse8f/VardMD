// src/server.ts
import { server } from './app';
import { connectDatabase } from './config/database';
// import { configureCloudinary } from './config/cloudinary';
import cloudinary, { configureCloudinary } from './config/cloudinary';
import { config } from './config/env';
import { logger } from './utils/logger';
import fs from 'fs';
import path from 'path';

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const startServer = async () => {
  try {
    // 1. Connect DB
    await connectDatabase();
    logger.info('PostgreSQL Connected Successfully');

    // 2. Check DigitalOcean Spaces configuration
    const hasDoSpacesBucket = !!process.env.DO_SPACES_BUCKET;
    const hasDoSpacesEndpoint = !!process.env.DO_SPACES_ENDPOINT;
    const hasDoSpacesRegion = !!process.env.DO_SPACES_REGION;
    
    if (!hasDoSpacesBucket || !hasDoSpacesEndpoint) {
      logger.warn('⚠️  DigitalOcean Spaces is not configured');
      logger.warn('   Missing environment variables:');
      if (!hasDoSpacesBucket) logger.warn('   - DO_SPACES_BUCKET');
      if (!hasDoSpacesEndpoint) logger.warn('   - DO_SPACES_ENDPOINT');
      logger.warn('   Storage summary will use database data only');
      logger.warn('   File uploads may not work properly without DO Spaces configuration');
    } else if (!hasDoSpacesRegion) {
      logger.warn('⚠️  DigitalOcean Spaces region not configured');
      logger.warn('   Missing: DO_SPACES_REGION');
      logger.warn('   Ensure DO_SPACES_ENDPOINT includes the region');
    } else {
      logger.info('DigitalOcean Spaces configured successfully');
    }

    // 3. Cloudinary
    configureCloudinary();
    logger.info('Cloudinary configured successfully');

    // 4. Start HTTP + WebSocket Server
    const PORT = config.port || 5001;

    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Environment: ${config.nodeEnv}`);
      logger.info(`API Base URL: http://localhost:${PORT}/api/${config.apiVersion}`);
      logger.info(`WebSocket URL: ws://localhost:${PORT}`);
    });

    // Optional: Graceful shutdown
    process.on('SIGTERM', () => {
      logger.info('SIGTERM received. Shutting down gracefully...');
      server.close(() => {
        logger.info('Server closed.');
        process.exit(0);
      });
    });

  } catch (error: any) {
    logger.error('Failed to start server:', {
      message: error.message,
      stack: error.stack,
    });
    process.exit(1);
  }
};

startServer();