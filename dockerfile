# --- STAGE 1: Build ---
FROM node:22 AS builder

WORKDIR /usr/src/app

# Install pnpm
RUN npm install -g pnpm

# Copy dependency files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code and build
COPY . .
RUN pnpm run build

# --- STAGE 2: Run ---
FROM node:22-slim AS runner

WORKDIR /usr/src/app

# Copy pnpm for the runtime if needed, or just use node
RUN npm install -g pnpm

# Copy only the necessary files from builder
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json
COPY --from=builder /usr/src/app/docker_start.sh ./

RUN chmod +x docker_start.sh

# This environment variable tells Node to support source maps globally
ENV NODE_OPTIONS="--enable-source-maps"

EXPOSE 3000

ENTRYPOINT ["./docker_start.sh"]