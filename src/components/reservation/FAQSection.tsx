"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeIn } from "@/lib/utils";

const faqs = [
  {
    question: "Can I cancel my reservation?",
    answer:
      "Yes, you can cancel your reservation up to 24 hours before the booked time without any charges. Late cancellations may incur a fee. You can manage your reservation by contacting us directly.",
  },
  {
    question: "Do you accept walk-ins?",
    answer:
      "Yes, we welcome walk-in guests! However, during peak hours and weekends, we recommend making a reservation in advance to guarantee a table and avoid waiting times.",
  },
  {
    question: "Can I reserve for large groups?",
    answer:
      "Absolutely! We accommodate large groups and special events. For parties of 8 or more, please contact us directly so we can arrange the best seating and menu options for your group.",
  },
  {
    question: "Do you have private dining?",
    answer:
      "Yes, we offer private dining spaces for special occasions, corporate events, and celebrations. Our private dining room can accommodate up to 20 guests. Please contact our events team for more details.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, we offer complimentary valet parking for all guests. There is also a public parking structure adjacent to the restaurant. We recommend arriving a few minutes early during busy hours.",
  },
  {
    question: "Do you accommodate dietary restrictions?",
    answer:
      "Yes, we are happy to accommodate dietary restrictions and allergies. Please inform us of any requirements when making your reservation, and our chefs will ensure your meal is prepared accordingly.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-dark/5 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-body text-dark font-medium text-sm">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-dark/40 shrink-0 ml-4" />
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
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            FAQ
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="bg-white border border-dark/5 p-8 md:p-10 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
