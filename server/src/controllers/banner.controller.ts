import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { BannerType } from '@prisma/client';

let localBanners: Array<any> = [
  {
    id: 'ban-01',
    title: 'Pure Himalayan Herbal Formulations',
    subtitle: 'GMP-certified Ayurvedic medicines crafted from high-altitude botanicals',
    imageUrl: '/images/hero-ayurveda.jpg',
    ctaLink: '/shop',
    bannerType: 'HOMEPAGE_HERO',
    displayOrder: 1,
    isActive: true,
    startDate: new Date('2026-01-01').toISOString(),
    endDate: null,
  },
  {
    id: 'ban-02',
    title: 'Paralytic-Go Oil Special Clinic Pack',
    subtitle: 'Standardized for neuromuscular mobility and stroke recovery support',
    imageUrl: '/images/banner-paralytic.jpg',
    ctaLink: '/product/paralytic-go-oil',
    bannerType: 'HOMEPAGE_HERO',
    displayOrder: 2,
    isActive: true,
    startDate: new Date('2026-01-01').toISOString(),
    endDate: null,
  },
  {
    id: 'ban-03',
    title: 'Ayush Kwath Kadha Immunity Drive',
    subtitle: 'Ministry of AYUSH certified classical antiviral formulation',
    imageUrl: '/images/banner-kadha.jpg',
    ctaLink: '/product/ayush-kwath-kadha',
    bannerType: 'PROMO_STRIP',
    displayOrder: 1,
    isActive: true,
    startDate: new Date('2026-01-01').toISOString(),
    endDate: null,
  },
];

export async function getBanners(req: Request, res: Response): Promise<void> {
  try {
    const { type, activeOnly } = req.query;

    try {
      const where: any = {};
      if (type) where.bannerType = type as BannerType;
      if (activeOnly === 'true') where.isActive = true;

      const dbBanners = await prisma.banner.findMany({
        where,
        orderBy: { displayOrder: 'asc' },
      });
      if (dbBanners && dbBanners.length > 0) {
        res.json({ success: true, count: dbBanners.length, data: dbBanners });
        return;
      }
    } catch (e) {}

    let filtered = [...localBanners];
    if (type) filtered = filtered.filter((b) => b.bannerType === type);
    if (activeOnly === 'true') filtered = filtered.filter((b) => b.isActive);

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createBanner(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { title, subtitle, imageUrl, ctaLink, targetUrl, bannerType, type, displayOrder, sortOrder, isActive, startDate, endDate } = req.body;
    const finalType = (bannerType || type || 'HOMEPAGE_HERO') as BannerType;
    const finalLink = ctaLink || targetUrl || '/shop';
    const finalOrder = parseInt(String(displayOrder ?? sortOrder ?? 0), 10);

    try {
      const dbBanner = await prisma.banner.create({
        data: {
          title,
          subtitle,
          imageUrl,
          ctaLink: finalLink,
          bannerType: finalType,
          displayOrder: finalOrder,
          isActive: isActive !== undefined ? Boolean(isActive) : true,
          startDate: startDate ? new Date(startDate) : new Date(),
          endDate: endDate ? new Date(endDate) : null,
        },
      });
      res.status(201).json({ success: true, message: 'Banner created', data: dbBanner });
      return;
    } catch (e) {}

    const newBanner = {
      id: `ban-${Date.now()}`,
      title,
      subtitle,
      imageUrl,
      ctaLink: finalLink,
      bannerType: finalType,
      displayOrder: finalOrder,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      startDate: startDate || new Date().toISOString(),
      endDate: endDate || null,
    };
    localBanners.push(newBanner);

    res.status(201).json({ success: true, message: 'Banner created locally', data: newBanner });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateBanner(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updateData = req.body;

    try {
      const updated = await prisma.banner.update({
        where: { id },
        data: updateData,
      });
      res.json({ success: true, message: 'Banner updated', data: updated });
      return;
    } catch (e) {}

    const index = localBanners.findIndex((b) => b.id === id);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Banner not found' });
      return;
    }

    localBanners[index] = { ...localBanners[index], ...updateData };
    res.json({ success: true, message: 'Banner updated locally', data: localBanners[index] });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteBanner(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    try {
      await prisma.banner.delete({ where: { id } });
      res.json({ success: true, message: 'Banner deleted' });
      return;
    } catch (e) {}

    localBanners = localBanners.filter((b) => b.id !== id);
    res.json({ success: true, message: 'Banner deleted locally' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}
