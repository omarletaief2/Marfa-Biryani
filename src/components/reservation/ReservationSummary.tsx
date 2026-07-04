"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Users, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/constants";

interface SummaryProps {
  data: {
    customer?: string;
    phone?: string;
    email?: string;
    guests?: number;
    date?: string;
    time?: string;
    occasion?: string;
    note?: string;
  };
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr + "T12:00:00");
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function ReservationSummary({ data }: SummaryProps) {
  const hasData = data.customer || data.date || data.time;

  return (
    <motion.div
      className="bg-white border border-dark/5 p-8 shadow-sm"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h3 className="font-heading text-dark text-xl mb-6">Reservation Summary</h3>

      {!hasData ? (
        <p className="font-body text-sm text-dark/40">
          Fill in the form to see your reservation summary.
        </p>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <div>
              <p className="font-body text-xs text-dark/40 uppercase tracking-wider">
                Restaurant
              </p>
              <p className="font-body text-dark text-sm font-medium">
                {siteConfig.name}
              </p>
            </div>
          </div>

          {data.guests && (
            <div className="flex items-start gap-4">
              <Users className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs text-dark/40 uppercase tracking-wider">
                  Guests
                </p>
                <p className="font-body text-dark text-sm font-medium">
                  {data.guests} {data.guests === 1 ? "Guest" : "Guests"}
                </p>
              </div>
            </div>
          )}

          {data.date && (
            <div className="flex items-start gap-4">
              <Calendar className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs text-dark/40 uppercase tracking-wider">
                  Date
                </p>
                <p className="font-body text-dark text-sm font-medium">
                  {formatDate(data.date)}
                </p>
              </div>
            </div>
          )}

          {data.time && (
            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-xs text-dark/40 uppercase tracking-wider">
                  Time
                </p>
                <p className="font-body text-dark text-sm font-medium">
                  {data.time}
                </p>
              </div>
            </div>
          )}

          {data.occasion && (
            <div className="pt-3 border-t border-dark/5">
              <p className="font-body text-xs text-dark/40 uppercase tracking-wider mb-1">
                Occasion
              </p>
              <span className="inline-block bg-gold/10 text-dark text-xs font-medium px-3 py-1">
                {data.occasion}
              </span>
            </div>
          )}

          {data.note && (
            <div className="pt-3 border-t border-dark/5">
              <p className="font-body text-xs text-dark/40 uppercase tracking-wider mb-1">
                Special Request
              </p>
              <p className="font-body text-sm text-dark/60 italic">
                &quot;{data.note}&quot;
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-dark/5">
        <p className="font-body text-xs text-dark/30 text-center">
          You can modify your reservation details before confirming.
        </p>
      </div>
    </motion.div>
  );
}
