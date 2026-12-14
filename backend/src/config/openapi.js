export const openapiDocument = {
  openapi: '3.1.0',
  info: { title: 'Support Ticket API', version: '0.1.0' },
  paths: {
    '/api/health': {
      get: {
        summary: 'Service and database health',
        responses: {
          200: { description: 'API and database are reachable' },
          503: { description: 'Database is unreachable' },
        },
      },
    },
  },
};
