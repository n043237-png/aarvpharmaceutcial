'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/companyData';
import { BookOpen, Clock, Search, ArrowRight, User, X } from 'lucide-react';

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Ayurvedic Pharmacology', 'Metabolic Health', 'Gastrointestinal Care', 'Stress & Longevity'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Page Title & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5 text-brand-700" />
            <span>Clinical Monographs & Insights</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Ayurvedic Pharmacology Journal
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Science-backed literature on classical lipid pharmacokinetics, adaptogenic roots, and metabolic healing.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search articles, topics, herbs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-white border border-gray-200 rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-2.5 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Featured Article Hero (when no search query) */}
      {!searchQuery && selectedCategory === 'All' && (
        <div className="bg-gradient-to-br from-brand-950 via-brand-900 to-brand-950 rounded-4xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-[11px] font-bold uppercase tracking-wider border border-gold-500/30">
              Featured Clinical Monograph
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              <Link href={`/blog/${featured.slug}`} className="hover:text-gold-300 transition-colors">
                {featured.title}
              </Link>
            </h2>
            <p className="text-xs sm:text-sm text-brand-200 leading-relaxed max-w-2xl">
              {featured.excerpt}
            </p>
            <div className="flex items-center gap-4 text-xs text-brand-300 pt-2">
              <span className="flex items-center gap-1.5 text-white font-semibold">
                <User className="w-3.5 h-3.5 text-gold-400" />
                {featured.author.name}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {featured.readTime}
              </span>
              <span>•</span>
              <span>{featured.publishedAt}</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <Link
              href={`/blog/${featured.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-500 text-brand-950 font-bold text-xs hover:bg-gold-400 transition-all shadow-glow"
            >
              <span>Read Full Monograph</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Categories Filter Pills */}
      <div className="flex flex-wrap gap-2 pt-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-brand-900 text-white shadow-xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group bg-white rounded-3xl overflow-hidden border border-herbal-border shadow-subtle hover:shadow-floating hover:border-brand-400 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="aspect-16/10 bg-gradient-to-tr from-brand-950 to-brand-800 p-6 flex flex-col items-center justify-center text-center relative">
              <span className="font-serif font-black text-2xl text-gold-300">AARV</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-200 mt-1">
                {post.category}
              </span>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <span>{post.publishedAt}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-brand-950 group-hover:text-brand-800 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 pt-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium bg-brand-50 text-brand-800 px-2 py-0.5 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-brand-800 group-hover:text-brand-950">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
