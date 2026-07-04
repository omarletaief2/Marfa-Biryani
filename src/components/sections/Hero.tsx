"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { siteConfig } from "@/lib/constants";
import { getContentAsync } from "@/lib/admin-store";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const [content, setContent] = useState({
    heroTitle: siteConfig.tagline,
    heroSubtitle: siteConfig.description,
    heroImage:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1920&q=85",
  });

  useEffect(() => {
    getContentAsync().then((c) => {
      if (c.heroTitle || c.heroImage) {
        setContent((prev) => ({
          heroTitle: c.heroTitle || prev.heroTitle,
          heroSubtitle: c.heroSubtitle || prev.heroSubtitle,
          heroImage: c.heroImage || prev.heroImage,
        }));
      }
    });
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={content.heroImage}
          alt="Delicious biryani"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          unoptimized
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="font-body text-gold tracking-[0.3em] uppercase text-sm md:text-base mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {siteConfig.nameArabic}
        </motion.p>

        <motion.h1
          className="font-heading text-white text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          {content.heroTitle}
        </motion.h1>

        <motion.p
          className="font-body text-white/80 text-base md:text-lg max-w-xl mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {content.heroSubtitle}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Button variant="primary" size="lg" href="/#menu">
            View Menu
          </Button>
          <Button variant="outline" size="lg" href="/#location">
            Get Directions
          </Button>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
