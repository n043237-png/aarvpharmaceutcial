/**
 * AARV Pharmaceutical - Dedicated Distributor Portal Service
 * Powers regional super-stockists and C&F (Clearing & Forwarding) agents:
 * Territory management, Dealer oversight, Commission ledgers, and Factory replenishment orders.
 */

import logger from '../config/logger.js';

export interface DistributorProfile {
  id: string;
  distributorCode: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber: string;
  assignedTerritories: string[];
  commissionRatePercent: number; // e.g. 6% super-stockist margin
  totalDealersAssigned: number;
  monthlySalesVolume: number;
  accumulatedCommission: number;
  status: 'ACTIVE' | 'PENDING' | 'SUSPENDED';
}

export interface TerritoryPerformance {
  territory: string;
  activeDealers: number;
  mtdSales: number;
  ytdSales: number;
  topProduct: string;
}

export class DistributorService {
  private distributors: Map<string, DistributorProfile> = new Map();

  constructor() {
    this.seedDistributors();
  }

  private seedDistributors() {
    const dist1: DistributorProfile = {
      id: 'dist-north-1',
      distributorCode: 'DIST-NZ-01',
      companyName: 'Apex Health Logistics & C&F Agency',
      contactPerson: 'Anurag Kashyap',
      email: 'distributor@aarvpharmaceutical.com',
      phone: '+91 98114 99887',
      gstNumber: '02AABCA9911D1Z4',
      assignedTerritories: [
        'Himachal Pradesh (Solan, Shimla, Mandi, Kangra)',
        'Punjab (Chandigarh, Mohali, Ludhiana)',
        'Delhi NCR (New Delhi, Noida, Gurugram, Ghaziabad)',
        'Haryana (Faridabad, Karnal, Panipat)',
      ],
      commissionRatePercent: 6.5,
      totalDealersAssigned: 42,
      monthlySalesVolume: 2450000,
      accumulatedCommission: 159250,
      status: 'ACTIVE',
    };

    this.distributors.set(dist1.id, dist1);
    this.distributors.set(dist1.email, dist1);
  }

  public getDistributorByEmail(email: string): DistributorProfile | undefined {
    return this.distributors.get(email.toLowerCase().trim());
  }

  public getDistributorById(id: string): DistributorProfile | undefined {
    return this.distributors.get(id);
  }

  public getTerritoryPerformance(distributorId: string): TerritoryPerformance[] {
    return [
      {
        territory: 'Delhi NCR Hub',
        activeDealers: 18,
        mtdSales: 1120000,
        ytdSales: 12450000,
        topProduct: 'AARV Paralytic Go Oil (100ml)',
      },
      {
        territory: 'Punjab & Chandigarh Tri-City',
        activeDealers: 14,
        mtdSales: 840000,
        ytdSales: 9100000,
        topProduct: 'AARV Ashwagandha Supreme',
      },
      {
        territory: 'Himachal Pradesh Home Territory',
        activeDealers: 10,
        mtdSales: 490000,
        ytdSales: 5400000,
        topProduct: 'AARV Piles Free Herbal Capsules',
      },
    ];
  }
}

export const distributorService = new DistributorService();
