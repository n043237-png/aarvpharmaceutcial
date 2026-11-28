import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { INITIAL_CATEGORIES, INITIAL_CONCERNS } from '../data/mockData.js';

export async function getCategories(_req: Request, res: Response): Promise<void> {
  try {
    try {
      const dbCategories = await prisma.category.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' },
        include: { _count: { select: { products: true } } },
      });

      if (dbCategories && dbCategories.length > 0) {
        res.json({ success: true, source: 'database', data: dbCategories });
        return;
      }
    } catch (e) {
      // Fallback
    }

    res.json({ success: true, source: 'offline_store', data: INITIAL_CATEGORIES });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getConcerns(_req: Request, res: Response): Promise<void> {
  try {
    try {
      const dbConcerns = await prisma.concern.findMany({
        orderBy: { displayOrder: 'asc' },
        include: { _count: { select: { products: true } } },
      });

      if (dbConcerns && dbConcerns.length > 0) {
        res.json({ success: true, source: 'database', data: dbConcerns });
        return;
      }
    } catch (e) {
      // Fallback
    }

    res.json({ success: true, source: 'offline_store', data: INITIAL_CONCERNS });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
