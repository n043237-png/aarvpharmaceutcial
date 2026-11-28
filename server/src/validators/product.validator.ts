import { z } from 'zod';

export const productQuerySchema = z.object({
  page: z.string().optional().default('1').transform(Number),
  limit: z.string().optional().default('12').transform(Number),
  category: z.string().optional(),
  concern: z.string().optional(),
  search: z.string().optional(),
  isBestSeller: z.enum(['true', 'false']).optional(),
  isFeatured: z.enum(['true', 'false']).optional(),
  sort: z.enum(['price_asc', 'price_desc', 'rating', 'newest', 'popular']).optional().default('newest'),
});

export const createProductSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  slug: z.string().optional(),
  sku: z.string().min(3, 'SKU is required'),
  brief: z.string().min(5, 'Brief clinical summary is required'),
  description: z.string().min(10, 'Full formulation details required'),
  price: z.number().positive('Price must be greater than 0'),
  compareAtPrice: z.number().positive().optional(),
  stock: z.number().int().nonnegative().optional().default(50),
  lowStockAlert: z.number().int().nonnegative().optional().default(10),
  dosage: z.string().optional(),
  benefits: z.array(z.string()).optional().default([]),
  keyIngredients: z.any().optional(),
  specifications: z.any().optional(),
  howToUse: z.string().optional(),
  safetyWarning: z.string().optional(),
  sideEffects: z.string().optional(),
  categoryId: z.string().optional(),
  categorySlug: z.string().optional(),
  images: z.array(z.string()).optional().default([]),
  tags: z.array(z.string()).optional().default([]),
  isBestSeller: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
});

export const updateProductSchema = createProductSchema.partial();

export const bulkActionSchema = z.object({
  ids: z.array(z.string()).min(1, 'At least one ID must be provided'),
  action: z.enum(['DELETE', 'PUBLISH', 'ARCHIVE']),
});
