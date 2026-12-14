export function createHealthController({ healthService }) {
  return {
    async getHealth(_req, res) {
      const health = await healthService.check();
      res.status(health.status === 'ok' ? 200 : 503).json(health);
    },
  };
}
