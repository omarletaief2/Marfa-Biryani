"use client";

import { motion } from "framer-motion";
import HeroSection from "@/components/reservation/HeroSection";
import ReservationForm from "@/components/reservation/ReservationForm";
import RestaurantInfoSection from "@/components/reservation/RestaurantInfoSection";
import ReservationPolicies from "@/components/reservation/ReservationPolicies";
import FAQSection from "@/components/reservation/FAQSection";
import CTASection from "@/components/reservation/CTASection";

export default function ReservationPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <HeroSection />
      <ReservationForm />
      <RestaurantInfoSection />
      <ReservationPolicies />
      <FAQSection />
      <CTASection />
    </motion.div>
  );
}
