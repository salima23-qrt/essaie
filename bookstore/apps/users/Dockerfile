# Stage 1: Builder
FROM node:20-alpine AS builder

WORKDIR /app

# Copy all package files and config
COPY package*.json ./
COPY tsconfig.json tsconfig.build.json nest-cli.json ./

# Copy source code
COPY apps ./apps

# Install all dependencies (including dev)
RUN npm install

# Build the application
RUN npm run build -- users

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm install --omit=dev

# Copy built application from builder
COPY --from=builder /app/dist/apps/users ./dist

# Expose port
EXPOSE 3002

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3002', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

# Start users microservice
CMD ["node", "dist/main.js"]
