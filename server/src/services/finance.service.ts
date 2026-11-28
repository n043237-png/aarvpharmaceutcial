/**
 * AARV Pharmaceutical - ERP Finance & GST Accounting Service
 * Powers executive cashflow visibility, revenue recognition, expense categorization,
 * and GST tax liability calculation for monthly return filings (GSTR-1 & GSTR-3B).
 */

export interface ExpenseRecord {
  id: string;
  category: 'RAW_BOTANICALS' | 'PACKAGING' | 'LOGISTICS_FREIGHT' | 'UTILITIES_PLANT' | 'MARKETING_ADS' | 'PAYROLL' | 'QUALITY_AUDIT';
  payeeName: string;
  invoiceNumber: string;
  amount: number;
  gstPaid: number; // Eligible for Input Tax Credit (ITC)
  paymentMode: 'NEFT_RTGS' | 'UPI' | 'CORPORATE_CARD';
  date: string;
  description: string;
  receiptAttachmentUrl?: string;
  approvedBy: string;
}

export interface FinancialSummary {
  period: string; // e.g. "Q4 2026 (Nov 2026)"
  grossRetailRevenue: number;
  grossWholesaleRevenue: number;
  totalGrossRevenue: number;
  totalOperatingExpenses: number;
  netOperatingIncome: number;
  operatingMarginPercent: number;
  gstSummary: {
    gstOutputCollected: number; // From customer & dealer sales
    gstInputCreditAvailable: number; // From raw material & packaging purchase
    netGstPayable: number;
  };
  expensesByCategory: Array<{ category: string; amount: number; percentage: number }>;
}

export class FinanceService {
  private expenses: ExpenseRecord[] = [];

  constructor() {
    this.seedSampleExpenses();
  }

  private seedSampleExpenses() {
    this.expenses = [
      {
        id: 'exp-1',
        category: 'RAW_BOTANICALS',
        payeeName: 'Shekhawati Herbal Agro Farms',
        invoiceNumber: 'INV-SHA-8891',
        amount: 960000,
        gstPaid: 48000,
        paymentMode: 'NEFT_RTGS',
        date: '2026-11-15',
        description: 'Purchase of 1,500kg Nagori Ashwagandha roots & 600kg Shuddha Guggulu',
        approvedBy: 'Director of Operations',
      },
      {
        id: 'exp-2',
        category: 'PACKAGING',
        payeeName: 'Hindustan Amber Glass Containers',
        invoiceNumber: 'HAG-2026-042',
        amount: 145000,
        gstPaid: 26100, // 18% packaging GST
        paymentMode: 'NEFT_RTGS',
        date: '2026-11-12',
        description: '10,000 Amber glass medicine bottles 100ml with leak-proof measuring caps',
        approvedBy: 'Er. Rajesh Bhardwaj',
      },
      {
        id: 'exp-3',
        category: 'LOGISTICS_FREIGHT',
        payeeName: 'Himachal Express Cargo Logistics',
        invoiceNumber: 'HEC-NOV-991',
        amount: 58000,
        gstPaid: 2900,
        paymentMode: 'NEFT_RTGS',
        date: '2026-11-18',
        description: 'Consolidated inter-warehouse truck transfers from Solan to Delhi & Mumbai hubs',
        approvedBy: 'Warehouse Manager',
      },
      {
        id: 'exp-4',
        category: 'UTILITIES_PLANT',
        payeeName: 'HP State Electricity Board (HPSEB)',
        invoiceNumber: 'ELEC-SLN-2026-11',
        amount: 74500,
        gstPaid: 0,
        paymentMode: 'NEFT_RTGS',
        date: '2026-11-05',
        description: 'Monthly industrial HT power consumption for steam boilers, pulverizers & HVAC',
        approvedBy: 'Plant Head',
      },
      {
        id: 'exp-5',
        category: 'QUALITY_AUDIT',
        payeeName: 'Shimla Analytical Testing Laboratories (NABL Accredited)',
        invoiceNumber: 'SATL-QC-401',
        amount: 32000,
        gstPaid: 5760,
        paymentMode: 'UPI',
        date: '2026-11-10',
        description: 'HPLC assay for Withanolide potency and ICP-MS heavy metal validation test runs',
        approvedBy: 'Head of Quality Assurance',
      },
    ];
  }

  public getFinancialSummary(): FinancialSummary {
    const grossRetailRevenue = 642000;
    const grossWholesaleRevenue = 2850000;
    const totalGrossRevenue = grossRetailRevenue + grossWholesaleRevenue;

    const totalOperatingExpenses = this.expenses.reduce((acc, e) => acc + e.amount, 0);
    const netOperatingIncome = totalGrossRevenue - totalOperatingExpenses;
    const operatingMarginPercent = Math.round((netOperatingIncome / totalGrossRevenue) * 1000) / 10;

    // GST: 5% output on medicines
    const gstOutputCollected = Math.round(totalGrossRevenue * 0.05 * 100) / 100;
    const gstInputCreditAvailable = this.expenses.reduce((acc, e) => acc + e.gstPaid, 0);
    const netGstPayable = Math.max(0, Math.round((gstOutputCollected - gstInputCreditAvailable) * 100) / 100);

    const catMap = new Map<string, number>();
    this.expenses.forEach((e) => {
      catMap.set(e.category, (catMap.get(e.category) || 0) + e.amount);
    });

    const expensesByCategory = Array.from(catMap.entries()).map(([category, amount]) => ({
      category,
      amount,
      percentage: Math.round((amount / totalOperatingExpenses) * 1000) / 10,
    }));

    return {
      period: 'Q4 2026 (November Current Fiscal Month)',
      grossRetailRevenue,
      grossWholesaleRevenue,
      totalGrossRevenue,
      totalOperatingExpenses,
      netOperatingIncome,
      operatingMarginPercent,
      gstSummary: {
        gstOutputCollected,
        gstInputCreditAvailable,
        netGstPayable,
      },
      expensesByCategory,
    };
  }

  public getAllExpenses(): ExpenseRecord[] {
    return this.expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  public addExpense(data: Omit<ExpenseRecord, 'id'>): ExpenseRecord {
    const newExp: ExpenseRecord = {
      ...data,
      id: `exp-${Date.now()}`,
    };
    this.expenses.unshift(newExp);
    return newExp;
  }
}

export const financeService = new FinanceService();
