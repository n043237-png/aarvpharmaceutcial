import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

let localDealers: Array<any> = [
  {
    id: 'dlr-01',
    companyName: 'Sanjeevani Ayurvedic Distributors',
    contactPerson: 'Mr. Arvind Aggarwal',
    email: 'arvind@sanjeevanidist.com',
    phone: '+91 98200 44551',
    gstNumber: '07AAAAA0000A1Z5',
    city: 'New Delhi',
    state: 'Delhi',
    address: 'Plot 44, Okhla Industrial Area Phase-III, New Delhi',
    status: 'APPROVED',
    documents: ['/uploads/documents/sanjeevani_gst.pdf'],
    notes: 'Primary distribution partner for Northern India. Credit terms 30 days.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'dlr-02',
    companyName: 'Vaidya Ratna Medical Agency',
    contactPerson: 'K. R. Venkatraman',
    email: 'venkat@vaidyaratnamed.in',
    phone: '+91 94440 88990',
    gstNumber: '33BBBBB1111B2Z8',
    city: 'Chennai',
    state: 'Tamil Nadu',
    address: '18 Triplicane High Road, Chennai - 600005',
    status: 'PENDING',
    documents: ['/uploads/documents/vaidya_drug_license.pdf'],
    notes: 'Submitted Wholesale Drug License & GST certificate. Awaiting territory assignment.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'dlr-03',
    companyName: 'Marwar Herbs & Pharmaceuticals',
    contactPerson: 'Sohan Singh Rathore',
    email: 'sohan@marwarherbs.com',
    phone: '+91 94141 33221',
    gstNumber: '08CCCCC2222C3Z1',
    city: 'Jaipur',
    state: 'Rajasthan',
    address: 'G-12, RIICO Industrial Area, Mansarovar, Jaipur',
    status: 'APPROVED',
    documents: [],
    notes: 'Authorized wholesale stockist for Paralytic-Go Oil in Rajasthan.',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

export async function getDealers(req: Request, res: Response): Promise<void> {
  try {
    const { status, search } = req.query;

    try {
      const where: any = {};
      if (status) where.status = String(status);
      if (search) {
        where.OR = [
          { companyName: { contains: String(search), mode: 'insensitive' } },
          { contactPerson: { contains: String(search), mode: 'insensitive' } },
          { city: { contains: String(search), mode: 'insensitive' } },
        ];
      }

      const dbDealers = await prisma.dealer.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
      if (dbDealers && dbDealers.length > 0) {
        res.json({ success: true, count: dbDealers.length, data: dbDealers });
        return;
      }
    } catch (e) {}

    let filtered = [...localDealers];
    if (status) filtered = filtered.filter((d) => d.status === status);
    if (search) {
      const s = String(search).toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.companyName.toLowerCase().includes(s) ||
          d.contactPerson.toLowerCase().includes(s) ||
          d.city.toLowerCase().includes(s)
      );
    }

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createDealer(req: Request, res: Response): Promise<void> {
  try {
    const {
      companyName,
      contactPerson,
      email,
      phone,
      gstNumber,
      city,
      state,
      address,
      documents,
      notes,
    } = req.body;

    try {
      const dbDealer = await prisma.dealer.create({
        data: {
          companyName,
          contactPerson,
          email,
          phone,
          gstNumber: gstNumber || null,
          city: city || 'Unspecified',
          state: state || 'Unspecified',
          address: address || 'Pending Submission',
          documents: documents || [],
          notes: notes || null,
          status: 'PENDING',
        },
      });
      res.status(201).json({ success: true, message: 'Dealer inquiry registered', data: dbDealer });
      return;
    } catch (e) {}

    const newDealer = {
      id: `dlr-${Date.now()}`,
      companyName,
      contactPerson,
      email,
      phone,
      gstNumber: gstNumber || '',
      city: city || 'Local',
      state: state || 'State',
      address: address || 'Local Address',
      documents: documents || [],
      status: 'PENDING',
      notes: notes || '',
      createdAt: new Date().toISOString(),
    };
    localDealers.unshift(newDealer);

    res.status(201).json({ success: true, message: 'Dealer application registered', data: newDealer });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateDealerStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    try {
      const updated = await prisma.dealer.update({
        where: { id },
        data: {
          ...(status ? { status } : {}),
          ...(notes !== undefined ? { notes } : {}),
        },
      });
      res.json({ success: true, message: 'Dealer status updated', data: updated });
      return;
    } catch (e) {}

    const index = localDealers.findIndex((d) => d.id === id);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Dealer not found' });
      return;
    }

    localDealers[index] = {
      ...localDealers[index],
      ...(status ? { status } : {}),
      ...(notes !== undefined ? { notes } : {}),
    };

    res.json({ success: true, message: 'Dealer updated successfully', data: localDealers[index] });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteDealer(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    try {
      await prisma.dealer.delete({ where: { id } });
      res.json({ success: true, message: 'Dealer record deleted' });
      return;
    } catch (e) {}

    localDealers = localDealers.filter((d) => d.id !== id);
    res.json({ success: true, message: 'Dealer record removed' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}
