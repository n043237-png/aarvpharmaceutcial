# AARV Pharmaceutical — Office LAN Deployment Guide

This guide provides step-by-step instructions for hosting the **AARV Pharmaceutical Platform** within an on-premise local area network (LAN). By hosting on a central office workstation or dedicated local server machine, any authorized desktop, tablet, or smartphone connected to the office Wi-Fi or Ethernet can access the public portal and the operational admin panel without internet connectivity.

---

## Architecture Overview in Office LAN

```mermaid
flowchart TD
    subgraph OfficeLAN ["Secure Office Local Area Network (192.168.1.0/24)"]
        subgraph ServerHost ["Central Host Server (192.168.1.100)"]
            PG[(PostgreSQL Local DB\nPort: 5432)]
            FS[Local File Storage\nstorage/uploads]
            API[Express API Backend\nPort: 5000\nNode.js / PM2]
            WEB[Next.js Web & Admin\nPort: 3000\nNode.js / PM2]
            
            API --> PG
            API --> FS
            WEB --> API
        end

        subgraph ClientDevices ["Office Client Devices"]
            AdminPC["Director / Admin Desktop\n(http://192.168.1.100:3000/dashboard/admin)"]
            DocPC["Medical / Sales Rep Laptop\n(http://192.168.1.100:3000/products)"]
            MobileTab["Warehouse Tablet\n(http://192.168.1.100:3000/dashboard/admin/inventory)"]
            StorePhone["Counter Smartphone\n(http://192.168.1.100:3000)"]
        end

        AdminPC -->|HTTP Port 3000| WEB
        DocPC -->|HTTP Port 3000| WEB
        MobileTab -->|HTTP Port 3000| WEB
        StorePhone -->|HTTP Port 3000| WEB
    end
```

---

## 1. Prerequisites for Host Machine

### Hardware Recommendations
- **Operating System**: Windows 10/11 Pro, Windows Server 2019/2022, or Ubuntu 20.04/22.04 LTS.
- **CPU**: 4 cores minimum (Intel Core i5 / AMD Ryzen 5 or higher).
- **RAM**: 8 GB minimum (16 GB recommended for high concurrent LAN access).
- **Storage**: 100 GB SSD with at least 30 GB free space for database backups and product images.
- **Network Interface**: Gigabit Ethernet connection to office router/switch (wired connection strongly advised over Wi-Fi for host stability).

### Software Requirements
- **Node.js**: v18.17.0 or v20.x LTS.
- **PostgreSQL**: v14, v15, or v16 installed locally.
- **Git**: For versioning and deployment updates.
- **PM2**: Production process manager (`npm install -g pm2`).

---

## 2. Setting Up Static IP on the Host Machine

Assigning a fixed IPv4 address ensures that bookmarks and shortcut links on office devices do not break when the DHCP lease renews.

