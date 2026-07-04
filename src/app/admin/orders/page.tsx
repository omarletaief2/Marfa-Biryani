"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Printer, Download } from "lucide-react";
import Badge from "@/components/admin/Badge";
import EmptyState from "@/components/admin/EmptyState";
import { getOrders } from "@/lib/supabase-store";
import type { Order } from "@/types/admin";

const statuses = ["All", "pending", "preparing", "ready", "delivered", "cancelled"];

const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "default"> = {
  delivered: "success",
  preparing: "warning",
  pending: "info",
  ready: "success",
  cancelled: "danger",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => {
    getOrders().then(({ data }) => {
      if (data && data.length > 0) {
        setOrders(data.map((o: Record<string, unknown>) => ({
          id: (o.order_id as string) || String(o.id),
          customer: o.customer as string,
          items: Array.isArray(o.items) ? o.items as string[] : [],
          total: Number(o.total),
          status: (o.status as Order["status"]) || "pending",
          payment: (o.payment as Order["payment"]) || "unpaid",
          date: o.date as string,
          phone: (o.phone as string) || "",
          note: (o.note as string) || undefined,
        })));
      }
    });
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filter === "All" || o.status === filter;
      return matchSearch && matchStatus;
    });
  }, [search, filter, orders]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{orders.length} total orders</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${filter === s ? "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>
              {s === "All" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No orders found" description="Try changing your search or filter." />
      ) : (
        <div className="grid gap-4">
          {filtered.map((order) => (
            <motion.div
              key={order.id}
              className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelected(order)}
              layout
            >
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{order.customer}</p>
                    <p className="text-xs text-gray-500">{order.id} · {order.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={statusColors[order.status]}>{order.status}</Badge>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">AED {order.total}</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {order.items.map((item) => (
                  <span key={item} className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-400">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Order Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} />
            <motion.div
              className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl"
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.id}</h2>
                <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selected.customer}</p>
                  <p className="text-sm text-gray-500">{selected.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selected.date}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Items</p>
                  <div className="space-y-1">
                    {selected.items.map((item) => (
                      <p key={item} className="text-sm text-gray-700 dark:text-gray-300">• {item}</p>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Status</p>
                    <Badge variant={statusColors[selected.status]}>{selected.status}</Badge>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Payment</p>
                    <Badge variant={selected.payment === "paid" ? "success" : selected.payment === "refunded" ? "danger" : "warning"}>{selected.payment}</Badge>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">AED {selected.total}</p>
                  </div>
                </div>
                {selected.note && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Note</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl">{selected.note}</p>
                  </div>
                )}
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors"><Printer size={16} /> Print Receipt</button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors"><Download size={16} /> Export</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
