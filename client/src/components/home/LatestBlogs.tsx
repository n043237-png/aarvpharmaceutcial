'use client';

import React from 'react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/companyData';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

export const LatestBlogs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-brand-700" />
              <span>Ayurvedic Clinical Knowledge</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
              Latest Articles & Clinical Pharmacognosy
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              Evidence-based explorations into classical Kshirapaka lipid bonding, xanthine oxidase inhibition, and adaptogenic root science.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:text-brand-950 transition-colors group"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-gradient-to-b from-herbal-cream/60 to-white rounded-3xl overflow-hidden border border-herbal-border/80 shadow-subtle hover:shadow-floating hover:border-brand-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-16/10 bg-gradient-to-tr from-brand-950 to-brand-800 p-6 flex flex-col items-center justify-center text-center relative">
                <span className="font-serif font-black text-2xl text-gold-300">AARV</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-200 mt-1">
                  {post.category}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span>{post.publishedAt}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-brand-950 group-hover:text-brand-800 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-brand-800 group-hover:text-brand-950">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
