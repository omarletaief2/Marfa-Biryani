"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig } from "@/lib/constants";
import { checkUserAuth, getCurrentUser } from "@/lib/auth-store";
import UserAvatar from "@/components/ui/UserAvatar";

export default function Navbar() {
  const pathname = usePathname();
  const isAuth = pathname === "/auth";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userAuthed, setUserAuthed] = useState(false);

  useEffect(() => {
    setUserAuthed(checkUserAuth());
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled || isAuth
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <nav className="flex items-center justify-between h-20 lg:h-24">
          <a
            href="/"
            className={`font-heading text-xl lg:text-2xl tracking-wide transition-colors ${
              scrolled || isAuth ? "text-dark" : "text-white"
            }`}
          >
            {siteConfig.name}
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-body text-sm tracking-widest uppercase transition-colors hover:text-gold ${
                  scrolled || isAuth ? "text-dark/80" : "text-white/80"
                }`}
              >
                {link.label}
              </a>
            ))}
            {userAuthed ? (
              <UserAvatar />
            ) : (
              <a
                href="/auth"
                className={`font-body text-sm tracking-widest uppercase transition-colors hover:text-gold ${
                  scrolled || isAuth ? "text-dark/80" : "text-white/80"
                }`}
              >
                Sign In
              </a>
            )}
          </div>

          <button
            className={`lg:hidden transition-colors ${
              scrolled || isAuth ? "text-dark" : "text-white"
            }`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-dark flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
            {userAuthed ? (
              <div className="flex flex-col items-center gap-4 mb-4">
                <UserAvatar />
                <span className="text-white/70 text-sm font-body">
                  {getCurrentUser()?.name || "User"}
                </span>
              </div>
            ) : (
              <motion.a
                key="auth"
                href="/auth"
                className="text-white text-2xl font-heading tracking-wide hover:text-gold transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </motion.a>
            )}
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-white text-2xl font-heading tracking-wide hover:text-gold transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
