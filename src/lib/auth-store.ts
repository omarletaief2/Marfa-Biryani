"use client";

import { supabase } from "./supabase";

export interface UserProfile {
  name: string;
  email: string;
  avatarLetter: string;
}

const SESSION_KEY = "marfa_user_session";
const USERS_KEY = "marfa_local_users";

function getLocalUsers(): Record<string, { name: string; password: string }> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function getSession(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setSession(profile: UserProfile) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function letter(name: string, email: string): string {
  if (name?.trim()) return name.trim()[0].toUpperCase();
  if (email?.trim()) return email.trim()[0].toUpperCase();
  return "U";
}

export async function signUp(
  name: string,
  email: string,
  phone: string,
  password: string
): Promise<{ error?: string }> {
  try {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, phone } },
    });
    if (error) throw error;
    setSession({ name, email, avatarLetter: letter(name, email) });
    return {};
  } catch {
    const users = getLocalUsers();
    if (users[email]) return { error: "Email already registered" };
    users[email] = { name, password };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    setSession({ name, email, avatarLetter: letter(name, email) });
    return {};
  }
}

export async function signIn(
  email: string,
  password: string
): Promise<{ error?: string }> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    const meta = data.user?.user_metadata || {};
    const name = meta.name || email;
    setSession({ name, email, avatarLetter: letter(name, email) });
    return {};
  } catch {
    const users = getLocalUsers();
    const user = users[email];
    if (!user || user.password !== password)
      return { error: "Invalid email or password" };
    setSession({
      name: user.name,
      email,
      avatarLetter: letter(user.name, email),
    });
    return {};
  }
}

export async function signOut() {
  try {
    await supabase.auth.signOut();
  } catch {}
  clearSession();
}

export function getCurrentUser(): UserProfile | null {
  return getSession();
}

export function checkUserAuth(): boolean {
  return !!getSession();
}

export function setSessionDirect(name: string, email: string) {
  setSession({ name, email, avatarLetter: letter(name, email) });
}
