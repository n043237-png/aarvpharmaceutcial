/**
 * AARV Pharmaceutical - Advanced Formulation Search Engine
 * Features multi-lingual phonetic voice-search normalization (Hindi & English),
 * symptom-to-formulation mapping, autocomplete suggestions, and therapeutic faceted filtering.
 */

import { INITIAL_PRODUCTS, InitialProduct } from '../data/mockData.js';

export interface SearchResultItem {
  id: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  rating: number;
  categoryName: string;
  brief: string;
  imageUrl: string;
  matchedOn: 'NAME' | 'SYMPTOM' | 'BOTANICAL_INGREDIENT' | 'PHONETIC_VOICE';
}

export interface AutocompleteSuggestion {
  query: string;
  type: 'PRODUCT' | 'SYMPTOM' | 'CATEGORY' | 'BOTANICAL';
  targetSlug?: string;
}

export class SearchService {
  // Voice search phonetic aliases and Hindi colloquial health terms
  private voiceAliases: Record<string, string[]> = {
    'joint pain': ['joint pain', 'jod dard', 'dard ka tel', 'ghutne ka dard', 'paralysis oil', 'malish tel'],
    'piles': ['piles', 'bawasir', 'arshas', 'hemorrhoids', 'masse ka ilaj', 'fissure'],
    'ashwagandha': ['ashwagandha', 'asgandh', 'stress relief', 'energy capsule', 'strength', 'immunity'],
    'digestive': ['digestive', 'gas', 'acidity', 'kabz', 'constipation', 'pet dard', 'pachan'],
    'diabetes': ['diabetes', 'sugar', 'madhumeh', 'karela jamun', 'insulin'],
  };

  /**
   * Provides rapid autocomplete suggestions as the user types or speaks.
   */
  public getAutocomplete(query: string): AutocompleteSuggestion[] {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    const suggestions: AutocompleteSuggestion[] = [];

    // Check Products
    INITIAL_PRODUCTS.forEach((p) => {
      if (p.name.toLowerCase().includes(q)) {
        suggestions.push({ query: p.name, type: 'PRODUCT', targetSlug: `/product/${p.slug}` });
      }
    });

    // Check Categories & Symptoms
    const symptomKeywords = [
      { name: 'Knee & Joint Pain', slug: '/concern/joint-pain' },
      { name: 'Piles & Fissure Relief', slug: '/concern/piles-fissures' },
      { name: 'Stress, Sleep & Cortisol', slug: '/concern/stress-sleep' },
      { name: 'Digestive Detox & Gut Flora', slug: '/concern/digestive-health' },
      { name: 'Ayurvedic Medicated Oils', slug: '/category/ayurvedic-oils' },
      { name: 'Shastriya Herbal Tablets', slug: '/category/herbal-tablets' },
    ];

    symptomKeywords.forEach((s) => {
      if (s.name.toLowerCase().includes(q) && !suggestions.some((x) => x.query === s.name)) {
        suggestions.push({ query: s.name, type: 'SYMPTOM', targetSlug: s.slug });
      }
    });

    return suggestions.slice(0, 8);
  }

  /**
   * Executes faceted search over formulations including voice-normalized keywords.
   */
  public searchFormulations(params: {
    query?: string;
    category?: string;
    sortBy?: 'POPULARITY' | 'PRICE_LOW' | 'PRICE_HIGH' | 'RATING';
    maxPrice?: number;
  }): SearchResultItem[] {
    const q = (params.query || '').trim().toLowerCase();

    // Check voice / colloquial alias mapping
    let resolvedKeywords: string[] = [q];
    for (const [canonical, aliases] of Object.entries(this.voiceAliases)) {
      if (aliases.some((a) => q.includes(a))) {
        resolvedKeywords.push(canonical);
        resolvedKeywords.push(...canonical.split(' '));
      }
    }

    const matches: SearchResultItem[] = [];

    INITIAL_PRODUCTS.forEach((p) => {
      let isMatch = false;
      let matchedOn: SearchResultItem['matchedOn'] = 'NAME';

      if (!q) {
        isMatch = true;
      } else {
        const nameLower = p.name.toLowerCase();
        const briefLower = p.brief.toLowerCase();
        const descLower = p.description.toLowerCase();

        if (resolvedKeywords.some((k) => nameLower.includes(k))) {
          isMatch = true;
          matchedOn = 'NAME';
        } else if (resolvedKeywords.some((k) => briefLower.includes(k) || descLower.includes(k))) {
          isMatch = true;
          matchedOn = 'SYMPTOM';
        }
      }

      if (params.category && params.category !== 'all') {
        const cat = p.categorySlug || '';
        if (cat !== params.category) {
          isMatch = false;
        }
      }

      if (params.maxPrice && p.price > params.maxPrice) {
        isMatch = false;
      }

      if (isMatch) {
        matches.push({
          id: p.id,
          name: p.name,
          slug: p.slug,
          sku: p.sku,
          price: p.price,
          rating: p.rating,
          categoryName: (p.categorySlug || 'general').replace('cat-', '').toUpperCase(),
          brief: p.brief,
          imageUrl: p.images[0] || '/images/products/bottle-mockup.png',
          matchedOn,
        });
      }
    });

    // Sorting
    if (params.sortBy === 'PRICE_LOW') {
      matches.sort((a, b) => a.price - b.price);
    } else if (params.sortBy === 'PRICE_HIGH') {
      matches.sort((a, b) => b.price - a.price);
    } else if (params.sortBy === 'RATING') {
      matches.sort((a, b) => b.rating - a.rating);
    } else {
      // Popularity default
      matches.sort((a, b) => b.rating - a.rating);
    }

    return matches;
  }
}

export const searchService = new SearchService();
