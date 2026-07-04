"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Star, MessageCircle } from "lucide-react";
import Badge from "@/components/admin/Badge";
import EmptyState from "@/components/admin/EmptyState";
import { getReviews } from "@/lib/supabase-store";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<{ id: number; customer: string; rating: number; date: string; review: string; replied: boolean }[]>([]);
  const [search, setSearch] = useState("");
  const [replies, setReplies] = useState<Record<number, string>>({});
  const [replying, setReplying] = useState<number | null>(null);

  useEffect(() => {
    getReviews().then(({ data }) => {
      if (data && data.length > 0) {
        setReviews(data.map((r: Record<string, unknown>) => ({
          id: r.id as number,
          customer: r.customer as string,
          rating: r.rating as number,
          date: r.date as string,
          review: (r.review as string) || "",
          replied: (r.replied as boolean) || false,
        })));
      }
    });
  }, []);

  const filtered = useMemo(() => {
    return reviews.filter((r) =>
      r.customer.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, reviews]);

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "0.0";
  const wordCounts: Record<string, number> = {};
  reviews.forEach((r) => r.review.toLowerCase().split(/\s+/).forEach((w) => {
    if (w.length > 3) wordCounts[w] = (wordCounts[w] || 0) + 1;
  }));
  const topWords = Object.entries(wordCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reviews</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage customer feedback</p>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-500 mb-1">Average Rating</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{avgRating}</span>
            <Star className="fill-amber-400 text-amber-400" size={18} />
          </div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-500 mb-1">Total Reviews</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{reviews.length}</p>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-500 mb-1">Most Mentioned</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {topWords.map(([word]) => (
              <span key={word} className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-400">{word}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search reviews..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No reviews found" />
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <motion.div key={review.id} className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{review.customer}</span>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-gray-600"} />
                    ))}
                  </div>
                </div>
                <Badge variant={review.replied ? "success" : "warning"}>{review.replied ? "Replied" : "Pending"}</Badge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">&ldquo;{review.review}&rdquo;</p>
              {replying === review.id ? (
                <div className="space-y-2">
                  <textarea
                    placeholder="Write your reply..."
                    rows={3}
                    value={replies[review.id] || ""}
                    onChange={(e) => setReplies({ ...replies, [review.id]: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                  <div className="flex gap-2">
                    <button className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium transition-colors">Send Reply</button>
                    <button onClick={() => setReplying(null)} className="px-4 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setReplying(review.id)} className="flex items-center gap-2 text-xs text-amber-600 hover:text-amber-700 font-medium transition-colors">
                  <MessageCircle size={14} /> Reply
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
