/**
 * AARV Pharmaceutical - CRM & Sales Pipeline Service
 * Manages healthcare leads, clinic visits, franchise inquiries, sales pipeline stages,
 * call logs, follow-up reminders, and dealer onboarding conversions.
 */

import logger from '../config/logger.js';

export type LeadPipelineStage =
  | 'LEAD_NEW'
  | 'CONTACTED'
  | 'SAMPLES_SENT'
  | 'TRIAL_EVALUATION'
  | 'COMMERCIAL_TERMS'
  | 'WON_DEALER'
  | 'LOST';

export interface CrmLead {
  id: string;
  name: string;
  organization: string;
  type: 'PCD_FRANCHISE' | 'DOCTOR_CLINIC' | 'HOSPITAL_STOCKIST' | 'THIRD_PARTY_MANUFACTURING' | 'RETAIL_CHEMIST';
  email: string;
  phone: string;
  city: string;
  state: string;
  estimatedAnnualValue: number;
  stage: LeadPipelineStage;
  assignedSalesOfficer: string;
  source: 'WEBSITE_FORM' | 'DOCTOR_SEMINAR' | 'AYUSH_EXPO' | 'FIELD_SALES_VISIT' | 'WHATSAPP';
  activities: Array<{
    id: string;
    type: 'CALL' | 'MEETING' | 'SAMPLE_DISPATCH' | 'NOTE';
    title: string;
    details: string;
    timestamp: string;
    performedBy: string;
  }>;
  nextFollowUpDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export class CrmService {
  private leads: Map<string, CrmLead> = new Map();

  constructor() {
    this.seedSampleLeads();
  }

  private seedSampleLeads() {
    const lead1: CrmLead = {
      id: 'lead-101',
      name: 'Dr. Vivek Swaminathan (MD Ayurveda)',
      organization: 'AyurSanjivani Multispecialty Clinic & Panchakarma',
      type: 'DOCTOR_CLINIC',
      email: 'dr.swami@ayursanjivani.org',
      phone: '+91 98450 11982',
      city: 'Bengaluru',
      state: 'Karnataka',
      estimatedAnnualValue: 600000,
      stage: 'SAMPLES_SENT',
      assignedSalesOfficer: 'Sunil Mathur',
      source: 'AYUSH_EXPO',
      activities: [
        {
          id: 'act-1',
          type: 'MEETING',
          title: 'Met at AYUSH National Summit 2026',
          details: 'Dr. Swaminathan treats 40+ osteoarthritis patients weekly. Highly interested in Paralytic Go Oil clinical batch data.',
          timestamp: '2026-11-12T11:00:00Z',
          performedBy: 'Sunil Mathur',
        },
        {
          id: 'act-2',
          type: 'SAMPLE_DISPATCH',
          title: 'Dispatched 6 Clinical Sample Bottles',
          details: 'Sent 6 units of AARV Paralytic Go Oil 100ml via BlueDart AWB 994412 for patient trial evaluation.',
          timestamp: '2026-11-15T15:30:00Z',
          performedBy: 'Solan Dispatch Desk',
        },
      ],
      nextFollowUpDate: '2026-11-28',
      createdAt: '2026-11-12T11:00:00Z',
      updatedAt: '2026-11-15T15:30:00Z',
    };

    const lead2: CrmLead = {
      id: 'lead-102',
      name: 'Gaurav Aggarwal',
      organization: 'Aggarwal Pharma & Surgical Agencies',
      type: 'PCD_FRANCHISE',
      email: 'gaurav@aggarwalpharma.com',
      phone: '+91 94170 88223',
      city: 'Ludhiana',
      state: 'Punjab',
      estimatedAnnualValue: 1800000,
      stage: 'COMMERCIAL_TERMS',
      assignedSalesOfficer: 'Er. Rajesh Bhardwaj',
      source: 'WEBSITE_FORM',
      activities: [
        {
          id: 'act-3',
          type: 'CALL',
          title: 'Franchise Territory Discussion',
          details: 'Discussed exclusive district monopoly for Ludhiana & Jalandhar. Requested 35% margin tier with 30-day credit window.',
          timestamp: '2026-11-18T16:00:00Z',
          performedBy: 'Er. Rajesh Bhardwaj',
        },
      ],
      nextFollowUpDate: '2026-11-26',
      createdAt: '2026-11-18T10:00:00Z',
      updatedAt: '2026-11-18T16:00:00Z',
    };

    this.leads.set(lead1.id, lead1);
    this.leads.set(lead2.id, lead2);
  }

  public getAllLeads(): CrmLead[] {
    return Array.from(this.leads.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public createLead(data: Omit<CrmLead, 'id' | 'activities' | 'createdAt' | 'updatedAt'>): CrmLead {
    const id = `lead-${Date.now()}`;
    const newLead: CrmLead = {
      ...data,
      id,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'NOTE',
          title: 'Lead Enrolled in CRM',
          details: `Inbound prospect captured via ${data.source}`,
          timestamp: new Date().toISOString(),
          performedBy: data.assignedSalesOfficer || 'System Auto-Capture',
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.leads.set(id, newLead);
    logger.info(`CRM Lead registered: ${newLead.name} (${newLead.organization}) - Est: ₹${newLead.estimatedAnnualValue}`);
    return newLead;
  }

  public updateLeadStage(id: string, stage: LeadPipelineStage, notes?: string): CrmLead {
    const lead = this.leads.get(id);
    if (!lead) throw new Error('Lead not found.');
    lead.stage = stage;
    lead.updatedAt = new Date().toISOString();
    lead.activities.push({
      id: `act-${Date.now()}`,
      type: 'NOTE',
      title: `Pipeline Stage Updated to ${stage}`,
      details: notes || `Moved to ${stage}`,
      timestamp: new Date().toISOString(),
      performedBy: 'Sales Administrator',
    });
    return lead;
  }

  public addLeadActivity(
    id: string,
    activity: { type: 'CALL' | 'MEETING' | 'SAMPLE_DISPATCH' | 'NOTE'; title: string; details: string; performedBy: string }
  ): CrmLead {
    const lead = this.leads.get(id);
    if (!lead) throw new Error('Lead not found.');
    lead.activities.push({
      ...activity,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
    });
    lead.updatedAt = new Date().toISOString();
    return lead;
  }
}

export const crmService = new CrmService();
