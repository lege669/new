# Docker Configuration and Containerization Blueprints

This documentation explains how to containerize and scale the Legese Tsegaye Enterprise Full-Stack Portfolio App on any hosting infrastructure using Docker and Docker Compose.

---

## 1. Production Dockerfile
Create a file named `Dockerfile` at the root of the project. This configures a secure, lightweight, dual-stage build. Stage 1 compiles assets, and Stage 2 spins up a highly optimized Node Alpine runner.

```dockerfile
# ==========================================
# STAGE 1: COMPILATION & BUILD ENGINE
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Co-ordinate dependencies installation
COPY package*.json ./
RUN npm ci

# Copy full application codebase 
COPY . .

# Run compilation triggers: Vite frontend assets compile into dist/ 
# and Express backend combines server.ts into dist/server.cjs via esbuild
RUN npm run build

# Remove development files and clean caching
RUN npm prune --production

# ==========================================
# STAGE 2: HIGH SECURITY LIGHTWEIGHT RUNNER
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=3000

# Copy assets and libraries from building layer
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist

# Create localized storage for db.json file storage fallbacks
RUN touch db.json && chmod 666 db.json

EXPOSE 3000

# Bind executing runner to standard unprivileged container user for safety hardening
USER node

CMD ["npm", "start"]
```

---

## 2. Docker Compose Orchestration Setup
Create a file named `docker-compose.yml` to orchestrate both the Node Webserver and a dedicated PostgreSQL database container with persistent volume data backups.

```yaml
version: "3.8"

services:
  # Full-Stack Application Node Container
  web_app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: legese_portfolio_app
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
      - DB_CONNECTION_STRING=postgresql://legese_admin:secure_postgres_pass_2026@postgres_db:5432/legese_portfolio?sslmode=disable
      - JWT_SECRET=super_secret_cryptographic_jwt_key_2026
      - ADMIN_EMAIL=legesetsegaye41@gmail.com
    depends_on:
      postgres_db:
        condition: service_healthy

  # Dedicated Secure Relational Postgres Database Container
  postgres_db:
    image: postgres:15-alpine
    container_name: legese_portfolio_database
    restart: always
    environment:
      - POSTGRES_USER=legese_admin
      - POSTGRES_PASSWORD=secure_postgres_pass_2026
      - POSTGRES_DB=legese_portfolio
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./DATABASE_SCHEMA.sql:/docker-entrypoint-initdb.d/init_schema.sql:ro # Autoseeding schemas on bootup
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U legese_admin -d legese_portfolio"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
    driver: local
```

---

## 3. Immediate Deployment Guide
1. **Initialize the cluster context:**
   Ensure Docker and Docker Compose are installed on your host.
2. **Execute build and launch containers:**
   ```bash
   docker compose up -d --build
   ```
3. **Verify running components:**
   ```bash
   docker compose ps
   docker compose logs -f web_app
   ```
4. **Access UI and Endpoints:**
   Open browser at `http://localhost:3000` or invoke health endpoints `http://localhost:3000/api/projects`.
