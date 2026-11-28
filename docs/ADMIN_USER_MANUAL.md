# AARV Pharmaceutical — Administrator User Manual

Welcome to the **AARV Pharmaceutical Operations and Administration Portal**. This guide is designed for pharmaceutical administrative staff, regulatory officers, inventory managers, and medical sales administrators.

---

## 1. Accessing the Admin Dashboard

- **URL**: `http://localhost:3000/dashboard/admin` (or `http://SERVER-IP:3000/dashboard/admin` on LAN).
- **Default Super Admin Credentials**:
  - **Email**: `admin@aarvpharmaceutical.com`
  - **Password**: `Admin@123456`
- **Security Notice**:
  - Password attempts are rate-limited. Five consecutive incorrect attempts will automatically lock the account for 15 minutes.
  - All admin logins, logouts, and administrative actions are logged in `storage/logs/security.log`.

---

## 2. Dashboard Navigation & Role-Based Access

The dashboard provides role-segregated navigation:

| Role | Access Scope |
| :--- | :--- |
| **SUPER_ADMIN** | Unrestricted access: Products, Inventory, Backups, Users, Inquiries, Dealers, Content, Audit Logs. |
| **ADMIN** | Product management, Category updates, Inventory adjustments, Career applications, Inquiries. |
| **STAFF / MANAGER** | View catalogs, Process customer inquiries, Update stock levels, View dealer submissions. |

---

## 3. Product Catalog Management

Navigate to **Products** in the sidebar.

```mermaid
flowchart LR
    A[Add New Product] --> B[Enter Formulation Details]
    B --> C[Set Pricing & Stock]
    C --> D[Upload High-Res Packaging Image]
    D --> E[Sharp Auto-Compresses to WebP]
    E --> F[Select Status: DRAFT / PUBLISHED]
```

### Adding a New Product Formulation
1. Click **+ Add Formulation**.
2. **Basic Information**:
   - **Product Name**: e.g., `AARV Pain Relief Oil (100ml)`.
   - **SKU**: Unique internal code, e.g., `AARV-OIL-100`.
   - **Category**: Select from dropdown (e.g., *Ayurvedic Oils*, *Herbal Syrups*, *Capsules & Tablets*).
   - **Therapeutic Category**: Select condition (e.g., *Joint Pain*, *Digestive Health*, *Immunity*).
3. **Medical & Regulatory Specifications**:
   - **Key Active Ingredients**: Comma-separated list with botanical names and potencies (e.g., *Maha Vishgarbha Taila 15%, Gandhapura Taila 10%*).
   - **Dosage & Administration**: Standard physician instructions (e.g., *Apply 5-10 drops on affected area twice daily*).
   - **Prescription Required**: Check box if Schedule E1/Ayurvedic prescription is mandated.
4. **Media & Packaging**:
   - Upload clear PNG/JPEG image of primary packaging.
   - The backend automatically optimizes the image into WebP format and creates a 320x320 thumbnail for fast storefront rendering.
5. **Publishing**:
   - Set status to **PUBLISHED** for immediate storefront visibility, or **DRAFT** to save for regulatory review.

### Bulk Actions
- Select multiple products via the checkboxes to perform **Bulk Publish**, **Bulk Archive**, or **Bulk Delete**.

---

## 4. Batch & Inventory Management

Navigate to **Inventory** in the sidebar.

Pharmaceutical compliance requires precise batch tracking, manufacturing/expiry date visibility, and minimum buffer thresholds.

### Registering Stock In / New Batch
1. Click **Stock In / New Batch**.
2. Select Product formulation from the dropdown.
3. Enter **Batch Number** (e.g., `BATCH-2025-04A`).
4. Enter **Manufacturing Date** and **Expiry Date**.
5. Specify **Quantity Added** (units) and **Cost Price per Unit**.
6. Click **Confirm Inwarding**. The total inventory value and available stock will instantly update.

### Stock Out / Dispensing / Wholesale Dispatch
1. Click **Stock Out / Dispatch**.
2. Select Product and Batch Number.
3. Enter **Quantity Dispatched** and select **Reason** (*Wholesale Order Dispatch*, *Clinical Sample*, *Damaged/Expired Quarantine*).
4. System automatically prevents negative inventory (overdraft protection).

### Stock Buffer Status Badges
- 🟢 **IN STOCK**: Stock exceeds minimum reorder threshold (> 50 units).
- 🟡 **LOW STOCK**: Stock is between 10 and 50 units. Order reorder immediately.
- 🔴 **CRITICAL LOW**: Stock is below 10 units. Automatic warning triggered in dashboard.

---

## 5. Wholesale Dealer & Distributor Verification

Navigate to **Dealers / Franchise** in the sidebar.

1. Prospective PCD Pharma Franchise partners and wholesale stockists submit applications via the public `/franchise` portal.
2. Review applicant's **Drug License Number (D.L. No.)**, **GSTIN**, requested **Territory/District**, and annual turnover estimate.
3. Click **Approve Partner** to grant authorized distributor status, or **Decline** with notes.

---

## 6. Doctor & Patient Inquiries

Navigate to **Inquiries** in the sidebar.

- View general inquiries, dosage questions, third-party manufacturing requests, and bulk order quotation inquiries.
- Mark inquiries as **NEW**, **IN_REVIEW**, or **RESOLVED**.
- Filter by date range or inquiry category.

---

## 7. Career & Job Applications

Navigate to **Careers** in the sidebar.

- View applications submitted by medical representatives, formulation chemists, quality assurance officers, and warehouse operators.
- Download resumes (stored securely in `storage/uploads/resumes/` on the server).
- Update candidate application status: *Received*, *Interview Scheduled*, *Selected*, *Archived*.

---

## 8. Database & Media Disaster Recovery Snapshots

Navigate to **System Settings** → **Backups** (Super Admin Only).

### Creating a Manual Snapshot
1. Click **Create Immediate Backup**.
2. Choose backup scope:
   - **Database Snapshot Only**: Generates a fast JSON snapshot of all database tables.
   - **Full Archive (Database + Media)**: Compresses the database snapshot and all uploaded documents, packaging images, and certificates into a timestamped `.zip` file.
3. The backup file is written to `storage/backups/`.

### Restoring from a Snapshot
1. In the backup list, locate the snapshot you wish to restore.
2. Click **Restore**.
3. Confirm the modal prompt. The database will safely restore to the exact state of that snapshot.
