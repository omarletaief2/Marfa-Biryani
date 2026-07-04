"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Edit3, Trash2, ChevronLeft, ChevronRight, Upload } from "lucide-react";
import Image from "next/image";
import Badge from "@/components/admin/Badge";
import Modal from "@/components/admin/Modal";
import EmptyState from "@/components/admin/EmptyState";
import { getMenuItems, addMenuItem, updateMenuItem, deleteMenuItem } from "@/lib/supabase-store";
import type { MenuItem } from "@/types/admin";
import { toast } from "sonner";

const categories = ["All", "Biryanis", "Combos", "Dinner Special Continental Dishes", "Juices", "Tea Items", "Marfa Special Snacks", "Marfa Special Juice", "Sandwich", "Burger"];

const emptyForm = {
  name: "", nameAr: "", category: "Biryanis", price: 0, description: "",
  image: "", available: true, featured: false,
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("marfa_menu_items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(0);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const perPage = 8;

  useEffect(() => {
    localStorage.setItem("marfa_menu_items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    getMenuItems().then(({ data, error }) => {
      if (error) {
        console.warn("[admin/menu] Supabase fetch error, keeping localStorage items:", error);
        return;
      }
      if (data && data.length > 0) {
        const mapped = data.map((m: Record<string, unknown>) => ({
          id: m.id as number,
          name: m.name as string,
          nameAr: (m.name_ar as string) || "",
          category: m.category as string,
          price: Number(m.price),
          description: (m.description as string) || "",
          image: (m.image as string) || "",
          available: m.available as boolean,
          featured: m.featured as boolean,
          lastUpdated: (m.last_updated as string) || "",
        }));
        setItems(mapped);
        localStorage.setItem("marfa_menu_items", JSON.stringify(mapped));
      } else {
        console.log("[admin/menu] Supabase returned no items, keeping localStorage");
      }
    }).catch((err) => {
      console.warn("[admin/menu] Supabase fetch failed, keeping localStorage items:", err);
    });
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.nameAr.includes(search);
      const matchCat = category === "All" || item.category === category;
      return matchSearch && matchCat;
    });
  }, [search, category, items]);

  const paged = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const addItem = () => {
    if (!form.name) {
      toast.error("Item name is required");
      return;
    }
    const newItem: MenuItem = {
      id: Date.now(),
      name: form.name,
      nameAr: form.nameAr,
      category: form.category,
      price: form.price,
      description: form.description,
      image: form.image || "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80",
      available: form.available,
      featured: form.featured,
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    setItems((prev) => [newItem, ...prev]);
    setForm(emptyForm);
    setShowAdd(false);
    setPage(0);
    toast.success(`${newItem.name} added to menu`);
    addMenuItem(newItem).then(({ error }) => {
      if (error) toast.error("Failed to sync with database: " + error.message);
    });
  };

  const deleteItem = (id: number) => {
    const item = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (item) toast.success(`${item.name} removed from menu`);
    deleteMenuItem(id).then(({ error }) => {
      if (error) toast.error("Failed to delete from database: " + error.message);
    });
  };

  const updateItem = (id: number, updates: Partial<MenuItem>) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, ...updates, lastUpdated: new Date().toISOString().split("T")[0] } : i));
    setEditItem(null);
    toast.success("Item updated");
    updateMenuItem(id, updates).then(({ error }) => {
      if (error) toast.error("Failed to sync with database: " + error.message);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Menu</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{items.length} items</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors">
          <Plus size={16} /> Add Item
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => { setCategory(cat); setPage(0); }} className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${category === cat ? "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>{cat}</button>
          ))}
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          title={items.length === 0 ? "No menu items yet" : "No results found"}
          description={items.length === 0 ? "Click 'Add Item' to create your first menu item." : "Try changing your search or filter."}
        />
      ) : (
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Item", "Category", "Price", "Status", "Featured", "Last Updated", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((item) => (
                  <motion.tr key={item.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          {item.image ? (
                            <Image src={item.image} alt={item.name} width={40} height={40} className="object-cover w-full h-full" unoptimized />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                              {item.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                          <p className="text-xs text-gray-400">{item.nameAr}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.category}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">AED {item.price}</td>
                    <td className="px-4 py-3"><Badge variant={item.available ? "success" : "danger"}>{item.available ? "Available" : "Out of Stock"}</Badge></td>
                    <td className="px-4 py-3">{item.featured ? <Badge variant="warning">Featured</Badge> : <span className="text-xs text-gray-400">—</span>}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.lastUpdated}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditItem(item)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"><Edit3 size={14} /></button>
                        <button onClick={() => deleteItem(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-500">Page {page + 1} of {totalPages}</span>
            <div className="flex gap-2">
              <button disabled={page === 0} onClick={() => setPage(page - 1)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 disabled:opacity-30 transition-colors"><ChevronLeft size={16} /></button>
              <button disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 disabled:opacity-30 transition-colors"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Menu Item">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Input label="Arabic Name" value={form.nameAr} onChange={(v) => setForm({ ...form, nameAr: v })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50">
                {["Biryanis", "Combos", "Dinner Special Continental Dishes", "Juices", "Tea Items", "Marfa Special Snacks", "Marfa Special Juice", "Sandwich", "Burger"].map((c) => (<option key={c}>{c}</option>))}
              </select>
            </div>
            <Input label="Price (AED)" type="number" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) || 0 })} />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
          </div>
          <ImageDropZone value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="rounded" /> Available
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" /> Featured
            </label>
          </div>
          <button onClick={addItem} disabled={!form.name} className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors">Add to Menu</button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Edit Menu Item">
        {editItem && (
          <EditForm item={editItem} onSave={(updates) => updateItem(editItem.id, updates)} />
        )}
      </Modal>
    </div>
  );
}

function ImageDropZone({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div>
      <label className="text-xs text-gray-500 mb-1 block">Image</label>
      <div className="flex gap-3">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith("image/")) {
              const reader = new FileReader();
              reader.onload = (ev) => onChange(ev.target?.result as string);
              reader.readAsDataURL(file);
            }
          }}
          onClick={() => document.getElementById("menu-img-input")?.click()}
          className={`flex-1 border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
            dragOver ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20" : "border-gray-200 dark:border-gray-700"
          }`}
        >
          <Upload size={24} className="mx-auto text-gray-300 dark:text-gray-600 mb-1" />
          <p className="text-xs text-gray-400">Drop image or click</p>
          <input id="menu-img-input" type="file" accept="image/*" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file && file.type.startsWith("image/")) {
              const reader = new FileReader();
              reader.onload = (ev) => onChange(ev.target?.result as string);
              reader.readAsDataURL(file);
            }
          }} />
        </div>
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://..." className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
      </div>
      {value && (
        <div className="mt-2 w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
          <img src={value} alt="preview" className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1 block">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
    </div>
  );
}