### Windows Server / Windows 10/11 Pro
1. Open **Settings** → **Network & Internet** → **Ethernet**.
2. Click on the active network adapter and click **Edit** under **IP assignment**.
3. Switch from **Automatic (DHCP)** to **Manual** and enable **IPv4**.
4. Configure as follows (example subnet `192.168.1.x`):
   - **IP address**: `192.168.1.100` (choose an address outside your router's dynamic DHCP range, e.g., .100 - .200)
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: `192.168.1.1` (your office router's IP)
   - **Preferred DNS**: `1.1.1.1` or `8.8.8.8`
5. Verify via PowerShell:
   ```powershell
   ipconfig
   ```

### Linux / Ubuntu Server
Edit `/etc/netplan/00-installer-config.yaml`:
```yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    eth0:
      dhcp4: no
      addresses:
        - 192.168.1.100/24
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses: [1.1.1.1, 8.8.8.8]
```
Apply the configuration:
```bash
sudo netplan apply
```

---

## 3. Configuring PostgreSQL for LAN Access

By default, PostgreSQL only listens on `localhost` (`127.0.0.1`). If other client workstations or developer tools need direct database access:

1. Locate `postgresql.conf` (Typically `C:\Program Files\PostgreSQL\<version>\data\postgresql.conf` or `/etc/postgresql/<version>/main/postgresql.conf`).
2. Update `listen_addresses`:
   ```ini
   listen_addresses = '*'
   ```
3. Locate `pg_hba.conf` in the same directory and add an entry granting password authentication to the local subnet:
   ```ini
   # TYPE  DATABASE        USER            ADDRESS                 METHOD
   host    aarv_pharma     aarv_admin      192.168.1.0/24          scram-sha-256
   ```
4. Restart the PostgreSQL service:
   - **Windows**: Run `services.msc`, locate **postgresql-x64-<version>**, and click **Restart**.
   - **Linux**: `sudo systemctl restart postgresql`.

---

## 4. Windows Defender Firewall Configuration

Windows Firewall blocks incoming traffic on non-standard ports by default. Run the following commands in **PowerShell as Administrator** on the host server:

```powershell
# Allow inbound traffic for Next.js Web Application (Port 3000)
New-NetFirewallRule -DisplayName "AARV Pharmaceutical - Web (Port 3000)" `
    -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow

# Allow inbound traffic for Express API Backend (Port 5000)
New-NetFirewallRule -DisplayName "AARV Pharmaceutical - API (Port 5000)" `
    -Direction Inbound -LocalPort 5000 -Protocol TCP -Action Allow

# Optional: Allow inbound PostgreSQL traffic for remote DB management (Port 5432)
New-NetFirewallRule -DisplayName "PostgreSQL - Database (Port 5432)" `
    -Direction Inbound -LocalPort 5432 -Protocol TCP -Action Allow
```

### Linux (UFW) Configuration
```bash
sudo ufw allow 3000/tcp comment 'AARV Web Client'
sudo ufw allow 5000/tcp comment 'AARV API Server'
sudo ufw allow 5432/tcp comment 'PostgreSQL DB'
sudo ufw reload
```

---

## 5. Environment File Setup on Host

On the host machine (`d:\Aman Prrogramming\aarvpharmaceutical` or `/opt/aarvpharmaceutical`):

### 1. Backend `.env.production` (`server/.env.production`):
```ini
NODE_ENV=production
PORT=5000
DATABASE_URL="postgresql://aarv_admin:AarvSecurePass2025!@localhost:5432/aarv_pharma?schema=public"
JWT_ACCESS_SECRET="aarv_prod_super_secret_jwt_access_token_key_2025_office_lan"
JWT_REFRESH_SECRET="aarv_prod_super_secret_jwt_refresh_token_key_2025_office_lan"
JWT_ACCESS_EXPIRES_IN="1d"
JWT_REFRESH_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:3000,http://127.0.0.1:3000,http://192.168.1.100:3000"
STORAGE_ROOT="./storage"
LOG_DIR="./storage/logs"
BACKUP_DIR="./storage/backups"
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=1000
```

### 2. Frontend `.env.production` (`client/.env.production`):
```ini
NODE_ENV=production
NEXT_PUBLIC_API_URL="http://192.168.1.100:5000/api"
NEXT_PUBLIC_SITE_URL="http://192.168.1.100:3000"
NEXT_PUBLIC_APP_NAME="AARV Pharmaceutical"
```

---

## 6. Building and Starting Production Services

In the repository root on the server:

```bash
# 1. Install dependencies
npm install

# 2. Compile TypeScript backend
npm run build --workspace=server

# 3. Compile Next.js production frontend
npm run build --workspace=client
```

### Using PM2 Process Manager

PM2 keeps both the backend API and Next.js frontend running persistently in the background and restarts them on machine reboot or crash.

```bash
# Install PM2 globally
npm install -g pm2

# Start Backend API
pm2 start server/dist/server.js --name "aarv-api" --cwd server

# Start Next.js Frontend
pm2 start "npm run start" --name "aarv-web" --cwd client -- -p 3000 -H 0.0.0.0

# Save process list for auto-boot
pm2 save
```

### Auto-Start on Windows Reboot (Using PM2 Windows Service)
```powershell
npm install -g pm2-windows-startup
pm2-startup install
pm2 save
```

### Auto-Start on Linux Reboot
```bash
pm2 startup systemd
# Run the command generated by PM2, then:
pm2 save
```

---

## 7. Verifying LAN Connectivity

From any other laptop, tablet, or mobile phone connected to the office Wi-Fi:

1. Open a web browser (Google Chrome, Safari, Edge, or Firefox).
2. Navigate to:
   - **Public Portal**: `http://192.168.1.100:3000`
   - **Admin Panel**: `http://192.168.1.100:3000/dashboard/admin`
   - **Interactive API Documentation**: `http://192.168.1.100:5000/api/docs`
   - **API Health Check**: `http://192.168.1.100:5000/health`
3. Verify that:
   - Product catalogs and images render without missing asset warnings.
   - Admin login works seamlessly (`admin@aarvpharmaceutical.com` / `Admin@123456`).
   - File uploads (e.g. adding a new certificate or product image) save correctly to `storage/uploads` on the host machine.

---

## 8. Office Local DNS / Hostname Mapping (Optional)

To avoid typing the numerical IP `192.168.1.100:3000`, configure local name resolution:

### Option A: Office Router Local DNS
If your office router (MikroTik, Asus, TP-Link Omada, or pfSense) supports Static DNS mapping:
- Map `aarv.local` → `192.168.1.100`
- Users can then browse to `http://aarv.local:3000`.

### Option B: Local Hosts File on Key Desktops
On Windows workstations (`C:\Windows\System32\drivers\etc\hosts`) as Administrator:
```text
192.168.1.100    aarv.local
```
Then navigate to `http://aarv.local:3000`.
