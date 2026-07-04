"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import { saveMessage } from "@/lib/admin-store";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;
    saveMessage({
      ...form,
      date: new Date().toLocaleString(),
    });
    setSubmitted(true);
    setForm({ name: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <SectionReveal
      id="contact"
      className="py-24 md:py-32 px-6 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Get in Touch
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            Make a Reservation
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <label htmlFor="name" className="sr-only">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <div>
            <label htmlFor="phone" className="sr-only">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
              className="w-full px-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="sr-only">
              Message
            </label>
            <textarea
              id="message"
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              className="w-full px-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors resize-none"
            />
          </div>
          <motion.button
            type="submit"
            className="w-full bg-gold text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-[#C5A031] transition-colors flex items-center justify-center gap-3"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <Send className="w-4 h-4" />
            {submitted ? "Message Sent!" : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </SectionReveal>
  );
}
