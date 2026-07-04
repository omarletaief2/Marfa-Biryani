"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart, DollarSign, TrendingUp, Users, UtensilsCrossed, Star, Calendar, MessageSquare,
} from "lucide-react";
import KPICard from "@/components/admin/KPICard";
import Badge from "@/components/admin/Badge";
import { checkAuth } from "@/lib/admin-store";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalReservations: 0,
    pendingReservations: 0,
    approvedReservations: 0,
    cancelledReservations: 0,
    totalMenuItems: 0,
    totalMessages: 0,
    totalGallery: 0,
    recentReservations: [] as Record<string, unknown>[],
    menuItems: [] as Record<string, unknown>[],
  });

  useEffect(() => {
    if (!checkAuth()) { router.replace("/auth"); return; }
    (async () => {
      const [
        { data: reservations },
        { data: menuItems },
        { data: messages },
        { data: gallery },
      ] = await Promise.all([
        supabase.from("reservations").select("*").order("date", { ascending: false }),
        supabase.from("menu_items").select("*").order("created_at", { ascending: false }),
        supabase.from("messages").select("*", { count: "exact", head: true }),
        supabase.from("gallery_images").select("*", { count: "exact", head: true }),
      ]);
      const allRes = reservations || [];
      setStats({
        totalReservations: allRes.length,
        pendingReservations: allRes.filter((r: Record<string, unknown>) => r.status === "pending").length,
        approvedReservations: allRes.filter((r: Record<string, unknown>) => r.status === "approved" || r.status === "completed").length,
        cancelledReservations: allRes.filter((r: Record<string, unknown>) => r.status === "cancelled").length,
        totalMenuItems: menuItems?.length || 0,
        totalMessages: messages?.length || 0,
        totalGallery: gallery?.length || 0,
        recentReservations: allRes.slice(0, 4),
        menuItems: (menuItems || []).slice(0, 10),
      });
    })();
  }, [router]);

  const iconMap: Record<string, React.ReactNode> = {
    Calendar: <Calendar size={20} />,
    Users: <Users size={20} />,
    Star: <Star size={20} />,
    TrendingUp: <TrendingUp size={20} />,
    UtensilsCrossed: <UtensilsCrossed size={20} />,
    ShoppingCart: <ShoppingCart size={20} />,
    MessageSquare: <MessageSquare size={20} />,
  };

  const kpiCards = [
    { label: "Total Reservations", value: String(stats.totalReservations), change: 0, icon: "Calendar" },
    { label: "Pending", value: String(stats.pendingReservations), change: 0, icon: "Users" },
    { label: "Approved", value: String(stats.approvedReservations), change: 0, icon: "Star" },
    { label: "Cancelled", value: String(stats.cancelledReservations), change: 0, icon: "TrendingUp" },
    { label: "Menu Items", value: String(stats.totalMenuItems), change: 0, icon: "UtensilsCrossed" },
    { label: "Messages", value: String(stats.totalMessages), change: 0, icon: "MessageSquare" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Your restaurant at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiCards.map((kpi) => (
          <KPICard key={kpi.label} {...kpi} icon={iconMap[kpi.icon]} />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Menu Items</h3>
          <div className="space-y-3">
            {stats.menuItems.map((item) => (
              <div key={item.id as number} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.name as string}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">AED {Number(item.price)}</span>
              </div>
            ))}
            {stats.menuItems.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No menu items yet.</p>
            )}
          </div>
        </motion.div>

        <motion.div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Recent Reservations</h3>
            <button onClick={() => router.push("/admin/reservations")} className="text-xs text-amber-600 hover:text-amber-700 font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {stats.recentReservations.map((r) => (
              <div key={r.id as number} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-gray-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{r.customer as string}</p>
                    <p className="text-xs text-gray-500">{r.date as string} · {r.time as string} · {r.guests as number} guests</p>
                  </div>
                </div>
                <Badge variant={r.status === "pending" ? "warning" : r.status === "approved" ? "success" : r.status === "cancelled" ? "danger" : "info"}>{r.status as string}</Badge>
              </div>
            ))}
            {stats.recentReservations.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No reservations yet.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
