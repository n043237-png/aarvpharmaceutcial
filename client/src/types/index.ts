export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  imageUrl?: string;
  displayOrder: number;
  productCount?: number;
}

export interface Concern {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  icon: string;
  description: string;
  symptoms: string[];
  colorCode: string;
  displayOrder: number;
}

export interface ProductIngredient {
  name: string;
  botanical: string;
  role: string;
  percentage?: string;
}

export interface ProductSpecification {
  dosageForm: string; // Oil, Powder, Kwath Decoction, Capsule
  netQuantity: string;
  shelfLife: string;
  storageCondition: string;
  ayushLicenseNo: string;
  batchTesting?: string;
  countryOfOrigin: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  brief: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  discountPercent?: number;
  stock: number;
  dosage?: string;
  benefits: string[];
  keyIngredients?: ProductIngredient[];
  specifications?: ProductSpecification;
  howToUse?: string;
  safetyWarning?: string;
  sideEffects?: string;
  ayushCertified: boolean;
  gmpCertified: boolean;
  heavyMetalFree?: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
  images: string[];
  categorySlug?: string;
  concernSlugs?: string[];
  category?: Category;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN' | 'DOCTOR';
  phone?: string;
}

export interface ConsultationRequest {
  id?: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientAge?: number;
  patientGender?: string;
  concern: string;
  symptoms?: string;
  preferredDate?: string;
  preferredSlot?: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  productInterest?: string;
  organization?: string;
  inquiryType: 'General' | 'Product Quote' | 'Institutional Supply' | 'Doctor Collaboration' | 'Distributorship';
  message: string;
}

export interface OrderItemPayload {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderPayload {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  items: OrderItemPayload[];
  notes?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
}

export interface CareerPosition {
  id: string;
  slug: string;
  title: string;
  department: 'Production & Quality' | 'R&D Pharmacology' | 'Regulatory & AYUSH' | 'Sales & Distribution' | 'Clinical Tele-Care';
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Formulations & Efficacy' | 'Safety & Testing' | 'Orders & Dispatch' | 'Consultations';
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  condition: string;
  productUsed: string;
  rating: number;
  quote: string;
  verified: boolean;
  date: string;
}

export interface DoctorEndorsement {
  name: string;
  degrees: string;
  institution: string;
  designation: string;
  statement: string;
  specialty: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Manufacturing' | 'R&D Labs' | 'Botanical Harvest' | 'Quality Testing';
  imageUrl: string;
  caption: string;
}
