# AARV Pharmaceutical — Production Deployment Guide

This document describes the deployment options for **AARV Pharmaceutical v1.0.0**, including Standalone Localhost, Docker Compose, and Dedicated VPS / On-Premise Ubuntu Linux servers behind an Nginx reverse proxy with SSL.

---

## Deployment Architectures

```mermaid
flowchart LR
    subgraph Internet ["Public Internet / Intranet"]
        UserBrowser[Web Browser / Mobile App]
    end

    subgraph ProductionServer ["Production Linux Server (e.g. Ubuntu 22.04 LTS)"]
        Nginx["Nginx Reverse Proxy\n(Port 80/443 SSL)\nCertbot Let's Encrypt"]
        
        subgraph AppLayer ["Application Layer"]
            NextApp["Next.js SSR Frontend\nPort 3000\nManaged by PM2"]
            ExpressAPI["Express REST API Backend\nPort 5000\nManaged by PM2"]
        end

        subgraph DataLayer ["Data & Storage Layer"]
            Postgres[(PostgreSQL 16\nPort 5432)]
            StorageFS["Local Storage\nstorage/uploads\nstorage/backups\nstorage/logs"]
        end

        UserBrowser -->|HTTPS :443| Nginx
        Nginx -->|/ -> proxy_pass :3000| NextApp
        Nginx -->|/api -> proxy_pass :5000| ExpressAPI
        Nginx -->|/storage/uploads -> static /storage/uploads| StorageFS
        ExpressAPI --> Postgres
        ExpressAPI --> StorageFS
        NextApp -->|Internal API Call| ExpressAPI
    end
```

---

## 1. Option A: Localhost Standalone Deployment

Ideal for single-workstation standalone usage or development.

### Step 1: Environment Configuration
Ensure `.env` files are configured in root or within `server/` and `client/`:
- `server/.env` (Database URL, JWT keys, Port 5000)
- `client/.env.local` (`NEXT_PUBLIC_API_URL=http://localhost:5000/api`)

### Step 2: Database Initialization
If using local PostgreSQL:
```bash
cd server
npx prisma migrate deploy
npx prisma db seed
```
*(Note: If PostgreSQL is not active, the backend's self-healing fallback memory store activates automatically without crashing).*

### Step 3: Build & Launch
```bash
# In repository root
npm run build --workspace=server
npm run build --workspace=client

# Start backend
npm run start --workspace=server

# In a separate terminal, start frontend
npm run start --workspace=client
```
- Storefront: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/dashboard/admin`
- Swagger Docs: `http://localhost:5000/api/docs`

---

## 2. Option B: Docker Compose Deployment

A complete containerized multi-service deployment with isolated networking, persistent volumes, and zero host contamination.

### `docker-compose.yml` (Included in Root):
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: aarv-postgres
    restart: always
    environment:
      POSTGRES_USER: aarv_admin
      POSTGRES_PASSWORD: AarvSecurePass2025!
      POSTGRES_DB: aarv_pharma
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    networks:
      - aarv-network

  server:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: aarv-api
    restart: always
    environment:
      NODE_ENV: production
      PORT: 5000
      DATABASE_URL: "postgresql://aarv_admin:AarvSecurePass2025!@postgres:5432/aarv_pharma?schema=public"
      JWT_ACCESS_SECRET: "aarv_prod_super_secret_jwt_access_token_key_2025"
      JWT_REFRESH_SECRET: "aarv_prod_super_secret_jwt_refresh_token_key_2025"
      STORAGE_ROOT: "/app/storage"
    volumes:
      - aarv_storage:/app/storage
    ports:
      - "5000:5000"
    depends_on:
      - postgres
    networks:
      - aarv-network

  client:
    build:
      context: ./client
      dockerfile: Dockerfile
    container_name: aarv-web
    restart: always
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: "http://localhost:5000/api"
    ports:
      - "3000:3000"
    depends_on:
      - server
    networks:
      - aarv-network

volumes:
  postgres_data:
  aarv_storage:

networks:
  aarv-network:
    driver: bridge
```

### Running with Docker Compose:
```bash
# Build and run containers in background
docker compose up -d --build

# View container status
docker compose ps

# View backend logs
docker compose logs -f server
```

---

## 3. Option C: Dedicated VPS / On-Premise Ubuntu Linux (Production Standard)

Recommended for real-world enterprise deployment with high throughput, automated SSL certificates, and process monitoring.

### Step 1: System Provisioning & Security Hardening
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git build-essential nginx postgresql postgresql-contrib ufw

# Enable firewall
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Step 2: Install Node.js 20 LTS
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### Step 3: Setup Production PostgreSQL
```bash
sudo -u postgres psql
```
In PostgreSQL console:
```sql
CREATE DATABASE aarv_pharma;
CREATE USER aarv_admin WITH ENCRYPTED PASSWORD 'AarvSecurePass2025!';
GRANT ALL PRIVILEGES ON DATABASE aarv_pharma TO aarv_admin;
\q
```

### Step 4: Clone Codebase and Build
```bash
cd /var/www
sudo git clone <repo-url> aarvpharmaceutical
cd aarvpharmaceutical
sudo chown -R $USER:$USER .

npm install
npm run build --workspace=server
npm run build --workspace=client

# Initialize storage permissions
mkdir -p server/storage/{uploads,backups,logs}
chmod -R 775 server/storage
```

### Step 5: Start with PM2
Create `ecosystem.config.js` in root:
```javascript
module.exports = {
  apps: [
    {
      name: 'aarv-backend',
      cwd: './server',
      script: './dist/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
    },
    {
      name: 'aarv-frontend',
      cwd: './client',
      script: 'npm',
      args: 'run start -- -p 3000',
      instances: 2,
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
```
Start PM2:
```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup systemd
```

### Step 6: Configure Nginx as Reverse Proxy & Static Asset Cacher
Create `/etc/nginx/sites-available/aarvpharmaceutical.conf`:
```nginx
# Upstream clusters
upstream nextjs_upstream {
    server 127.0.0.1:3000;
    keepalive 64;
}

upstream express_upstream {
    server 127.0.0.1:5000;
    keepalive 64;
}

server {
    listen 80;
    server_name aarvpharmaceutical.com www.aarvpharmaceutical.com;

    client_max_body_size 50M;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    # Next.js Static Cache
    location /_next/static {
        proxy_cache_valid 200 365d;
        proxy_pass http://nextjs_upstream;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Uploads direct static serve (bypassing node for high throughput)
    location /storage/uploads {
        alias /var/www/aarvpharmaceutical/server/storage/uploads;
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Backend API endpoints
    location /api {
        proxy_pass http://express_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Next.js Application
    location / {
        proxy_pass http://nextjs_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site and test configuration:
```bash
sudo ln -s /etc/nginx/sites-available/aarvpharmaceutical.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Step 7: Enable SSL with Let's Encrypt
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d aarvpharmaceutical.com -d www.aarvpharmaceutical.com
```
Certbot will automatically install SSL certificates and configure automated auto-renewal timers.

---

## 4. Production Health Checks & Monitoring

- **API Health Check**: `GET /health` returns `{ "status": "UP", "timestamp": "...", "uptime": "...", "database": "CONNECTED" }`.
- **PM2 Dashboard**: Run `pm2 monit` for real-time CPU, RAM, and event-loop lag inspection.
- **Winston Log Inspection**:
  ```bash
  tail -f server/storage/logs/error.log
  tail -f server/storage/logs/security.log
  ```
