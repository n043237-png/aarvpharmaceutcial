'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Package,
  FileText,
  Heart,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Download,
  Clock,
  Truck,
  CheckCircle2,
  ChevronRight,
  Plus,
  Trash2,
  ExternalLink,
  ShoppingBag,
  ArrowRight,
  LogOut,
  Edit3,
  Check,
  User as UserIcon,
  PackageOpen,
  X,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore, useAuthStore } from '@/lib/store';

const DEMO_ORDERS = [
  {
    id: 'ord-1001',
    orderNumber: 'AARV-2026-9041',
    date: '20 Nov 2026',
    total: 1447,
    status: 'SHIPPED',
    courier: 'Blue Dart Priority Air',
    trackingNo: 'BLUEDART-88902144',
    items: [
      { name: 'AARV Paralytic Go Oil (100ml)', qty: 2, price: 599 },
      { name: 'AARV Ashwagandha Supreme (60 Caps)', qty: 1, price: 499 },
    ],
    trackingSteps: [
      { step: 'Order Placed & Verified', date: '20 Nov, 10:30 AM', done: true },
      { step: 'Pharmacist Quality Checked & Packed', date: '20 Nov, 02:15 PM', done: true },
      { step: 'Dispatched from Solan Plant via BlueDart', date: '21 Nov, 06:00 AM', done: true },
      { step: 'Out for Delivery in Sector 62', date: 'Expected Tomorrow', done: false },
    ],
  },
  {
    id: 'ord-980',
    orderNumber: 'AARV-2026-8102',
    date: '02 Oct 2026',
    total: 849,
    status: 'DELIVERED',
    courier: 'Delhivery Express',
    trackingNo: 'DEL-8874129',
    items: [{ name: 'AARV Piles Free Herbal Capsules (60 Caps)', qty: 1, price: 849 }],
    trackingSteps: [
      { step: 'Delivered to Recipient', date: '05 Oct, 03:40 PM', done: true },
    ],
  },
];

const DEMO_ADDRESSES = [
  {
    id: 'addr-1',
    title: 'Home',
    fullName: 'AARV Patron',
    phone: '+91 98765 43210',
    street: 'B-44, Sector 62, Near Metro Station',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    isDefault: true,
  },
];

const DEMO_PRESCRIPTIONS = [
  {
    id: 'rx-101',
    title: 'Ayurvedic Treatment Plan - Vata & Joint Care',
    doctor: 'Dr. R. K. Sharma (BAMS, MD Kayachikitsa)',
    date: '18 Nov 2026',
    status: 'VERIFIED',
    notes: 'Prescribed AARV Paralytic Go Oil twice daily with warm fomentation + Ashwagandha at bedtime.',
    fileUrl: '#',
  },
];

