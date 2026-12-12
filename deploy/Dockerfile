# Production image for the backend (see deploy/docker-compose.yml).
FROM oven/bun:1.3.14 AS bun

FROM node:22-bookworm-slim

# Prisma needs OpenSSL; CA certificates are for TLS to Supabase, GitHub and OpenRouter.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
RUN ln -s /usr/local/bin/bun /usr/local/bin/bunx

WORKDIR /app

COPY . .

RUN bun install --frozen-lockfile && bunx turbo run build --filter=backend

ENV NODE_ENV=production
USER node
