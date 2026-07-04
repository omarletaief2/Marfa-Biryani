import { supabase } from "./supabase";
import type { MenuItem, Order, Customer, Review, Reservation } from "@/types/admin";

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  heroImage: string;
  aboutImage: string;
}

// --- Messages ---
export async function saveMessage(msg: { name: string; phone: string; message: string }) {
  const { error } = await supabase.from("messages").insert({
    name: msg.name,
    phone: msg.phone,
    message: msg.message,
  });
  return { error };
}

export async function getMessages() {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("date", { ascending: false });
  return { data: data || [], error };
}

export async function deleteMessage(id: number) {
  const { error } = await supabase.from("messages").delete().eq("id", id);
  return { error };
}

// --- Gallery ---
export async function getGalleryImages() {
  const { data, error } = await supabase
    .from("gallery_images")
    .select("*")
    .order("created_at", { ascending: false });
  return { data: data || [], error };
}

export async function addGalleryImage(src: string, alt: string) {
  const { data, error } = await supabase
    .from("gallery_images")
    .insert({ src, alt })
    .select();
  return { data, error };
}

export async function removeGalleryImage(id: number) {
  const { error } = await supabase.from("gallery_images").delete().eq("id", id);
  return { error };
}

// --- Site Content ---
export async function getContent(): Promise<SiteContent> {
  const { data, error } = await supabase.from("site_content").select("key, value");
  if (error || !data) {
    return { heroTitle: "", heroSubtitle: "", aboutTitle: "", aboutParagraphs: [], heroImage: "", aboutImage: "" };
  }
  const result: SiteContent = { heroTitle: "", heroSubtitle: "", aboutTitle: "", aboutParagraphs: [], heroImage: "", aboutImage: "" };
  for (const row of data) {
    if (row.key === "hero") {
      result.heroTitle = row.value.title || "";
      result.heroSubtitle = row.value.subtitle || "";
      result.heroImage = row.value.image || "";
    }
    if (row.key === "about") {
      result.aboutTitle = row.value.title || "";
      result.aboutParagraphs = row.value.paragraphs || [];
      result.aboutImage = row.value.image || "";
    }
  }
  return result;
}

export async function saveContent(content: Partial<SiteContent>) {
  if (content.heroTitle !== undefined || content.heroSubtitle !== undefined || content.heroImage !== undefined) {
    await supabase.from("site_content").upsert(
      { key: "hero", value: { title: content.heroTitle, subtitle: content.heroSubtitle, image: content.heroImage } },
      { onConflict: "key" }
    );
  }
  if (content.aboutTitle !== undefined || content.aboutParagraphs !== undefined || content.aboutImage !== undefined) {
    await supabase.from("site_content").upsert(
      { key: "about", value: { title: content.aboutTitle, paragraphs: content.aboutParagraphs, image: content.aboutImage } },
      { onConflict: "key" }
    );
  }
}

// --- Menu Items ---
export async function getMenuItems() {
  console.log("[supabase-store] Fetching menu items...");
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) console.error("[supabase-store] getMenuItems error:", error);
  if (data) console.log(`[supabase-store] getMenuItems succeeded: ${data.length} items`);
  return { data: data || [], error };
}

export async function addMenuItem(item: MenuItem) {
  console.log("[supabase-store] Adding menu item:", item.name);
  const { data, error } = await supabase
    .from("menu_items")
    .insert({
      name: item.name,
      name_ar: item.nameAr,
      category: item.category,
      price: item.price,
      description: item.description,
      image: item.image,
      available: item.available,
      featured: item.featured,
    })
    .select();
  if (error) console.error("[supabase-store] addMenuItem error:", error);
  if (data) console.log("[supabase-store] addMenuItem succeeded:", data[0]?.id);
  return { data, error };
}

export async function updateMenuItem(id: number, updates: Partial<MenuItem>) {
  console.log("[supabase-store] Updating menu item:", id);
  const dbUpdates: Record<string, unknown> = {};
  if (updates.name !== undefined) dbUpdates.name = updates.name;
  if (updates.nameAr !== undefined) dbUpdates.name_ar = updates.nameAr;
  if (updates.category !== undefined) dbUpdates.category = updates.category;
  if (updates.price !== undefined) dbUpdates.price = updates.price;
  if (updates.description !== undefined) dbUpdates.description = updates.description;
  if (updates.image !== undefined) dbUpdates.image = updates.image;
  if (updates.available !== undefined) dbUpdates.available = updates.available;
  if (updates.featured !== undefined) dbUpdates.featured = updates.featured;
  dbUpdates.last_updated = new Date().toISOString().split("T")[0];
  const { error } = await supabase.from("menu_items").update(dbUpdates).eq("id", id);
  if (error) console.error("[supabase-store] updateMenuItem error:", error);
  return { error };
}

export async function deleteMenuItem(id: number) {
  console.log("[supabase-store] Deleting menu item:", id);
  const { error } = await supabase.from("menu_items").delete().eq("id", id);
  if (error) console.error("[supabase-store] deleteMenuItem error:", error);
  return { error };
}

// --- Orders ---
export async function getOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("date", { ascending: false });
  return { data: data || [], error };
}

// --- Customers ---
export async function getCustomers() {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  return { data: data || [], error };
}

// --- Reviews ---
export async function getReviews() {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("date", { ascending: false });
  return { data: data || [], error };
}

// --- Reservations ---
export async function getReservations() {
  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .order("date", { ascending: false });
  return { data: data || [], error };
}

export interface ReservationInput {
  customer: string;
  phone: string;
  email?: string;
  guests: number;
  date: string;
  time: string;
  occasion?: string;
  note?: string;
}

export async function addReservation(reservation: ReservationInput) {
  // Try inserting with email+occasion columns first
  const payload: Record<string, unknown> = {
    customer: reservation.customer,
    phone: reservation.phone,
    guests: reservation.guests,
    date: reservation.date,
    time: reservation.time,
    status: "pending",
  };

  const extra = { email: reservation.email, occasion: reservation.occasion, note: reservation.note };
  // If columns exist, use them directly; otherwise embed in note as JSON
  payload.note = JSON.stringify(extra);

  const { data, error } = await supabase
    .from("reservations")
    .insert(payload)
    .select();

  if (error && (error.message.includes("column") || error.message.includes("schema cache"))) {
    // Columns don't exist — retry with note-only payload
    const noteData: Record<string, string> = {};
    if (reservation.email) noteData.email = reservation.email;
    if (reservation.occasion) noteData.occasion = reservation.occasion;
    if (reservation.note) noteData.message = reservation.note;
    payload.note = Object.keys(noteData).length > 0 ? JSON.stringify(noteData) : (reservation.note || "");
    delete payload.email;
    delete payload.occasion;
    const { data: retryData, error: retryErr } = await supabase
      .from("reservations")
      .insert({
        customer: reservation.customer,
        phone: reservation.phone,
        guests: reservation.guests,
        date: reservation.date,
        time: reservation.time,
        note: payload.note as string,
        status: "pending",
      })
      .select();
    return { data: retryData, error: retryErr };
  }

  return { data, error };
}

export async function updateReservationStatus(id: number, status: "approved" | "cancelled" | "completed") {
  const { error } = await supabase
    .from("reservations")
    .update({ status })
    .eq("id", id);
  return { error };
}

export function parseReservationNote(note: string): {
  email?: string;
  occasion?: string;
  message?: string;
} {
  if (!note) return {};
  try {
    return JSON.parse(note);
  } catch {
    return { message: note };
  }
}
