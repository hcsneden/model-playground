# ─── Stage 1: deps ────────────────────────────────────────────────────────────
# Install production + dev dependencies separately so we can copy only what's
# needed into the final image.
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# ─── Stage 2: builder ─────────────────────────────────────────────────────────
# Build the Next.js app. The standalone output mode (set in next.config.mjs)
# copies only the required files into .next/standalone — no node_modules needed
# at runtime.
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build arg lets CI inject the key at build time without baking it into the image
ARG ANTHROPIC_API_KEY
ENV ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN npm run build

# ─── Stage 3: runner ──────────────────────────────────────────────────────────
# Minimal production image — only the standalone output and public assets.
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Port is configurable via environment variable; defaults to 3000
ENV PORT=3000

# Don't run as root
RUN addgroup --system --gid 1001 nodejs && \
    adduser  --system --uid 1001 nextjs

# Copy standalone build output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE $PORT

# ANTHROPIC_API_KEY is injected at runtime via EC2 environment / docker run -e
# Never bake secrets into the image
CMD ["node", "server.js"]
