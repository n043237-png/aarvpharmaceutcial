import { prisma, isDbAvailable } from '../config/db.js';
import { INITIAL_PRODUCTS } from '../data/mockData.js';
import { NotFoundError } from '../core/apiError.js';
import { logger } from '../config/logger.js';

let localCatalog = [...INITIAL_PRODUCTS];

export class ProductService {
  public static async listProducts(query: {
    page?: number;
    limit?: number;
    category?: string;
    concern?: string;
    search?: string;
    isBestSeller?: string;
    isFeatured?: string;
    sort?: string;
  }) {
    const page = Number(query.page || 1);
    const limit = Number(query.limit || 12);
    const skip = (page - 1) * limit;

    if (isDbAvailable()) {
      try {
        const where: any = {
          isDeleted: false,
          status: 'PUBLISHED',
        };

        if (query.category) where.category = { slug: String(query.category) };
        if (query.concern) where.concerns = { some: { concern: { slug: String(query.concern) } } };
        if (query.isBestSeller === 'true') where.isBestSeller = true;
        if (query.isFeatured === 'true') where.isFeatured = true;

        if (query.search) {
          where.OR = [
            { name: { contains: String(query.search), mode: 'insensitive' } },
            { brief: { contains: String(query.search), mode: 'insensitive' } },
            { sku: { contains: String(query.search), mode: 'insensitive' } },
          ];
        }

        let orderBy: any = { createdAt: 'desc' };
        if (query.sort === 'price_asc') orderBy = { price: 'asc' };
        if (query.sort === 'price_desc') orderBy = { price: 'desc' };
        if (query.sort === 'rating') orderBy = { rating: 'desc' };

        const [products, total] = await Promise.all([
          prisma.product.findMany({
            where,
            include: { category: true, concerns: { include: { concern: true } } },
            skip,
            take: limit,
            orderBy,
          }),
          prisma.product.count({ where }),
        ]);

        if (products.length > 0) {
          return { items: products, total, page, limit };
        }
      } catch (e) {
        // Offline fallback
      }
    }

    // Offline Memory Store
    let filtered = [...localCatalog];
    if (query.category) filtered = filtered.filter((p) => p.categorySlug === query.category);
    if (query.concern) filtered = filtered.filter((p) => p.concernSlugs?.includes(query.concern!));
    if (query.isBestSeller === 'true') filtered = filtered.filter((p) => p.isBestSeller);
    if (query.isFeatured === 'true') filtered = filtered.filter((p) => p.isFeatured);
    if (query.search) {
      const s = query.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(s) ||
          p.brief.toLowerCase().includes(s) ||
          p.sku.toLowerCase().includes(s)
      );
    }

    if (query.sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
    if (query.sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
    if (query.sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    const total = filtered.length;
    const items = filtered.slice(skip, skip + limit);

    return { items, total, page, limit };
  }

  public static async getProductBySlugOrId(identifier: string) {
    if (isDbAvailable()) {
      try {
        const product = await prisma.product.findFirst({
          where: {
            isDeleted: false,
            OR: [{ slug: identifier }, { id: identifier }],
          },
          include: {
            category: true,
            concerns: { include: { concern: true } },
            reviews: { take: 10, orderBy: { createdAt: 'desc' } },
            batches: { take: 5, orderBy: { createdAt: 'desc' } },
          },
        });
        if (product) return product;
      } catch (e) {}
    }

    const localProd = localCatalog.find((p) => p.slug === identifier || p.id === identifier);
    if (!localProd) throw new NotFoundError(`Formulation '${identifier}' not found in catalog.`);
    return localProd;
  }

  public static async getRelatedProducts(slug: string, limit: number = 4) {
    const current = await this.getProductBySlugOrId(slug);
    const categorySlug = (current as any).categorySlug || (current as any).category?.slug;

    return localCatalog
      .filter((p) => p.slug !== slug && (!categorySlug || p.categorySlug === categorySlug))
      .slice(0, limit);
  }

  public static async createProduct(data: any, authorEmail?: string) {
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const sku = data.sku || `AARV-${Math.floor(100 + Math.random() * 900)}`;

    try {
      const created = await prisma.product.create({
        data: {
          name: data.name,
          slug,
          sku,
          brief: data.brief,
          description: data.description,
          price: data.price,
          compareAtPrice: data.compareAtPrice,
          stock: data.stock || 50,
          lowStockAlert: data.lowStockAlert || 10,
          dosage: data.dosage,
          benefits: data.benefits || [],
          images: data.images && data.images.length ? data.images : ['/images/placeholder-bottle.png'],
          categoryId: data.categoryId || 'cat-1',
          isBestSeller: Boolean(data.isBestSeller),
          isFeatured: Boolean(data.isFeatured),
        },
      });
      logger.info(`Product created in database: ${created.name} (${created.sku}) by ${authorEmail}`);
      return created;
    } catch (e) {}

    const newLocal: any = {
      id: `prod-${Date.now()}`,
      name: data.name,
      slug,
      sku,
      brief: data.brief,
      description: data.description,
      price: data.price,
      compareAtPrice: data.compareAtPrice,
      stock: data.stock || 50,
      dosage: data.dosage,
      benefits: data.benefits || [],
      images: data.images?.length ? data.images : ['/images/placeholder-bottle.png'],
      categorySlug: data.categorySlug || 'classical-syrups',
      concernSlugs: [],
      rating: 5.0,
      reviewsCount: 0,
      isBestSeller: Boolean(data.isBestSeller),
      isFeatured: Boolean(data.isFeatured),
    };

    localCatalog.unshift(newLocal);
    INITIAL_PRODUCTS.unshift(newLocal);
    logger.info(`Product created in local store: ${newLocal.name} (${newLocal.sku})`);
    return newLocal;
  }

  public static async updateProduct(id: string, updateData: any) {
    try {
      const updated = await prisma.product.update({
        where: { id },
        data: updateData,
      });
      return updated;
    } catch (e) {}

    const idx = localCatalog.findIndex((p) => p.id === id || p.slug === id);
    if (idx === -1) throw new NotFoundError('Product not found to update.');
    localCatalog[idx] = { ...localCatalog[idx], ...updateData };
    return localCatalog[idx];
  }

  public static async deleteProduct(id: string) {
    try {
      await prisma.product.update({
        where: { id },
        data: { isDeleted: true, deletedAt: new Date() },
      });
      return { message: 'Product archived (soft deleted) from catalog.' };
    } catch (e) {}

    const idx = localCatalog.findIndex((p) => p.id === id || p.slug === id);
    if (idx !== -1) {
      localCatalog.splice(idx, 1);
    }
    return { message: 'Product removed from offline store.' };
  }

  public static async bulkAction(ids: string[], action: 'DELETE' | 'PUBLISH' | 'ARCHIVE') {
    try {
      if (action === 'DELETE') {
        await prisma.product.updateMany({
          where: { id: { in: ids } },
          data: { isDeleted: true, deletedAt: new Date() },
        });
      } else if (action === 'PUBLISH') {
        await prisma.product.updateMany({
          where: { id: { in: ids } },
          data: { status: 'PUBLISHED' },
        });
      } else if (action === 'ARCHIVE') {
        await prisma.product.updateMany({
          where: { id: { in: ids } },
          data: { status: 'ARCHIVED' },
        });
      }
    } catch (e) {
      if (action === 'DELETE') {
        localCatalog = localCatalog.filter((p) => !ids.includes(p.id));
      }
    }
    return { message: `Bulk action '${action}' applied to ${ids.length} products.` };
  }
}
