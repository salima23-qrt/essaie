# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and build config
COPY package*.json ./
COPY tsconfig.json tsconfig.build.json nest-cli.json ./

# Copy source code
COPY apps ./apps

# Install dependencies
RUN npm install

# Build application
RUN npm run build -- bookstore-api-gateway

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm install --omit=dev

# Copy built application from builder
COPY --from=builder /app/dist/apps/bookstore-api-gateway ./dist

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

# Start API Gateway
CMD ["node", "dist/main.js"]
