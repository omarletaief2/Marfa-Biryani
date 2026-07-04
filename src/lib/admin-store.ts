"use client";

import * as supabaseStore from "./supabase-store";

const KEYS = {
  messages: "marfa_messages",
  gallery: "marfa_gallery",
  content: "marfa_content",
  auth: "marfa_auth",
};

const VALID_EMAIL = "admin@marfa.com";
const PASSWORD = "admin123";

// ---- Auth (persists in localStorage) ----
export function checkAuth(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEYS.auth) === "true";
}

export function login(email: string, password: string): boolean {
  if (email === VALID_EMAIL && password === PASSWORD) {
    localStorage.setItem(KEYS.auth, "true");
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem(KEYS.auth);
}

// ---- Messages ----
export function saveMessage(msg: { name: string; phone: string; message: string; date: string }) {
  supabaseStore.saveMessage(msg).catch(() => {
    const messages = getMessages();
    messages.unshift(msg);
    localStorage.setItem(KEYS.messages, JSON.stringify(messages));
  });
}

export function getMessages(): { name: string; phone: string; message: string; date: string }[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.messages);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function getMessagesAsync(): Promise<{ name: string; phone: string; message: string; date: string }[]> {
  const { data } = await supabaseStore.getMessages();
  if (data && data.length > 0) {
    return data.map((m: { id: number; name: string; phone: string; message: string; date: string }) => ({
      name: m.name,
      phone: m.phone || "",
      message: m.message,
      date: m.date,
    }));
  }
  return getMessages();
}

// ---- Gallery ----
export function getGalleryImages(): { id: number; src: string; alt: string; span: string }[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.gallery);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveGalleryImages(images: { id: number; src: string; alt: string; span: string }[]) {
  localStorage.setItem(KEYS.gallery, JSON.stringify(images));
}

export function addGalleryImage(src: string, alt: string) {
  const images = getGalleryImages();
  const maxId = images.reduce((max, img) => Math.max(max, img.id), 0);
  images.push({ id: maxId + 1, src, alt, span: images.length % 3 === 0 ? "row-span-2" : "row-span-1" });
  saveGalleryImages(images);
  supabaseStore.addGalleryImage(src, alt).catch(() => {});
}

export function removeGalleryImage(id: number) {
  saveGalleryImages(getGalleryImages().filter((img) => img.id !== id));
  supabaseStore.removeGalleryImage(id).catch(() => {});
}

export async function getGalleryImagesAsync(): Promise<{ id: number; src: string; alt: string; span: string }[]> {
  const { data } = await supabaseStore.getGalleryImages();
  if (data && data.length > 0) {
    return data.map((img: { id: number; src: string; alt: string }) => ({
      id: img.id,
      src: img.src,
      alt: img.alt || "",
      span: "row-span-1",
    }));
  }
  return getGalleryImages();
}

// ---- Content ----
export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  heroImage: string;
  aboutImage: string;
}

export function getContent(): SiteContent {
  if (typeof window === "undefined") return defaultContent;
  try {
    const raw = localStorage.getItem(KEYS.content);
    return raw ? { ...defaultContent, ...JSON.parse(raw) } : defaultContent;
  } catch {
    return defaultContent;
  }
}

export function saveContent(content: Partial<SiteContent>) {
  const current = getContent();
  const merged = { ...current, ...content };
  localStorage.setItem(KEYS.content, JSON.stringify(merged));
  supabaseStore.saveContent(content).catch(() => {});
}

export async function getContentAsync(): Promise<SiteContent> {
  const remote = await supabaseStore.getContent();
  if (remote.heroTitle || remote.heroImage) return remote;
  return getContent();
}

const defaultContent: SiteContent = {
  heroTitle: "",
  heroSubtitle: "",
  aboutTitle: "",
  aboutParagraphs: [],
  heroImage: "",
  aboutImage: "",
};