function EditForm({ item, onSave }: { item: MenuItem; onSave: (updates: Partial<MenuItem>) => void }) {
  const [form, setForm] = useState({
    name: item.name, nameAr: item.nameAr, category: item.category, price: item.price,
    description: item.description, image: item.image, available: item.available, featured: item.featured,
  });

  return (
    <div className="space-y-4">
      {item.image && (
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
          <Image src={item.image} alt={item.name} width={80} height={80} className="object-cover w-full h-full" unoptimized />
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Input label="Arabic Name" value={form.nameAr} onChange={(v) => setForm({ ...form, nameAr: v })} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Category</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50">
            {["Biryanis", "Combos", "Dinner Special Continental Dishes", "Juices", "Tea Items", "Marfa Special Snacks", "Marfa Special Juice", "Sandwich", "Burger"].map((c) => (<option key={c}>{c}</option>))}
          </select>
        </div>
        <Input label="Price (AED)" type="number" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) || 0 })} />
      </div>
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Description</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
      </div>
      <ImageDropZone
        value={form.image}
        onChange={(v) => setForm({ ...form, image: v })}
      />
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="rounded" /> Available
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" /> Featured
        </label>
      </div>
      <button onClick={() => onSave(form)} className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors">Save Changes</button>
    </div>
  );
}
