import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { createApp } from './app';
import { setupSocketHandlers } from './socket/todoHandlers';
import { prisma } from './config/database';

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = createApp();
const httpServer = createServer(app);

// Socket.io setup
const io = new Server(httpServer, {
  cors: {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:8081'],
    credentials: true,
  },
});

// Make io accessible in routes
app.set('io', io);

// Setup socket handlers
setupSocketHandlers(io);

// Start server
httpServer.listen(PORT, async () => {
  try {
    await prisma.$connect();
    console.log(`✅ Database connected`);
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`🔌 Socket.io ready for connections`);
  } catch (error) {
    console.error('❌ Failed to connect to database:', error);
    process.exit(1);
  }
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, closing server...');
  await prisma.$disconnect();
  httpServer.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
