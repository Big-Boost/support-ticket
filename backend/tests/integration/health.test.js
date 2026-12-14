// Needs the database: run `npm run db:up` first.
import pino from 'pino';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { prisma } from '../../src/config/prisma.js';
import { createHealthRepository } from '../../src/repositories/health.repository.js';

afterAll(() => prisma.$disconnect());

it('reports a real database connection', async () => {
  const app = createApp({
    healthRepository: createHealthRepository(prisma),
    logger: pino({ level: 'silent' }),
  });

  const response = await request(app).get('/api/health');

  expect(response.status).toBe(200);
  expect(response.body.database).toBe('up');
});
