import http from 'node:http';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { scheduleRetention } from './services/retention.service.js';
import { createSocketServer } from './sockets/index.js';
import { logger } from './utils/logger.js';

async function main() {
  await connectDatabase(config.mongoUri);
  const app = createApp();
  const server = http.createServer(app);
  const io = createSocketServer(server);

  server.listen(config.port, config.host, () => logger.info({ port: config.port, env: config.env }, 'API listening'));
  // Enforce the enquiry retention period from the privacy notice (RETENTION_DAYS).
  scheduleRetention();

  const shutdown = async (signal) => {
    logger.info({ signal }, 'Shutting down');
    io.close();
    server.close();
    await disconnectDatabase().catch(() => {});
    process.exit(0);
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

main().catch((err) => {
  logger.fatal({ err: { message: err.message } }, 'Failed to start');
  process.exit(1);
});
