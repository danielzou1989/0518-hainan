FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
COPY apps/portal/package.json apps/portal/package.json
COPY apps/api/package.json apps/api/package.json
COPY apps/admin/package.json apps/admin/package.json
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/portal/node_modules ./apps/portal/node_modules
COPY . .
ARG NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ARG INTERNAL_API_BASE_URL=http://api:4000/api/v1
ENV INTERNAL_API_BASE_URL=$INTERNAL_API_BASE_URL
RUN npm run build --workspace @sanya/portal

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ARG NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ARG INTERNAL_API_BASE_URL=http://api:4000/api/v1
ENV INTERNAL_API_BASE_URL=$INTERNAL_API_BASE_URL
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/portal/node_modules ./apps/portal/node_modules
COPY --from=build /app/apps/portal/.next ./apps/portal/.next
COPY --from=build /app/apps/portal/public ./apps/portal/public
COPY --from=build /app/apps/portal/package.json ./apps/portal/package.json
COPY --from=build /app/apps/portal/next.config.ts ./apps/portal/next.config.ts
COPY --from=build /app/package.json ./package.json
WORKDIR /app/apps/portal
EXPOSE 3000
CMD ["npx", "next", "start", "--hostname", "0.0.0.0", "--port", "3000"]
