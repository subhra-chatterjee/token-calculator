# ---------- Build stage ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first so this layer is cached until package files change
COPY package.json package-lock.json ./
RUN npm ci

# Copy the source and build (production configuration -> Cloud Run API URL)
COPY . .
RUN npm run build

# ---------- Runtime stage ----------
FROM node:22-alpine AS final
WORKDIR /app
ENV NODE_ENV=production

# Cloud Run sends traffic to $PORT (8080 by default); server.ts reads it
ENV PORT=8080
EXPOSE 8080

# The SSR build is self-contained: only the dist folder is needed
COPY --from=build /app/dist/token-calculator ./dist/token-calculator

# Run as the built-in non-root user
USER node

CMD ["node", "dist/token-calculator/server/server.mjs"]
