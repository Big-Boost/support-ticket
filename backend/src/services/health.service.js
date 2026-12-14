export function createHealthService({ healthRepository, logger }) {
  return {
    async check() {
      try {
        await healthRepository.ping();
        return { status: 'ok', database: 'up' };
      } catch (error) {
        logger.error({ err: error }, 'Database health check failed');
        return { status: 'degraded', database: 'down' };
      }
    },
  };
}
