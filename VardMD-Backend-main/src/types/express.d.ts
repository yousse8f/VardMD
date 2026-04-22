import { User } from '@prisma/client';
import { Server } from 'socket.io';
import { PrismaClient } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      tenantId?: string;
      io?: Server;
      prisma?: PrismaClient;
    }
  }
}