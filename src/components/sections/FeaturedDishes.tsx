"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import SectionReveal from "@/components/ui/SectionReveal";
import { getMenuItems } from "@/lib/supabase-store";
import type { MenuItem } from "@/types/admin";

function loadFromStorage(): MenuItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("marfa_menu_items");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function FeaturedDishes() {
  const [items, setItems] = useState<MenuItem[]>(loadFromStorage);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMenuItems()
      .then(({ data, error }) => {
        if (error) {
          console.warn("[FeaturedDishes] Supabase error, using localStorage:", error);
          setItems(loadFromStorage());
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
        } else {
          const local = loadFromStorage();
          setItems(local);
        }
      })
      .catch((err) => {
        console.warn("[FeaturedDishes] Fetch failed, using localStorage:", err);
        setItems(loadFromStorage());
      })
      .finally(() => setLoading(false));
  }, []);

  const grouped = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    const available = items.filter((i) => i.available);
    for (const item of available) {
      const cat = item.category || "Other";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    }
    return groups;
  }, [items]);

  const categoryOrder = ["Biryanis", "Combos", "Dinner Special Continental Dishes", "Juices", "Tea Items", "Marfa Special Snacks", "Marfa Special Juice", "Sandwich", "Burger", "Other"];
  const sortedCategories = Object.keys(grouped).sort(
    (a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
  );

  if (!loading && items.length === 0) {
    return (
      <SectionReveal id="menu" className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">Our Menu</span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">Full Menu</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
          <p className="font-body text-dark/60 text-lg mt-12">Menu coming soon.</p>
        </div>
      </SectionReveal>
    );
  }

  return (
    <SectionReveal
      id="menu"
      className="py-24 md:py-32 px-6 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Our Menu
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            Full Menu
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="max-w-5xl mx-auto space-y-16 md:space-y-20">
          {loading && (
            <div className="text-center py-12">
              <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          )}
          {sortedCategories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-10">
                <h3 className="font-heading text-dark text-2xl md:text-3xl">
                  {category}
                </h3>
                <div className="w-12 h-px bg-gold mx-auto mt-4" />
              </div>

              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl mx-auto">
                {grouped[category].map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between py-3 border-b border-dark/5 last:border-0 gap-4"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 border border-dark/5 shadow-sm"
                        />
                      )}
                      <div className="pt-0.5">
                        <span className="font-body text-dark text-base font-medium">
                          {item.name}
                        </span>
                        {item.description && (
                          <p className="font-body text-sm text-dark/50 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                        <span className="font-heading text-gold text-base mt-2 block md:hidden">
                          AED {item.price}
                        </span>
                      </div>
                    </div>
                    <span className="font-heading text-gold text-base whitespace-nowrap shrink-0 hidden md:block">
                      AED {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
