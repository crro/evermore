# Deploying Evermore on Fly.io (with Litestream + Cloudflare R2)

This guide walks through provisioning Fly.io resources, configuring the memorial site, and enabling continuous SQLite backups with Litestream and Cloudflare R2.

---

## 1. Requirements

- Fly CLI authenticated (`fly auth login`)
- Cloudflare R2 bucket + API keys (Access Key / Secret Key)
- Node.js 20+ locally for initial builds/tests

---

## 2. Prep the project

1. Clone the repo and add a `.env.local` for local testing:

   ```bash
   EVERMORE_PASSWORD="tu-password"
   EVERMORE_SESSION_SECRET="cadena-larga-aleatoria"
   ```

2. Verify locally:

   ```bash
   npm install
   npm run dev
   ```

---

## 3. Fly.io project setup

```bash
fly launch --name evermore --no-deploy
fly volumes create data --size 1 --region <your-region>
```

> Choose the region closest to the family so latency stays low. The `data` volume stores `evermore.sqlite`.

### Secrets

```bash
fly secrets set \
  EVERMORE_PASSWORD="<shared-password>" \
  EVERMORE_SESSION_SECRET="<random-32+chars>" \
  R2_ACCESS_KEY_ID="<r2-access-key>" \
  R2_SECRET_ACCESS_KEY="<r2-secret-key>" \
  R2_ENDPOINT="https://<account-id>.r2.cloudflarestorage.com" \
  R2_BUCKET="evermore-backups"
```

---

## 4. Project files for deployment

Ensure these files exist in the repo:

### `Dockerfile`

```Dockerfile
ARG NODE_VERSION=20
FROM node:${NODE_VERSION}-slim AS base
WORKDIR /app
ENV NODE_ENV=production

RUN apt-get update && apt-get install -y curl ca-certificates && rm -rf /var/lib/apt/lists/*
RUN curl -L https://github.com/benbjohnson/litestream/releases/download/v0.3.13/litestream-v0.3.13-linux-amd64.tar.gz \
    | tar -xz && mv litestream-v0.3.13-linux-amd64/litestream /usr/local/bin/litestream

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

CMD ["sh", "-c", "litestream replicate -config /app/litestream.yml & npm run start"]
```

### `fly.toml`

```toml
[build]
  dockerfile = "Dockerfile"

[env]
  HOST = "0.0.0.0"
  PORT = "8080"

[[services]]
  internal_port = 8080
  processes = ["app"]
  protocol = "tcp"
  [[services.ports]]
    handlers = ["http"]
    port = 80
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

[mounts]
  source = "data"
  destination = "/app/data"
```

### `litestream.yml`

```yaml
dbs:
  - path: /app/data/evermore.sqlite
    replicas:
      - type: s3
        bucket: ${R2_BUCKET}
        endpoint: ${R2_ENDPOINT}
        path: backups/evermore.sqlite
        access-key-id: ${R2_ACCESS_KEY_ID}
        secret-access-key: ${R2_SECRET_ACCESS_KEY}
```

### `.dockerignore`

```
.git
.next
node_modules
data/
.env*
```

Commit these files before deploying.

---

## 5. Deployment

```bash
fly deploy
```

Fly will:

1. Build the image (Node + Next + Litestream)
2. Mount the `data` volume under `/app/data`
3. Start two processes: `litestream replicate` and `npm run start`

### Restoring from R2 when needed

On a brand-new volume (or after deletion), run:

```bash
fly ssh console
litestream restore -if-db-not-exists /app/data/evermore.sqlite -config /app/litestream.yml
exit
```

Then redeploy or restart.

---

## 6. Monitoring

- **Logs**: `fly logs --app evermore | rg litestream`
- **Health**: `fly status` to confirm the machine and volume are healthy.
- **Backups**: Check the Cloudflare R2 bucket for `backups/evermore.sqlite`. Litestream uploads automatically as the database changes.

---

## 7. Updating the site

1. Edit content/config (`lib/profile.js`, styling, etc.)
2. `git commit` and `fly deploy`
3. Optionally run `npm run build` locally before deploying to catch issues early.

---

## 8. Scaling notes

- Keep a single Fly machine unless you add leader election for SQLite. Use `fly scale count 1` to enforce it.
- Extend the volume if more space is needed: `fly volumes extend data --size 5`.
- Change Fly secrets any time with `fly secrets set ...` (triggers a rolling deploy).

---

With these steps, the memorial site runs securely on Fly.io, data persists on the attached volume, and Litestream continuously mirrors the SQLite database to Cloudflare R2.

