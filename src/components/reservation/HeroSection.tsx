"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.span
          className="font-body text-gold tracking-[0.3em] uppercase text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Marfa Biryani
        </motion.span>

        <motion.h1
          className="font-heading text-white text-4xl md:text-6xl lg:text-7xl mt-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Reserve Your Table
        </motion.h1>

        <motion.p
          className="font-body text-white/70 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Enjoy an authentic dining experience at Marfa Biryani. Book your table
          for an unforgettable evening of rich flavors and warm hospitality.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a
            href="#reservation-form"
            className="inline-flex items-center justify-center gap-3 bg-gold text-dark font-body font-medium tracking-wide py-4 px-10 hover:bg-[#C5A031] transition-colors text-base"
          >
            Reserve Now
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center gap-3 border-2 border-white/30 text-white font-body font-medium tracking-wide py-4 px-10 hover:bg-white/10 transition-colors text-base"
          >
            <Phone className="w-4 h-4" />
            Call Restaurant
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      />
    </section>
  );
}
