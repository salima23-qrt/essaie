# Stage 1: Build Angular app
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and build config
COPY package*.json ./
COPY angular.json tsconfig.json tsconfig.app.json tsconfig.spec.json ./

# Copy source code
COPY src ./src
COPY public ./public

# Install dependencies
RUN npm install

# Build production
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built app from builder
COPY --from=builder /app/dist/bookfront/browser /usr/share/nginx/html

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
