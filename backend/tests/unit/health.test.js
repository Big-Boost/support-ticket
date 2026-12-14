import { jest } from '@jest/globals';
import pino from 'pino';
import request from 'supertest';
import { createApp } from '../../src/app.js';

const logger = pino({ level: 'silent' });

describe('GET /api/health', () => {
  it('returns 200 when the database responds', async () => {
    const healthRepository = { ping: jest.fn().mockResolvedValue() };

    const response = await request(createApp({ healthRepository, logger })).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok', database: 'up' });
  });

  it('returns 503 without leaking error details when the database fails', async () => {
    const healthRepository = { ping: jest.fn().mockRejectedValue(new Error('secret detail')) };

    const response = await request(createApp({ healthRepository, logger })).get('/api/health');

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ status: 'degraded', database: 'down' });
  });
});
