# sosmed-management — SRC Social Media Management
# Standalone Bun fullstack app (React SPA + bun:sqlite via Bun.serve)
# Build context: this directory.

# ─── Stage 1: production dependencies ─────────────────────────────────────────
FROM oven/bun:1.3.8-alpine AS deps

WORKDIR /build

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

# ─── Stage 2: runtime image ───────────────────────────────────────────────────
FROM oven/bun:1.3.8-alpine AS runtime

RUN apk add --no-cache wget

WORKDIR /app

COPY --from=deps /build/node_modules ./node_modules
COPY package.json bun.lock tsconfig.json bunfig.toml ./
COPY src ./src
COPY server ./server

# SQLite DB lives here; mount as a volume to persist across container restarts
RUN mkdir -p /app/data && chown -R bun:bun /app
USER bun

ENV NODE_ENV=production
ENV PORT=3000
ENV SOSMED_DB_PATH=/app/data/sosmed.db

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/accounts || exit 1

CMD ["bun", "server/index.ts"]
