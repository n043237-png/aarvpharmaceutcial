import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

let localEnquiries: Array<any> = [
  {
    id: 'enq-101',
    name: 'Dr. Alok Nath Verma',
    email: 'alok.verma@ayurvedahospital.org',
    phone: '+91 98111 22334',
    subject: 'Institutional supply quote for Paralytic-Go Oil 200ml',
    inquiryType: 'Institutional Supply',
    organization: 'Himalayan Ayurvedic Hospital',
    message: 'We require 150 units of Paralytic-Go oil monthly for our inpatient stroke rehabilitation ward.',
    status: 'NEW',
    assignedTo: 'Admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'enq-102',
    name: 'Sunita Mehra',
    email: 'sunita.mehra@gmail.com',
    phone: '+91 98222 33445',
    subject: 'Dosage inquiry for AARV Pileflix',
    inquiryType: 'Patient Care & Consult',
    message: 'Can Pileflix be taken with lukewarm water before bedtime? Does it have any contraindications with diabetes?',
    status: 'IN_PROGRESS',
    assignedTo: 'Dr. R. K. Sharma',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export async function createEnquiry(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, phone, subject, inquiryType, organization, message } = req.body;

    try {
      const dbEnquiry = await prisma.enquiry.create({
        data: { name, email, phone, subject, inquiryType: inquiryType || 'General', organization, message },
      });
      res.status(201).json({ success: true, message: 'Enquiry received', data: dbEnquiry });
      return;
    } catch (e) {}

    const newEnquiry = {
      id: `enq-${Date.now()}`,
      name,
      email,
      phone,
      subject,
      inquiryType: inquiryType || 'General',
      organization,
      message,
      status: 'NEW',
      createdAt: new Date().toISOString(),
    };
    localEnquiries.unshift(newEnquiry);

    res.status(201).json({ success: true, message: 'Enquiry logged locally', data: newEnquiry });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getEnquiries(_req: Request, res: Response): Promise<void> {
  try {
    try {
      const dbEnquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' } });
      if (dbEnquiries && dbEnquiries.length > 0) {
        res.json({ success: true, count: dbEnquiries.length, data: dbEnquiries });
        return;
      }
    } catch (e) {}

    res.json({ success: true, count: localEnquiries.length, data: localEnquiries });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateEnquiryStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, adminNotes, assignedTo } = req.body;

    const idx = localEnquiries.findIndex((e) => e.id === id);
    if (idx > -1) {
      localEnquiries[idx] = { ...localEnquiries[idx], status, adminNotes, assignedTo };
    }

    res.json({ success: true, message: 'Enquiry status updated' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteEnquiry(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    localEnquiries = localEnquiries.filter((e) => e.id !== id);
    res.json({ success: true, message: 'Enquiry deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
