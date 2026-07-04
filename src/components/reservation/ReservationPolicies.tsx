"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeIn } from "@/lib/utils";

const policies = [
  {
    title: "Arrival Policy",
    content:
      "We kindly ask guests to arrive 10 minutes before your reservation time. Tables will be held for up to 15 minutes past the reservation time, after which we may release the table to waiting guests.",
  },
  {
    title: "Cancellation Policy",
    content:
      "Cancellations must be made at least 24 hours in advance. Late cancellations or no-shows may result in a charge. Please contact us directly for any changes to your reservation.",
  },
  {
    title: "Children Policy",
    content:
      "Children of all ages are welcome. We offer a children's menu and high chairs are available upon request. Please let us know in advance if you require any special arrangements.",
  },
  {
    title: "Private Events",
    content:
      "We offer private dining options for special occasions, corporate events, and celebrations. Please contact our events team for more information about our private dining packages.",
  },
  {
    title: "Parking",
    content:
      "Complimentary valet parking is available for all guests. Self-parking is also available in the adjacent parking structure. We recommend arriving early during peak hours.",
  },
  {
    title: "Payment",
    content:
      "We accept all major credit cards, debit cards, and mobile payment options. A service charge may be added for groups of 6 or more.",
  },
];

function AccordionItem({
  title,
  content,
  isOpen,
  onToggle,
}: {
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-dark/5 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-body text-dark font-medium text-sm tracking-wide">
          {title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-dark/40" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-dark/60 pb-5 leading-relaxed">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ReservationPolicies() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Policies
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            Reservation Policies
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="bg-background p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {policies.map((policy, i) => (
            <AccordionItem
              key={policy.title}
              title={policy.title}
              content={policy.content}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
