'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  RefreshCw,
  Award,
  Stethoscope,
  Share2,
  Download,
  FileText,
  SlidersHorizontal,
  ChevronRight,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { formatPrice } from '@/lib/utils';
import { useCartStore, useProductStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { ProductCard, ProductVisual } from '@/components/shop/ProductCard';

interface ProductDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = params;
  const storeProducts = useProductStore((state) => state.products);
  const catalog = storeProducts && storeProducts.length > 0 ? storeProducts : CLIENT_PRODUCTS;
  const product =
    catalog.find((p) => p.slug === slug || p.id === slug || p.slug === `aarv-${slug}`) ||
    CLIENT_PRODUCTS.find((p) => p.slug === slug || p.id === slug || p.slug === `aarv-${slug}`);

  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'howToUse' | 'specs' | 'safety'>('benefits');

  const { addItem, openQuoteModal, addToCompare, addRecentlyViewed, addToast } = useCartStore();

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    notFound();
  }

  const relatedProducts = catalog.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} | AARV Pharmaceutical`,
        text: product.brief,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast({
        type: 'info',
        title: 'Product Link Copied',
        description: 'URL copied to your clipboard.',
      });
    }
  };

  const handleDownloadBrochure = () => {
    // Generate an offline clinical datasheet text download
    const datasheet = `
========================================================================
AARV PHARMACEUTICAL RESEARCH LABS - CLINICAL MONOGRAPH
========================================================================
PRODUCT: ${product.name}
SKU: ${product.sku}
CATEGORY: ${product.categorySlug}
AYUSH LICENSE: ${product.specifications?.ayushLicenseNo || 'HP-AYU-MFG-084'}
BATCH TESTING: ${product.specifications?.batchTesting || '100% ICP-MS Cleared'}
DOSAGE FORM: ${product.specifications?.dosageForm || 'Classical Extract'}
NET QUANTITY: ${product.specifications?.netQuantity || 'Standard'}
SHELF LIFE: ${product.specifications?.shelfLife || '24 Months'}

PRIMARY INDICATIONS:
${product.brief}

COMPREHENSIVE PHARMACOLOGICAL PROFILE:
${product.description}

RECOMMENDED DOSAGE PROTOCOL:
${product.dosage || 'Consult prescribing Vaidya.'}

HOW TO USE / ANUPANA (VEHICLE):
${product.howToUse || 'Take with lukewarm water or milk.'}

SAFETY PRECAUTIONS:
${product.safetyWarning || 'Keep out of direct sunlight.'}

SIDE EFFECTS:
${product.sideEffects || 'None reported in clinical audits.'}

