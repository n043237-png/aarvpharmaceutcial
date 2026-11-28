import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db.js';
import { ApiResponse } from '../core/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

let localTestimonials: Array<any> = [
  {
    id: 't-1',
    authorName: 'Dr. Alok Nath Verma',
    authorRole: 'Senior Ayurvedic Medical Officer',
    organization: 'Himalayan Ayurvedic Hospital',
    content: 'Paralytic-Go Oil has demonstrated notable efficacy in reducing neuromuscular spasticity among stroke rehabilitation patients in our inpatient facility.',
    rating: 5,
    isFeatured: true,
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 't-2',
    authorName: 'Vaidya Rameshwar Dayal',
    authorRole: 'Rasashastra Consultant',
    organization: 'Pragya Ayurveda Niketan',
    content: 'The chromatographic purity and batch consistency of AARV Shastriya preparations adhere strictly to classical Ayurvedic Formulary of India (AFI) specifications.',
    rating: 5,
    isFeatured: true,
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
];

let localCertificates: Array<any> = [
  {
    id: 'c-1',
    title: 'Good Manufacturing Practices (WHO-GMP) Compliance',
    issuingBody: 'State AYUSH Licensing Authority, Himachal Pradesh',
    certNumber: 'HP-AYU-MFG-084-GMP',
    imageUrl: '/images/certificates/who-gmp-cert.png',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'c-2',
    title: 'ISO 9001:2015 Quality Management System',
    issuingBody: 'Bureau of International Certification',
    certNumber: 'ISO-9001-AARV-2024',
    imageUrl: '/images/certificates/iso-cert.png',
    displayOrder: 2,
    isActive: true,
  },
];

let localDownloads: Array<any> = [
  {
    id: 'd-1',
    title: 'AARV Master Product Catalogue 2026',
    description: 'Complete classical formulations portfolio with AFI references, clinical indications, and packaging specs.',
    fileUrl: '/uploads/catalogues/aarv_master_catalogue_2026.pdf',
    fileType: 'CATALOGUE',
    fileSizeBytes: 4850000,
    downloadCount: 342,
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'd-2',
    title: 'Paralytic-Go Oil Clinical Monograph & Pharmacopeial Standard',
    description: 'Phytochemical marker assay, transdermal mobility studies, and contraindication profiles.',
    fileUrl: '/uploads/catalogues/paralytic_go_monograph.pdf',
    fileType: 'MONOGRAPH',
    fileSizeBytes: 1820000,
    downloadCount: 218,
    displayOrder: 2,
    isActive: true,
  },
];

// Testimonials Handlers
export async function getTestimonials(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    try {
      const dbTestimonials = await prisma.testimonial.findMany({
        where: { isApproved: true },
        orderBy: { createdAt: 'desc' },
      });
      if (dbTestimonials.length > 0) {
        ApiResponse.success(res, dbTestimonials, 'Testimonials retrieved');
        return;
      }
    } catch (e) {}

    ApiResponse.success(res, localTestimonials, 'Testimonials retrieved');
  } catch (error) {
    next(error);
  }
}

export async function createTestimonial(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { authorName, authorRole, organization, content, rating } = req.body;
    const newTestimonial = {
      id: `t-${Date.now()}`,
      authorName,
      authorRole: authorRole || 'Ayurvedic Patient',
      organization,
      content,
      rating: Number(rating) || 5,
      isFeatured: false,
      isApproved: true,
      createdAt: new Date().toISOString(),
    };
    localTestimonials.unshift(newTestimonial);
    ApiResponse.created(res, newTestimonial, 'Testimonial submitted successfully');
  } catch (error) {
    next(error);
  }
}

// Certificates Handlers
export async function getCertificates(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    try {
      const dbCerts = await prisma.certificate.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' },
      });
      if (dbCerts.length > 0) {
        ApiResponse.success(res, dbCerts, 'Certificates retrieved');
        return;
      }
    } catch (e) {}

    ApiResponse.success(res, localCertificates, 'Certificates retrieved');
  } catch (error) {
    next(error);
  }
}

// Downloads Handlers
export async function getDownloads(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    try {
      const dbDownloads = await prisma.downloadItem.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' },
      });
      if (dbDownloads.length > 0) {
        ApiResponse.success(res, dbDownloads, 'Download items retrieved');
        return;
      }
    } catch (e) {}

    ApiResponse.success(res, localDownloads, 'Downloads retrieved');
  } catch (error) {
    next(error);
  }
}

export async function trackDownload(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const found = localDownloads.find((d) => d.id === id);
    if (found) {
      found.downloadCount += 1;
    }
    ApiResponse.success(res, { downloadCount: found?.downloadCount || 1 }, 'Download tracked');
  } catch (error) {
    next(error);
  }
}
