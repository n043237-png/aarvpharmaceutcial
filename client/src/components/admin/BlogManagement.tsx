'use client';

import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  Clock,
  X,
  Sparkles,
} from 'lucide-react';

interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  readTime: string;
  featuredImage: string;
  status: 'DRAFT' | 'PUBLISHED';
  publishedAt: string | null;
  viewsCount: number;
}

export function BlogManagement() {
  const [posts, setPosts] = useState<BlogPostItem[]>([
    {
      id: 'blog-01',
      title: 'The Science of Mahavishgarbha & Nirgundi in Hemiplegia Care',
      slug: 'science-of-mahavishgarbha-nirgundi-hemiplegia',
      excerpt:
        'Clinical study on transdermal lipid bioavailability of classical medicated oils in neurological stroke rehabilitation.',
      content:
        'Hemiplegia (Pakshaghata) in Charaka Samhita is classified among the eighty Vata Nanatmaja Vyadhis...',
      category: 'Clinical Research',
      tags: ['Pakshaghata', 'Ayurveda R&D', 'Neurology', 'Paralytic-Go'],
      author: 'Dr. Alok Nath Verma',
      readTime: '6 min read',
      featuredImage: '/images/hero-ayurveda.jpg',
      status: 'PUBLISHED',
      publishedAt: '2026-02-14T00:00:00.000Z',
      viewsCount: 1420,
    },
    {
      id: 'blog-02',
      title: 'Modern HPLC Fingerprinting of Ayush Kwath Botanicals',
      slug: 'modern-hplc-fingerprinting-ayush-kwath-botanicals',
      excerpt:
        'Standardizing Piperine, Eugenol, and Cinnamaldehyde concentrations across high-altitude harvest batches.',
      content:
        'Maintaining batch-to-batch consistency in polyherbal formulations demands rigorous chromatographic profiling...',
      category: 'Quality & R&D',
      tags: ['HPLC', 'Phytochemistry', 'Standardization'],
      author: 'Dr. Radhika Sen',
      readTime: '8 min read',
      featuredImage: '/images/banner-kadha.jpg',
      status: 'PUBLISHED',
      publishedAt: '2026-03-01T00:00:00.000Z',
      viewsCount: 980,
    },
    {
      id: 'blog-03',
      title: 'Anorectal Healing: Mechanism of Action of Euphorbia & Curcuma in Piles',
      slug: 'anorectal-healing-mechanism-pileflix',
      excerpt:
        'Detailed physiological investigation into venous decongestion and tissue regeneration in Grade I & II hemorrhoids.',
      content:
        'Hemorrhoidal plexus venous engorgement causes severe pain, inflammation, and bleeding...',
      category: 'Formulation Insights',
      tags: ['Pileflix', 'Anorectal', 'Herbal Formulation'],
      author: 'Dr. Vivek Sharma',
      readTime: '5 min read',
      featuredImage: '/images/banner-paralytic.jpg',
      status: 'DRAFT',
      publishedAt: null,
      viewsCount: 0,
    },
  ]);

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPostItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Clinical Research',
    excerpt: '',
    content: '',
    tags: 'Ayurveda, Research, GMP',
    author: 'AARV Editorial Board',
    readTime: '5 min read',
    status: 'PUBLISHED' as 'DRAFT' | 'PUBLISHED',
  });

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      category: 'Clinical Research',
      excerpt: '',
      content: '',
      tags: 'Ayurveda, Formulation, Health',
      author: 'AARV Medical Board',
      readTime: '5 min read',
      status: 'PUBLISHED',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: BlogPostItem) => {
    setEditingPost(p);
    setFormData({
      title: p.title,
      category: p.category,
      excerpt: p.excerpt,
      content: p.content,
      tags: p.tags.join(', '),
      author: p.author,
      readTime: p.readTime,
      status: p.status,
    });
    setIsModalOpen(true);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      setPosts((prev) =>
        prev.map((item) =>
          item.id === editingPost.id
            ? {
                ...item,
                ...formData,
                tags: formData.tags.split(',').map((t) => t.trim()),
                publishedAt:
                  formData.status === 'PUBLISHED'
                    ? item.publishedAt || new Date().toISOString()
                    : null,
              }
            : item
        )
      );
    } else {
      const newPost: BlogPostItem = {
        id: `blog-${Date.now()}`,
        title: formData.title,
        slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        tags: formData.tags.split(',').map((t) => t.trim()),
        author: formData.author,
        readTime: formData.readTime,
        featuredImage: '/images/hero-ayurveda.jpg',
        status: formData.status,
        publishedAt: formData.status === 'PUBLISHED' ? new Date().toISOString() : null,
        viewsCount: 0,
      };
      setPosts([newPost, ...posts]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this article from the clinical journal?')) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search article title or category..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 text-neutral-900"
          />
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-3.5 h-3.5 text-gold-300" />
          <span>Write Clinical Article</span>
        </button>
      </div>

      {/* Articles Table */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Article Title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Author</th>
                <th className="py-3.5 px-4">Read Time</th>
                <th className="py-3.5 px-4">Views</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredPosts.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-neutral-900 max-w-[280px] line-clamp-1">
                      {p.title}
                    </div>
                    <div className="text-[10px] text-neutral-500 line-clamp-1 mt-0.5">
                      {p.excerpt}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-800 font-semibold text-[10px]">
                      {p.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 font-medium">{p.author}</td>
                  <td className="py-3.5 px-4 text-neutral-500 text-[11px]">{p.readTime}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-neutral-800">
                    {p.viewsCount.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-neutral-200 text-neutral-700'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-600 hover:text-brand-700"
                        title="Edit Article"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-neutral-400 hover:text-rose-600"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-base">
                {editingPost ? 'Edit Research Publication' : 'Draft New Article'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Modern HPLC Fingerprinting of High-Altitude Botanicals"
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option value="Clinical Research">Clinical Research</option>
                    <option value="Quality & R&D">Quality & R&D</option>
                    <option value="Formulation Insights">Formulation Insights</option>
                    <option value="Ayurvedic Wellness">Ayurvedic Wellness</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Author</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Brief Excerpt</label>
                <textarea
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="One sentence synopsis for search engine and cards..."
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Article Body Content</label>
                <textarea
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Draft detailed research notes, physiological mechanisms, or dosage regimens..."
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Publish Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as any })
                    }
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 font-bold"
                  >
                    <option value="PUBLISHED">Published (Visible Publicly)</option>
                    <option value="DRAFT">Draft (Internal Only)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-700 text-white font-bold"
                >
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
