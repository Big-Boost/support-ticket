import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { prisma } from './config/prisma.js';
import { createHealthRepository } from './repositories/health.repository.js';

const app = createApp({ healthRepository: createHealthRepository(prisma), logger });

app.listen(env.PORT, (error) => {
  if (error) {
    logger.fatal({ err: error }, 'Failed to start server');
    process.exit(1);
  }
  logger.info(`API listening on http://localhost:${env.PORT}`);
});
