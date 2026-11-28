# AARV Pharmaceutical — System Architecture Document

## 1. Executive Architectural Overview

**AARV Pharmaceutical** is engineered as an enterprise-grade, offline-first healthcare platform delivering both a consumer-facing digital storefront/consultation portal and an operational administrative console.

The system is constructed with a strict **Zero-Cloud Dependency Policy**:
- All formulation records, orders, doctor consultations, dealer records, and audit logs reside within a local **PostgreSQL** database.
- All file assets (product packaging shots, banners, research monographs, candidate resumes, batch certificates) are stored directly on the host machine's local disk in structured directories (`storage/uploads/`).
- The entire platform functions reliably on `localhost` or within an air-gapped **Office Local Area Network (LAN)** without requiring third-party cloud services like Firebase, Supabase, AWS S3, or MongoDB Atlas.

---

## 2. Clean Architecture Layering

The backend follows Clean Architecture principles, enforcing strict separation of concerns across five primary layers:

```
┌─────────────────────────────────────────────────────────────┐
│                   Presentation Layer                        │
│    Next.js 14 App Router (Tailwind CSS, Framer Motion)      │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP / JSON
┌──────────────────────────────▼──────────────────────────────┐
│                    API Gateway Layer                        │
│    Express.js (Port 5000), Helmet, Rate Limiter, CORS,      │
│    Compression, Morgan HTTP Logger, Swagger UI              │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                   Transport / Controllers                   │
│    auth.controller.ts, product.controller.ts,               │
│    admin.controller.ts, upload.controller.ts,               │
│    enquiry.controller.ts, career.controller.ts              │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                    Domain Services Layer                    │
│    auth.service.ts, product.service.ts,                     │
│    inventory.service.ts, backup.service.ts,                 │
│    imageOptimization.service.ts (Sharp Pipeline)            │
└──────────────────────┬───────────────────────────────┬──────┘
                       │                               │
┌──────────────────────▼───────┐       ┌───────────────▼──────┐
│      Data Access Layer       │       │ Local Storage Engine │
│  Prisma ORM Client Singleton │       │ Multer + Sharp WebP  │
│  Self-Healing Offline Fallback│       │ JSON / Zip Backups   │
└──────────────┬───────────────┘       └───────────────┬──────┘
               │                                       │
        PostgreSQL 5432                           Local Host
       (Local Container)                   (storage/uploads, backups)
```

### Layer Responsibilities

1. **Routing & Middleware Layer (`server/src/routes/`, `server/src/middleware/`)**:
   - `auth.middleware.ts`: Verifies JSON Web Tokens (JWT) from HTTP-only cookies or Authorization headers.
   - `rateLimiter.middleware.ts`: Prevents brute-force attacks on authentication (20 attempts / 15m) and general endpoints (300 req / 15m).
   - `validation.middleware.ts`: Enforces strict schema validation using Zod before requests hit business logic.
   - `error.middleware.ts`: Centralized exception handler converting operational errors into standardized JSON envelopes.

2. **Controller Layer (`server/src/controllers/`)**:
   - Decoupled from database logic.
   - Translates HTTP inputs (params, query, body) into service calls.
   - Dispatches unified JSON responses using `ApiResponse.success()`, `ApiResponse.created()`, and `ApiResponse.paginated()`.

3. **Domain Service Layer (`server/src/services/`)**:
   - Contains pure business rules and domain logic.
   - `AuthService`: Password hashing (Bcrypt 12 rounds), account lockout after 5 failed attempts, refresh token rotation.
   - `ProductService`: Catalog queries, multi-criteria filtering, soft-delete lifecycle, related formulation recommendations.
   - `InventoryService`: Stock In / Stock Out tracking, minimum warehouse safety buffer alerts, movement audit logs.
   - `BackupService`: Automated JSON snapshots and maximum zlib-compressed `.zip` media archives.
   - `ImageOptimizationService`: Automated Sharp pipeline converting uploads into WebP and generating 320x320 thumbnails.

4. **Data Access & Storage Layer (`server/src/config/`, `server/prisma/`)**:
   - Normalized PostgreSQL schema managed via Prisma ORM.
   - Dual-mode resilience: when PostgreSQL is offline or unreachable, the system automatically falls back to an in-memory store so UI evaluation never crashes.

---

## 3. Database Schema Design & Normalization

The database adheres to 3NF normalization rules across core models:

| Entity | Purpose | Key Attributes |
| :--- | :--- | :--- |
| `User` | User identity & authentication | `id`, `email`, `passwordHash`, `role`, `failedLoginAttempts`, `lockedUntil` |
| `RefreshToken` | Long-lived session management | `token`, `userId`, `expiresAt`, `isRevoked` |
| `Category` | Hierarchical catalog structure | `name`, `slug`, `parentId`, `displayOrder`, `isDeleted` |
| `Product` | Classical formulation registry | `name`, `slug`, `sku`, `price`, `stock`, `dosage`, `isDeleted` |
| `InventoryBatch`| Factory batch tracking | `batchNumber`, `productId`, `quantity`, `mfdDate`, `expiryDate`, `warehouseLocation` |
| `Dealer` | B2B stockist network | `companyName`, `contactPerson`, `gstNumber`, `status`, `city`, `state` |
| `Enquiry` | Lead & patient consultation requests| `name`, `email`, `phone`, `inquiryType`, `message`, `status` |
| `CareerApplication`| HR recruitment records | `applicantName`, `position`, `experience`, `resumeUrl`, `status` |
| `BlogPost` | Clinical research articles | `title`, `slug`, `content`, `category`, `status`, `readTime` |
| `Banner` | Storefront marketing displays | `title`, `bannerType`, `imageUrl`, `ctaLink`, `displayOrder` |
| `ActivityLog` | Immutable audit trail | `userId`, `action`, `module`, `details`, `ipAddress` |
| `DatabaseBackup`| Historical local snapshots | `filename`, `sizeBytes`, `backupType`, `path` |

---

## 4. Storage Architecture

```
storage/
  ├── uploads/
  │     ├── products/         # Formulation imagery & packaging
  │     ├── blogs/            # Research publication graphics
  │     ├── banners/          # Homepage sliders & promotional graphics
  │     ├── gallery/          # Solan manufacturing & lab photos
  │     ├── certificates/     # AYUSH & WHO-GMP credentials
  │     ├── catalogues/       # PDF product catalogues & clinical monographs
  │     ├── resumes/          # Candidate CVs
  │     └── prescriptions/    # Patient consultation uploads
  ├── backups/                # Offline database JSON dumps & compressed .zip media archives
  └── logs/                   # Winston error.log, security.log, combined.log
```
