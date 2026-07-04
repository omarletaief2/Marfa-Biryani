"use client";

import { MapPin, Phone, ChevronUp } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-2">
            <a
              href="#home"
              className="font-heading text-white text-2xl tracking-wide"
            >
              {siteConfig.name}
            </a>
            <p className="font-body text-white/40 text-sm mt-3 max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h4 className="font-heading text-white text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-white/50 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-white text-sm tracking-widest uppercase mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 font-body text-white/50 text-sm hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 font-body text-white/50 text-sm">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  {siteConfig.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 pt-8 border-t border-white/5">
          <div className="flex items-center gap-6">
            <a
              href="/admin"
              className="font-body text-white/20 text-xs hover:text-gold transition-colors"
            >
              Admin
            </a>
            <p className="font-body text-white/30 text-xs">
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 font-body text-white/30 text-xs hover:text-gold transition-colors"
          >
            Back to Top
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