export default function CustomerPortalPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'orders' | 'prescriptions' | 'wishlist' | 'addresses' | 'support'>('orders');
  const { addToCart, addToast } = useCartStore();
  const { user, token, logout, setAuth } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  // Editable Name State
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState('');

  // Add Address Modal / Form State
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addressForm, setAddressForm] = useState({
    title: 'Home',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Dynamic user data states
  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    if (user?.fullName) {
      setEditedName(user.fullName);
    }
  }, [user]);

  const isDemoAccount = !user || user.phone === '9876543210' || user.phone === '9811234567';

  // Load user-isolated data from localStorage or fallback
  useEffect(() => {
    if (!mounted) return;
    const phoneKey = user?.phone || 'demo';

    // 1. Orders
    const savedOrders = localStorage.getItem(`aarv_customer_orders_${phoneKey}`);
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {
        setOrders(isDemoAccount ? DEMO_ORDERS : []);
      }
    } else {
      setOrders(isDemoAccount ? DEMO_ORDERS : []);
    }

    // 2. Addresses
    const savedAddresses = localStorage.getItem(`aarv_customer_addresses_${phoneKey}`);
    if (savedAddresses) {
      try {
        setAddresses(JSON.parse(savedAddresses));
      } catch {
        setAddresses(isDemoAccount ? DEMO_ADDRESSES : []);
      }
    } else {
      setAddresses(isDemoAccount ? DEMO_ADDRESSES : []);
    }

    // 3. Prescriptions
    const savedRx = localStorage.getItem(`aarv_customer_rx_${phoneKey}`);
    if (savedRx) {
      try {
        setPrescriptions(JSON.parse(savedRx));
      } catch {
        setPrescriptions(isDemoAccount ? DEMO_PRESCRIPTIONS : []);
      }
    } else {
      setPrescriptions(isDemoAccount ? DEMO_PRESCRIPTIONS : []);
    }
  }, [mounted, user, isDemoAccount]);

  const customerName = (mounted && user?.fullName) || (mounted && user?.phone ? `AARV Patron (+91 ${user.phone.slice(-4)})` : 'Valued Patron');
  const customerPhone = (mounted && user?.phone) ? `+91 ${user.phone}` : '+91 98112 34567';
  const customerEmail = (mounted && user?.email) || (mounted && user?.phone ? `${user.phone}@patron.aarvpharmaceutical.com` : 'patron@aarvpharmaceutical.com');
  const customerInitials = customerName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AP';

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedName.trim()) return;
    if (user) {
      setAuth({ ...user, fullName: editedName.trim() }, token || '');
    }
    setIsEditingName(false);
    addToast('Profile name updated successfully', 'success');
  };

  const handleLogout = () => {
    logout();
    addToast('You have been logged out safely.', 'info');
    router.push('/auth/login');
  };

  const handleCreateTestOrder = () => {
    const phoneKey = user?.phone || 'demo';
    const newOrderNumber = `AARV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const sampleOrder = {
      id: newOrderNumber,
      orderNumber: newOrderNumber,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      total: 1098,
      status: 'SHIPPED',
      courier: 'Blue Dart Priority Air',
      trackingNo: `BLUEDART-${Math.floor(10000000 + Math.random() * 90000000)}`,
      items: [
        { name: 'AARV Paralytic Go Oil (100ml)', qty: 1, price: 599 },
        { name: 'AARV Ashwagandha Supreme (60 Caps)', qty: 1, price: 499 },
      ],
      trackingSteps: [
        { step: 'Order Placed & Payment Verified', date: 'Just now', done: true },
        { step: 'Pharmacist Quality Checked & Packed', date: 'Solan Facility', done: true },
        { step: 'Handed to Blue Dart Priority Air', date: 'In Transit', done: true },
        { step: `Out for Delivery to ${user?.phone ? `+91 ${user.phone}` : 'Customer'}`, date: 'Expected Tomorrow', done: false },
      ],
    };

    const updated = [sampleOrder, ...orders];
    setOrders(updated);
    localStorage.setItem(`aarv_customer_orders_${phoneKey}`, JSON.stringify(updated));
    addToast(`Sample Order #${newOrderNumber} created for your account!`, 'success');
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.city || !addressForm.pincode) {
      addToast('Please fill all required address fields', 'error');
      return;
    }
    const phoneKey = user?.phone || 'demo';
    const newAddr = {
      id: `addr-${Date.now()}`,
      title: addressForm.title || 'Home',
      fullName: addressForm.fullName,
      phone: addressForm.phone || (user?.phone ? `+91 ${user.phone}` : ''),
      street: addressForm.street,
      city: addressForm.city,
      state: addressForm.state || 'India',
      pincode: addressForm.pincode,
      isDefault: addresses.length === 0,
    };
    const updated = [...addresses, newAddr];
    setAddresses(updated);
    localStorage.setItem(`aarv_customer_addresses_${phoneKey}`, JSON.stringify(updated));
    setShowAddAddress(false);
    setAddressForm({
      title: 'Home',
      fullName: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      pincode: '',
    });
    addToast('New delivery address saved to address book', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    const phoneKey = user?.phone || 'demo';
    const updated = addresses.filter((a) => a.id !== id);
    setAddresses(updated);
    localStorage.setItem(`aarv_customer_addresses_${phoneKey}`, JSON.stringify(updated));
    addToast('Address removed from address book', 'info');
  };
  const wishlistItems = [
    {
      id: 'prod-1',
      name: 'AARV Paralytic Go Oil (100ml)',
      slug: 'aarv-paralytic-go-oil',
      price: 599,
      comparePrice: 799,
      category: 'Medicated Oils',
      rating: 4.9,
    },
    {
      id: 'prod-4',
      name: 'AARV Ashwagandha Supreme (60 Caps)',
      slug: 'aarv-ashwagandha-supreme',
      price: 499,
      comparePrice: 699,
      category: 'Tablets & Capsules',
      rating: 4.8,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Guest Preview Notice if not logged in */}
        {mounted && !user && (
          <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-900 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>You are previewing the <strong>Ayurvedic Patron Portal</strong>. Sign in with your mobile number to view personal orders & prescriptions.</span>
            </div>
            <Link
              href="/auth/login"
              className="px-3.5 py-1.5 rounded-lg bg-brand-900 hover:bg-brand-800 text-white font-medium text-xs whitespace-nowrap shadow-sm"
            >
              Sign In with Mobile OTP →
            </Link>
          </div>
        )}

        {/* Customer Header Card */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-emerald-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-700/60 border-2 border-emerald-400 flex items-center justify-center text-2xl font-bold tracking-wider shadow-inner">
                {customerInitials}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {isEditingName ? (
                    <form onSubmit={handleSaveName} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        placeholder="Your full name"
                        className="px-3 py-1 rounded-md bg-brand-950/80 border border-emerald-400 text-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="p-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-brand-950 transition-colors"
                        title="Save name"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    <>
                      <h1 className="text-2xl font-bold">{customerName}</h1>
                      <button
                        onClick={() => {
                          setEditedName(customerName);
                          setIsEditingName(true);
                        }}
                        className="p-1 text-emerald-300/80 hover:text-white transition-colors"
                        title="Edit name"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
                    Ayush Gold Member
                  </span>
                </div>
                <p className="text-emerald-100/80 text-sm mt-0.5">
                  {customerEmail} • {customerPhone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Link href="/shop">
                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                  Shop Remedies
                </Button>
              </Link>
              {mounted && user && (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-400/40 bg-red-500/10 hover:bg-red-500/25 text-red-200 text-xs font-semibold transition-all hover:border-red-400"
                  title="Sign out of your account"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Portal Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 mb-8 flex flex-wrap gap-1">
          {[
            { id: 'orders', label: 'My Orders & Tracking', icon: Package },
            { id: 'prescriptions', label: 'Prescription Vault', icon: FileText },
            { id: 'wishlist', label: 'Saved Wishlist', icon: Heart },
            { id: 'addresses', label: 'Address Book', icon: MapPin },
            { id: 'support', label: 'Vaidya Consults & Support', icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-900 text-white shadow-sm'
                    : 'text-gray-600 hover:text-brand-900 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Orders & Tracking */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 sm:p-14 text-center border border-gray-200 shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <PackageOpen className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-950">No Orders Found Yet</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto">
                  You have not placed any orders yet with mobile number <strong className="text-brand-900">{customerPhone}</strong>. Explore our classical Ayurvedic formulations and place your first order.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <Link href="/shop">
                    <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5">
                      Explore Ayurvedic Shop →
                    </Button>
                  </Link>
                  <Button
                    onClick={handleCreateTestOrder}
                    variant="secondary"
                    className="border-emerald-300 text-emerald-800 hover:bg-emerald-50 text-xs py-2.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                    Generate Sample Order for {customerPhone}
                  </Button>
                </div>
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 text-base">#{ord.orderNumber}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            ord.status === 'SHIPPED'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Placed on {ord.date} • Total: <strong className="text-gray-900">₹{ord.total}</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`http://localhost:5000/api/v1/orders/${ord.id}/invoice`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download GST Invoice</span>
                      </a>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Items */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                          Ordered Formulations
                        </h4>
                        <div className="space-y-3">
                          {ord.items.map((it: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                              <div>
                                <p className="font-semibold text-gray-900">{it.name}</p>
                                <p className="text-xs text-gray-500">Qty: {it.qty}</p>
                              </div>
                              <span className="font-bold text-gray-900">₹{it.price * it.qty}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tracking Timeline */}
                      <div className="bg-emerald-50/40 rounded-xl p-4 border border-emerald-100">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-brand-900 uppercase">Live Delivery Tracking</span>
                          <span className="text-xs text-emerald-700 font-semibold">{ord.courier}</span>
                        </div>
                        <div className="space-y-3">
                          {ord.trackingSteps.map((step: any, idx: number) => (
                            <div key={idx} className="flex items-start gap-3">
                              <div className="mt-0.5">
                                {step.done ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                ) : (
                                  <Clock className="w-4 h-4 text-gray-400" />
                                )}
                              </div>
                              <div>
                                <p className={`text-xs font-semibold ${step.done ? 'text-gray-900' : 'text-gray-400'}`}>
                                  {step.step}
                                </p>
                                <p className="text-[10px] text-gray-500">{step.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Prescription Vault */}
        {activeTab === 'prescriptions' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Ayurvedic Prescription Vault</h3>
                <p className="text-xs text-gray-500">
                  Doctor-verified prescriptions for regulated Shastriya classical formulations.
                </p>
              </div>
              <Button
                onClick={() => addToast('Prescription upload modal opened. File will be verified by an AARV Vaidya within 2 hours.', 'info')}
                className="bg-brand-900 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Upload New Rx
              </Button>
            </div>

            {prescriptions.length === 0 ? (
              <div className="p-10 text-center border border-dashed border-gray-300 rounded-2xl space-y-3">
                <FileText className="w-12 h-12 text-gray-300 mx-auto" />
                <h4 className="font-bold text-sm text-gray-800">No Prescriptions on Record</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  You haven't uploaded any prescriptions yet. Book an online Vaidya consultation or upload your physician's prescription here.
                </p>
                <div className="pt-2">
                  <Link href="/shop">
                    <Button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                      Explore Ayurvedic Formulations
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-gray-900">{rx.title}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          {rx.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Prescribing Vaidya: <strong>{rx.doctor}</strong></p>
                      <p className="text-xs text-gray-700 bg-white/80 p-2.5 rounded-lg border border-emerald-100 mt-2">
                        "{rx.notes}"
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">Uploaded: {rx.date}</p>
                    </div>
                    <Button variant="outline" className="text-xs border-emerald-300 text-emerald-800 hover:bg-emerald-100">
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Download PDF
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Wishlist */}
        {activeTab === 'wishlist' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <h4 className="font-bold text-base text-gray-900 mt-2">{item.name}</h4>
                  <div className="flex items-baseline gap-2 mt-3">
                    <span className="text-lg font-extrabold text-brand-900">₹{item.price}</span>
                    <span className="text-xs text-gray-400 line-through">₹{item.comparePrice}</span>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <Button
                    onClick={() => {
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        slug: item.slug,
                        image: '/images/products/bottle-mockup.png',
                      });
                      addToast(`${item.name} added to cart!`, 'success');
                    }}
                    className="flex-1 bg-brand-900 text-white text-xs font-bold"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
                    Move to Cart
                  </Button>
                  <Link href={`/product/${item.slug}`}>
                    <Button variant="outline" className="text-xs">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Address Book */}
        {activeTab === 'addresses' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Saved Delivery Addresses</h3>
                <p className="text-xs text-gray-500">Manage home, office, and clinic shipping destinations.</p>
              </div>
              <Button
                onClick={() => {
                  setAddressForm({
                    title: 'Home',
                    fullName: customerName,
                    phone: customerPhone,
                    street: '',
                    city: '',
                    state: '',
                    pincode: '',
                  });
                  setShowAddAddress(true);
                }}
                className="bg-brand-900 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Add New Address
              </Button>
            </div>

            {/* Modal / Form to Add Address */}
            {showAddAddress && (
              <form onSubmit={handleSaveAddress} className="mb-6 p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-emerald-100">
                  <h4 className="font-bold text-sm text-brand-950">Add New Delivery Address</h4>
                  <button
                    type="button"
                    onClick={() => setShowAddAddress(false)}
                    className="text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Address Label</label>
                    <input
                      type="text"
                      placeholder="e.g. Home, Office, Clinic"
                      value={addressForm.title}
                      onChange={(e) => setAddressForm({ ...addressForm, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Recipient full name"
                      value={addressForm.fullName}
                      onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone *</label>
                    <input
                      type="text"
                      required
                      placeholder="+91 Mobile number"
                      value={addressForm.phone}
                      onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="6-digit PIN"
                      value={addressForm.pincode}
                      onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1">Street Address / House / Flat *</label>
                    <input
                      type="text"
                      required
                      placeholder="House no., Building, Street area"
                      value={addressForm.street}
                      onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      placeholder="City / District"
                      value={addressForm.city}
                      onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">State *</label>
                    <input
                      type="text"
                      required
                      placeholder="State"
                      value={addressForm.state}
                      onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddAddress(false)}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                    Save Address
                  </Button>
                </div>
              </form>
            )}

            {addresses.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-gray-300 rounded-xl space-y-3">
                <MapPin className="w-10 h-10 text-gray-300 mx-auto" />
                <p className="text-sm font-semibold text-gray-700">No saved addresses found</p>
                <p className="text-xs text-gray-500">Add your delivery location for fast checkout on upcoming orders.</p>
                <Button
                  onClick={() => setShowAddAddress(true)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold mt-2"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Add Your Address
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 relative">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900">{addr.title}</span>
                        {addr.isDefault && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            DEFAULT
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="text-gray-400 hover:text-red-600 transition"
                        title="Delete Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-gray-800">{addr.fullName} • {addr.phone}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {addr.street}, {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Vaidya Support */}
        {activeTab === 'support' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-1">Clinical Support & Consultation Inquiries</h3>
            <p className="text-xs text-gray-500 mb-6">
              Connect directly with our Ayurvedic Doctors regarding product combinations, diet restrictions (Pathya-Apathya), or order queries.
            </p>

            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Ticket #TCK-2026-4412 • RESOLVED
                  </span>
                  <h4 className="font-bold text-sm text-gray-900 mt-2">
                    Query regarding combination dosage of Ashwagandha & Go Oil
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    <strong>Vaidya Advice:</strong> Ashwagandha capsules are best consumed 30 minutes after warm dinner with warm milk or lukewarm water. Local massage with Paralytic Go Oil can be performed morning and evening.
                  </p>
                </div>
              </div>
            </div>

            <Button
              onClick={() => addToast('Opening clinical ticket inquiry modal...', 'info')}
              className="bg-brand-900 text-white text-xs font-bold"
            >
              <MessageSquare className="w-4 h-4 mr-1.5" />
              Ask a Vaidya / Open New Query
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
