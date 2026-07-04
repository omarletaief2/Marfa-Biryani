"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ConfirmationModalProps {
  data: {
    customer?: string;
    guests?: number;
    date?: string;
    time?: string;
    occasion?: string;
  };
  onClose: () => void;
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

export default function ConfirmationModal({ data, onClose }: ConfirmationModalProps) {
  const resNumber = `MBR-${Date.now().toString(36).toUpperCase()}`;
  const { customer, guests, date, time, occasion } = data;

  const handleDownload = () => {
    const text = [
      "RESERVATION CONFIRMATION",
      "━━━━━━━━━━━━━━━━━━━━",
      `Reservation #: ${resNumber}`,
      `Customer: ${customer || "N/A"}`,
      `Guests: ${guests || "N/A"}`,
      `Date: ${formatDate(date || "") || "N/A"}`,
      `Time: ${time || "N/A"}`,
      occasion ? `Occasion: ${occasion}` : "",
      "━━━━━━━━━━━━━━━━━━━━",
      "Marfa Biryani",
      "Thank you for choosing us!",
    ]
      .filter(Boolean)
      .join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reservation-${resNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          className="relative w-full max-w-md bg-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>

          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
            >
              <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-heading text-2xl text-dark mt-6">
                Reservation Confirmed!
              </h3>
              <p className="font-body text-dark/50 text-sm mt-2">
                Thank you for choosing Marfa Biryani.
              </p>
            </motion.div>

            <motion.div
              className="mt-8 bg-background p-6 space-y-3 text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex justify-between text-sm">
                <span className="font-body text-dark/50">Reservation #</span>
                <span className="font-body text-dark font-medium">{resNumber}</span>
              </div>
              {customer && (
                <div className="flex justify-between text-sm">
                  <span className="font-body text-dark/50">Name</span>
                  <span className="font-body text-dark">{customer}</span>
                </div>
              )}
              {guests && (
                <div className="flex justify-between text-sm">
                  <span className="font-body text-dark/50">Guests</span>
                  <span className="font-body text-dark">{guests}</span>
                </div>
              )}
              {date && (
                <div className="flex justify-between text-sm">
                  <span className="font-body text-dark/50">Date</span>
                  <span className="font-body text-dark">{formatDate(date)}</span>
                </div>
              )}
              {time && (
                <div className="flex justify-between text-sm">
                  <span className="font-body text-dark/50">Time</span>
                  <span className="font-body text-dark">{time}</span>
                </div>
              )}
              {occasion && (
                <div className="flex justify-between text-sm">
                  <span className="font-body text-dark/50">Occasion</span>
                  <span className="font-body text-dark">{occasion}</span>
                </div>
              )}
            </motion.div>

            <motion.div
              className="mt-8 space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-gold text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-[#C5A031] transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                Download Confirmation
              </button>
              <Link
                href="/"
                className="w-full flex items-center justify-center gap-2 border border-dark/10 text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-gray-50 transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Return Home
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
