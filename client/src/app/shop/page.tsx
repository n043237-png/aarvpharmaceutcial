'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Filter, SlidersHorizontal, X, Search, Sparkles, Eye, Check } from 'lucide-react';
import { CLIENT_PRODUCTS, CLIENT_CATEGORIES } from '@/lib/mockClientData';
import { ProductCard } from '@/components/shop/ProductCard';
import { useCartStore, useProductStore } from '@/lib/store';

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOption, setSortOption] = useState<string>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const { recentlyViewed } = useCartStore();
  const storeProducts = useProductStore((state) => state.products);

  const filteredProducts = useMemo(() => {
    let list = storeProducts && storeProducts.length > 0 ? [...storeProducts] : [...CLIENT_PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brief.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }

    if (sortOption === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === 'bestseller') {
      list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return list;
  }, [searchQuery, selectedCategory, sortOption, storeProducts]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortOption('featured');
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || selectedCategory !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Page Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-200">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Classical Ayurvedic Remedies
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Standardized Schedule T therapeutic formulations decocted for targeted chronic recovery.
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative w-full sm:w-64 md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search herbs, names, or SKU..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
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

      {/* Filter Toggle & Sorting Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-xs font-bold text-brand-900 bg-white"
          >
            <Filter className="w-4 h-4" />
            <span>Filter Catalog</span>
          </button>
          <span className="text-xs text-gray-500 font-medium">
            Showing <strong className="text-brand-950">{filteredProducts.length}</strong> classical formulations
          </span>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <SlidersHorizontal className="w-4 h-4 text-gray-400 hidden sm:block" />
          <span className="text-xs uppercase font-bold text-gray-400 hidden sm:block">Sort by:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="text-xs bg-white border border-gray-200 rounded-full px-4 py-2 font-medium text-brand-950 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="featured">Featured / Recommended</option>
            <option value="bestseller">Best Sellers First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Clinical Rating</option>
          </select>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className={`lg:block ${showMobileFilters ? 'block' : 'hidden'} space-y-6`}>
          {hasActiveFilters && (
            <div className="flex items-center justify-between p-3.5 bg-brand-50 rounded-2xl border border-brand-200">
              <span className="text-xs font-bold text-brand-900">Active Filters</span>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-brand-800 hover:text-brand-950 flex items-center gap-1"
              >
                <span>Reset All</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Category Filter */}
          <div className="space-y-2 bg-white p-5 rounded-3xl border border-herbal-border">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-gray-400">
              Category
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setCurrentPage(1);
                }}
                className={`w-full text-left text-xs px-3 py-1.5 rounded-xl transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-brand-900 text-white font-bold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                All Categories
              </button>
              {CLIENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setCurrentPage(1);
                  }}
                  className={`w-full text-left text-xs px-3 py-1.5 rounded-xl transition-all ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-900 text-white font-bold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-8">
          {paginatedProducts.length === 0 ? (
            <div className="bg-white rounded-4xl p-12 text-center space-y-4 border border-gray-200">
              <h3 className="font-serif text-lg font-bold text-gray-800">
                No classical formulations matched your search criteria.
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Try resetting filters, or consult our senior Ayurvedic doctor for customized preparation.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2 rounded-full bg-brand-900 text-white text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${
                    currentPage === i + 1
                      ? 'bg-brand-900 text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recently Viewed Products Strip */}
      {recentlyViewed && recentlyViewed.length > 0 && (
        <section className="pt-16 border-t border-gray-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-brand-950">
              Recently Inspected Remedies
            </h3>
            <span className="text-xs text-gray-400">Stored locally in session</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyViewed.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
