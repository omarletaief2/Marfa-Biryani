"use client";

import { motion } from "framer-motion";
import Hero from "@/components/sections/Hero";
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import RestaurantInfo from "@/components/sections/RestaurantInfo";


export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Hero />
      <FeaturedDishes />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <RestaurantInfo />

    </motion.div>
  );
}
