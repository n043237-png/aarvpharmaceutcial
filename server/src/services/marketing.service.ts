/**
 * AARV Pharmaceutical - Marketing Campaigns & Audience Segmentation Service
 * Orchestrates multi-channel healthcare promotions: WhatsApp broadcasts, SMS dosage reminders,
 * educational email sequences, and discount coupons with live conversion analytics.
 */

import logger from '../config/logger.js';

export interface MarketingCampaign {
  id: string;
  name: string;
  channel: 'WHATSAPP' | 'SMS' | 'EMAIL' | 'PUSH';
  targetSegment: 'ALL_CUSTOMERS' | 'CHRONIC_JOINT_PAIN' | 'ANORECTAL_CARE' | 'B2B_STOCKISTS' | 'INACTIVE_60_DAYS';
  couponCode?: string;
  subjectOrHeadline: string;
  messageContent: string;
  scheduledTime: string;
  status: 'DRAFT' | 'SCHEDULED' | 'SENT' | 'COMPLETED';
  metrics: {
    recipientsCount: number;
    deliveredCount: number;
    openedCount: number;
    clickedCount: number;
    ordersGenerated: number;
    revenueGenerated: number;
  };
  createdAt: string;
}

export class MarketingService {
  private campaigns: MarketingCampaign[] = [];

  constructor() {
    this.seedCampaigns();
  }

  private seedCampaigns() {
    this.campaigns = [
      {
        id: 'cmp-101',
        name: 'Winter Joint Mobility WhatsApp Broadcast',
        channel: 'WHATSAPP',
        targetSegment: 'CHRONIC_JOINT_PAIN',
        couponCode: 'AYURVEDA20',
        subjectOrHeadline: 'Prevent Winter Stiffness: 20% Off Paralytic Go Oil',
        messageContent: 'Namaste! As winter drops temperatures, Vata dosha naturally aggravates joint pain. Protect your mobility with AARV Paralytic Go Oil. Use code AYURVEDA20 for flat 20% off + free consultation.',
        scheduledTime: '2026-11-20T10:00:00Z',
        status: 'COMPLETED',
        metrics: {
          recipientsCount: 2450,
          deliveredCount: 2410,
          openedCount: 2190,
          clickedCount: 840,
          ordersGenerated: 184,
          revenueGenerated: 212500,
        },
        createdAt: '2026-11-18T10:00:00Z',
      },
      {
        id: 'cmp-102',
        name: 'B2B Stockist Early Bird Winter Order Scheme',
        channel: 'EMAIL',
        targetSegment: 'B2B_STOCKISTS',
        couponCode: 'DEALERBULK',
        subjectOrHeadline: 'AARV Q4 Trade Scheme: 10+1 Free on Fast-Moving Oils',
        messageContent: 'Dear Authorized Partner, Book your December bulk shipments by Nov 30 to avail an additional 5% cash discount or 10+1 carton scheme.',
        scheduledTime: '2026-11-25T09:30:00Z',
        status: 'SCHEDULED',
        metrics: {
          recipientsCount: 380,
          deliveredCount: 0,
          openedCount: 0,
          clickedCount: 0,
          ordersGenerated: 0,
          revenueGenerated: 0,
        },
        createdAt: '2026-11-22T14:00:00Z',
      },
    ];
  }

  public getAllCampaigns(): MarketingCampaign[] {
    return this.campaigns;
  }

  public createCampaign(data: Omit<MarketingCampaign, 'id' | 'createdAt' | 'metrics'>): MarketingCampaign {
    const newCamp: MarketingCampaign = {
      ...data,
      id: `cmp-${Date.now()}`,
      metrics: {
        recipientsCount: data.targetSegment === 'ALL_CUSTOMERS' ? 8500 : 1200,
        deliveredCount: 0,
        openedCount: 0,
        clickedCount: 0,
        ordersGenerated: 0,
        revenueGenerated: 0,
      },
      createdAt: new Date().toISOString(),
    };
    this.campaigns.unshift(newCamp);
    logger.info(`Marketing campaign created: "${newCamp.name}" via ${newCamp.channel}`);
    return newCamp;
  }
}

export const marketingService = new MarketingService();
