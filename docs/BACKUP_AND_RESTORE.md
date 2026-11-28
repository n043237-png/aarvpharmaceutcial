# AARV Pharmaceutical — Disaster Recovery & Backup Runbook

This runbook establishes disaster recovery (DR) protocols, backup mechanisms, storage directory layouts, automated background cron schedules, and manual emergency restoration procedures for the **AARV Pharmaceutical Platform**.

---

## 1. Zero-Cloud Local Storage Architecture

In compliance with strict data sovereignty and offline-first operational requirements, **no customer, product, or inventory data is stored in third-party clouds** (AWS S3, Supabase, Firebase, or MongoDB Atlas). All data resides exclusively on local storage volumes.

```
storage/
├── backups/               # Automated & manual snapshot archives (.json & .zip)
│   ├── backup_db_2025-11-24T12-00-00.json
│   └── backup_full_2025-11-24T12-00-00.zip
├── logs/                  # Structured daily-rotated Winston logs
│   ├── combined.log
│   ├── error.log
│   └── security.log       # Audit trail for authentication & RBAC actions
└── uploads/               # Categorized media and documents
    ├── banners/           # Hero banners and promotional graphics
    ├── blogs/             # Blog article cover photos
    ├── catalogues/        # Downloadable product PDF catalogues
    ├── certificates/      # GMP, WHO, ISO, and Ayush certificates
    ├── documents/         # Compliance and regulatory documentation
    ├── gallery/           # Manufacturing facility photos
    ├── lab_reports/       # Certificate of Analysis (CoA) PDFs
    ├── prescriptions/     # Patient uploaded prescription images
    ├── products/          # Primary formulation packaging images
    │   └── thumbnails/    # 320x320 WebP generated thumbnails
    ├── resumes/           # Job applicant CVs and credentials
    └── temp/              # Temporary file processing directory
```

---

## 2. Backup Mechanisms

### 2.1 JSON Database Snapshots
A lightweight, human-readable snapshot containing all core relational data tables:
- `users`: Administrative and staff accounts (hashed passwords preserved).
- `products`: Product catalog, dosages, indications, and pricing.
- `categories`: Formulation classifications.
- `batches`: Manufacturing batch records, expiry dates, and unit quantities.
- `inquiries`: Customer, doctor, and franchise inquiries.
- `dealers`: Authorized wholesale distributor records.
- `careers`: Job applications and review statuses.

### 2.2 Maximum-Compression Full Media Archive (`.zip`)
Using `archiver` with `zlib: { level: 9 }`, the system packages:
1. The JSON database snapshot (`database_snapshot.json`).
2. The entire `storage/uploads/` hierarchy (packaging images, catalogues, certificates, resumes).
3. A cryptographic checksum manifest for integrity verification.

---

## 3. Automated Backup Schedule (Node-Cron)

Background jobs are managed in `server/src/config/cron.ts`:

| Job Name | Schedule (Cron) | Action | Target Destination |
| :--- | :--- | :--- | :--- |
| **Nightly Database Snapshot** | `0 0 * * *` (Daily at 00:00:00 midnight) | Full JSON DB snapshot generation | `storage/backups/backup_db_<timestamp>.json` |
| **Weekly Full Media Backup** | `0 2 * * 0` (Sundays at 02:00:00 AM) | High-compression Zip of DB + `uploads/` | `storage/backups/backup_full_<timestamp>.zip` |
| **Hourly Inventory Audit** | `0 * * * *` (Every hour at minute 0) | Low-stock and critical-low batch verification | System alert trigger & log entry |

---

## 4. Manual Backup Procedures

### Via Admin Dashboard
1. Log in to `http://localhost:3000/dashboard/admin` (or office LAN URL).
2. Go to **Settings** → **Backups**.
3. Click **Create Immediate Backup** and select **Full Archive** or **Database Snapshot**.
4. A notification banner confirms creation once the snapshot is written to disk.

### Via Command-Line Interface (CLI)
From the `server/` directory:
```bash
# Export raw PostgreSQL database dump (native pg_dump)
pg_dump -U aarv_admin -d aarv_pharma -F c -b -v -f storage/backups/aarv_pg_dump_$(date +%F).dump

# Or invoke the application backup service directly via node script:
npm run backup --workspace=server
```

---

## 5. Emergency Restoration Runbook

### Scenario A: Restoring Database via Admin Dashboard
If the web application is running but data was corrupted, accidentally deleted, or needs rolling back:
1. Navigate to **Settings** → **Backups**.
2. Locate the desired backup file in the table.
3. Click **Restore**.
4. Confirm with Super Admin password.
5. The system performs an atomic transaction rollback and reload.

---

### Scenario B: Bare-Metal Recovery (Server Disk Failure or Migration)

If the server hardware experienced total loss and you are restoring to a fresh machine:

#### Step 1: Provision System & Environment
1. Install Node.js v20 LTS and PostgreSQL v16 on the new host machine.
2. Clone repository to `/var/www/aarvpharmaceutical` or `C:\aarvpharmaceutical`.
3. Install project dependencies:
   ```bash
   npm install
   ```

#### Step 2: Restore PostgreSQL Database
1. Create fresh database:
   ```bash
   sudo -u postgres psql -c "CREATE DATABASE aarv_pharma;"
   sudo -u postgres psql -c "CREATE USER aarv_admin WITH ENCRYPTED PASSWORD 'AarvSecurePass2025!';"
   sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE aarv_pharma TO aarv_admin;"
   ```
2. If restoring from a native PostgreSQL dump (`.dump`):
   ```bash
   pg_restore -U aarv_admin -d aarv_pharma -v storage/backups/aarv_pg_dump_<date>.dump
   ```
3. If restoring from the application JSON snapshot:
   ```bash
   # Run Prisma migrations to build tables
   cd server
   npx prisma migrate deploy
   
   # Execute snapshot importer
   node dist/scripts/restoreSnapshot.js ../storage/backups/backup_db_<timestamp>.json
   ```

#### Step 3: Restore Uploads & Media Files
If restoring from a `backup_full_<timestamp>.zip` file:
```bash
# Unzip media archive directly into storage directory
unzip storage/backups/backup_full_<timestamp>.zip -d server/storage/uploads/
```

#### Step 4: Recompile and Start Services
```bash
npm run build --workspace=server
npm run build --workspace=client

# Start under PM2
pm2 start server/dist/server.js --name "aarv-api" --cwd server
pm2 start "npm run start" --name "aarv-web" --cwd client -- -p 3000
```

---

## 6. Offsite Physical Mirroring Recommendation

While cloud services are intentionally avoided, catastrophic local physical events (e.g. fire, power surge, water damage) require off-site data protection.

**Recommended On-Premise Offsite Policy**:
1. Attach an encrypted external USB SSD (e.g., Samsung T7 Shield formatted with BitLocker / LUKS) to the host machine.
2. Configure a daily scheduled task (Windows Task Scheduler or Linux Cron) to copy `storage/backups/` to the external drive:
   ```bash
   # Linux Daily Sync to External Drive
   rsync -avz --delete /var/www/aarvpharmaceutical/server/storage/backups/ /mnt/external_backup_drive/aarv_backups/
   ```
   ```powershell
   # Windows PowerShell Daily Sync
   robocopy "D:\Aman Prrogramming\aarvpharmaceutical\server\storage\backups" "E:\AARV_OFFSITE_BACKUPS" /MIR
   ```
3. Rotate two physical backup drives weekly (one kept in the office safe, one stored off-premises by the Managing Director).
