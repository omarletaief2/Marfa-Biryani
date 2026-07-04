"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionReveal from "@/components/ui/SectionReveal";
import { getContentAsync } from "@/lib/admin-store";

export default function About() {
  const [content, setContent] = useState({
    aboutTitle: "A Legacy of Flavor",
    aboutImage:
      "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=85",
    aboutParagraphs: [
      "At Marfa Biryani, we believe that great food is born from tradition. Our recipes have been passed down through three generations, originating from the royal kitchens of Hyderabad.",
      "Every grain of basmati rice is hand-selected. Every spice is sourced from the finest markets across India and the Middle East. Our meat is slow-cooked for hours, allowing the flavors to deeply infuse and create that unmistakable melt-in-your-mouth tenderness.",
      "We don't just cook biryani — we craft an experience. From the aromatic layering of saffron to the final garnish of caramelized onions and fresh herbs, every detail matters.",
    ],
  });

  useEffect(() => {
    getContentAsync().then((c) => {
      if (c.aboutTitle || c.aboutImage || c.aboutParagraphs.length) {
        setContent((prev) => ({
          aboutTitle: c.aboutTitle || prev.aboutTitle,
          aboutImage: c.aboutImage || prev.aboutImage,
          aboutParagraphs: c.aboutParagraphs.length ? c.aboutParagraphs : prev.aboutParagraphs,
        }));
      }
    });
  }, []);

  return (
    <SectionReveal
      id="about"
      className="py-24 md:py-32 px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={content.aboutImage}
              alt="Marfa Biryani restaurant interior"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.2,
            }}
          >
            <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
              Our Story
            </span>
            <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4 leading-tight">
              {content.aboutTitle}
            </h2>
            <div className="w-16 h-0.5 bg-gold mt-6 mb-8" />

            <div className="space-y-5 font-body text-dark/70 leading-relaxed">
              {content.aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-dark/10">
              {[
                { value: "50+", label: "Spices" },
                { value: "3", label: "Generations" },
                { value: "4.8", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl md:text-3xl text-gold">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-dark/50 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  );
}
