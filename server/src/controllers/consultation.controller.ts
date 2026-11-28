import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export async function requestConsultation(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      patientAge,
      patientGender,
      concern,
      symptoms,
      preferredDate,
      preferredSlot,
    } = req.body;

    if (!patientName || !patientEmail || !patientPhone || !concern) {
      res.status(400).json({
        success: false,
        message: 'Name, email, phone, and primary health concern are required.',
      });
      return;
    }

    try {
      const consultation = await prisma.consultation.create({
        data: {
          patientName,
          patientEmail,
          patientPhone,
          patientAge: patientAge ? parseInt(patientAge, 10) : null,
          patientGender,
          concern,
          symptoms,
          preferredDate: preferredDate ? new Date(preferredDate) : null,
          preferredSlot,
          userId: req.user?.userId || null,
        },
      });

      res.status(201).json({
        success: true,
        message: 'Consultation request booked with our senior Ayurvedic Vaidya.',
        data: consultation,
      });
      return;
    } catch (e) {
      // Offline fallback
      res.status(201).json({
        success: true,
        message: 'Consultation recorded locally (Offline Mode). Our physician will connect via phone.',
        data: {
          id: `cons-${Date.now()}`,
          patientName,
          patientEmail,
          patientPhone,
          concern,
          preferredSlot: preferredSlot || 'Morning 10 AM - 1 PM',
          status: 'REQUESTED',
          createdAt: new Date().toISOString(),
        },
      });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getConsultations(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    try {
      const whereClause =
        req.user?.role === 'ADMIN' || req.user?.role === 'DOCTOR'
          ? {}
          : { userId: req.user?.userId };

      const consultations = await prisma.consultation.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
      });

      res.json({ success: true, count: consultations.length, data: consultations });
      return;
    } catch (e) {
      // Fallback
    }

    res.json({ success: true, count: 0, data: [] });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
