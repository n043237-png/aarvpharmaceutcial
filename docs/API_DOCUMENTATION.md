# AARV Pharmaceutical — REST API Documentation

Base URL: `http://localhost:5000/api/v1`  
Interactive Swagger UI: `http://localhost:5000/api/docs`  
OpenAPI 3.0 Spec JSON: `http://localhost:5000/api/docs.json`  

---

## 1. Authentication & Security Endpoints (`/auth`)

### 1.1 POST `/auth/login`
Authenticates a user and returns an access token and refresh token. Also sets an HTTP-only cookie `aarv_token`.

- **Rate Limit**: 20 requests per 15 minutes
- **Request Body**:
  ```json
  {
    "email": "admin@aarvpharmaceutical.com",
    "password": "aarv_admin_pass",
    "rememberMe": true
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "statusCode": 200,
    "message": "Authentication successful.",
    "data": {
      "user": {
        "id": "admin-01",
        "email": "admin@aarvpharmaceutical.com",
        "fullName": "Master Administrator",
        "role": "SUPER_ADMIN",
        "permissions": ["VIEW", "CREATE", "EDIT", "DELETE", "EXPORT", "BACKUP"]
      },
      "tokens": {
        "accessToken": "eyJhbGciOi...",
        "refreshToken": "eyJhbGciOi...",
        "expiresIn": "1d"
      }
    }
  }
  ```

### 1.2 POST `/auth/register`
Creates a new customer or doctor account.
- **Request Body**:
  ```json
  {
    "fullName": "Dr. Sunil Kashyap",
    "email": "sunil.kashyap@gmail.com",
    "password": "SecurePassword2026!",
    "phone": "+91 98111 22334",
    "role": "CUSTOMER"
  }
  ```
- **Response (201 Created)**

### 1.3 POST `/auth/refresh-token`
Rotates access token using a valid refresh token.
- **Request Body**: `{ "refreshToken": "..." }`
- **Response (200 OK)**: `{ "accessToken": "..." }`

### 1.4 POST `/auth/forgot-password` & `/auth/reset-password`
Generates a 1-hour secure password reset token and resets password upon verification.

### 1.5 GET `/auth/profile`
Returns current authenticated session user.
- **Header**: `Authorization: Bearer <token>`
- **Response (200 OK)**

---

## 2. Formulation Catalog Endpoints (`/products`)

### 2.1 GET `/products`
Returns paginated list of active formulations.
- **Query Parameters**:
  - `page`: Page index (default: `1`)
  - `limit`: Items per page (default: `12`)
  - `search`: Keyword string matching title, brief, or SKU
  - `category`: Category slug (e.g., `classical-syrups`, `pain-relief-oils`)
  - `concern`: Therapeutic indication slug (e.g., `chronic-joint-pain-mobility`)
  - `sort`: `newest` | `price_asc` | `price_desc` | `rating`
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 8,
    "data": [...],
    "meta": {
      "page": 1,
      "limit": 12,
      "total": 8,
      "totalPages": 1,
      "hasNextPage": false,
      "hasPrevPage": false
    }
  }
  ```

### 2.2 GET `/products/:slug`
Retrieves detailed clinical profile, botanical ingredients, dosage instructions, and laboratory specifications for a single formulation.

### 2.3 GET `/products/related/:slug`
Retrieves complementary formulations from the same therapeutic indication category.

### 2.4 POST `/products` (Admin Protected)
Registers a new Ayurvedic formulation.
- **Headers**: `Authorization: Bearer <admin_token>`
- **Request Body**:
  ```json
  {
    "name": "AARV Paralytic-Go Oil",
    "sku": "AARV-PGO-200",
    "brief": "Intensive 32-herb classical medicated oil for chronic neuromuscular pain.",
    "description": "Formulated through authentic Kshirapaka processing...",
    "price": 849,
    "compareAtPrice": 1199,
    "stock": 45,
    "dosage": "Apply 10-15 ml warm oil gently twice daily.",
    "benefits": ["Rapidly alleviates joint stiffness", "Stimulates nerve pathways"],
    "categorySlug": "pain-relief-oils",
    "isBestSeller": true,
    "isFeatured": true
  }
  ```
- **Response (201 Created)**

### 2.5 PUT `/products/:id` & DELETE `/products/:id`
Updates formulation details or soft-deletes a product from active display.

### 2.6 POST `/products/bulk`
Applies bulk actions (`DELETE`, `PUBLISH`, `ARCHIVE`) to an array of product IDs.

---

## 3. Warehouse & Inventory Endpoints (`/admin/inventory`)

### 3.1 GET `/admin/inventory/batches`
Lists all factory finished goods batches with stock level badges.
- **Headers**: `Authorization: Bearer <admin_token>`

### 3.2 POST `/admin/inventory/batches`
Registers a new production batch intake from the Solan formulation facility.

### 3.3 POST `/admin/inventory/adjust/:batchId`
Performs stock adjustments (Intake or Dispatch).
- **Request Body**:
  ```json
  {
    "type": "STOCK_OUT",
    "quantity": 12,
    "reason": "Wholesale Dealer Dispatch: Sanjeevani Ayurvedic Agency"
  }
  ```

### 3.4 GET `/admin/inventory/logs`
Returns the chronological audit trail of all warehouse stock movements.

---

## 4. Media & Local File Uploads (`/upload`)

### 4.1 POST `/upload`
Uploads and automatically optimizes a single image (converts to WebP, generates thumbnail, saves to `storage/uploads/{category}`).
- **Form Data**:
  - `file`: Binary file
  - `category`: `products` | `banners` | `resumes` | `lab_reports` | `catalogues`
- **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "filename": "hero-ayurveda.webp",
      "mimeType": "image/webp",
      "size": 182400,
      "url": "/uploads/banners/hero-ayurveda.webp",
      "thumbnailUrl": "/uploads/banners/hero-ayurveda-thumb.webp",
      "storage": "local_disk"
    }
  }
  ```

---

## 5. Backups & Disaster Recovery (`/admin/backups`)

### 5.1 POST `/admin/backups`
Generates an immediate offline JSON database snapshot or media `.zip` archive on the local host disk.
- **Request Body**: `{ "type": "DATABASE_JSON" }` or `{ "type": "MEDIA_ZIP" }`
- **Response (201 Created)**

### 5.2 GET `/admin/backups`
Lists all historical offline backup files stored in `storage/backups/`.

### 5.3 GET `/admin/backups/download/:filename`
Directly downloads the specified backup file from local storage.

### 5.4 POST `/admin/backups/restore`
Restores local application state from a verified snapshot file.

---

## 6. System Telemetry & Logs (`/admin/logs`)

### 6.1 GET `/admin/logs?type=error|security|combined`
Reads and returns the latest 100 log entries directly from `storage/logs/` on the server disk.
