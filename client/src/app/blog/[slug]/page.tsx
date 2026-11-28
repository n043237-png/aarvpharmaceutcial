'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  User,
  Share2,
  Bookmark,
  CheckCircle2,
  MessageSquare,
  Send,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { BLOG_POSTS } from '@/lib/companyData';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const { addToast } = useCartStore();

  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Array<{ name: string; date: string; text: string }>>([
    {
      name: 'Dr. S. K. Mahajan',
      date: '19 November 2026',
      text: 'An exceptional breakdown of Kshirapaka transdermal mechanisms. The distinction between superficial counter-irritants and lipid-conjugated alkaloids is vital for modern practitioners.',
    },
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast({
        type: 'info',
        title: 'Article Link Copied',
        description: 'URL copied to your clipboard.',
      });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;

    setComments([
      ...comments,
      {
        name: commentName,
        date: 'Just now',
        text: commentText,
      },
    ]);
    setCommentName('');
    setCommentText('');

    addToast({
      type: 'success',
      title: 'Comment Posted',
      description: 'Your clinical observation has been logged.',
    });
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Article JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            headline: post.title,
            description: post.excerpt,
            author: {
              '@type': 'Person',
              name: typeof post.author === 'string' ? post.author : (post.author as any)?.name || 'AARV Research Team',
            },
            publisher: {
              '@type': 'Organization',
              name: 'AARV Pharmaceutical',
              logo: {
                '@type': 'ImageObject',
                url: 'http://localhost:3000/images/logo.png',
              },
            },
            datePublished: (post as any).publishedAt || '2026-11-20',
            url: `http://localhost:3000/blog/${post.slug}`,
          }),
        }}
      />

      {/* Back button */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Clinical Articles</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
          {post.category}
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-black text-brand-950 leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-serif italic">
          {post.excerpt}
        </p>

        {/* Author & Meta bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-y border-gray-200 py-4 text-xs text-gray-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-900 text-gold-400 font-serif font-bold flex items-center justify-center">
              {post.author.name[0]}
            </div>
            <div>
              <span className="block font-bold text-brand-950">{post.author.name}</span>
              <span className="text-[11px] text-gray-500">{post.author.role}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>•</span>
            <span>{post.publishedAt}</span>
            <button
              onClick={handleShare}
              className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-700 ml-2"
              title="Share article"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <div className="prose prose-brand max-w-none text-sm sm:text-base text-gray-800 leading-relaxed space-y-6">
        <div className="whitespace-pre-line font-sans text-gray-700 leading-relaxed">
          {post.content.trim()}
        </div>
      </div>

      {/* Tags */}
      <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-gray-400 mr-2">Keywords:</span>
        {post.tags.map((t) => (
          <span
            key={t}
            className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
          >
            #{t}
          </span>
        ))}
      </div>

      {/* Doctor Consult CTA Box */}
      <div className="bg-brand-950 text-white rounded-3xl p-8 border border-brand-900 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-serif font-bold text-lg text-white">
            Have Clinical Questions on this Protocol?
          </h4>
          <p className="text-xs text-brand-200">
            Speak directly with our senior Ayurvedic physician for case guidance.
          </p>
        </div>
        <Link href="/contact" className="shrink-0">
          <Button variant="gold" size="md">
            Contact Medical Team
          </Button>
        </Link>
      </div>

      {/* Interactive Comments Section */}
      <section className="pt-8 border-t border-gray-200 space-y-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand-800" />
          <h3 className="font-serif text-xl font-bold text-brand-950">
            Practitioner & Patient Discussion ({comments.length})
          </h3>
        </div>

        {/* Existing Comments List */}
        <div className="space-y-4">
          {comments.map((c, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-950">{c.name}</span>
                <span className="text-[10px] text-gray-400">{c.date}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>

        {/* New Comment Form */}
        <form onSubmit={handleAddComment} className="bg-herbal-cream/60 p-6 rounded-3xl border border-herbal-border space-y-4">
          <h4 className="font-serif text-sm font-bold text-brand-950">Leave a Clinical Observation</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Your Name (e.g. Dr. Rajesh / Ananya)"
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              className="text-xs bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <textarea
            rows={3}
            required
            placeholder="Share your clinical question or observational insight..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="w-full text-xs bg-white border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <Button type="submit" variant="primary" size="sm">
            <Send className="w-3.5 h-3.5" />
            <span>Post Observation</span>
          </Button>
        </form>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="pt-8 border-t border-gray-200 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-brand-950">
            Related Pharmacological Articles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((r) => (
              <Link
                key={r.id}
                href={`/blog/${r.slug}`}
                className="p-6 rounded-3xl bg-white border border-gray-200 hover:border-brand-400 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-gold-700">{r.category}</span>
                  <h4 className="font-serif font-bold text-base text-brand-950 group-hover:text-brand-800 transition-colors">
                    {r.title}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-2">{r.excerpt}</p>
                </div>
                <div className="text-xs font-bold text-brand-800 flex items-center justify-between">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
