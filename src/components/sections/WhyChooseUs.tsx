"use client";

import { motion } from "framer-motion";
import { ChefHat, Leaf, Clock, Star } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import { whyChooseUs } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  ChefHat: <ChefHat className="w-8 h-8" />,
  Leaf: <Leaf className="w-8 h-8" />,
  Clock: <Clock className="w-8 h-8" />,
  Star: <Star className="w-8 h-8" />,
};

export default function WhyChooseUs() {
  return (
    <SectionReveal className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Why Marfa
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            Why Choose Us
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
        >
          {whyChooseUs.map((item) => (
            <motion.div
              key={item.id}
              className="group bg-white p-8 text-center hover:shadow-lg transition-shadow duration-500"
              variants={staggerItem}
            >
              <div className="text-gold mb-5 flex justify-center group-hover:scale-110 transition-transform duration-500">
                {iconMap[item.icon]}
              </div>
              <h3 className="font-heading text-lg text-dark mb-3">
                {item.title}
              </h3>
              <p className="font-body text-sm text-dark/60 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
