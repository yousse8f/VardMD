 // src/ts/app.ts
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application } from 'express';
import helmet from 'helmet';
import http from 'http';
import morgan from 'morgan';
import { Server } from 'socket.io';
import prisma from './config/database';
import './jobs/consultationStatusUpdater';
import { setupSocket } from './socket/index';

import { config } from './config/env';
import { errorHandler } from './middlewares/errorHandler.middleware';
import { apiLimiter } from './middlewares/rateLimiter.middleware';

import authRoutes from './routes/auth.routes';
import careProviderRoutes from './routes/care-provider.routes';
import chatRoutes from './routes/chat.routes';
import consultationRoutes from './routes/consultation-routes';
import contactRoutes from './routes/contact.routes';
import healthcareProviderRoutes from './routes/healthcareProviderPortal.routes';
import notificationRoutes from './routes/notificationRoutes';
import patientRoutes from './routes/patient.routes';
import providerAvailabilityRoutes from './routes/provider-availability.routes';
import superAdminRoutes from './routes/superAdmin.routes';
import videoSessionRoutes from './routes/videoSession.routes';
import webrtcRoutes from './routes/webrtc.routes';

const app: Application = express();

// Trust proxy - needed for rate limiting and getting real IP behind proxies/load balancers
app.set('trust proxy', true);

// CREATE HTTP SERVER
const server = http.createServer(app);

// SETUP SOCKET.IO
const socketOrigins = [
  config.frontend.url,
  'https://vardmd.com',
  'https://www.vardmd.com',
  ...(config.nodeEnv === 'development' ? ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'] : [])
];

const io = new Server(server, {
  cors: {
    origin: config.nodeEnv === 'development' ? true : socketOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  },
  transports: ['websocket', 'polling'],
  allowEIO3: true
});

// SETUP SOCKET LOGIC
setupSocket(io);

// ATTACH io & prisma TO EVERY REQUEST
app.use((req: any, res, next) => {
  req.io = io;
  req.prisma = prisma;
  next();
});

// ===== MIDDLEWARES =====

// CORS - MUST BE FIRST (before helmet)
const allowedOrigins = [
  config.frontend.url,
  'https://vardmd.com',
  'https://www.vardmd.com',
  ...(config.nodeEnv === 'development' ? ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'] : [])
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      // In development, log but allow; in production, reject
      if (config.nodeEnv === 'development') {
        console.warn(`CORS: Allowing origin ${origin} in development mode`);
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  exposedHeaders: ["Content-Range", "X-Content-Range"],
}));

app.use(helmet());

// Skip body parsing for multipart/form-data requests (multer handles these)
// This prevents "entity too large" errors when body parser tries to parse multipart data
app.use((req, res, next) => {
  const contentType = req.headers['content-type'] || '';
  if (contentType.includes('multipart/form-data')) {
    // Skip body parsing for multipart requests - multer will handle it
    return next();
  }
  // For non-multipart requests, use body parsers
  express.json({ limit: '10mb' })(req, res, next);
});

app.use((req, res, next) => {
  const contentType = req.headers['content-type'] || '';
  if (contentType.includes('multipart/form-data')) {
    // Skip urlencoded parsing for multipart requests
    return next();
  }
  // For non-multipart requests, use urlencoded parser
  express.urlencoded({ extended: true, limit: '10mb' })(req, res, next);
});

app.use(cookieParser());

if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

app.use('/api', apiLimiter);

// HEALTH CHECK
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    port: config.port || 5001,
  });
});

const API_PREFIX = `/api/${config.apiVersion}`;

// ROUTES
app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/patients`, patientRoutes);
app.use(`${API_PREFIX}/contact`, contactRoutes);
app.use(`${API_PREFIX}/healthcare-provider`, healthcareProviderRoutes);
app.use(`${API_PREFIX}/providers`, careProviderRoutes);
app.use(`${API_PREFIX}/provider-availability`, providerAvailabilityRoutes);
app.use(`${API_PREFIX}/consultation`, consultationRoutes);
app.use(`${API_PREFIX}/chat`, chatRoutes);
app.use(`${API_PREFIX}/webrtc`, webrtcRoutes);
app.use(`${API_PREFIX}/notifications`, notificationRoutes);
// Explicit preflight OPTIONS handler for super-admin uploads (CORS fix for chunk uploads)
app.options(`${API_PREFIX}/super-admin/*`, cors());
app.use(`${API_PREFIX}/super-admin`, superAdminRoutes);
app.use(`${API_PREFIX}/video-sessions`, videoSessionRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error Handler (must be last)
app.use(errorHandler);

// EXPORT BOTH
export { app, server };
