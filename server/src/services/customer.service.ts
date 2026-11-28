/**
 * AARV Pharmaceutical - Customer Portal Service
 * Manages customer account profiles, address books, saved wishlists,
 * prescription vault, and support tickets.
 */

export interface CustomerAddress {
  id: string;
  userId: string;
  title: string; // 'Home', 'Work', 'Clinic'
  fullName: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CustomerPrescription {
  id: string;
  userId: string;
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  verifiedByDoctor: boolean;
  doctorNotes?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  ticketNumber: string;
  subject: string;
  category: 'ORDER_QUERY' | 'DOSAGE_ADVICE' | 'SIDE_EFFECTS' | 'RETURN' | 'OTHER';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  messages: Array<{
    sender: 'CUSTOMER' | 'SUPPORT_AGENT' | 'VAIDYA';
    message: string;
    timestamp: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export class CustomerService {
  private addresses: Map<string, CustomerAddress[]> = new Map();
  private wishlists: Map<string, Set<string>> = new Map();
  private prescriptions: Map<string, CustomerPrescription[]> = new Map();
  private tickets: Map<string, SupportTicket[]> = new Map();

  constructor() {
    this.seedDefaultData();
  }

  private seedDefaultData() {
    const custId = 'usr-cust-1';
    this.addresses.set(custId, [
      {
        id: 'addr-1',
        userId: custId,
        title: 'Home',
        fullName: 'Vikramaditya Verma',
        phone: '+91 98112 34567',
        street: 'B-44, Sector 62',
        landmark: 'Near Fortis Hospital',
        city: 'Noida',
        state: 'Uttar Pradesh',
        pincode: '201301',
        isDefault: true,
      },
    ]);

    this.wishlists.set(custId, new Set(['prod-1', 'prod-2', 'prod-4']));

    this.prescriptions.set(custId, [
      {
        id: 'rx-101',
        userId: custId,
        fileName: 'Vaidya_Sharma_Prescription_Nov2026.pdf',
        fileUrl: '/storage/uploads/prescriptions/rx-101.pdf',
        uploadedAt: '2026-11-18T10:00:00Z',
        verifiedByDoctor: true,
        doctorNotes: 'Prescribed AARV Paralytic Go Oil twice daily with light local massage.',
      },
    ]);

    this.tickets.set(custId, [
      {
        id: 'tkt-1',
        userId: custId,
        ticketNumber: 'TCK-2026-4412',
        subject: 'Query regarding combination dosage of Ashwagandha & Go Oil',
        category: 'DOSAGE_ADVICE',
        priority: 'MEDIUM',
        status: 'RESOLVED',
        messages: [
          {
            sender: 'CUSTOMER',
            message: 'Can I take Ashwagandha capsules immediately after meals while applying the oil?',
            timestamp: '2026-11-20T11:00:00Z',
          },
          {
            sender: 'VAIDYA',
            message: 'Namaste Vikramaditya ji. Yes, Ashwagandha capsules are best consumed 30 minutes after warm dinner with warm milk or lukewarm water. Local massage with Paralytic Go Oil can be performed morning and evening.',
            timestamp: '2026-11-20T14:30:00Z',
          },
        ],
        createdAt: '2026-11-20T11:00:00Z',
        updatedAt: '2026-11-20T14:30:00Z',
      },
    ]);
  }

  // Address Book
  public getAddresses(userId: string): CustomerAddress[] {
    return this.addresses.get(userId) || [];
  }

  public addAddress(userId: string, data: Omit<CustomerAddress, 'id' | 'userId'>): CustomerAddress {
    const list = this.addresses.get(userId) || [];
    if (data.isDefault) {
      list.forEach((a) => (a.isDefault = false));
    }
    const newAddr: CustomerAddress = {
      ...data,
      id: `addr-${Date.now()}`,
      userId,
    };
    list.push(newAddr);
    this.addresses.set(userId, list);
    return newAddr;
  }

  public deleteAddress(userId: string, addressId: string): boolean {
    const list = this.addresses.get(userId) || [];
    const filtered = list.filter((a) => a.id !== addressId);
    this.addresses.set(userId, filtered);
    return filtered.length < list.length;
  }

  // Wishlist
  public getWishlist(userId: string): string[] {
    const set = this.wishlists.get(userId);
    return set ? Array.from(set) : [];
  }

  public toggleWishlist(userId: string, productId: string): { inWishlist: boolean; totalItems: number } {
    let set = this.wishlists.get(userId);
    if (!set) {
      set = new Set();
      this.wishlists.set(userId, set);
    }
    let inWishlist = false;
    if (set.has(productId)) {
      set.delete(productId);
    } else {
      set.add(productId);
      inWishlist = true;
    }
    return { inWishlist, totalItems: set.size };
  }

  // Prescriptions
  public getPrescriptions(userId: string): CustomerPrescription[] {
    return this.prescriptions.get(userId) || [];
  }

  public uploadPrescription(userId: string, fileName: string, fileUrl: string): CustomerPrescription {
    const list = this.prescriptions.get(userId) || [];
    const rx: CustomerPrescription = {
      id: `rx-${Date.now()}`,
      userId,
      fileName,
      fileUrl,
      uploadedAt: new Date().toISOString(),
      verifiedByDoctor: false,
    };
    list.unshift(rx);
    this.prescriptions.set(userId, list);
    return rx;
  }

  // Support Tickets
  public getTickets(userId: string): SupportTicket[] {
    return this.tickets.get(userId) || [];
  }

  public createTicket(
    userId: string,
    data: { subject: string; category: SupportTicket['category']; message: string; priority?: SupportTicket['priority'] }
  ): SupportTicket {
    const list = this.tickets.get(userId) || [];
    const ticket: SupportTicket = {
      id: `tkt-${Date.now()}`,
      userId,
      ticketNumber: `TCK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: data.subject,
      category: data.category,
      priority: data.priority || 'MEDIUM',
      status: 'OPEN',
      messages: [
        {
          sender: 'CUSTOMER',
          message: data.message,
          timestamp: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.unshift(ticket);
    this.tickets.set(userId, list);
    return ticket;
  }

  public replyToTicket(userId: string, ticketId: string, message: string, sender: 'CUSTOMER' | 'SUPPORT_AGENT' | 'VAIDYA' = 'CUSTOMER'): SupportTicket {
    const list = this.tickets.get(userId) || [];
    const tkt = list.find((t) => t.id === ticketId);
    if (!tkt) throw new Error('Support ticket not found.');
    tkt.messages.push({
      sender,
      message,
      timestamp: new Date().toISOString(),
    });
    tkt.updatedAt = new Date().toISOString();
    return tkt;
  }
}

export const customerService = new CustomerService();
