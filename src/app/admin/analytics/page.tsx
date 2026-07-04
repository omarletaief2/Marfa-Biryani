"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from "recharts";
import { supabase } from "@/lib/supabase";

const COLORS = ["#D4AF37", "#9B2D30", "#1B1B1B", "#F8F5EF", "#6B8E23", "#4682B4", "#D2691E", "#8B008B"];

export default function AnalyticsPage() {
  const [categoryDist, setCategoryDist] = useState<{ name: string; value: number }[]>([]);
  const [popularDishes, setPopularDishes] = useState<{ name: string; orders: number; revenue: number }[]>([]);

  useEffect(() => {
    (async () => {
      const { data: menuItems } = await supabase.from("menu_items").select("*");
      if (menuItems) {
        const catCount: Record<string, number> = {};
        for (const m of menuItems) {
          const cat = (m.category as string) || "Other";
          catCount[cat] = (catCount[cat] || 0) + 1;
        }
        setCategoryDist(
          Object.entries(catCount)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 8)
        );

        setPopularDishes(
          (menuItems as Record<string, unknown>[])
            .map((m) => ({
              name: m.name as string,
              orders: 0,
              revenue: Number(m.price),
            }))
            .slice(0, 10)
        );
      }
    })();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Deep insights into your restaurant performance</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-6">Category Distribution</h3>
          <div className="flex items-center justify-center h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryDist} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {categoryDist.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-2 flex-wrap">
            {categoryDist.map((c, i) => (
              <div key={c.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs text-gray-500 dark:text-gray-400">{c.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-6">Menu Items Rankings</h3>
          <div className="space-y-4">
            {popularDishes.map((dish, i) => (
              <div key={dish.name} className="flex items-center gap-4">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  i === 0 ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                }`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{dish.name}</span>
                    <span className="text-sm text-gray-500 shrink-0 ml-2">AED {dish.revenue}</span>
                  </div>
                </div>
              </div>
            ))}
            {popularDishes.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">No menu items yet.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
