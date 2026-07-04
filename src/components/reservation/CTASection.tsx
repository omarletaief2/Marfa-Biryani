"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80')] bg-cover bg-center bg-no-repeat opacity-10" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Join Us
          </span>

          <h2 className="font-heading text-white text-3xl md:text-5xl mt-6 leading-tight">
            Ready to Enjoy Authentic Biryani?
          </h2>

          <p className="font-body text-white/60 text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Reserve your table today and experience unforgettable flavors
            crafted with passion and tradition.
          </p>

          <motion.div
            className="mt-10"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <a
              href="#reservation-form"
              className="inline-flex items-center justify-center bg-gold text-dark font-body font-medium tracking-wide py-4 px-12 hover:bg-[#C5A031] transition-colors text-base"
            >
              Reserve Now
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
