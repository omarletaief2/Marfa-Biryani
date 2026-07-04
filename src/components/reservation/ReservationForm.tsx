"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  User, Phone, Mail, Users, Calendar, Clock, MessageSquare, Send,
} from "lucide-react";
import { addReservation } from "@/lib/supabase-store";
import ReservationSummary from "./ReservationSummary";
import ConfirmationModal from "./ConfirmationModal";

const occasions = [
  { value: "", label: "Select occasion (optional)" },
  { value: "Birthday", label: "Birthday" },
  { value: "Family Dinner", label: "Family Dinner" },
  { value: "Business Meeting", label: "Business Meeting" },
  { value: "Anniversary", label: "Anniversary" },
  { value: "Other", label: "Other" },
];

export default function ReservationForm() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [reservationData, setReservationData] = useState<Record<string, unknown> | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    customer: "",
    phone: "",
    email: "",
    guests: 2,
    date: "",
    time: "",
    occasion: "",
    note: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const availability = useMemo((): { label: string; variant: "success" | "warning" | "danger" } => {
    if (!form.date || !form.time) return { label: "Select date & time", variant: "warning" };
    const hour = parseInt(form.time.split(":")[0], 10);
    const isPeak = hour >= 18 && hour <= 21;
    if (isPeak) return { label: "Limited Seats", variant: "warning" };
    return { label: "Available", variant: "success" };
  }, [form.date, form.time]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.customer || form.customer.length < 2) errs.customer = "Name must be at least 2 characters";
    if (!form.phone || form.phone.length < 6) errs.phone = "Please enter a valid phone number";
    if (!form.date) errs.date = "Please select a date";
    if (!form.time) errs.time = "Please select a time";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await addReservation(form);
    setSubmitting(false);
    if (error) {
      console.error("Reservation error:", error);
      return;
    }
    setReservationData(form);
    setShowConfirm(true);
    setForm({ customer: "", phone: "", email: "", guests: 2, date: "", time: "", occasion: "", note: "" });
  };

  const set = (field: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const inputBase =
    "w-full pl-12 pr-4 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all text-sm";
  const labelBase =
    "font-body text-xs text-dark/40 uppercase tracking-wider mb-2 block";
  const errorBase = "text-red-500 text-xs mt-1 font-body";
  const iconBase = "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30 pointer-events-none";

  return (
    <>
      <section id="reservation-form" className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
              Book a Table
            </span>
            <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
              Make a Reservation
            </h2>
            <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <motion.div
              className="lg:col-span-3 bg-white border border-dark/5 p-8 md:p-10 shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className={labelBase}>Full Name *</label>
                  <div className="relative">
                    <User className={iconBase} />
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={form.customer}
                      onChange={(e) => set("customer", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  {errors.customer && <p className={errorBase}>{errors.customer}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelBase}>Phone Number *</label>
                    <div className="relative">
                      <Phone className={iconBase} />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    {errors.phone && <p className={errorBase}>{errors.phone}</p>}
                  </div>
                  <div>
                    <label className={labelBase}>Email Address</label>
                    <div className="relative">
                      <Mail className={iconBase} />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelBase}>Number of Guests *</label>
                    <div className="relative">
                      <Users className={iconBase} />
                      <select
                        value={form.guests}
                        onChange={(e) => set("guests", parseInt(e.target.value, 10))}
                        className={`${inputBase} appearance-none cursor-pointer`}
                      >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelBase}>Reservation Date *</label>
                    <div className="relative">
                      <Calendar className={iconBase} />
                      <input
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => set("date", e.target.value)}
                        className={`${inputBase} [color-scheme:light]`}
                      />
                    </div>
                    {errors.date && <p className={errorBase}>{errors.date}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelBase}>Reservation Time *</label>
                    <div className="relative">
                      <Clock className={iconBase} />
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => set("time", e.target.value)}
                        className={`${inputBase} [color-scheme:light]`}
                      />
                    </div>
                    {errors.time && <p className={errorBase}>{errors.time}</p>}
                    {form.date && form.time && (
                      <div className="mt-2">
                        <AvailabilityBadge label={availability.label} variant={availability.variant} />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className={labelBase}>Special Occasion</label>
                    <div className="relative">
                      <Calendar className={iconBase} />
                      <select
                        value={form.occasion}
                        onChange={(e) => set("occasion", e.target.value)}
                        className={`${inputBase} appearance-none cursor-pointer`}
                      >
                        {occasions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelBase}>Special Requests</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-dark/30 pointer-events-none" />
                    <textarea
                      placeholder="Any special requests or dietary requirements..."
                      rows={3}
                      value={form.note}
                      onChange={(e) => set("note", e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all text-sm resize-none"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-[#C5A031] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-3 text-base"
                  whileHover={{ scale: submitting ? 1 : 1.01 }}
                  whileTap={{ scale: submitting ? 1 : 0.99 }}
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Submitting..." : "Confirm Reservation"}
                </motion.button>
              </form>
            </motion.div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-2">
              <div className="sticky top-28">
                <ReservationSummary data={form} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {showConfirm && reservationData && (
        <ConfirmationModal
          data={reservationData as { customer?: string; guests?: number; date?: string; time?: string; occasion?: string }}
          onClose={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}

function AvailabilityBadge({
  label,
  variant,
}: {
  label: string;
  variant: "success" | "warning" | "danger";
}) {
  const colors: Record<string, string> = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-red-50 text-red-700 border-red-200",
  };
  const dots: Record<string, string> = {
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-red-500",
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${colors[variant]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[variant]}`} />
      {label}
    </span>
  );
}
