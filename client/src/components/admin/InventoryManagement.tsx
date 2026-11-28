'use client';

import React, { useState } from 'react';
import {
  Warehouse,
  Plus,
  ArrowDownRight,
  ArrowUpRight,
  AlertTriangle,
  Search,
  CheckCircle2,
  Clock,
  X,
  QrCode,
  SlidersHorizontal,
} from 'lucide-react';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';

interface BatchItem {
  id: string;
  productName: string;
  sku: string;
  batchNumber: string;
  mfgDate: string;
  expDate: string;
  mrp: number;
  unitCost: number;
  quantityReceived: number;
  currentStock: number;
  reorderLevel: number;
  warehouseLocation: string;
  status: 'IN_STOCK' | 'LOW_STOCK' | 'CRITICAL_LOW';
}

interface InventoryLogItem {
  id: string;
  batchNumber: string;
  productName: string;
  type: 'STOCK_IN' | 'STOCK_OUT' | 'INITIAL_STOCK';
  quantity: number;
  reason: string;
  user: string;
  timestamp: string;
}

export function InventoryManagement() {
  const [batches, setBatches] = useState<BatchItem[]>([
    {
      id: 'batch-01',
      productName: 'Paralytic-Go Oil',
      sku: 'AARV-PGO-200',
      batchNumber: 'PGO-2026-B04',
      mfgDate: '2026-02-10',
      expDate: '2029-01-31',
      mrp: 649,
      unitCost: 195,
      quantityReceived: 500,
      currentStock: 48,
      reorderLevel: 25,
      warehouseLocation: 'Solan Central Store - Bay A3',
      status: 'IN_STOCK',
    },
    {
      id: 'batch-02',
      productName: 'AARV Pileflix Ointment',
      sku: 'AARV-PFL-050',
      batchNumber: 'PFL-2026-B02',
      mfgDate: '2026-03-01',
      expDate: '2028-02-28',
      mrp: 320,
      unitCost: 85,
      quantityReceived: 300,
      currentStock: 12,
      reorderLevel: 20,
      warehouseLocation: 'Solan Central Store - Bay B1',
      status: 'LOW_STOCK',
    },
    {
      id: 'batch-03',
      productName: 'Ayush Kwath Kadha',
      sku: 'AARV-AKK-100',
      batchNumber: 'AKK-2026-B09',
      mfgDate: '2026-01-15',
      expDate: '2028-12-31',
      mrp: 275,
      unitCost: 70,
      quantityReceived: 800,
      currentStock: 195,
      reorderLevel: 50,
      warehouseLocation: 'Solan Central Store - Bay C2',
      status: 'IN_STOCK',
    },
    {
      id: 'batch-04',
      productName: 'AARV Liveramrit DS Syrup',
      sku: 'AARV-LVR-200',
      batchNumber: 'LVR-2026-B01',
      mfgDate: '2026-02-20',
      expDate: '2029-01-20',
      mrp: 385,
      unitCost: 110,
      quantityReceived: 450,
      currentStock: 6,
      reorderLevel: 30,
      warehouseLocation: 'Solan Central Store - Bay B4',
      status: 'CRITICAL_LOW',
    },
  ]);

  const [logs, setLogs] = useState<InventoryLogItem[]>([
    {
      id: 'inv-log-1',
      batchNumber: 'PGO-2026-B04',
      productName: 'Paralytic-Go Oil',
      type: 'STOCK_OUT',
      quantity: 12,
      reason: 'Dealer Order Dispatch: Sanjeevani Ayurvedic Distributors',
      user: 'Inventory Manager',
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    },
    {
      id: 'inv-log-2',
      batchNumber: 'AKK-2026-B09',
      productName: 'Ayush Kwath Kadha',
      type: 'STOCK_IN',
      quantity: 200,
      reason: 'Solan Formulation Plant Finished Goods Intake',
      user: 'Production Supervisor',
      timestamp: new Date(Date.now() - 3600000 * 28).toISOString(),
    },
  ]);

  const [search, setSearch] = useState('');
  const [adjustBatch, setAdjustBatch] = useState<BatchItem | null>(null);
  const [adjustType, setAdjustType] = useState<'STOCK_IN' | 'STOCK_OUT'>('STOCK_IN');
  const [adjustQty, setAdjustQty] = useState(10);
  const [adjustReason, setAdjustReason] = useState('');
  const [isAddBatchOpen, setIsAddBatchOpen] = useState(false);

  // New batch form
  const [newBatchData, setNewBatchData] = useState({
    productName: CLIENT_PRODUCTS[0]?.name || 'Paralytic-Go Oil',
    sku: CLIENT_PRODUCTS[0]?.sku || 'AARV-PGO-200',
    batchNumber: `BAT-${new Date().getFullYear()}-B0${Math.floor(1 + Math.random() * 9)}`,
    mfgDate: new Date().toISOString().split('T')[0],
    expDate: '2029-02-28',
    mrp: 450,
    unitCost: 120,
    quantityReceived: 250,
    reorderLevel: 25,
    warehouseLocation: 'Solan Central Store - Bay D1',
  });

  const filteredBatches = batches.filter(
    (b) =>
      b.batchNumber.toLowerCase().includes(search.toLowerCase()) ||
      b.productName.toLowerCase().includes(search.toLowerCase()) ||
      b.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustBatch) return;

    const qty = Number(adjustQty);
    let updatedStock = adjustBatch.currentStock;

    if (adjustType === 'STOCK_IN') {
      updatedStock += qty;
    } else {
      if (updatedStock < qty) {
        alert('Cannot remove more stock than currently available');
        return;
      }
      updatedStock -= qty;
    }

    const newStatus: 'IN_STOCK' | 'LOW_STOCK' | 'CRITICAL_LOW' =
      updatedStock <= 10
        ? 'CRITICAL_LOW'
        : updatedStock <= adjustBatch.reorderLevel
        ? 'LOW_STOCK'
        : 'IN_STOCK';

    setBatches((prev) =>
      prev.map((b) =>
        b.id === adjustBatch.id
          ? { ...b, currentStock: updatedStock, status: newStatus }
          : b
      )
    );

    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        batchNumber: adjustBatch.batchNumber,
        productName: adjustBatch.productName,
        type: adjustType,
        quantity: qty,
        reason: adjustReason || (adjustType === 'STOCK_IN' ? 'Stock In Receipt' : 'Stock Out Dispatch'),
        user: 'Admin',
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);

    setAdjustBatch(null);
    setAdjustReason('');
  };

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(newBatchData.quantityReceived);
    const reorder = Number(newBatchData.reorderLevel);

    const newBatch: BatchItem = {
      id: `batch-${Date.now()}`,
      productName: newBatchData.productName,
      sku: newBatchData.sku,
      batchNumber: newBatchData.batchNumber,
      mfgDate: newBatchData.mfgDate,
      expDate: newBatchData.expDate,
      mrp: Number(newBatchData.mrp),
      unitCost: Number(newBatchData.unitCost),
      quantityReceived: qty,
      currentStock: qty,
      reorderLevel: reorder,
      warehouseLocation: newBatchData.warehouseLocation,
      status: qty > reorder ? 'IN_STOCK' : 'LOW_STOCK',
    };

    setBatches([newBatch, ...batches]);
    setLogs([
      {
        id: `log-${Date.now()}`,
        batchNumber: newBatch.batchNumber,
        productName: newBatch.productName,
        type: 'INITIAL_STOCK',
        quantity: qty,
        reason: 'New Production Batch Released from Solan Plant',
        user: 'Admin',
        timestamp: new Date().toISOString(),
      },
      ...logs,
    ]);

    setIsAddBatchOpen(false);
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
            placeholder="Search batch number, formulation, SKU..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600 text-neutral-900"
          />
        </div>

        <button
          onClick={() => setIsAddBatchOpen(true)}
          className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-3.5 h-3.5 text-gold-300" />
          <span>New Production Batch</span>
        </button>
      </div>

      {/* Batches Table */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Batch Number</th>
                <th className="py-3.5 px-4">Formulation</th>
                <th className="py-3.5 px-4">Mfg / Exp Dates</th>
                <th className="py-3.5 px-4">Current Stock</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Adjustment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredBatches.map((b) => (
                <tr key={b.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-brand-900">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-neutral-400" />
                      <span>{b.batchNumber}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-neutral-900">{b.productName}</div>
                    <div className="text-[10px] text-neutral-400">{b.sku}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-neutral-700 font-medium">Mfg: {b.mfgDate}</div>
                    <div className="text-[10px] text-neutral-400">Exp: {b.expDate}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm font-extrabold text-neutral-900">
                      {b.currentStock}{' '}
                      <span className="text-[10px] text-neutral-500 font-normal">
                        / {b.quantityReceived}
                      </span>
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      Min threshold: {b.reorderLevel} units
                    </div>
                  </td>
                  <td className="py-3 px-4 text-neutral-600 text-[11px]">
                    {b.warehouseLocation}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        b.status === 'CRITICAL_LOW'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : b.status === 'LOW_STOCK'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {b.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setAdjustBatch(b)}
                      className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-[11px] transition-colors"
                    >
                      Adjust Qty
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log Stream */}
      <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
        <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand-700" />
          <span>Warehouse Movement History</span>
        </h4>

        <div className="space-y-2.5">
          {logs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl ${
                    log.type === 'STOCK_IN' || log.type === 'INITIAL_STOCK'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {log.type === 'STOCK_IN' || log.type === 'INITIAL_STOCK' ? (
                    <ArrowDownRight className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="font-bold text-neutral-900">
                    {log.type.replace('_', ' ')} ({log.quantity} units) — {log.productName}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    Batch: <span className="font-mono text-neutral-700">{log.batchNumber}</span> •{' '}
                    {log.reason}
                  </div>
                </div>
              </div>

              <div className="text-right text-[11px] text-neutral-400">
                <div>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                <div className="font-medium text-neutral-500">{log.user}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adjust Quantity Modal */}
      {adjustBatch && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-base">Adjust Batch Stock</h3>
              <button
                onClick={() => setAdjustBatch(null)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-neutral-50 rounded-2xl text-xs space-y-1 border border-neutral-100">
              <div className="font-bold text-neutral-900">{adjustBatch.productName}</div>
              <div className="text-neutral-500 font-mono">Batch: {adjustBatch.batchNumber}</div>
              <div className="text-emerald-700 font-bold">
                Current Stock: {adjustBatch.currentStock} units
              </div>
            </div>

            <form onSubmit={handleAdjustSubmit} className="space-y-4 text-xs">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustType('STOCK_IN')}
                  className={`flex-1 py-2 rounded-xl font-bold border transition-all ${
                    adjustType === 'STOCK_IN'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-neutral-50 text-neutral-600 border-neutral-200'
                  }`}
                >
                  + Stock In
                </button>
                <button
                  type="button"
                  onClick={() => setAdjustType('STOCK_OUT')}
                  className={`flex-1 py-2 rounded-xl font-bold border transition-all ${
                    adjustType === 'STOCK_OUT'
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-neutral-50 text-neutral-600 border-neutral-200'
                  }`}
                >
                  - Stock Out
                </button>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Quantity Units *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(Number(e.target.value))}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Reason / Note *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dispatched to Distributor, Lab Sample, Intake"
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustBatch(null)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-700 text-white font-bold"
                >
                  Confirm Adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Batch Modal */}
      {isAddBatchOpen && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-base">Register Production Batch</h3>
              <button
                onClick={() => setIsAddBatchOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBatch} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Formulation</label>
                <select
                  value={newBatchData.productName}
                  onChange={(e) => {
                    const prod = CLIENT_PRODUCTS.find((p) => p.name === e.target.value);
                    setNewBatchData({
                      ...newBatchData,
                      productName: e.target.value,
                      sku: prod ? prod.sku : newBatchData.sku,
                    });
                  }}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  {CLIENT_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Batch Number *</label>
                  <input
                    type="text"
                    required
                    value={newBatchData.batchNumber}
                    onChange={(e) =>
                      setNewBatchData({ ...newBatchData, batchNumber: e.target.value })
                    }
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Batch Quantity *</label>
                  <input
                    type="number"
                    required
                    value={newBatchData.quantityReceived}
                    onChange={(e) =>
                      setNewBatchData({ ...newBatchData, quantityReceived: Number(e.target.value) })
                    }
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Mfg Date</label>
                  <input
                    type="date"
                    value={newBatchData.mfgDate}
                    onChange={(e) => setNewBatchData({ ...newBatchData, mfgDate: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={newBatchData.expDate}
                    onChange={(e) => setNewBatchData({ ...newBatchData, expDate: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Warehouse Bay Location</label>
                <input
                  type="text"
                  value={newBatchData.warehouseLocation}
                  onChange={(e) =>
                    setNewBatchData({ ...newBatchData, warehouseLocation: e.target.value })
                  }
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddBatchOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-700 text-white font-bold"
                >
                  Register Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
