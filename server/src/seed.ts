import { prisma } from './config/db.js';
import { hashPassword } from './utils/password.js';
import {
  INITIAL_CATEGORIES,
  INITIAL_CONCERNS,
  INITIAL_PRODUCTS,
} from './data/mockData.js';

async function main() {
  console.log('🌱 Starting AARV Pharmaceutical Local Database Seed...');

  // 1. Seed Users (Admin & Ayurvedic Vaidya)
  const adminPassword = await hashPassword('aarv_admin_pass');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aarvpharmaceutical.com' },
    update: {},
    create: {
      email: 'admin@aarvpharmaceutical.com',
      fullName: 'AARV Master Administrator',
      passwordHash: adminPassword,
      role: 'ADMIN',
      phone: '+91 98765 00001',
    },
  });
  console.log(`👤 Seeded Administrator: ${admin.email}`);

  const doctorPassword = await hashPassword('doctor_sharma_pass');
  const doctor = await prisma.user.upsert({
    where: { email: 'dr.sharma@aarvpharmaceutical.com' },
    update: {},
    create: {
      email: 'dr.sharma@aarvpharmaceutical.com',
      fullName: 'Dr. R. K. Sharma (BAMS, MD Ayurveda)',
      passwordHash: doctorPassword,
      role: 'DOCTOR',
      phone: '+91 98765 00002',
    },
  });
  console.log(`👨‍⚕️ Seeded Ayurvedic Doctor: ${doctor.email}`);

  // 2. Seed Categories
  const categoryMap = new Map<string, string>();
  for (const cat of INITIAL_CATEGORIES) {
    const createdCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        imageUrl: cat.imageUrl,
        displayOrder: cat.displayOrder,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        icon: cat.icon,
        imageUrl: cat.imageUrl,
        displayOrder: cat.displayOrder,
      },
    });
    categoryMap.set(cat.slug, createdCat.id);
  }
  console.log(`🏷️  Seeded ${INITIAL_CATEGORIES.length} Categories.`);

  // 3. Seed Concerns
  const concernMap = new Map<string, string>();
  for (const con of INITIAL_CONCERNS) {
    const createdCon = await prisma.concern.upsert({
      where: { slug: con.slug },
      update: {
        name: con.name,
        tagline: con.tagline,
        icon: con.icon,
        description: con.description,
        symptoms: con.symptoms,
        colorCode: con.colorCode,
        displayOrder: con.displayOrder,
      },
      create: {
        name: con.name,
        slug: con.slug,
        tagline: con.tagline,
        icon: con.icon,
        description: con.description,
        symptoms: con.symptoms,
        colorCode: con.colorCode,
        displayOrder: con.displayOrder,
      },
    });
    concernMap.set(con.slug, createdCon.id);
  }
  console.log(`🌿 Seeded ${INITIAL_CONCERNS.length} Health Concerns.`);

  // 4. Seed Products
  for (const prod of INITIAL_PRODUCTS) {
    const categoryId = categoryMap.get(prod.categorySlug);
    if (!categoryId) continue;

    const createdProduct = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        sku: prod.sku,
        brief: prod.brief,
        description: prod.description,
        price: prod.price,
        compareAtPrice: prod.compareAtPrice,
        discountPercent: prod.discountPercent,
        stock: prod.stock,
        dosage: prod.dosage,
        benefits: prod.benefits,
        keyIngredients: prod.keyIngredients,
        howToUse: prod.howToUse,
        safetyWarning: prod.safetyWarning,
        ayushCertified: prod.ayushCertified,
        gmpCertified: prod.gmpCertified,
        heavyMetalFree: prod.heavyMetalFree,
        isBestSeller: prod.isBestSeller,
        isFeatured: prod.isFeatured,
        isNew: prod.isNew,
        rating: prod.rating,
        reviewsCount: prod.reviewsCount,
        images: prod.images,
        categoryId: categoryId,
      },
      create: {
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        brief: prod.brief,
        description: prod.description,
        price: prod.price,
        compareAtPrice: prod.compareAtPrice,
        discountPercent: prod.discountPercent,
        stock: prod.stock,
        dosage: prod.dosage,
        benefits: prod.benefits,
        keyIngredients: prod.keyIngredients,
        howToUse: prod.howToUse,
        safetyWarning: prod.safetyWarning,
        ayushCertified: prod.ayushCertified,
        gmpCertified: prod.gmpCertified,
        heavyMetalFree: prod.heavyMetalFree,
        isBestSeller: prod.isBestSeller,
        isFeatured: prod.isFeatured,
        isNew: prod.isNew,
        rating: prod.rating,
        reviewsCount: prod.reviewsCount,
        images: prod.images,
        categoryId: categoryId,
      },
    });

    // Link Concerns
    for (const cSlug of prod.concernSlugs) {
      const concernId = concernMap.get(cSlug);
      if (concernId) {
        await prisma.productConcern.upsert({
          where: {
            productId_concernId: {
              productId: createdProduct.id,
              concernId: concernId,
            },
          },
          update: {},
          create: {
            productId: createdProduct.id,
            concernId: concernId,
          },
        });
      }
    }
  }
  console.log(`📦 Seeded ${INITIAL_PRODUCTS.length} AARV Products with full clinical profiles.`);

  console.log('✅ Local Database Seeding Complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
