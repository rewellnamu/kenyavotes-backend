import 'dotenv/config';
import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { connectDB } from './config/db.js';
import { notFound, errorHandler } from './middleware/error.js';

// Routes
import authRoutes from './routes/authRoutes.js';
import billRoutes from './routes/billRoutes.js';
import voteRoutes from './routes/voteRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: (process.env.CLIENT_ORIGIN?.split(',') || '*'), methods: ['GET','POST','PUT','DELETE'] }
});

// Attach io to requests for controllers to emit events
app.use((req, _res, next) => { req.io = io; next(); });

// Security & utils
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_ORIGIN?.split(',') || '*') }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Rate limit auth endpoints
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/auth', authLimiter);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/votes', voteRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (_req, res) => res.json({ status: 'KenyaVotes API running' }));

// 404 + error handler
app.use(notFound);
app.use(errorHandler);

// Socket.io events
io.on('connection', (socket) => {
  socket.on('join_bill', (billId) => socket.join(`bill:${billId}`));
  socket.on('leave_bill', (billId) => socket.leave(`bill:${billId}`));
});

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  server.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
})();
