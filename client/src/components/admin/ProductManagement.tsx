'use client';

import React, { useState, useRef, useMemo } from 'react';
import {
  Package,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Trash2,
  Copy,
  Edit,
  Eye,
  CheckCircle2,
  AlertTriangle,
  X,
  Sparkles,
  LayoutGrid,
  List,
  ArrowUpDown,
  TrendingUp,
  DollarSign,
  Boxes,
  RefreshCw,
  Tag,
  Check,
  ChevronDown,
} from 'lucide-react';
import { CLIENT_CATEGORIES } from '@/lib/mockClientData';
import { useProductStore } from '@/lib/store';
import { Product } from '@/types';

interface ProductManagementProps {
  onNotify?: (msg: string, type?: 'success' | 'error') => void;
}

// Mini 3D Ayurvedic Visual for Cards & Tables
const MiniPackagingVisual: React.FC<{ name: string; slug?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  name,
  slug = '',
  size = 'md',
}) => {
  const s = (slug || name).toLowerCase();

  const scale = size === 'sm' ? 'scale-50' : size === 'lg' ? 'scale-100' : 'scale-75';

  if (s.includes('brawny')) {
    return (
      <div className={`w-20 h-24 flex flex-col items-center justify-end origin-bottom ${scale}`}>
        <div className="w-14 h-3 bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-900 rounded-t-sm shadow-xs border-b border-black" />
        <div className="w-16 h-18 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black rounded-b-lg shadow-md border border-neutral-800 p-1 flex flex-col justify-between text-center relative overflow-hidden">
          <span className="text-[6px] font-serif font-black text-emerald-400 italic">Aarv</span>
          <div>
            <span className="block font-black text-[9px] text-white tracking-wider leading-none">BRAWNY</span>
            <div className="bg-yellow-400 text-black text-[5px] font-black uppercase py-0.2 mt-0.5 rounded-xs">Ayurveda</div>
          </div>
          <span className="text-[5px] text-neutral-400">Strength</span>
        </div>
      </div>
    );
  }

  if (s.includes('lauric')) {
    return (
      <div className={`w-20 h-24 flex flex-col items-center justify-end origin-bottom ${scale}`}>
        <div className="w-14 h-3 bg-gradient-to-r from-blue-800 via-blue-600 to-blue-900 rounded-t-sm shadow-xs border-b border-blue-950" />
        <div className="w-16 h-18 bg-gradient-to-b from-blue-700 via-blue-800 to-blue-950 rounded-b-lg shadow-md border border-blue-600 p-1 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <span className="text-[6px] font-serif font-black text-cyan-300 italic">Aarv</span>
          <div>
            <span className="block font-black text-[10px] text-white tracking-wider leading-none">LAURIC</span>
            <div className="text-[4.5px] text-cyan-200 font-semibold leading-tight mt-0.5">Uric Care</div>
          </div>
          <span className="text-[5px] text-cyan-300 uppercase">Powder</span>
        </div>
      </div>
    );
  }

  if (s.includes('cyclociz')) {
    return (
      <div className={`w-20 h-24 flex flex-col items-center justify-end origin-bottom ${scale}`}>
        <div className="w-14 h-3 bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-900 rounded-t-sm shadow-xs border-b border-black" />
        <div className="w-16 h-18 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black rounded-b-lg shadow-md border border-neutral-800 p-1 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <span className="text-[6px] font-serif font-black text-emerald-400 italic">Aarv</span>
          <div>
            <span className="block font-black text-[8px] text-white tracking-wider leading-none">CYCLOCIZ</span>
            <span className="block text-[6px] text-rose-400 italic">Powder</span>
          </div>
          <span className="text-[5px] text-emerald-300">Cycle Care</span>
        </div>
      </div>
    );
  }

  if (s.includes('paralytic') || s.includes('oil')) {
    return (
      <div className={`w-20 h-24 flex flex-col items-center justify-end origin-bottom ${scale}`}>
        <div className="w-7 h-3 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-t-xs shadow-xs border border-amber-600" />
        <div className="w-5 h-2 bg-gradient-to-r from-amber-800 to-amber-900" />
        <div className="w-14 h-16 bg-gradient-to-b from-amber-800 via-amber-900 to-neutral-950 rounded-b-lg shadow-md border border-amber-700/60 p-1 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <span className="text-[6px] font-serif font-black text-gold-300 italic">AARV</span>
          <div>
            <span className="block font-black text-[7px] text-gold-300 tracking-wider leading-tight">PARALYTIC</span>
            <span className="block text-[5px] text-amber-200 uppercase">Medicated Oil</span>
          </div>
          <span className="text-[5px] text-gold-400 font-mono">120ml</span>
        </div>
      </div>
    );
  }

  // Classical Default Formulation Jar
  return (
    <div className={`w-20 h-24 flex flex-col items-center justify-end origin-bottom ${scale}`}>
      <div className="w-13 h-3 bg-gradient-to-r from-brand-800 via-brand-700 to-brand-900 rounded-t-sm shadow-xs border-b border-brand-950" />
      <div className="w-15 h-18 bg-gradient-to-b from-brand-900 via-brand-950 to-neutral-950 rounded-b-lg shadow-md border border-brand-700 p-1 flex flex-col justify-between text-center relative overflow-hidden text-white">
        <span className="text-[6px] font-serif font-black text-gold-400 italic">Aarv</span>
        <div>
          <span className="block font-black text-[7px] text-white uppercase tracking-wider leading-tight line-clamp-2">
            {name.replace(/AARV\s*/i, '')}
          </span>
          <span className="block text-[5px] text-brand-200 mt-0.5">Ayurveda</span>
        </div>
        <span className="text-[5px] text-gold-400 font-semibold">Classical</span>
      </div>
    </div>
  );
};

