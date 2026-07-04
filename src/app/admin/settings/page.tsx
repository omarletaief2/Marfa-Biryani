"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your restaurant settings</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors"
        >
          <Save size={16} /> {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <Section title="Restaurant Information">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Restaurant Name" defaultValue="Marfa Biryani" />
          <Field label="Arabic Name" defaultValue="مطعم مرفا برياني" />
          <Field label="Phone" defaultValue="+971 50 431 3427" />
          <Field label="Address" defaultValue="Dubai, UAE" />
          <Field label="Google Maps URL" defaultValue="https://maps.google.com/?q=Marfa+Biryani+Dubai" />
          <Field label="Email" defaultValue="info@marfabiryani.com" />
        </div>
      </Section>

      <Section title="Opening Hours">
        <div className="grid sm:grid-cols-2 gap-3">
          {["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
            <div key={day} className="flex items-center gap-3">
              <span className="text-sm text-gray-600 dark:text-gray-400 w-24">{day}</span>
              <input type="time" defaultValue="10:00" className="w-24 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
              <span className="text-xs text-gray-400">to</span>
              <input type="time" defaultValue="22:00" className="w-24 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Social Media">
        <div className="space-y-3">
          <Field label="WhatsApp" defaultValue="+971 50 431 3427" />
          <Field label="Instagram" defaultValue="@marfabiryani" />
          <Field label="Facebook" defaultValue="MarfaBiryani" />
          <Field label="TikTok" defaultValue="@marfabiryani" />
        </div>
      </Section>

      <Section title="SEO">
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Meta Title</label>
            <input type="text" defaultValue="Marfa Biryani | Authentic Dubai Biryani" className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Meta Description</label>
            <textarea rows={3} defaultValue="Experience Dubai's authentic biryani made with aromatic spices, fresh ingredients, and generations of culinary tradition." className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none" />
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-5">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1 block">{label}</label>
      <input type="text" defaultValue={defaultValue} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
    </div>
  );
}
