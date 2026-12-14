# Build context is the repository root (npm workspaces share one lockfile).
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
RUN npm ci --workspace backend
COPY backend/prisma backend/prisma
COPY backend/prisma.config.js backend/
# generate does not connect to the database; the URL only has to be well formed.
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npm run db:generate -w backend

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules node_modules
COPY backend/package.json backend/
COPY backend/src backend/src
WORKDIR /app/backend
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