export function ProductManagement({ onNotify }: ProductManagementProps) {
  const { products, addProduct, updateProduct, deleteProduct, resetToDefault } = useProductStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // View States
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'in_stock'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'stock-asc' | 'name-asc'>('default');
  
  // Selection & Modal States
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    categorySlug: 'joint-and-pain-care',
    brief: '',
    price: 499,
    compareAtPrice: 699,
    stock: 50,
    dosage: '10-15ml twice daily with lukewarm water',
    benefits: 'Ayurvedic wellness, classical vitality',
    isBestSeller: false,
    isFeatured: true,
  });

  // KPI Calculations
  const stats = useMemo(() => {
    const totalCount = products.length;
    const totalUnits = products.reduce((acc, p) => acc + (p.stock || 0), 0);
    const totalValue = products.reduce((acc, p) => acc + (p.price || 0) * (p.stock || 0), 0);
    const lowStockCount = products.filter((p) => (p.stock || 0) <= 15).length;
    return { totalCount, totalUnits, totalValue, lowStockCount };
  }, [products]);

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        (p.categorySlug ? p.categorySlug.toLowerCase().includes(search.toLowerCase()) : false);

      const matchesCategory =
        selectedCategory === 'all' || p.categorySlug === selectedCategory;

      const matchesStock =
        stockFilter === 'all'
          ? true
          : stockFilter === 'low'
          ? (p.stock || 0) <= 15
          : (p.stock || 0) > 15;

      return matchesSearch && matchesCategory && matchesStock;
    });

    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'stock-asc':
        return list.sort((a, b) => a.stock - b.stock);
      case 'name-asc':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [products, search, selectedCategory, stockFilter, sortBy]);

  // Quick In-Line Stock Adjuster
  const handleQuickStockAdjust = (id: string, delta: number) => {
    const prod = products.find((p) => p.id === id);
    if (!prod) return;
    const newStock = Math.max(0, (prod.stock || 0) + delta);
    updateProduct(id, { stock: newStock });
    if (onNotify) onNotify(`Stock updated to ${newStock} for "${prod.name}"`, 'success');
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setIsEditing(false);
    setSelectedProduct(null);
    setFormData({
      name: '',
      sku: `AARV-${Math.floor(100 + Math.random() * 900)}`,
      categorySlug: 'joint-and-pain-care',
      brief: '',
      price: 549,
      compareAtPrice: 799,
      stock: 50,
      dosage: '10-15ml twice daily or as directed by Vaidya',
      benefits: 'Classical rejuvenator, pure Ayurvedic formulation',
      isBestSeller: false,
      isFeatured: true,
    });
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (p: any) => {
    setIsEditing(true);
    setSelectedProduct(p);
    setFormData({
      name: p.name,
      sku: p.sku,
      categorySlug: p.categorySlug,
      brief: p.brief || '',
      price: p.price,
      compareAtPrice: p.compareAtPrice || p.price,
      stock: p.stock,
      dosage: p.dosage || '',
      benefits: Array.isArray(p.benefits) ? p.benefits.join(', ') : '',
      isBestSeller: Boolean(p.isBestSeller),
      isFeatured: Boolean(p.isFeatured),
    });
    setIsModalOpen(true);
  };

  // Save Add/Edit
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedProduct) {
      updateProduct(selectedProduct.id, {
        ...formData,
        price: Number(formData.price),
        compareAtPrice: Number(formData.compareAtPrice),
        stock: Number(formData.stock),
        benefits: formData.benefits.split(',').map((b) => b.trim()),
      });
      if (onNotify) onNotify(`Updated "${formData.name}" successfully`, 'success');
    } else {
      const newProd: any = {
        id: `prod-${Date.now()}`,
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        sku: formData.sku,
        categorySlug: formData.categorySlug,
        concernSlugs: [],
        brief: formData.brief,
        price: Number(formData.price),
        compareAtPrice: Number(formData.compareAtPrice),
        discountPercent: Math.round(
          ((formData.compareAtPrice - formData.price) / formData.compareAtPrice) * 100
        ),
        stock: Number(formData.stock),
        rating: 4.9,
        reviewsCount: 1,
        images: ['/images/placeholder-bottle.png'],
        benefits: formData.benefits.split(',').map((b) => b.trim()),
        dosage: formData.dosage,
        isBestSeller: formData.isBestSeller,
        isFeatured: formData.isFeatured,
      };
      addProduct(newProd);
      if (onNotify) onNotify(`Added "${formData.name}" to store catalog!`, 'success');
    }
    setIsModalOpen(false);
  };

  // Delete
  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`Remove "${name}" from your store catalog?`)) {
      deleteProduct(id);
      if (onNotify) onNotify(`Removed "${name}" from store`, 'success');
    }
  };

  // Duplicate
  const handleDuplicate = (p: any) => {
    const dup = {
      ...p,
      id: `prod-${Date.now()}`,
      name: `${p.name} (Copy)`,
      slug: `${p.slug}-copy-${Date.now().toString().slice(-4)}`,
      sku: `${p.sku}-CP`,
    };
    addProduct(dup);
    if (onNotify) onNotify(`Duplicated "${p.name}"`, 'success');
  };

  // Export to CSV / Excel
  const handleExportCSV = () => {
    const headers = ['ID,Name,SKU,Category,Price,ComparePrice,Stock,Rating'];
    const rows = products.map(
      (p) =>
        `"${p.id}","${p.name}","${p.sku}","${p.categorySlug}",${p.price},${p.compareAtPrice || p.price},${p.stock},${p.rating || 4.9}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aarv-products-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (onNotify) onNotify('Downloaded product spreadsheet for Excel!', 'success');
  };

  // Import from CSV / Excel
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        if (!text) return;

        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (lines.length <= 1) {
          if (onNotify) onNotify('Uploaded CSV file is empty or missing data rows', 'error');
          return;
        }

        let importedCount = 0;
        // Skip header row
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i];
          // CSV parser supporting quoted strings
          const regex = /(?:^|,)(?:"([^"]*(?:""[^"]*)*)"|([^",]*))/g;
          const cols: string[] = [];
          let match;
          while ((match = regex.exec(line)) !== null) {
            let val = match[1] ? match[1].replace(/""/g, '"') : match[2];
            cols.push(val ? val.trim() : '');
          }

          if (cols.length >= 5) {
            const id = cols[0] || `prod-${Date.now()}-${i}`;
            const name = cols[1] || 'Ayurvedic Formulation';
            const sku = cols[2] || `AARV-${Math.floor(100 + Math.random() * 900)}`;
            const categorySlug = cols[3] || 'joint-and-pain-care';
            const price = Number(cols[4]) || 499;
            const compareAtPrice = Number(cols[5]) || Math.round(price * 1.3);
            const stock = Number(cols[6]) || 50;
            const rating = Number(cols[7]) || 4.9;

            const existing = products.find((p) => p.id === id || p.sku === sku);
            if (existing) {
              updateProduct(existing.id, {
                name,
                sku,
                categorySlug,
                price,
                compareAtPrice,
                stock,
              });
            } else {
              addProduct({
                id,
                name,
                slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                sku,
                categorySlug,
                concernSlugs: [],
                brief: 'Classical Ayurvedic remedy prepared with standardized botanical decoctions.',
                description: 'Classical Ayurvedic remedy prepared with standardized botanical decoctions.',
                price,
                compareAtPrice,
                discountPercent: Math.round(((compareAtPrice - price) / compareAtPrice) * 100),
                stock,
                rating,
                reviewsCount: 1,
                images: ['/images/placeholder-bottle.png'],
                benefits: ['Herbal vitality', 'Pure Ayurveda'],
                dosage: 'As prescribed by Ayurvedic practitioner',
                ayushCertified: true,
                gmpCertified: true,
                heavyMetalFree: true,
                isBestSeller: false,
                isFeatured: true,
                isNew: true,
              });
            }
            importedCount++;
          }
        }

        if (onNotify) {
          onNotify(`Successfully synchronized ${importedCount} products from Excel spreadsheet!`, 'success');
        }
      } catch (err) {
        if (onNotify) onNotify('Failed to parse CSV file. Please check format.', 'error');
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Hidden File Input for Excel/CSV Import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.txt"
        onChange={handleImportCSV}
        className="hidden"
      />

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Active Formulations */}
        <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Live Formulations
            </div>
            <div className="text-2xl font-serif font-black text-brand-950 mt-1">
              {stats.totalCount}
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
              Available on storefront
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-700">
            <Boxes className="w-6 h-6" />
          </div>
        </div>

        {/* Total Inventory Units */}
        <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Warehouse Stock
            </div>
            <div className="text-2xl font-serif font-black text-brand-950 mt-1">
              {stats.totalUnits.toLocaleString('en-IN')} <span className="text-xs font-normal text-neutral-500">units</span>
            </div>
            <div className="text-[11px] text-neutral-500 font-medium mt-0.5">
              Across all formulations
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Catalog Retail Value */}
        <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Stock Retail Value
            </div>
            <div className="text-2xl font-serif font-black text-brand-950 mt-1">
              ₹{stats.totalValue.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
              Current inventory worth
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Low Stock Alerts
            </div>
            <div className="text-2xl font-serif font-black text-rose-700 mt-1">
              {stats.lowStockCount}
            </div>
            <div className="text-[11px] text-rose-600 font-semibold mt-0.5">
              {stats.lowStockCount > 0 ? 'Items below 15 units' : 'All stock healthy'}
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-700">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Category, Excel Import/Export, Add Product */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-neutral-200/80 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search formulations by name, SKU, or category..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 text-neutral-900 transition-all font-medium"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Action Buttons: Excel Sync & Add Product */}
          <div className="flex items-center flex-wrap gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-neutral-100 p-1 rounded-2xl border border-neutral-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-brand-900 shadow-sm font-bold'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
                title="Visual Packaging Cards View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-xl transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-brand-900 shadow-sm font-bold'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
                title="Spreadsheet Table View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Import Excel / CSV */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-all flex items-center gap-1.5 border border-neutral-200"
              title="Upload edited CSV from Excel to sync all products"
            >
              <Upload className="w-3.5 h-3.5 text-emerald-700" />
              <span>Import Excel</span>
            </button>

            {/* Export Excel / CSV */}
            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-all flex items-center gap-1.5 border border-neutral-200"
              title="Download CSV file ready to open in Microsoft Excel"
            >
              <Download className="w-3.5 h-3.5 text-blue-700" />
              <span>Export Excel</span>
            </button>

            {/* Primary Add Formulation Button */}
            <button
              onClick={handleOpenAdd}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-800 to-brand-900 hover:from-brand-900 hover:to-brand-950 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-gold-400" />
              <span>+ Add New Product</span>
            </button>
          </div>
        </div>

        {/* Secondary Filter Row: Category Chips & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100 text-xs">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-900 text-gold-300 shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              All Formulations ({products.length})
            </button>
            {CLIENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-brand-900 text-gold-300 font-bold shadow-sm'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-neutral-400 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="p-1.5 bg-neutral-100 border border-neutral-200 rounded-xl font-medium text-neutral-800 focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="default">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Stock: Lowest First</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* VIEW 1: Visual Packaging Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((p) => {
            const isLowStock = (p.stock || 0) <= 15;
            const isOutOfStock = (p.stock || 0) === 0;

            return (
              <div
                key={p.id}
                className="bg-white rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-xl hover:border-brand-600 transition-all duration-300 flex flex-col justify-between overflow-hidden group relative"
              >
                {/* Visual Jar Presentation */}
                <div className="relative aspect-4/3 bg-gradient-to-b from-neutral-50 via-white to-neutral-50/50 p-4 flex items-center justify-center border-b border-neutral-100">
                  {/* Status Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    {p.isBestSeller && (
                      <span className="px-2 py-0.5 rounded-full bg-gold-400 text-brand-950 font-black text-[9px] uppercase tracking-wider shadow-xs">
                        Best Seller
                      </span>
                    )}
                    {isOutOfStock ? (
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-bold text-[9px]">
                        Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[9px] animate-pulse">
                        Low Stock ({p.stock})
                      </span>
                    ) : null}
                  </div>

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 z-10 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      title="Edit Formulation"
                      className="p-1.5 rounded-xl bg-white/90 hover:bg-brand-900 hover:text-gold-300 text-neutral-700 shadow-sm transition-all border border-neutral-200"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDuplicate(p)}
                      title="Duplicate"
                      className="p-1.5 rounded-xl bg-white/90 hover:bg-amber-600 hover:text-white text-neutral-700 shadow-sm transition-all border border-neutral-200"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id, p.name)}
                      title="Delete Product"
                      className="p-1.5 rounded-xl bg-white/90 hover:bg-rose-600 hover:text-white text-neutral-400 shadow-sm transition-all border border-neutral-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 3D Bottle Visual */}
                  <MiniPackagingVisual name={p.name} slug={p.slug} size="md" />
                </div>

                {/* Details Section */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                      <span>{p.sku}</span>
                      <span className="text-amber-500 font-bold">★ {p.rating || 4.9}</span>
                    </div>

                    <h4 className="font-serif font-black text-brand-950 text-base leading-tight mt-1 line-clamp-1 group-hover:text-brand-800 transition-colors">
                      {p.name}
                    </h4>

                    <p className="text-[11px] text-neutral-500 line-clamp-2 mt-1">
                      {p.brief || (Array.isArray(p.benefits) ? p.benefits.join(' • ') : 'Authentic Ayurvedic Formulation')}
                    </p>
                  </div>

                  {/* Price & Stock Adjustment Strip */}
                  <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif font-black text-lg text-brand-950">
                          ₹{p.price}
                        </span>
                        {p.compareAtPrice && p.compareAtPrice > p.price && (
                          <span className="text-xs text-neutral-400 line-through">
                            ₹{p.compareAtPrice}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-neutral-400 font-medium">Selling Price</div>
                    </div>

                    {/* In-Line Stock Controls */}
                    <div className="flex items-center gap-1 bg-neutral-50 p-1 rounded-xl border border-neutral-200">
                      <button
                        onClick={() => handleQuickStockAdjust(p.id, -1)}
                        title="Reduce stock by 1"
                        className="w-6 h-6 rounded-lg bg-white hover:bg-neutral-200 text-neutral-700 font-bold text-xs flex items-center justify-center shadow-xs"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-neutral-800 font-mono">
                        {p.stock}
                      </span>
                      <button
                        onClick={() => handleQuickStockAdjust(p.id, 10)}
                        title="Add 10 units to stock"
                        className="px-1.5 h-6 rounded-lg bg-brand-800 hover:bg-brand-900 text-gold-300 font-bold text-[10px] flex items-center justify-center shadow-xs"
                      >
                        +10
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: Advanced Data Table View (Matching Excel Columns) */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50/90 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-4 px-4">Packaging & Title</th>
                  <th className="py-4 px-4">SKU / Code</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Selling Price (₹)</th>
                  <th className="py-4 px-4">MRP (₹)</th>
                  <th className="py-4 px-4">Warehouse Stock</th>
                  <th className="py-4 px-4">Rating</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredProducts.map((p) => {
                  const isLowStock = (p.stock || 0) <= 15;
                  const isOutOfStock = (p.stock || 0) === 0;

                  return (
                    <tr key={p.id} className="hover:bg-neutral-50/70 transition-colors group">
                      {/* Thumbnail & Title */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 rounded-2xl bg-gradient-to-b from-neutral-50 to-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden shrink-0">
                            <MiniPackagingVisual name={p.name} slug={p.slug} size="sm" />
                          </div>
                          <div>
                            <div className="font-serif font-black text-brand-950 text-sm">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-neutral-400 mt-0.5 line-clamp-1">
                              {Array.isArray(p.benefits) ? p.benefits.join(', ') : p.brief}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="py-3 px-4 font-mono font-bold text-neutral-600">
                        {p.sku}
                      </td>

                      {/* Category */}
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-800 font-bold text-[10px] border border-brand-200/50">
                          {p.categorySlug}
                        </span>
                      </td>

                      {/* Selling Price */}
                      <td className="py-3 px-4 font-bold text-brand-950 text-sm">
                        ₹{p.price}
                      </td>

                      {/* Compare At Price */}
                      <td className="py-3 px-4 text-neutral-400 line-through">
                        ₹{p.compareAtPrice || p.price}
                      </td>

                      {/* Stock Adjuster */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isOutOfStock
                                ? 'bg-rose-500'
                                : isLowStock
                                ? 'bg-amber-500 animate-pulse'
                                : 'bg-emerald-500'
                            }`}
                          />
                          <span
                            className={`font-bold ${
                              isOutOfStock
                                ? 'text-rose-700'
                                : isLowStock
                                ? 'text-amber-700'
                                : 'text-neutral-800'
                            }`}
                          >
                            {p.stock} units
                          </span>
                          <div className="flex items-center gap-0.5 ml-2">
                            <button
                              onClick={() => handleQuickStockAdjust(p.id, -1)}
                              className="px-1.5 py-0.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold"
                              title="Decrease 1"
                            >
                              -
                            </button>
                            <button
                              onClick={() => handleQuickStockAdjust(p.id, 10)}
                              className="px-1.5 py-0.5 rounded bg-brand-800 text-gold-300 font-bold text-[10px]"
                              title="Add 10"
                            >
                              +10
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Rating */}
                      <td className="py-3 px-4 font-bold text-amber-600">
                        ★ {p.rating || 4.9}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            title="Edit"
                            className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-600 hover:text-brand-800"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDuplicate(p)}
                            title="Duplicate"
                            className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-600 hover:text-amber-700"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            title="Delete"
                            className="p-2 rounded-xl hover:bg-rose-50 text-neutral-400 hover:text-rose-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-neutral-200/80 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-brand-50 text-brand-700 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-serif font-black text-lg text-brand-950">No formulations found</h4>
            <p className="text-xs text-neutral-500 mt-1">
              Try adjusting your search query or category filters.
            </p>
          </div>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('all');
              setStockFilter('all');
            }}
            className="px-5 py-2 rounded-xl bg-brand-900 text-white text-xs font-bold"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Add / Edit Formulation Modal with Live Packaging Preview */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 max-h-[92vh] overflow-y-auto space-y-6 animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-brand-50 text-brand-800 border border-brand-100">
                  <Sparkles className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-serif font-black text-brand-950 text-lg">
                    {isEditing ? `Edit Formulation: ${formData.name}` : 'Register New Ayurvedic Product'}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Changes sync immediately across the online storefront & catalog
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-5 text-xs">
              {/* Packaging Preview Card */}
              <div className="bg-gradient-to-r from-brand-950 to-brand-900 text-white rounded-2xl p-4 flex items-center gap-6 shadow-inner">
                <div className="shrink-0 bg-white/10 p-2 rounded-xl backdrop-blur-xs">
                  <MiniPackagingVisual name={formData.name || 'Aarv Formulation'} size="md" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">
                    Live Storefront Preview
                  </div>
                  <div className="font-serif font-black text-lg text-white mt-0.5">
                    {formData.name || 'Formulation Title'}
                  </div>
                  <div className="text-xs text-emerald-300 font-bold mt-1">
                    Selling at ₹{formData.price}{' '}
                    {formData.compareAtPrice > formData.price && (
                      <span className="text-neutral-400 line-through text-[11px] font-normal ml-1">
                        MRP ₹{formData.compareAtPrice}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-neutral-300 mt-1 line-clamp-1">
                    {formData.benefits || 'Indications will appear here...'}
                  </div>
                </div>
              </div>

              {/* Title & SKU */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">
                    Formulation / Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. AARV Brawny"
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">
                    Product Code / SKU *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    placeholder="e.g. AARV-BRW-500"
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-mono font-bold"
                  />
                </div>
              </div>

              {/* Category & Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">Category</label>
                  <select
                    value={formData.categorySlug}
                    onChange={(e) => setFormData({ ...formData, categorySlug: e.target.value })}
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                  >
                    {CLIENT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">MRP / Original Price (₹)</label>
                  <input
                    type="number"
                    value={formData.compareAtPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, compareAtPrice: Number(e.target.value) })
                    }
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                  />
                </div>
              </div>

              {/* Stock & Dosage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">
                    Current Stock Units
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1.5">
                    Recommended Dosage / Usage
                  </label>
                  <input
                    type="text"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    placeholder="e.g. 10-15ml twice daily with water"
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                  />
                </div>
              </div>

              {/* Key Benefits */}
              <div>
                <label className="block font-bold text-neutral-700 mb-1.5">
                  Key Indications & Benefits (Comma Separated)
                </label>
                <input
                  type="text"
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  placeholder="e.g. Strength formula, relieves joint stiffness, pure Ayurveda"
                  className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold text-neutral-700 mb-1.5">
                  Detailed Product Description
                </label>
                <textarea
                  rows={3}
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  placeholder="Write a short clinical or therapeutic profile..."
                  className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
                />
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                    className="w-4 h-4 text-brand-800 rounded focus:ring-brand-700"
                  />
                  <span className="font-bold text-neutral-800">Mark as Best Seller Badge</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 text-brand-800 rounded focus:ring-brand-700"
                  />
                  <span className="font-bold text-neutral-800">Show in Homepage Showcase</span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-brand-800 to-brand-900 hover:from-brand-900 hover:to-brand-950 text-white font-bold shadow-md hover:shadow-lg transition-all"
                >
                  {isEditing ? 'Save Changes' : 'Create & Publish Formulation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}