# Release Notes — AARV Pharmaceutical Platform v1.0.0 (Release Candidate)

**Release Version**: v1.0.0-rc  
**Release Date**: November 2025  
**License**: Proprietary / Enterprise On-Premise  
**Architecture**: Clean Architecture (Next.js 14 App Router + Node.js Express + Local PostgreSQL + Local Storage)  

---

## 🌟 Executive Overview

The **AARV Pharmaceutical Platform v1.0.0** is an enterprise-grade, offline-first digital ecosystem built specifically for modern pharmaceutical manufacturing, Ayurvedic formulation distribution, PCD pharma franchising, and internal batch operations. 

Combining the fluid, user-centric visual aesthetics of modern healthcare leaders with an uncompromising offline-first architectural standard, the platform delivers zero-latency operations, complete data sovereignty, and unconstrained reliability on both localhost and office local area networks (LAN).

---

## 🚀 Key Highlights & Capabilities

### 1. 100% Offline-First & Zero Cloud Dependency
- **No Third-Party Cloud Services**: Zero reliance on Firebase, Supabase, MongoDB Atlas, AWS S3, or Cloudinary.
- **Local PostgreSQL Storage**: Native relational database handling users, products, batches, inquiries, dealers, and audit trails.
- **Self-Healing Dual-Mode Fallback**: If the local PostgreSQL daemon is paused or rebooting, the system immediately switches to high-speed in-memory cached stores without crashing or interrupting website navigation.
- **Local File & Document Storage**: All packaging photos, downloadable PDF catalogues, WHO-GMP certificates, and job applicant resumes are stored locally under `server/storage/uploads/`.

### 2. Premium Public Storefront & Digital Brand Experience
- **Modern Healthcare Aesthetic**: Clean typography, glassmorphism accents, soft medical gradients, interactive pill tags, and Framer Motion micro-interactions.
- **Complete Route Architecture (20 Routes)**:
  - **Home**: Dynamic interactive hero, therapeutic remedy finder, featured products, Ayurvedic wisdom showcase, manufacturing credentials, customer testimonials, and quick consultation forms.
  - **Product Catalog (`/products` & `/product/[slug]`)**: Category filtering, real-time search, botanical ingredient breakdown, dosage instructions, and quote requests.
  - **About & Heritage (`/about`)**: Corporate vision, Solan manufacturing facility overview, quality commitments.
  - **Ayurveda Philosophy (`/ayurveda`)**: Classical Ayurvedic foundations, dosha balancing, modern standardization.
  - **Third-Party Manufacturing & PCD Franchise (`/third-party-manufacturing`, `/franchise`)**: Dedicated B2B portals for contract manufacturing and wholesale distributor onboarding.
  - **Research & Development (`/rd`)**: Formulation testing, quality control laboratories, stability chambers.
  - **Careers (`/careers`)**: Job openings and resume submission.
  - **Certifications (`/certificates`)**: View and download authentic WHO-GMP, ISO 9001, and Ayush certifications.
  - **Knowledge Center & Blog (`/blog` & `/blog/[slug]`)**: Evidence-backed articles on herbal wellness and preventive care.
  - **Interactive FAQ & Contact (`/faq`, `/contact`)**: Accordion FAQ, contact cards, and interactive inquiry forms.

### 3. Enterprise Operations & Admin Dashboard (`/dashboard/admin`)
- **Role-Based Access Control (RBAC)**: Distinct permissions for `SUPER_ADMIN`, `ADMIN`, and `STAFF`.
- **Formulation & Product Management**: Create, edit, draft, publish, archive, and duplicate remedies with bulk actions.
- **Batch Inventory Control**: Batch numbers, manufacturing and expiration dates, cost accounting, Stock In/Stock Out adjustments, and overdraft protection.
- **Buffer Threshold Indicators**: Automatic status tagging (`IN_STOCK`, `LOW_STOCK`, `CRITICAL_LOW`).
- **Partner & Franchise Verifications**: Review D.L. numbers, GSTIN, and territory proposals.
- **Automated Disaster Recovery**: On-demand JSON database snapshots and zlib-compressed full `.zip` media backups.

### 4. Enterprise Backend Architecture & Security
- **Clean Architecture**: Strict separation of concerns (Controllers, Services, Repositories, Entities, Middlewares, Validators).
- **Security Hardening**:
  - Helmet HTTP security headers.
  - Multi-tiered rate limiters (General: 300/15m, Auth: 20/15m, Uploads: 50/15m).
  - 15-minute brute-force account lockout after 5 consecutive failed passwords.
  - Bcrypt password hashing (12 rounds) and JWT token rotation.
  - Sharp pipeline enforcing image re-encoding, EXIF stripping, and WebP compression.
  - Daily rotated Winston audit logs (`error.log`, `security.log`, `combined.log`).
- **Interactive OpenAPI / Swagger Documentation**: Mounted at `GET /api/docs`.

### 5. Production & Office LAN Deployment Ready
- **Multi-Environment Configurations**: `.env.development`, `.env.test`, `.env.production`, and `.env.example`.
- **Office LAN Capability**: Host on a central office PC or server; accessible by all office desktops, tablets, and smartphones over Wi-Fi (`http://192.168.1.100:3000`).
- **Process Management**: Pre-configured PM2 cluster configurations and system service guides.

---

## 📦 Deliverables & Documentation Index

All operational, architectural, and user guides are available in the repository:

1. [Architecture Blueprint](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/ARCHITECTURE.md): System architecture, Clean Architecture layers, database schema.
2. [API Reference](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/API_DOCUMENTATION.md): Complete REST endpoint catalog with Swagger definitions.
3. [Office LAN Deployment Guide](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/OFFICE_LAN_DEPLOYMENT.md): Step-by-step setup for hosting over office Wi-Fi and static IP.
4. [Production Deployment Guide](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/DEPLOYMENT_GUIDE.md): Standalone, Docker Compose, and Ubuntu Nginx VPS deployment.
5. [Administrator User Manual](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/ADMIN_USER_MANUAL.md): Operations manual for administrative and warehouse staff.
6. [Disaster Recovery Runbook](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/BACKUP_AND_RESTORE.md): JSON snapshots, media zip archiving, and bare-metal restore.
7. [Troubleshooting & FAQ](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/TROUBLESHOOTING.md): Port conflicts, database connectivity, upload issues.
8. [Testing & QA Report](file:///d:/Aman%20Prrogramming/aarvpharmaceutical/docs/TESTING_REPORT.md): Automated test results (11/11 passed), Lighthouse metrics, and security audits.

---

## 🚦 System Requirements

- **Operating System**: Windows 10/11 / Windows Server, or Linux (Ubuntu 20.04/22.04 LTS).
- **Node.js**: v18.17.0 or v20.x LTS.
- **PostgreSQL**: v14, v15, or v16 (optional during offline memory-fallback mode).
- **RAM**: Minimum 4 GB (8 GB recommended for concurrent office LAN access).
- **Disk Space**: 10 GB free space for database, media storage, and snapshots.

---

## 🛠️ Quick Start Instructions

```bash
# 1. Install dependencies across client and server
npm install

# 2. Run automated verification test suite
npm test --workspace=server

# 3. Build production bundles
npm run build --workspace=server
npm run build --workspace=client

# 4. Start the platform
# In terminal 1:
npm run start --workspace=server

# In terminal 2:
npm run start --workspace=client
```

- **Storefront**: `http://localhost:3000`
- **Admin Panel**: `http://localhost:3000/dashboard/admin`
- **Interactive Swagger Docs**: `http://localhost:5000/api/docs`
