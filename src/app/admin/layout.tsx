"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BarChart3, UtensilsCrossed, ShoppingCart, Users,
  Star, Image, Calendar, Bell, Settings, Menu, X, ChevronLeft,
  LogOut, Sun, Moon, ExternalLink,
} from "lucide-react";
import { Toaster } from "sonner";
import { sidebarLinks } from "@/lib/admin-data";
import { checkAuth, logout as adminLogout } from "@/lib/admin-store";
import { useRouter } from "next/navigation";

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  BarChart3: <BarChart3 size={18} />,
  UtensilsCrossed: <UtensilsCrossed size={18} />,
  ShoppingCart: <ShoppingCart size={18} />,
  Users: <Users size={18} />,
  Star: <Star size={18} />,
  Image: <Image size={18} />,
  Calendar: <Calendar size={18} />,
  Bell: <Bell size={18} />,
  Settings: <Settings size={18} />,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (!checkAuth()) {
      router.replace("/auth");
    } else {
      setAuthed(true);
    }
  }, [router]);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  if (!authed) {
    return null;
  }

  return (
    <div className={`min-h-screen ${dark ? "dark bg-gray-950 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      <Toaster position="top-right" richColors />

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 z-50 h-full ${
          dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
        } border-r transition-colors ${
          sidebarOpen ? "w-64" : "w-16"
        } hidden lg:block`}
        animate={{ width: sidebarOpen ? 256 : 64 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-inherit">
          {sidebarOpen && (
            <span className="font-heading text-lg tracking-wide">Marfa Admin</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-1.5 rounded-lg transition-colors ${
              dark ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"
            }`}
          >
            <ChevronLeft size={18} className={`transition-transform ${!sidebarOpen && "rotate-180"}`} />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                    : `${dark ? "text-gray-400 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100"}`
                }`}
                title={link.label}
              >
                {iconMap[link.icon]}
                {sidebarOpen && <span>{link.label}</span>}
              </Link>
            );
          })}
        </nav>
        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-inherit">
            <a
              href="https://supabase.com/dashboard/project/zqeegdwqgyxmdjakhkfh/editor"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                dark ? "text-gray-400 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <ExternalLink size={18} />
              <span>Supabase</span>
            </a>
          </div>
        )}
      </motion.aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 lg:hidden"
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-inherit">
              <span className="font-heading text-lg tracking-wide">Marfa Admin</span>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
                <X size={18} />
              </button>
            </div>
            <nav className="p-3 space-y-1">
              {sidebarLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {iconMap[link.icon]}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <a
href="https://supabase.com/dashboard/project/zqeegdwqgyxmdjakhkfh/editor"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                <ExternalLink size={18} />
                <span>Supabase</span>
              </a>
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}>
        {/* Top bar */}
        <header className={`sticky top-0 z-30 h-16 border-b ${
          dark ? "bg-gray-950/80 backdrop-blur-md border-gray-800" : "bg-white/80 backdrop-blur-md border-gray-200"
        }`}>
          <div className="flex items-center justify-between h-full px-4 lg:px-8">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="flex-1" />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDark(!dark)}
                className={`p-2 rounded-lg transition-colors ${
                  dark ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"
                }`}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => { adminLogout(); router.push("/"); }}
                className={`p-2 rounded-lg transition-colors ${
                  dark ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"
                }`}
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
