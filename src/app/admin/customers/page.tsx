"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Star } from "lucide-react";
import Badge from "@/components/admin/Badge";
import Modal from "@/components/admin/Modal";
import EmptyState from "@/components/admin/EmptyState";
import { getCustomers } from "@/lib/supabase-store";
import type { Customer } from "@/types/admin";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Customer | null>(null);

  useEffect(() => {
    getCustomers().then(({ data }) => {
      if (data && data.length > 0) {
        setCustomers(data.map((c: Record<string, unknown>) => ({
          id: c.id as number,
          name: c.name as string,
          phone: (c.phone as string) || "",
          email: (c.email as string) || "",
          orders: (c.orders_count as number) || 0,
          spent: Number(c.spent) || 0,
          lastOrder: (c.last_order as string) || "",
          favorite: (c.favorite as string) || "",
        })));
      }
    });
  }, []);

  const filtered = useMemo(() => {
    return customers.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
    );
  }, [search, customers]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customers</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{customers.length} registered customers</p>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No customers found" description="Try changing your search." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((customer) => (
            <motion.div
              key={customer.id}
              className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelected(customer)}
              layout
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-700 dark:text-amber-400 text-sm font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{customer.name}</p>
                  <p className="text-xs text-gray-500">{customer.phone}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{customer.orders}</p>
                  <p className="text-xs text-gray-500">Orders</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">AED {customer.spent}</p>
                  <p className="text-xs text-gray-500">Spent</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{customer.lastOrder}</p>
                  <p className="text-xs text-gray-500">Last Order</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Customer Profile">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-700 dark:text-amber-400 text-xl font-bold">{selected.name.charAt(0)}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.name}</h3>
                <p className="text-sm text-gray-500">{selected.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
                <p className="text-xs text-gray-500">Total Orders</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{selected.orders}</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
                <p className="text-xs text-gray-500">Total Spent</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">AED {selected.spent}</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
                <p className="text-xs text-gray-500">Last Order</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{selected.lastOrder}</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
                <p className="text-xs text-gray-500">Favorite Dish</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{selected.favorite}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Phone: {selected.phone}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
