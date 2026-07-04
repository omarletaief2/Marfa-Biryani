"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, ShoppingCart, Calendar, Star, AlertTriangle, CheckCheck } from "lucide-react";
import Badge from "@/components/admin/Badge";
import EmptyState from "@/components/admin/EmptyState";

const initialNotifications: {
  id: number; type: "order" | "reservation" | "review" | "system" | "inventory";
  message: string; date: string; read: boolean;
}[] = [];

const iconMap: Record<string, React.ReactNode> = {
  order: <ShoppingCart size={16} />,
  reservation: <Calendar size={16} />,
  review: <Star size={16} />,
  system: <Bell size={16} />,
  inventory: <AlertTriangle size={16} />,
};

const colorMap: Record<string, string> = {
  order: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
  reservation: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  review: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
  system: "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  inventory: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unread = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{unread} unread</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs font-medium hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
            <CheckCheck size={14} /> Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState title="No notifications" description="You're all caught up!" icon={<Bell size={40} />} />
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              className={`rounded-2xl border p-5 shadow-sm flex items-start gap-4 ${
                n.read
                  ? "border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
                  : "border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-900/10"
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              layout
            >
              <span className={`p-2.5 rounded-xl ${colorMap[n.type]}`}>{iconMap[n.type]}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{n.message}</p>
                <p className="text-xs text-gray-500 mt-0.5">{n.date}</p>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-amber-500 mt-2 shrink-0" />}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
