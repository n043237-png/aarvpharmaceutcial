# AARV Pharmaceutical — Modern Offline-First Ayurvedic & Pharmaceutical Healthcare Platform

An enterprise-grade, offline-first pharmaceutical web application for **AARV Pharmaceutical** built from scratch using clean architecture. Inspired by the sleek, high-trust, direct-to-consumer digital wellness experience of platforms like Kapiva, with original AARV branding, Ayurvedic pharmacology, and local offline infrastructure.

---

## 🌟 Architectural Highlights

- **Offline-First Localhost Architecture**: Runs 100% locally on `localhost`. **Zero dependencies on cloud services** like Firebase, Supabase, MongoDB Atlas, AWS S3, or Cloudinary.
- **Local Filesystem Media & Upload Engine**: Images, clinical prescriptions, laboratory test certificates, and marketing banners are stored directly on the local server disk (`server/uploads/`) and served via Express static mounts.
- **Local PostgreSQL + Prisma ORM**: Enterprise relational database schema containerized via Docker Compose (`postgres:16-alpine`), complete with health checks and volume persistence.
- **Resilient Fallback Data Layer**: Built-in hybrid store guarantees that if the local database is offline or restarting, the frontend seamlessly renders and handles interactions without failing.
- **Kapiva-Inspired Modern UX/UI**:
  - Deep botanical emerald & warm gold color palette
  - Interactive **Shop by Concern** system targeting Joint Stiffness, Piles Care, Uric Acid, Stress & Stamina, and Gut Detox
  - Sliding Cart Drawer with dynamic free shipping progress bar
  - Instant live search modal with trending pills
  - Free Ayurvedic Doctor (Vaidya) Tele-Consultation booking
  - Verified clinical trial statistics and NABL heavy-metal purity badges
