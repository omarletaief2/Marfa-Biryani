"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Upload } from "lucide-react";
import Image from "next/image";
import EmptyState from "@/components/admin/EmptyState";
import { getGalleryImages, addGalleryImage, removeGalleryImage } from "@/lib/admin-store";

export default function GalleryPage() {
  const [images, setImages] = useState<{ id: number; src: string; alt: string; span?: string }[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setImages(getGalleryImages());
  }, []);

  const refresh = () => setImages(getGalleryImages());

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        addGalleryImage(dataUrl, alt || file.name);
        refresh();
        setShowUpload(false);
        setAlt("");
      };
      reader.readAsDataURL(file);
    }
  }, [alt]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        addGalleryImage(ev.target?.result as string, file.name);
        refresh();
        setShowUpload(false);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const addImage = () => {
    if (!url) return;
    addGalleryImage(url, alt || "Gallery image");
    refresh();
    setUrl("");
    setAlt("");
    setShowUpload(false);
  };

  const handleRemove = (id: number) => {
    removeGalleryImage(id);
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gallery</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{images.length} images</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors">
          <Plus size={16} /> Add Image
        </button>
      </div>

      {images.length === 0 ? (
        <EmptyState title="No images" description="Add your restaurant images to the gallery." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <motion.div key={img.id} className="group relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[4/3]" layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" unoptimized sizes="(max-width: 640px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <button onClick={() => handleRemove(img.id)} className="opacity-0 group-hover:opacity-100 p-2 rounded-full bg-white/90 hover:bg-white text-red-500 transition-all">
                  <X size={16} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-xs text-white/90 truncate">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showUpload && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowUpload(false)} />
            <motion.div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-xl border border-gray-100 dark:border-gray-800" initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Add Image</h3>
                <button onClick={() => setShowUpload(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"><X size={18} /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Image URL</label>
                  <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Alt Text</label>
                  <input type="text" value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="Description" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
                </div>
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById("file-input")?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
                    isDragging
                      ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                >
                  <Upload size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
                  <p className="text-xs text-gray-400">Drag & drop an image file, or click to browse</p>
                  <input id="file-input" type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                </div>
                <button onClick={addImage} className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors">Add to Gallery</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
