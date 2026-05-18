# Sanya Outbound Service Platform Deployment Runbook

## 1. Deployment topology

- `portal`: Next.js public portal, exposed on port `3000`
- `admin`: Vite static admin console, exposed on port `3001`
- `api`: NestJS API, exposed on port `4000`
- `postgres`: primary transactional database
- `redis`: cache/session sidecar
- `minio`: S3-compatible object storage

## 2. Environment preparation

1. Copy `.env.production.example` to `.env.production`.
2. Replace all placeholder secrets.
3. Confirm the following DNS or ingress targets:
   - portal -> `portal`
   - admin -> `admin`
   - api -> `api`
4. Make sure host ports `3000`, `3001`, `4000`, `5432`, `6379`, `9000`, and `9001` are available, or remap them in `deploy/docker-compose.production.yml`.

## 3. Build and release steps

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Run preflight validation:

   ```bash
   npm run lint
   npm run typecheck
   npm run test
   npm run build
   ```

3. Start infrastructure and application containers:

   ```bash
   docker compose -f deploy/docker-compose.production.yml --env-file .env.production up -d --build
   ```

4. Run database migrations:

   ```bash
   npm run migration:run --workspace @sanya/api
   ```

5. Seed staging or demo content when needed:

   ```bash
   npm run seed:staging
   ```

6. Run smoke checks:

   ```bash
   PORTAL_BASE_URL=http://127.0.0.1:3000 API_BASE_URL=http://127.0.0.1:4000/api/v1 ./scripts/smoke-check.sh
   ```

## 4. Smoke checklist

- `GET /api/v1/health` returns `ok`
- `GET /api/v1/public/bootstrap` contains hero, quick-entry, recommended, and intake form data
- `GET /api/v1/public/search?query=政策` returns policy results
- `GET /zh-CN/policy` renders the seeded policy hub
- `GET /en-US/policy/cross-border-support-policy` renders the translated policy detail page
- Enterprise login page and enterprise center route both return `200`

## 5. Rollback strategy

1. Stop traffic to the new release at the load balancer or reverse proxy.
2. Switch container images or compose build refs back to the last known good revision.
3. Restart only app services first:

   ```bash
   docker compose -f deploy/docker-compose.production.yml --env-file .env.production up -d api portal admin
   ```

4. Do **not** wipe PostgreSQL or object storage during app rollback.
5. If a migration is backward-incompatible, block rollout until a matching rollback migration exists or restore the database from snapshot.
6. Re-run `./scripts/smoke-check.sh` before reopening traffic.

## 6. Known operational caveats

- If port `3000` is already occupied on the host, remap the portal service port instead of stopping unrelated services.
- If port `9000` is already occupied, keep the existing MinIO instance and align `.env.production` with the live endpoint rather than forcing a rebuild.
- Seed data is for staging and demo validation only; do not run it against production content without review.