========================================================================
OFFLINE VERIFIED DOCUMENT - COPYRIGHT AARV PHARMACEUTICAL
========================================================================
`;
    const blob = new Blob([datasheet], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.slug}-clinical-monograph.txt`;
    a.click();
    URL.revokeObjectURL(url);

    addToast({
      type: 'success',
      title: 'Monograph Downloaded',
      description: `${product.name} clinical datasheet saved to your downloads.`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-14 sm:pb-16">
      {/* Product JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.images?.[0] ? `http://localhost:3000${product.images[0]}` : undefined,
            description: product.description,
            sku: product.sku,
            brand: {
              '@type': 'Brand',
              name: 'AARV Pharmaceutical',
            },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: product.price,
              availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              url: `http://localhost:3000/product/${product.slug}`,
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.reviewsCount || 1,
            },
          }),
        }}
      />

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-500 flex items-center gap-2 mb-5">
        <Link href="/" className="hover:text-brand-900">Home</Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <Link href="/shop" className="hover:text-brand-900">Remedies</Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-brand-950 font-bold truncate">{product.name}</span>
      </nav>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
        {/* Left Column: Visual Artwork, Thumbnails & Badges */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square bg-gradient-to-br from-white via-herbal-cream to-brand-50/50 rounded-4xl border border-herbal-border/80 flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-card">
            {/* Discount Badge */}
            {product.discountPercent && product.discountPercent > 0 && (
              <div className="absolute top-6 left-6 bg-gold-500 text-brand-950 text-xs font-black uppercase px-3 py-1 rounded-full shadow-sm z-10">
                Save {product.discountPercent}% OFF
              </div>
            )}

            {/* Ayurvedic Seals */}
            <div className="absolute top-6 right-6 flex flex-col items-end gap-1.5 z-10">
              <span className="inline-flex items-center gap-1 bg-brand-900 text-gold-300 text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                AYUSH Licensed
              </span>
              <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md font-semibold border border-emerald-200">
                100% Heavy Metal Free
              </span>
            </div>

            {/* Main Centerpiece Artwork / Label Details */}
            {selectedImageIndex === 0 ? (
              <div className="flex items-center justify-center py-6 transform scale-[1.85] sm:scale-[2.25] transition-transform duration-300">
                <ProductVisual product={product} />
              </div>
            ) : (
              <div className="w-full max-w-md rounded-3xl bg-white border border-herbal-border p-6 sm:p-7 shadow-xl text-left space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-800">
                    Formulation Fact Sheet
                  </span>
                  <span className="text-xs font-mono text-gray-500">{product.sku}</span>
                </div>
                <div>
                  <p className="text-base sm:text-lg font-serif font-bold text-brand-950">{product.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{product.brief}</p>
                </div>
                {product.keyIngredients && product.keyIngredients.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">Active Matrix</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.keyIngredients.slice(0, 4).map((ing, i) => (
                        <span
                          key={i}
                          className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-medium"
                        >
                          {ing.name} {ing.percentage ? `(${ing.percentage})` : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="pt-3 border-t border-gray-100 text-xs text-gray-700 leading-relaxed">
                  <strong>Dosage:</strong> {product.dosage || 'As directed by Ayurvedic physician'}
                </div>
              </div>
            )}

            {/* Bottom Guarantee Banner */}
            <div className="absolute bottom-6 inset-x-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-gray-100 flex items-center justify-around text-xs text-brand-900">
              <div className="flex items-center gap-1.5 font-semibold">
                <Award className="w-4 h-4 text-gold-600" />
                <span>WHO-GMP Process</span>
              </div>
              <div className="h-4 w-px bg-gray-200" />
              <div className="flex items-center gap-1.5 font-semibold">
                <RefreshCw className="w-4 h-4 text-emerald-600" />
                <span>Cold-Extracted</span>
              </div>
            </div>
          </div>

          {/* Multiple Image / Angles Thumbnails Switcher */}
          <div className="flex gap-3 justify-center">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-16 h-16 rounded-2xl border-2 p-2 flex flex-col items-center justify-center text-xs font-serif font-bold transition-all ${
                  selectedImageIndex === idx
                    ? 'border-brand-800 bg-white shadow-sm'
                    : 'border-transparent bg-herbal-cream/60 text-gray-400 hover:bg-white'
                }`}
              >
                <span>AARV</span>
                <span className="text-[9px] uppercase font-sans font-normal text-gray-500">
                  {idx === 0 ? 'Front' : 'Details'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Pricing, Dosage, Ingredients, Tabs & Actions */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Rating */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-900">{product.rating}</span>
                <span className="text-xs text-gray-500">
                  ({product.reviewsCount} verified patient reviews)
                </span>
              </div>

              {/* Share & Compare Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => addToCompare(product)}
                  className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-600"
                  title="Add to side-by-side comparison"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-600"
                  title="Share formulation"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-black text-brand-950">
              {product.name}
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.brief}
            </p>

            {/* Botanical Active Matrix Chips */}
            {product.keyIngredients && product.keyIngredients.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Standardized Botanical Matrix (PDF Specification):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.keyIngredients.map((ing) => (
                    <span
                      key={ing.name}
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200/80 font-medium shadow-2xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <strong>{ing.name}</strong>
                      <span className="italic text-emerald-800 font-serif">({ing.botanical})</span>
                      {ing.percentage && (
                        <span className="text-[10px] font-mono text-emerald-700 bg-white/80 px-1 py-0.2 rounded border border-emerald-200/50">
                          {ing.percentage}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-3xl bg-white border border-gray-200/80 space-y-1.5 shadow-sm">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-brand-950">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              {product.discountPercent && (
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  You Save {formatPrice(product.compareAtPrice! - product.price)}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">
              Inclusive of all taxes. Free express shipping automatically applied on orders above ₹999.
            </p>
          </div>

          {/* Dosage summary pill */}
          {product.dosage && (
            <div className="p-3.5 rounded-2xl bg-brand-50 border border-brand-200/80 text-xs text-brand-900 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
              <div>
                <strong>Recommended Dosage Protocol:</strong> {product.dosage}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart & B2B Quote */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded-full bg-white px-3 py-2 gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 text-gray-600 hover:text-brand-900"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold text-brand-950 w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 text-gray-600 hover:text-brand-900"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant="gold"
                size="lg"
                onClick={handleAddToCart}
                className="flex-1 text-sm font-bold shadow-glow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart • {formatPrice(product.price * quantity)}</span>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openQuoteModal(product)}
                className="text-xs font-semibold"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request B2B Quote</span>
              </Button>

              <button
                onClick={handleDownloadBrochure}
                className="flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-800 hover:text-brand-950 p-2 rounded-full border border-gray-200 hover:bg-gray-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Monograph (.txt)</span>
              </button>
            </div>
          </div>

          {/* Tabbed Clinical Content */}
          <div className="pt-6 border-t border-gray-200 space-y-4">
            {/* Tab navigation */}
            <div className="flex border-b border-gray-200 gap-6 text-xs sm:text-sm font-bold overflow-x-auto">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`pb-3 border-b-2 transition-colors shrink-0 ${
                  activeTab === 'benefits'
                    ? 'border-brand-900 text-brand-950 font-black'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                Key Benefits
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`pb-3 border-b-2 transition-colors shrink-0 ${
                  activeTab === 'ingredients'
                    ? 'border-brand-900 text-brand-950 font-black'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                Botanical Ingredients
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 border-b-2 transition-colors shrink-0 ${
                  activeTab === 'specs'
                    ? 'border-brand-900 text-brand-950 font-black'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('howToUse')}
                className={`pb-3 border-b-2 transition-colors shrink-0 ${
                  activeTab === 'howToUse'
                    ? 'border-brand-900 text-brand-950 font-black'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                How To Use
              </button>
              <button
                onClick={() => setActiveTab('safety')}
                className={`pb-3 border-b-2 transition-colors shrink-0 ${
                  activeTab === 'safety'
                    ? 'border-brand-900 text-brand-950 font-black'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                Safety & Precautions
              </button>
            </div>

            {/* Tab contents */}
            <div className="py-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
              {activeTab === 'benefits' && (
                <ul className="space-y-2.5">
                  {product.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-3">
                  <p className="text-xs text-gray-500 mb-2">
                    Standardized Shastriya botanical active matrix:
                  </p>
                  <div className="border border-gray-200 rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold">
                        <tr>
                          <th className="p-3">Herb Name</th>
                          <th className="p-3">Botanical Species</th>
                          <th className="p-3">Active Ratio</th>
                          <th className="p-3">Therapeutic Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {product.keyIngredients?.map((ing) => (
                          <tr key={ing.name} className="hover:bg-gray-50/50">
                            <td className="p-3 font-semibold text-brand-950">{ing.name}</td>
                            <td className="p-3 italic text-gray-600">{ing.botanical}</td>
                            <td className="p-3 font-mono text-brand-800">{ing.percentage || 'N/A'}</td>
                            <td className="p-3 text-gray-700">{ing.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-3 font-bold text-gray-600 w-1/3 bg-gray-50/50">Dosage Form</td>
                        <td className="p-3 text-brand-950 font-semibold">{product.specifications?.dosageForm || 'Classical Extract'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-gray-600 bg-gray-50/50">Net Quantity</td>
                        <td className="p-3 text-gray-800">{product.specifications?.netQuantity || 'Standard Pack'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-gray-600 bg-gray-50/50">Shelf Life</td>
                        <td className="p-3 text-gray-800">{product.specifications?.shelfLife || '24 Months'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-gray-600 bg-gray-50/50">AYUSH License No.</td>
                        <td className="p-3 font-mono text-brand-900">{product.specifications?.ayushLicenseNo || 'HP-AYU-MFG-084'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-gray-600 bg-gray-50/50">Storage Condition</td>
                        <td className="p-3 text-gray-800">{product.specifications?.storageCondition || 'Store in cool dry place'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-gray-600 bg-gray-50/50">Country of Origin</td>
                        <td className="p-3 text-gray-800">{product.specifications?.countryOfOrigin || 'India'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'howToUse' && (
                <div className="space-y-3">
                  <p>{product.howToUse}</p>
                  <div className="p-3.5 bg-herbal-cream rounded-2xl text-xs text-gray-600 border border-herbal-border">
                    💡 <strong>Pro Tip from our Vaidya:</strong> For maximum absorption, take consistently at the same hour daily and maintain warm water hydration throughout the therapeutic protocol.
                  </div>
                </div>
              )}

              {activeTab === 'safety' && (
                <div className="space-y-3">
                  <div className="text-amber-900 bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Precaution:</strong> {product.safetyWarning || 'Keep out of reach of direct sunlight. Store in a cool, dry place.'}
                    </div>
                  </div>

                  {product.sideEffects && (
                    <div className="text-gray-700 bg-gray-50 p-3.5 rounded-2xl border border-gray-200 text-xs flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
                      <div>
                        <strong>Side Effects Audit:</strong> {product.sideEffects}
                      </div>
                    </div>
                  )}

                  <ul className="space-y-1.5 text-xs text-gray-600 pt-2">
                    <li>• Free from Parabens, Sulfates, Mineral Oils, and Synthetic Aromas</li>
                    <li>• NABL Accredited Heavy Metal Clearance Certificate on File</li>
                    <li>• Manufactured strictly under Schedule T GMP Guidelines</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-16 border-t border-gray-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-brand-950">
              Related Pharmacopoeial Formulations
            </h3>
            <Link href="/shop" className="text-xs font-bold text-brand-800 hover:underline">
              View Catalog &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