- **Enterprise Clean Architecture**: Separation of concerns across Config, Controllers, Middleware, Services, Routes, and Types with strict Zod validation.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | [Next.js 14 (App Router)](https://nextjs.org/) + TypeScript |
| **Styling & Design System** | Tailwind CSS + Custom Design System + shadcn/ui patterns |
| **Animations & Motion** | [Framer Motion 11](https://www.framer.com/motion/) |
| **Client State Management**| [Zustand 5](https://zustand-demo.pmnd.rs/) with LocalStorage persistence |
| **Backend Framework** | [Node.js + Express](https://expressjs.com/) + TypeScript |
| **Database** | [PostgreSQL 16](https://www.postgresql.org/) + [Prisma ORM 5](https://www.prisma.io/) |
| **Containerization** | Docker & Docker Compose (PostgreSQL + pgAdmin) |
| **Local File Storage** | Multer disk storage with MIME validation & unique timestamp hashing |
| **Security & Auth** | JSON Web Tokens (JWT) + Bcrypt password hashing + Helmet + CORS |

---

## 📂 Project Directory Structure

```text
aarvpharmaceutical/
├── docker-compose.yml              # Local PostgreSQL 16 & pgAdmin container orchestration
├── package.json                    # Monorepo root workspaces script manager
├── .env.example                    # Complete documented environment variables template
├── .env                            # Active localhost configuration
├── README.md                       # Comprehensive architectural documentation
│
├── server/                         # Node.js + Express Offline-First API Backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   └── schema.prisma           # Relational schema (User, Product, Category, Concern, Order, Consultation, UploadedFile)
│   ├── uploads/                    # Local offline disk storage (auto-created on startup)
│   │   ├── products/               # Product imagery
│   │   ├── prescriptions/          # Patient medical prescriptions
│   │   ├── lab_reports/            # Heavy metal test certificates
│   │   ├── banners/                # Homepage & promotion assets
│   │   └── documents/              # Technical specifications & brochures
│   └── src/
│       ├── config/
│       │   ├── env.ts              # Zod-validated environment config
│       │   ├── db.ts               # Prisma Client with connection tester & error recovery
│       │   └── storage.ts          # Multer local storage configuration & dir initializer
│       ├── controllers/
│       │   ├── auth.controller.ts  # JWT login, register, me, logout
│       │   ├── product.controller.ts # Catalog search, filtering, and admin creation
│       │   ├── category.controller.ts # Categories and health concern endpoints
│       │   ├── order.controller.ts # Offline order placement & tracking
│       │   ├── consultation.controller.ts # Ayurvedic doctor booking & symptoms
│       │   └── upload.controller.ts # Multi-category local file disk upload handler
│       ├── data/
│       │   └── mockData.ts         # High-fidelity AARV clinical catalog & offline seed
│       ├── middleware/
│       │   ├── auth.middleware.ts  # JWT verification and Role-based guards (Admin/Doctor/Customer)
│       │   └── error.middleware.ts # Enterprise Zod and Multer error handler
│       ├── routes/
│       │   ├── auth.routes.ts      # /api/v1/auth
│       │   ├── product.routes.ts   # /api/v1/products
│       │   ├── category.routes.ts  # /api/v1/categories & /api/v1/concerns
│       │   ├── order.routes.ts     # /api/v1/orders
│       │   ├── consultation.routes.ts # /api/v1/consultations
│       │   ├── upload.routes.ts    # /api/v1/upload
│       │   └── index.ts            # Main API router & healthcheck
│       ├── utils/
│       │   ├── jwt.ts              # Local JWT sign & verify
│       │   └── password.ts         # Bcrypt hashing & salt verification
│       ├── seed.ts                 # Database seeding script for local PostgreSQL
│       └── server.ts               # Express bootstrap, Helmet, CORS, static uploads server
│
└── client/                         # Next.js 14 App Router + Tailwind CSS + Framer Motion
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts          # Custom Ayurvedic luxury botanical color palette
    ├── postcss.config.mjs
    ├── next.config.mjs             # Configured for local offline unoptimized image serving
    └── src/
        ├── app/
        │   ├── globals.css         # Custom herbal scrollbars & variables
        │   ├── layout.tsx          # Root layout with Header, Footer, Drawers & Modals
        │   ├── page.tsx            # Modern D2C Homepage
        │   ├── shop/page.tsx       # Catalog with interactive concern/category filters
        │   ├── product/[slug]/page.tsx # Detailed clinical product page with dosage & herbs
        │   ├── concern/[slug]/page.tsx # Physiological health concern landing page
        │   ├── consult/page.tsx    # Ayurvedic Vaidya intake & slot booking
        │   ├── checkout/page.tsx   # Offline-first checkout & confirmation
        │   ├── about/page.tsx      # Extraction science, NABL testing & heritage
        │   ├── auth/login/page.tsx # Customer & Admin authentication
        │   ├── dashboard/admin/page.tsx # Local database inspection & disk file uploader
        │   └── not-found.tsx       # Custom 404 page
        ├── components/
        │   ├── ui/                 # Button, Badge, Card, etc.
        │   ├── layout/             # AnnouncementBar, Header, Footer, CartDrawer, SearchModal
        │   ├── home/               # HeroSection, ConcernGrid, BestSellers, AyurvedicScience, DoctorConsultBanner
        │   └── shop/               # ProductCard
        ├── lib/
        │   ├── api.ts              # Resilient API client with automatic offline fallback
        │   ├── store.ts            # Zustand store (Cart, Auth, Modals) with LocalStorage
        │   ├── utils.ts            # Tailwind class merger & price formatter
        │   └── mockClientData.ts   # Synchronized clinical client catalog
        └── types/
            └── index.ts            # Unified TypeScript interfaces
```

---

## ⚡ Quick Start Guide (Localhost Setup)

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24)
- **npm** v10+
- **Docker Desktop** (optional, for local PostgreSQL container)

### 2. Install Dependencies
Dependencies are managed via workspaces:
```bash
npm install
```

### 3. Spin Up Local PostgreSQL (Docker)
Run the pre-configured local PostgreSQL container:
```bash
npm run docker:up
```
- **PostgreSQL**: `localhost:5432` (`aarv_admin` / `aarv_secure_pass_2026`)
- **pgAdmin 4**: `http://localhost:5050` (`admin@aarvpharmaceutical.com` / `aarv_admin_pass`)

### 4. Setup Database Schema & Seed Data
Generate the Prisma client and populate with AARV products:
```bash
npm run db:push
npm run db:seed
```

### 5. Launch Full Stack (Concurrently)
Start both the Express API (Port 5000) and Next.js Web App (Port 3000):
```bash
npm run dev
```

Visit the application in your browser:
- **Web Application**: [http://localhost:3000](http://localhost:3000)
- **API Server Healthcheck**: [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health)
- **Local Uploads Directory**: `http://localhost:5000/uploads/`

---

## 🔐 Default Local Offline Credentials

| Role | Email | Password | Access Level |
|---|---|---|---|
| **Master Admin** | `admin@aarvpharmaceutical.com` | `aarv_admin_pass` | Local Dashboard, File Uploader, Orders |
| **Ayurvedic Vaidya** | `dr.sharma@aarvpharmaceutical.com` | `doctor_sharma_pass` | Consultations, Patient Intakes |

---

## 🧪 Formulations Catalog Included

The system comes pre-seeded with authentic AARV Ayurvedic formulations researched from classical treatises:
1. **AARV Paralytic-Go Oil**: 32-herb classical medicated oil for chronic neuromuscular pain and joint mobility.
2. **AARV Pileflix Powder**: Classical anorectal care formulation for hemorrhoidal shrinkage and gentle colon transit.
3. **AARV Lauric Powder**: Botanical flavonoids for renal filtration and uric acid clearance.
4. **AARV Lysick Powder**: Hepatoprotective formula for lipid metabolism and liver revitalization.
5. **AARV Cyclociz Powder**: Stri-Roga botanical complex for endocrine rhythm and hormonal vitality.
6. **AARV Ashwagandha Supreme Powder**: Wildcrafted Nagori Withania somnifera with 5%+ withanolides assay.
7. **AARV Amritatav Kwath**: Classical coarse Kashayam decoction for mucosal immunity.
8. **AARV Brawny Formulation**: Gold-standard Vajikarana & Rasayana formula with purified Himalayan Shilajit.

---

## 🛡️ Clean Architecture & Enterprise Standards

- **Strict Type Safety**: End-to-end typing from database models to API responses and UI props.
- **Fail-Safe Offline Mode**: If PostgreSQL is offline, the API and Next.js client seamlessly use high-fidelity local fallback datasets so developers and users experience zero disruption.
- **Local Disk Privacy**: Patient consultations, uploaded files, and customer order records remain strictly confined to the local machine.
