import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

let localPosts: Array<any> = [
  {
    id: 'blog-01',
    title: 'The Science of Mahavishgarbha & Nirgundi in Hemiplegia Care',
    slug: 'science-of-mahavishgarbha-nirgundi-hemiplegia',
    excerpt: 'Clinical study on transdermal lipid bioavailability of classical medicated oils in neurological stroke rehabilitation.',
    content: `
      ## Introduction
      Hemiplegia (*Pakshaghata*) in classical Charaka Samhita is classified among the eighty *Vata Nanatmaja Vyadhis*. The primary therapeutic principle centers on *Snehana* (oleation) and *Swedana* (sudation) to restore neuromuscular conduction.

      ## Phytochemical Constituents
      Nirgundi (*Vitex negundo*) possesses rich iridoid glucosides, including agnuside and negundoside, known for potent prostaglandin-inhibition and neuroprotective attributes. Combined with standardized Mahavishgarbha taila processed through traditional *Sneha Kalpana*, the oil exhibits elevated lipophilic permeability across the stratum corneum.

      ## Clinical Observations
      Patients undergoing targeted abhyanga twice daily displayed marked improvement in passive range of motion (ROM) and alleviation of muscular hypertonicity over a 12-week observational protocol.
    `,
    category: 'Clinical Research',
    tags: ['Pakshaghata', 'Ayurveda R&D', 'Neurology', 'Paralytic-Go'],
    author: 'Dr. Alok Nath Verma, BAMS, MD (Ayur)',
    readTime: '6 min read',
    featuredImage: '/images/blog-neurology.jpg',
    status: 'PUBLISHED',
    publishedAt: '2026-02-14T00:00:00.000Z',
    viewsCount: 1420,
  },
  {
    id: 'blog-02',
    title: 'Modern HPLC Fingerprinting of Ayush Kwath Botanicals',
    slug: 'modern-hplc-fingerprinting-ayush-kwath-botanicals',
    excerpt: 'Standardizing Piperine, Eugenol, and Cinnamaldehyde concentrations across high-altitude harvest batches.',
    content: `
      ## Quality Assurance in Classical Formulations
      Maintaining batch-to-batch consistency in polyherbal formulations demands rigorous chromatographic profiling. AARV Pharmaceutical utilizes High-Performance Liquid Chromatography (HPLC) coupled with Photo Diode Array (PDA) detectors.

      ## Marker Compounds
      1. **Piperine** from *Piper nigrum* (Black Pepper): Bioenhancer marker quantified at >= 2.5% w/w.
      2. **Eugenol** from *Ocimum sanctum* (Tulsi): Antimicrobial and antioxidant marker.
      3. **Cinnamaldehyde** from *Cinnamomum zeylanicum* (Dalchini): Standardized at >= 1.2% w/w.
    `,
    category: 'Quality & R&D',
    tags: ['HPLC', 'Phytochemistry', 'Standardization', 'Ayush Kwath'],
    author: 'Dr. Radhika Sen, Head of Quality Control',
    readTime: '8 min read',
    featuredImage: '/images/blog-hplc.jpg',
    status: 'PUBLISHED',
    publishedAt: '2026-03-01T00:00:00.000Z',
    viewsCount: 980,
  },
  {
    id: 'blog-03',
    title: 'Anorectal Healing: Mechanism of Action of Euphorbia & Curcuma in Piles',
    slug: 'anorectal-healing-mechanism-pileflix',
    excerpt: 'Detailed physiological investigation into venous decongestion and tissue regeneration in Grade I & II hemorrhoids.',
    content: `
      ## Therapeutic Action
      Hemorrhoidal plexus venous engorgement causes severe pain, inflammation, and intermittent bleeding. AARV Pileflix employs a dual-action botanical complex to reduce venous distension and stimulate healthy epithelialization.
    `,
    category: 'Formulation Insights',
    tags: ['Pileflix', 'Anorectal', 'Herbal Formulation', 'Wound Healing'],
    author: 'Dr. Vivek Sharma',
    readTime: '5 min read',
    featuredImage: '/images/blog-healing.jpg',
    status: 'DRAFT',
    publishedAt: null,
    viewsCount: 0,
  },
];

export async function getBlogPosts(req: Request, res: Response): Promise<void> {
  try {
    const { status, category, search } = req.query;

    try {
      const where: any = {};
      if (status) where.status = String(status);
      if (category) where.category = String(category);
      if (search) {
        where.OR = [
          { title: { contains: String(search), mode: 'insensitive' } },
          { excerpt: { contains: String(search), mode: 'insensitive' } },
        ];
      }

      const dbPosts = await prisma.blogPost.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
      if (dbPosts && dbPosts.length > 0) {
        res.json({ success: true, count: dbPosts.length, data: dbPosts });
        return;
      }
    } catch (e) {}

    let filtered = [...localPosts];
    if (status) filtered = filtered.filter((p) => p.status === status);
    if (category) filtered = filtered.filter((p) => p.category === category);
    if (search) {
      const s = String(search).toLowerCase();
      filtered = filtered.filter(
        (p) => p.title.toLowerCase().includes(s) || p.excerpt.toLowerCase().includes(s)
      );
    }

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createBlogPost(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { title, slug, excerpt, content, category, tags, author, featuredImage, status } = req.body;

    const newPost = {
      id: `blog-${Date.now()}`,
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: excerpt || '',
      content: content || '',
      category: category || 'General Healthcare',
      tags: tags || ['Ayurveda'],
      author: author || (req.user as any)?.name || 'AARV Editorial Board',
      readTime: '5 min read',
      featuredImage: featuredImage || '/images/blog-default.jpg',
      status: status || 'DRAFT',
      publishedAt: status === 'PUBLISHED' ? new Date().toISOString() : null,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
    };

    localPosts.unshift(newPost);
    res.status(201).json({ success: true, message: 'Article created', data: newPost });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateBlogPost(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const index = localPosts.findIndex((p) => p.id === id);

    if (index === -1) {
      res.status(404).json({ success: false, message: 'Blog post not found' });
      return;
    }

    localPosts[index] = { ...localPosts[index], ...req.body };
    res.json({ success: true, message: 'Blog post updated', data: localPosts[index] });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteBlogPost(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    localPosts = localPosts.filter((p) => p.id !== id);
    res.json({ success: true, message: 'Blog post deleted' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}
