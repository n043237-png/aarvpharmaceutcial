import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

let localApplications: Array<any> = [
  {
    id: 'app-001',
    applicantName: 'Dr. Vivek Sharma',
    email: 'dr.vivek.ayur@gmail.com',
    phone: '+91 98450 11223',
    position: 'Senior Ayurvedic Formulation Scientist (R&D)',
    experience: '7 Years',
    currentCtc: '₹ 12,00,000 P.A.',
    expectedCtc: '₹ 15,00,000 P.A.',
    noticePeriod: '30 Days',
    coverNote: 'Gold medalist from Gujarat Ayurved University with 7 years formulation development experience in Rasashastra & classical asavas/arishthas.',
    resumeUrl: '/uploads/resumes/dr_vivek_sharma_cv.pdf',
    status: 'SHORTLISTED',
    hrNotes: 'Strong research credentials. Scheduled for technical interview with Head of R&D.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'app-002',
    applicantName: 'Pooja Kashyap',
    email: 'pooja.kashyap@biotech.ac.in',
    phone: '+91 98104 55667',
    position: 'Quality Control / HPLC Analyst',
    experience: '4 Years',
    currentCtc: '₹ 6,50,000 P.A.',
    expectedCtc: '₹ 8,50,000 P.A.',
    noticePeriod: '15 Days',
    coverNote: 'M.Sc Analytical Chemistry with 4 years handling HPLC, GC-MS, and heavy metal atomic absorption spectroscopy in GMP pharma plant.',
    resumeUrl: '/uploads/resumes/pooja_kashyap_resume.pdf',
    status: 'INTERVIEWED',
    hrNotes: 'Completed round 1 technical interview. Awaiting lab practical evaluation.',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'app-003',
    applicantName: 'Rajesh Nair',
    email: 'rajesh.nair@pharmaops.com',
    phone: '+91 98711 99881',
    position: 'Production Manager - Solan Facility',
    experience: '10 Years',
    currentCtc: '₹ 16,00,000 P.A.',
    expectedCtc: '₹ 20,00,000 P.A.',
    noticePeriod: 'Immediate',
    coverNote: '10 years leading sterile liquids, herbal tablets, and oil packaging operations under WHO-GMP compliance.',
    resumeUrl: '/uploads/resumes/rajesh_nair_cv.pdf',
    status: 'PENDING',
    hrNotes: 'Under review by Plant Operations Director.',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
  },
];

export async function getApplications(req: Request, res: Response): Promise<void> {
  try {
    const { status, position } = req.query;

    try {
      const where: any = {};
      if (status) where.status = String(status);
      if (position) where.position = { contains: String(position), mode: 'insensitive' };

      const dbApps = await prisma.careerApplication.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
      if (dbApps && dbApps.length > 0) {
        res.json({ success: true, count: dbApps.length, data: dbApps });
        return;
      }
    } catch (e) {}

    let filtered = [...localApplications];
    if (status) filtered = filtered.filter((a) => a.status === status);
    if (position) filtered = filtered.filter((a) => a.position.toLowerCase().includes(String(position).toLowerCase()));

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createApplication(req: Request, res: Response): Promise<void> {
  try {
    const { fullName, applicantName, email, phone, position, experience, experienceYears, currentCtc, expectedCtc, noticePeriod, coverLetter, coverNote, resumeUrl } = req.body;
    const name = applicantName || fullName || 'Applicant';
    const exp = experience || (experienceYears ? `${experienceYears} Years` : 'Fresher');
    const note = coverNote || coverLetter || '';

    try {
      const dbApp = await prisma.careerApplication.create({
        data: {
          applicantName: name,
          email,
          phone,
          position,
          experience: exp,
          coverNote: note,
          resumeUrl: resumeUrl || '/uploads/resumes/default_applicant_cv.pdf',
        },
      });
      res.status(201).json({ success: true, message: 'Application submitted successfully', data: dbApp });
      return;
    } catch (e) {}

    const newApp = {
      id: `app-${Date.now()}`,
      applicantName: name,
      email,
      phone,
      position,
      experience: exp,
      currentCtc,
      expectedCtc,
      noticePeriod,
      coverNote: note,
      resumeUrl: resumeUrl || '/uploads/resumes/default_applicant_cv.pdf',
      status: 'PENDING',
      hrNotes: '',
      createdAt: new Date().toISOString(),
    };
    localApplications.unshift(newApp);

    res.status(201).json({ success: true, message: 'Application logged successfully', data: newApp });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateApplicationStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, hrNotes } = req.body;

    try {
      const updated = await prisma.careerApplication.update({
        where: { id },
        data: {
          ...(status ? { status } : {}),
          ...(hrNotes !== undefined ? { hrNotes } : {}),
        },
      });
      res.json({ success: true, message: 'Application updated', data: updated });
      return;
    } catch (e) {}

    const index = localApplications.findIndex((a) => a.id === id);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Application not found' });
      return;
    }

    localApplications[index] = {
      ...localApplications[index],
      ...(status ? { status } : {}),
      ...(hrNotes !== undefined ? { hrNotes } : {}),
    };

    res.json({ success: true, message: 'Application status updated', data: localApplications[index] });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteApplication(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    try {
      await prisma.careerApplication.delete({ where: { id } });
      res.json({ success: true, message: 'Application deleted from database' });
      return;
    } catch (e) {}

    localApplications = localApplications.filter((a) => a.id !== id);
    res.json({ success: true, message: 'Application removed' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}
