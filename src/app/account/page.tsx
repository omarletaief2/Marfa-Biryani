"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentUser, checkUserAuth, signOut } from "@/lib/auth-store";

export default function AccountPage() {
  const router = useRouter();
  const user = getCurrentUser();

  useEffect(() => {
    if (!checkUserAuth()) {
      router.replace("/auth");
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="max-w-lg mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-dark/50 hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-full bg-dark border-2 border-[#C8A45C] flex items-center justify-center text-white text-2xl font-medium mx-auto mb-4">
              {user.avatarLetter}
            </div>
            <h1 className="font-heading text-2xl text-dark">My Profile</h1>
            <p className="font-body text-sm text-dark/50 mt-1">Manage your account</p>
          </div>

          <div className="bg-white border border-dark/10 rounded-sm">
            <div className="p-6 flex items-center gap-4 border-b border-dark/5">
              <User size={18} className="text-dark/30 shrink-0" />
              <div>
                <p className="font-body text-xs text-dark/40 uppercase tracking-wider">Name</p>
                <p className="font-body text-dark">{user.name}</p>
              </div>
            </div>
            <div className="p-6 flex items-center gap-4 border-b border-dark/5">
              <Mail size={18} className="text-dark/30 shrink-0" />
              <div>
                <p className="font-body text-xs text-dark/40 uppercase tracking-wider">Email</p>
                <p className="font-body text-dark">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={async () => {
                await signOut();
                router.push("/");
                router.refresh();
              }}
              className="w-full py-4 border border-dark/10 bg-white font-body text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
