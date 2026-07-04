"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Calendar, ChevronDown, Check, X, Eye, Download, Printer,
  Clock, Users, Phone, Mail, MessageSquare, Filter,
} from "lucide-react";
import Badge from "@/components/admin/Badge";
import EmptyState from "@/components/admin/EmptyState";
import Modal from "@/components/admin/Modal";
import { getReservations, updateReservationStatus, parseReservationNote } from "@/lib/supabase-store";
import type { Reservation } from "@/types/admin";

const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "default"> = {
  approved: "success",
  pending: "warning",
  completed: "info",
  cancelled: "danger",
};

const statusFilters = ["All", "pending", "approved", "completed", "cancelled"];

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [viewItem, setViewItem] = useState<Reservation | null>(null);
  const [exportDropdown, setExportDropdown] = useState(false);

  useEffect(() => {
    getReservations().then(({ data }) => {
      if (data && data.length > 0) {
        setReservations(data);
      } else {
        setReservations([]);
      }
    });
  }, []);

  const updateStatus = (id: number, status: "approved" | "cancelled" | "completed") => {
    setReservations(reservations.map((r) => (r.id === id ? { ...r, status } : r)));
    updateReservationStatus(id, status);
  };

  const filtered = useMemo(() => {
    return reservations.filter((r) => {
      const matchSearch =
        r.customer.toLowerCase().includes(search.toLowerCase()) ||
        r.phone.includes(search) ||
        String(r.id).includes(search);
      const matchStatus = statusFilter === "All" || r.status === statusFilter;
      const matchDate = !dateFilter || r.date === dateFilter;
      return matchSearch && matchStatus && matchDate;
    });
  }, [reservations, search, statusFilter, dateFilter]);

  const handleExport = (type: "csv" | "print") => {
    setExportDropdown(false);
    if (type === "csv") {
      const headers = ["ID", "Customer", "Phone", "Guests", "Date", "Time", "Status", "Note"];
      const rows = filtered.map((r) => [
        r.id,
        r.customer,
        r.phone,
        r.guests,
        r.date,
        r.time,
        r.status,
        r.note || "",
      ]);
      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `reservations-${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reservations</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {filtered.length} of {reservations.length} bookings
          </p>
        </div>
        <div className="flex items-center gap-3 relative">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Printer size={16} />
            Print
          </button>
          <div className="relative">
            <button
              onClick={() => setExportDropdown(!exportDropdown)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors"
            >
              <Download size={16} />
              Export
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {exportDropdown && (
                <motion.div
                  className="absolute right-0 top-full mt-2 w-40 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 z-10 overflow-hidden"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <button
                    onClick={() => handleExport("csv")}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Export CSV
                  </button>
                  <button
                    onClick={() => handleExport("print")}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Print View
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, phone, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
        </div>
        <div className="relative">
          <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 [color-scheme:light] dark:[color-scheme:dark]"
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              statusFilter === s
                ? "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {s === "All" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No reservations found"
          description={reservations.length === 0 ? "No bookings have been made yet." : "Try changing your search or filters."}
        />
      ) : (
        <div className="grid gap-4">
          {filtered.map((res) => {
            const parsed = parseReservationNote(res.note || "");
            return (
              <motion.div
                key={res.id}
                className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-700 dark:text-amber-400 text-sm font-medium shrink-0">
                      {res.customer.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{res.customer}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                        <Phone size={12} />
                        {res.phone}
                        {parsed.email && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-gray-300" />
                            <Mail size={12} />
                            {parsed.email}
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusColors[res.status]} className="shrink-0">
                    {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {res.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {res.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} />
                    {res.guests} {res.guests === 1 ? "guest" : "guests"}
                  </span>
                </div>

                {(parsed.occasion || parsed.message) && (
                  <div className="mt-3 flex items-center gap-2 flex-wrap">
                    {parsed.occasion && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
                        {parsed.occasion}
                      </span>
                    )}
                    {parsed.message && (
                      <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 dark:bg-gray-800 px-2.5 py-1 rounded-lg">
                        <MessageSquare size={12} />
                        {parsed.message}
                      </span>
                    )}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50 dark:border-gray-800">
                  {res.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(res.id, "approved")}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
                      >
                        <Check size={14} />
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(res.id, "cancelled")}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <X size={14} />
                        Reject
                      </button>
                    </>
                  )}
                  {res.status === "approved" && (
                    <button
                      onClick={() => updateStatus(res.id, "completed")}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
                    >
                      <Check size={14} />
                      Mark Completed
                    </button>
                  )}
                  {(res.status === "approved" || res.status === "pending") && (
                    <button
                      onClick={() => updateStatus(res.id, "cancelled")}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <X size={14} />
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={() => setViewItem(res)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ml-auto"
                  >
                    <Eye size={14} />
                    View
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* View Detail Modal */}
      <Modal open={!!viewItem} onClose={() => setViewItem(null)} title="Reservation Details">
        {viewItem && (
          <ReservationDetail
            reservation={viewItem}
            onStatusChange={(status) => {
              updateStatus(viewItem.id, status);
              setViewItem(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
}

function ReservationDetail({
  reservation,
  onStatusChange,
}: {
  reservation: Reservation;
  onStatusChange: (status: "approved" | "cancelled" | "completed") => void;
}) {
  const parsed = parseReservationNote(reservation.note || "");

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-gray-800">
        <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-700 dark:text-amber-400 text-xl font-medium">
          {reservation.customer.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">{reservation.customer}</p>
          <p className="text-sm text-gray-500">Reservation #{reservation.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs text-gray-500 mb-1">Phone</p>
          <p className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
            <Phone size={14} className="text-gray-400" />
            {reservation.phone}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Email</p>
          <p className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
            <Mail size={14} className="text-gray-400" />
            {parsed.email || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Date</p>
          <p className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
            <Calendar size={14} className="text-gray-400" />
            {reservation.date}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Time</p>
          <p className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
            <Clock size={14} className="text-gray-400" />
            {reservation.time}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Guests</p>
          <p className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
            <Users size={14} className="text-gray-400" />
            {reservation.guests} {reservation.guests === 1 ? "Guest" : "Guests"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Status</p>
          <Badge
            variant={
              reservation.status === "approved"
                ? "success"
                : reservation.status === "pending"
                  ? "warning"
                  : reservation.status === "completed"
                    ? "info"
                    : "danger"
            }
          >
            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
          </Badge>
        </div>
      </div>

      {parsed.occasion && (
        <div>
          <p className="text-xs text-gray-500 mb-1">Occasion</p>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
            {parsed.occasion}
          </span>
        </div>
      )}

      {parsed.message && (
        <div>
          <p className="text-xs text-gray-500 mb-1">Special Request</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg italic">
            &quot;{parsed.message}&quot;
          </p>
        </div>
      )}

      {reservation.status === "pending" && (
        <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={() => onStatusChange("approved")}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
          >
            <Check size={16} />
            Approve
          </button>
          <button
            onClick={() => onStatusChange("cancelled")}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <X size={16} />
            Reject
          </button>
        </div>
      )}
    </div>
  );
}
