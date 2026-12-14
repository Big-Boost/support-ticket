import express from 'express';
import { pinoHttp } from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { openapiDocument } from './config/openapi.js';
import { createHealthController } from './controllers/health.controller.js';
import { createHealthRouter } from './routes/health.routes.js';
import { createHealthService } from './services/health.service.js';

// Dependencies are passed in so tests can replace the database without module mocking.
export function createApp({ healthRepository, logger }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(pinoHttp({ logger }));
  app.use(express.json({ limit: '100kb' }));

  const healthService = createHealthService({ healthRepository, logger });
  const healthController = createHealthController({ healthService });

  app.use('/api/health', createHealthRouter({ healthController }));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

  return app;
}
