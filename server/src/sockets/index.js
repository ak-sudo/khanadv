import { Server } from 'socket.io';
import { config } from '../config/env.js';
import { attachIo, sessionRoom, STAFF_ROOM } from '../services/notifier.js';
import { resolveSession } from '../services/session.service.js';
import { readSessionToken } from '../utils/cookies.js';
import { logger } from '../utils/logger.js';

const RECHECK_MS = 5 * 60_000;

/**
 * Socket.IO server for real-time admin notifications.
 * Every connection is authenticated with the same HTTP-only session cookie as the API,
 * and re-validated periodically so revoked or expired sessions are dropped.
 * Clients cannot emit anything: the server only pushes to the authorised staff room.
 * @param {import('node:http').Server} httpServer
 */
export function createSocketServer(httpServer) {
  const io = new Server(httpServer, {
    path: '/socket.io',
    serveClient: false,
    cors: { origin: config.origins, credentials: true },
    // Browsers do not apply CORS to WebSockets, so check Origin explicitly.
    allowRequest: (req, cb) => {
      const origin = req.headers.origin;
      const host = req.headers.host;
      const sameOrigin = origin && host && (origin === `http://${host}` || origin === `https://${host}`);
      cb(null, !origin || sameOrigin || config.origins.includes(origin));
    },
    maxHttpBufferSize: 1e4,
  });

  io.use(async (socket, next) => {
    try {
      const token = readSessionToken(socket.request.headers.cookie);
      const resolved = token ? await resolveSession(token) : null;
      if (!resolved || !['admin', 'staff'].includes(resolved.admin.role)) return next(new Error('unauthorized'));
      socket.data.token = token;
      socket.data.sessionId = resolved.session._id.toString();
      socket.data.adminId = resolved.admin._id.toString();
      next();
    } catch (err) {
      logger.error({ err: { message: err.message } }, 'Socket authentication failed');
      next(new Error('unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(STAFF_ROOM);
    socket.join(sessionRoom(socket.data.sessionId));

    const timer = setInterval(async () => {
      const still = await resolveSession(socket.data.token).catch(() => null);
      if (!still) socket.disconnect(true);
    }, RECHECK_MS);
    timer.unref();

    // No client-to-server events are accepted.
    socket.onAny(() => socket.disconnect(true));
    socket.on('disconnect', () => clearInterval(timer));
  });

  attachIo(io);
  return io;
}
