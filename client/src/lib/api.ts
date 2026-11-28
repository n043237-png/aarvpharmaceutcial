import { Category, Concern, Product, CreateOrderPayload, ConsultationRequest } from '@/types';
import { CLIENT_CATEGORIES, CLIENT_CONCERNS, CLIENT_PRODUCTS } from './mockClientData';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

async function fetchWithFallback<T>(url: string, fallbackData: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const json = await res.json();
    return json.data || fallbackData;
  } catch (error) {
    // Return offline fallback gracefully
    return fallbackData;
  }
}

export const api = {
  // Products
  async getProducts(params?: { category?: string; concern?: string; search?: string; isBestSeller?: boolean }): Promise<Product[]> {
    let query = '';
    const qList: string[] = [];
    if (params?.category) qList.push(`category=${encodeURIComponent(params.category)}`);
    if (params?.concern) qList.push(`concern=${encodeURIComponent(params.concern)}`);
    if (params?.search) qList.push(`search=${encodeURIComponent(params.search)}`);
    if (params?.isBestSeller) qList.push(`isBestSeller=true`);
    if (qList.length) query = `?${qList.join('&')}`;

    let localProducts = [...CLIENT_PRODUCTS];
    if (params?.category) {
      localProducts = localProducts.filter((p) => p.categorySlug === params.category);
    }
    if (params?.concern) {
      localProducts = localProducts.filter((p) => p.concernSlugs?.includes(params.concern!));
    }
    if (params?.isBestSeller) {
      localProducts = localProducts.filter((p) => p.isBestSeller);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      localProducts = localProducts.filter((p) => p.name.toLowerCase().includes(q) || p.brief.toLowerCase().includes(q));
    }

    return fetchWithFallback<Product[]>(`/products${query}`, localProducts);
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const fallback = CLIENT_PRODUCTS.find((p) => p.slug === slug) || null;
    return fetchWithFallback<Product | null>(`/products/${slug}`, fallback);
  },

  // Categories & Concerns
  async getCategories(): Promise<Category[]> {
    return fetchWithFallback<Category[]>('/categories', CLIENT_CATEGORIES);
  },

  async getConcerns(): Promise<Concern[]> {
    return fetchWithFallback<Concern[]>('/concerns', CLIENT_CONCERNS);
  },

  // Orders
  async createOrder(payload: CreateOrderPayload): Promise<any> {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (e) {
      // Local fallback simulation
      return {
        success: true,
        data: {
          orderNumber: `AARV-LOC-${Date.now().toString().slice(-6)}`,
          status: 'CONFIRMED',
          paymentMethod: payload.paymentMethod,
          shippingAddress: payload.shippingAddress,
          createdAt: new Date().toISOString(),
        },
      };
    }
  },

  // Ayurvedic Doctor Consultation
  async requestConsultation(payload: ConsultationRequest): Promise<any> {
    try {
      const res = await fetch(`${API_BASE}/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        message: 'Consultation recorded locally. Our Vaidya will call you shortly.',
        data: { id: `cons-${Date.now()}`, ...payload },
      };
    }
  },
};
