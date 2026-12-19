ARG NODE_VERSION=20

FROM node:${NODE_VERSION}-slim AS deps
WORKDIR /app

COPY package*.json ./
RUN npm ci

FROM node:${NODE_VERSION}-slim AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

FROM node:${NODE_VERSION}-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

RUN apt-get update && apt-get install -y curl ca-certificates && rm -rf /var/lib/apt/lists/*
RUN curl -L https://github.com/benbjohnson/litestream/releases/download/v0.3.13/litestream-v0.3.13-linux-amd64.tar.gz \
    | tar -xz && mv litestream-v0.3.13-linux-amd64/litestream /usr/local/bin/litestream && rm -rf litestream-v0.3.13-linux-amd64

COPY --from=builder /app .
COPY --from=deps /app/node_modules ./node_modules

RUN npm prune --omit=dev

CMD ["sh", "-c", "mkdir -p /app/data && litestream replicate -config /app/litestream.yml & npm run start"]
