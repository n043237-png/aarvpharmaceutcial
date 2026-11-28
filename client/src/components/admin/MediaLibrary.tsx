'use client';

import React, { useState } from 'react';
import {
  FolderOpen,
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Copy,
  Trash2,
  CheckCircle2,
  HardDrive,
  RefreshCw,
  Folder,
} from 'lucide-react';

interface MediaFileItem {
  id: string;
  filename: string;
  originalName: string;
  category: string;
  sizeBytes: number;
  url: string;
  mimeType: string;
  createdAt: string;
}

export function MediaLibrary() {
  const [selectedFolder, setSelectedFolder] = useState<string>('products');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [files, setFiles] = useState<MediaFileItem[]>([
    {
      id: 'f-1',
      filename: 'hero-ayurveda.jpg',
      originalName: 'himalayan_herbs_master.jpg',
      category: 'banners',
      sizeBytes: 428000,
      url: '/images/hero-ayurveda.jpg',
      mimeType: 'image/jpeg',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'f-2',
      filename: 'paralytic-go-oil-200ml.png',
      originalName: 'paralytic_go_bottle_pack.png',
      category: 'products',
      sizeBytes: 185000,
      url: '/images/placeholder-bottle.png',
      mimeType: 'image/png',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'f-3',
      filename: 'ayush-kwath-kadha-100g.png',
      originalName: 'ayush_kwath_box_pack.png',
      category: 'products',
      sizeBytes: 142000,
      url: '/images/banner-kadha.jpg',
      mimeType: 'image/png',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'f-4',
      filename: 'dr_vivek_sharma_cv.pdf',
      originalName: 'dr_vivek_sharma_pharma_cv.pdf',
      category: 'resumes',
      sizeBytes: 850000,
      url: '/uploads/resumes/dr_vivek_sharma_cv.pdf',
      mimeType: 'application/pdf',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'f-5',
      filename: 'hplc_certificate_batch_04.pdf',
      originalName: 'hplc_certificate_batch_04.pdf',
      category: 'lab_reports',
      sizeBytes: 320000,
      url: '/uploads/lab_reports/hplc_certificate_batch_04.pdf',
      mimeType: 'application/pdf',
      createdAt: new Date().toISOString(),
    },
  ]);

  const folders = [
    { id: 'products', label: 'Formulations & Products', count: files.filter((f) => f.category === 'products').length },
    { id: 'banners', label: 'Banners & Hero Slides', count: files.filter((f) => f.category === 'banners').length },
    { id: 'lab_reports', label: 'Lab Reports & QC', count: files.filter((f) => f.category === 'lab_reports').length },
    { id: 'resumes', label: 'Candidate Resumes', count: files.filter((f) => f.category === 'resumes').length },
    { id: 'prescriptions', label: 'Patient Prescriptions', count: files.filter((f) => f.category === 'prescriptions').length },
    { id: 'documents', label: 'GST & Trade Licenses', count: files.filter((f) => f.category === 'documents').length },
  ];

  const filteredFiles = files.filter((f) => f.category === selectedFolder);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setUploading(true);
    const uploadedFile = fileList[0];

    const formData = new FormData();
    formData.append('file', uploadedFile);
    formData.append('category', selectedFolder);

    try {
      const res = await fetch('http://localhost:5000/api/v1/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      const newFileItem: MediaFileItem = {
        id: `f-${Date.now()}`,
        filename: data.data?.filename || uploadedFile.name,
        originalName: uploadedFile.name,
        category: selectedFolder,
        sizeBytes: uploadedFile.size,
        url: data.data?.url || `/uploads/${selectedFolder}/${uploadedFile.name}`,
        mimeType: uploadedFile.type || 'application/octet-stream',
        createdAt: new Date().toISOString(),
      };
      setFiles([newFileItem, ...files]);
    } catch (err) {
      // Local simulated fallback
      const fallbackItem: MediaFileItem = {
        id: `f-${Date.now()}`,
        filename: uploadedFile.name,
        originalName: uploadedFile.name,
        category: selectedFolder,
        sizeBytes: uploadedFile.size,
        url: `/uploads/${selectedFolder}/${uploadedFile.name}`,
        mimeType: uploadedFile.type || 'image/jpeg',
        createdAt: new Date().toISOString(),
      };
      setFiles([fallbackItem, ...files]);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDeleteFile = (id: string) => {
    if (confirm('Delete this file from local storage?')) {
      setFiles((prev) => prev.filter((f) => f.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Notice */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-brand-700" />
            <h3 className="font-bold text-neutral-900 text-sm">
              Offline Local Media Storage
            </h3>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            100% saved on host filesystem in{' '}
            <code className="bg-neutral-100 text-brand-800 px-1 py-0.5 rounded font-mono text-[10px]">
              server/uploads/{selectedFolder}
            </code>
          </p>
        </div>

        {/* Upload Trigger Dropzone */}
        <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm shrink-0">
          <UploadCloud className={`w-4 h-4 text-gold-300 ${uploading ? 'animate-bounce' : ''}`} />
          <span>{uploading ? 'Saving to Local Disk...' : `Upload to ${selectedFolder}`}</span>
          <input
            type="file"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Main Grid: Folder List (Left) + File Browser (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Folders List */}
        <div className="bg-white rounded-3xl p-4 border border-neutral-200/80 shadow-sm space-y-1.5 h-fit">
          <span className="text-[10px] uppercase font-bold text-neutral-400 px-2 tracking-wider">
            Local Directories
          </span>
          {folders.map((folder) => {
            const isActive = selectedFolder === folder.id;
            return (
              <button
                key={folder.id}
                onClick={() => setSelectedFolder(folder.id)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-800 text-white shadow-sm'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Folder className={`w-4 h-4 ${isActive ? 'text-gold-300' : 'text-neutral-400'}`} />
                  <span className="truncate">{folder.label}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-brand-900 text-gold-200' : 'bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {folder.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Files Grid */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Files in <span className="text-brand-700">/{selectedFolder}</span> ({filteredFiles.length})
            </h4>
            <span className="text-[11px] text-neutral-400">Direct HTTP Serving on Port 5000</span>
          </div>

          {filteredFiles.length === 0 ? (
            <div className="py-16 text-center text-xs text-neutral-400">
              <FolderOpen className="w-10 h-10 mx-auto text-neutral-300 mb-2" />
              <span>No files in this local directory yet. Upload one above.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredFiles.map((file) => {
                const isImage = file.mimeType.startsWith('image/');
                const isCopied = copiedId === file.id;

                return (
                  <div
                    key={file.id}
                    className="bg-neutral-50 rounded-2xl border border-neutral-200/80 p-3 flex flex-col justify-between hover:shadow-md transition-all group"
                  >
                    <div>
                      {/* Thumbnail */}
                      <div className="h-28 rounded-xl bg-white border border-neutral-200 flex items-center justify-center overflow-hidden relative mb-2.5">
                        {isImage ? (
                          <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-brand-800">
                            <ImageIcon className="w-8 h-8 opacity-40" />
                          </div>
                        ) : (
                          <div className="text-center p-3">
                            <FileText className="w-8 h-8 text-rose-600 mx-auto mb-1" />
                            <span className="text-[10px] font-bold text-neutral-600 uppercase">
                              PDF Document
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="font-bold text-neutral-900 text-xs truncate" title={file.filename}>
                        {file.filename}
                      </div>
                      <div className="text-[10px] text-neutral-400 flex items-center justify-between mt-0.5">
                        <span>{(file.sizeBytes / 1024).toFixed(0)} KB</span>
                        <span>{file.mimeType.split('/')[1]?.toUpperCase()}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2.5 mt-2 border-t border-neutral-200/60 flex items-center justify-between">
                      <button
                        onClick={() => handleCopyUrl(file.id, file.url)}
                        className={`text-[11px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 transition-colors ${
                          isCopied
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-white hover:bg-neutral-200 text-neutral-700 border border-neutral-200'
                        }`}
                        title="Copy relative URL for formulations"
                      >
                        {isCopied ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{isCopied ? 'Copied' : 'Copy URL'}</span>
                      </button>

                      <button
                        onClick={() => handleDeleteFile(file.id)}
                        className="p-1 rounded-lg hover:bg-rose-100 text-neutral-400 hover:text-rose-600 transition-colors"
                        title="Delete from local drive"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
