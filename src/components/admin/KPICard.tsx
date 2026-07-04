"use client";

import { motion } from "framer-motion";

interface KPICardProps {
  label: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  dark?: boolean;
}

export default function KPICard({ label, value, change, icon, dark }: KPICardProps) {
  const positive = change >= 0;
  return (
    <motion.div
      className={`rounded-2xl p-6 border transition-colors ${
        dark
          ? "bg-gray-900 border-gray-800"
          : "bg-white border-gray-100"
      } shadow-sm hover:shadow-md`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className={`p-2.5 rounded-xl ${
          dark ? "bg-amber-900/20 text-amber-400" : "bg-amber-50 text-amber-600"
        }`}>
          {icon}
        </span>
        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
          positive
            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
            : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
        }`}>
          {positive ? "+" : ""}{change}%
        </span>
      </div>
      <p className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{label}</p>
      <p className={`text-2xl font-bold mt-1 ${dark ? "text-white" : "text-gray-900"}`}>{value}</p>
    </motion.div>
  );
}
