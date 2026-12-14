export function createHealthRepository(prisma) {
  return {
    async ping() {
      await prisma.$queryRaw`SELECT 1`;
    },
  };
}
