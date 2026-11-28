# AARV Pharmaceutical — Troubleshooting & Operational FAQ

This document provides quick diagnostics and solutions for operational, network, and runtime issues encountered during on-premise, localhost, or LAN deployments.

---

## 1. Port Collisions (Port 3000 or 5000 Already in Use)

### Symptom
- Express server fails to start with: `Error: listen EADDRINUSE: address already in use :::5000`
- Next.js logs: `Port 3000 is in use, trying 3001 instead.`

### Diagnostic & Fix

#### Windows
Run PowerShell as Administrator:
```powershell
# 1. Identify which PID is listening on port 5000 or 3000
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# 2. Terminate the blocking process (replace <PID> with number from step 1)
taskkill /F /PID <PID>
```

#### Linux / macOS
```bash
# Identify and terminate process
sudo lsof -i :5000
sudo kill -9 <PID>

sudo lsof -i :3000
sudo kill -9 <PID>
```

---

## 2. Database Connection Issues

### Symptom
- `PrismaClientInitializationError: Can't reach database server at localhost:5432`
- API logs: `[WARN] Local PostgreSQL instance unreachable. Falling back to High-Speed In-Memory Store.`

### Cause
PostgreSQL service is stopped, crashed, or blocked by local authentication parameters.

### Solutions
1. **Verify PostgreSQL Service Status**:
   - **Windows**: Open `services.msc`, locate `postgresql-x64-<version>`, and verify status is **Running**.
   - **Linux**: Run `sudo systemctl status postgresql`. Start if inactive: `sudo systemctl start postgresql`.
2. **Verify Credentials in `.env`**:
   Check `DATABASE_URL` in `server/.env`:
   ```ini
   DATABASE_URL="postgresql://aarv_admin:AarvSecurePass2025!@localhost:5432/aarv_pharma?schema=public"
   ```
   Test connection via CLI:
   ```bash
   psql -U aarv_admin -d aarv_pharma -h localhost
   ```
3. **Fallback Resiliency**:
   Note that the AARV application has an automatic in-memory fallback. If PostgreSQL is offline, the storefront and admin panel remain operational using in-memory cached datasets, ensuring zero downtime for customers browsing catalogs.

---

## 3. LAN Client Cannot Connect (`ERR_CONNECTION_REFUSED` / Timeout)

### Symptom
A mobile phone or laptop connected to the office Wi-Fi cannot open `http://192.168.1.100:3000`.

### Checklist
1. **Verify Host IP Address**:
   Host IP might have changed if DHCP lease expired. Check host with `ipconfig` (Windows) or `ip a` (Linux).
2. **Check Windows Defender Firewall Rules**:
   Ensure inbound rules for Port 3000 and Port 5000 are active:
   ```powershell
   Get-NetFirewallRule -DisplayName "AARV Pharmaceutical*"
   ```
   If missing, run:
   ```powershell
   New-NetFirewallRule -DisplayName "AARV Pharmaceutical - Web (Port 3000)" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow
   New-NetFirewallRule -DisplayName "AARV Pharmaceutical - API (Port 5000)" -Direction Inbound -LocalPort 5000 -Protocol TCP -Action Allow
   ```
3. **Verify Host Binding (`0.0.0.0` vs `127.0.0.1`)**:
   - Express backend listens on `0.0.0.0` by default.
   - For Next.js in production, start with the host flag:
     ```bash
     npm run start --workspace=client -- -H 0.0.0.0 -p 3000
     ```
4. **Office Wi-Fi "AP Isolation" or "Guest Network"**:
   Ensure client devices are not connected to a Guest Wi-Fi network that prohibits client-to-client traffic. They must be on the main private office subnet.

---

## 4. File Upload Errors ("File too large" or "Unsupported file type")

### Symptom
- Image or PDF upload returns `400 Bad Request` or `413 Payload Too Large`.

### Causes & Fixes
1. **File Size Limits**:
   - Packaging images & banners: Max 10 MB.
   - Catalogues, certificates, lab reports, resumes: Max 25 MB.
   Ensure uploaded files do not exceed these configured limits.
2. **Supported MIME Types**:
   - Images: `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg`
   - Documents: `.pdf`, `.doc`, `.docx`
   Executable files (`.exe`, `.bat`, `.sh`, `.js`) are strictly rejected by the Multer security validator.
3. **Storage Directory Write Permissions**:
   Ensure `server/storage/uploads` has write permissions:
   ```bash
   chmod -R 775 server/storage
   ```

---

## 5. Account Lockout ("Too many failed login attempts")

### Symptom
- Admin login displays: `Account temporarily locked due to multiple failed login attempts. Please try again after 15 minutes.`

### Cause
Security brute-force protection triggers when 5 consecutive incorrect passwords are entered.

### Solution
1. **Wait 15 Minutes**: The lockout timer expires automatically.
2. **Immediate Administrative Reset**:
   If an administrator needs instant unlocking without waiting, execute the unlock script from the `server/` directory:
   ```bash
   node dist/scripts/unlockAccount.js admin@aarvpharmaceutical.com
   ```
   Or in PostgreSQL console:
   ```sql
   UPDATE users SET failed_login_attempts = 0, locked_until = NULL WHERE email = 'admin@aarvpharmaceutical.com';
   ```

---

## 6. PM2 Process Crashes & Log Examination

If the backend or frontend stops unexpectedly:

```bash
# View list of running PM2 applications
pm2 status

# View live stream of recent error logs
pm2 logs aarv-api --err --lines 50
pm2 logs aarv-web --err --lines 50

# Restart the application
pm2 restart all
```

Also check Winston application logs directly at:
- `server/storage/logs/error.log`
- `server/storage/logs/security.log`
