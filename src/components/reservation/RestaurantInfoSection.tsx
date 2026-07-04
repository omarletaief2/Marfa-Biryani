"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Star, Clock } from "lucide-react";
import { siteConfig } from "@/lib/constants";
export default function RestaurantInfoSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-dark">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Visit Us
          </span>
          <h2 className="font-heading text-white text-3xl md:text-5xl mt-4">
            Restaurant Information
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <MapPin className="w-5 h-5 text-gold" />,
              label: "Location",
              value: siteConfig.location,
            },
            {
              icon: <Phone className="w-5 h-5 text-gold" />,
              label: "Phone",
              value: siteConfig.phone,
            },
            {
              icon: <Star className="w-5 h-5 text-gold" />,
              label: "Google Rating",
              value: `${siteConfig.googleRating} \u2B50`,
            },
            {
              icon: <Clock className="w-5 h-5 text-gold" />,
              label: "Opening Hours",
              value: "Mon - Sun: 11:00 AM \u2013 11:30 PM",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="bg-white/[0.03] border border-white/10 p-6 flex items-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="shrink-0 mt-1">{item.icon}</div>
              <div>
                <p className="font-body text-xs text-white/40 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="font-body text-white mt-1">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-3 bg-gold text-dark font-body font-medium tracking-wide py-4 px-10 hover:bg-[#C5A031] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-gold text-gold font-body font-medium tracking-wide py-4 px-10 hover:bg-gold hover:text-dark transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Open Google Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
