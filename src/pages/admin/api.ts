// Data types and helpers shared by the admin dashboard screens.

export const STATUSES = ["new", "contacted", "qualified", "proposal", "won", "lost", "spam", "deleted"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal sent",
  won: "Won",
  lost: "Lost",
  spam: "Spam",
  deleted: "Deleted",
};

// Status colours are reserved for state and always shown with the label.
export const STATUS_STYLE: Record<Status, string> = {
  new: "bg-[#e8f0ff] text-[#0c3fd0]",
  contacted: "bg-[#fff2db] text-[#8a5200]",
  qualified: "bg-[#ede9fe] text-[#5b21b6]",
  proposal: "bg-[#e0f2fe] text-[#075985]",
  won: "bg-[#e3f4ed] text-[#0f6b50]",
  lost: "bg-[#eceef2] text-[#4a5160]",
  spam: "bg-[#fde8e7] text-[#a11b12]",
  deleted: "bg-[#fde8e7] text-[#a11b12]",
};

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company_url: string;
  message: string;
  source: string;
  created_at: string;
  status: Status;
  follow_up?: string | null;
  value_aed?: number | null;
  updated_at?: string | null;
  channel?: string | null;
  page_url?: string | null;
  page_title?: string | null;
  referrer?: string | null;
  landing_page?: string | null;
  first_referrer?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  utm_content?: string | null;
  click_id?: string | null;
  country?: string | null;
  device?: string | null;
}

export interface Note {
  id: number;
  lead_id: number;
  kind: "note" | "status";
  body: string;
  created_at: string;
}

export type ClickKind = "whatsapp" | "phone" | "email" | "social";
export const CLICK_LABEL: Record<ClickKind, string> = {
  whatsapp: "WhatsApp clicks",
  phone: "Phone call taps",
  email: "Email clicks",
  social: "Social media clicks",
};

export interface Click {
  id: number;
  kind: ClickKind;
  target?: string | null;
  page_url?: string | null;
  page_title?: string | null;
  first_referrer?: string | null;
  channel?: string | null;
  country?: string | null;
  device?: string | null;
  created_at: string;
}

export interface AdminData {
  leads: Lead[];
  notes: Note[];
  clicks: Click[];
  weak_key: boolean;
}

export class AuthError extends Error {}

export async function call<T>(key: string, action: string, payload: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-key": key },
    body: JSON.stringify({ action, ...payload }),
  });
  if (res.status === 401) throw new AuthError("unauthorized");
  const j = (await res.json().catch(() => ({}))) as { result?: T; error?: string };
  if (!res.ok) throw new Error(j.error || "Something went wrong. Try again in a moment.");
  return j.result as T;
}

const DUBAI = "Asia/Dubai";
export const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: DUBAI });
export const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: DUBAI });
// Calendar day in Dubai as YYYY-MM-DD, used to group by day.
export const dayKey = (d: Date | string) => new Date(d).toLocaleDateString("en-CA", { timeZone: DUBAI });
export const DAY = 86400000;
export const ageMs = (iso: string) => Date.now() - new Date(iso).getTime();

export const channelOf = (l: { channel?: string | null; source?: string }) => l.channel || l.source || "Unknown";
export const pathOf = (u?: string | null) => {
  if (!u) return "";
  try {
    const x = new URL(u);
    return x.pathname + x.search;
  } catch {
    return u;
  }
};
export const digits = (p: string) => p.replace(/[^\d]/g, "");
export const campaignOf = (l: Lead) => [l.utm_source, l.utm_medium, l.utm_campaign, l.utm_term, l.utm_content].filter(Boolean).join(" / ");
// Leads that count in the numbers: everything except spam and deleted.
export const isReal = (l: Lead) => l.status !== "spam" && l.status !== "deleted";

// Prefix values that spreadsheets would treat as formulas.
const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};
export function downloadCsv(name: string, head: string[], rows: unknown[][]) {
  const text = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
  const blob = new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Counts items by a label and returns the biggest groups first.
export function tally<T>(items: T[], label: (t: T) => string, top = 8): { label: string; count: number }[] {
  const m = new Map<string, number>();
  for (const it of items) {
    const k = label(it) || "(unknown)";
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].map(([l, count]) => ({ label: l, count })).sort((a, b) => b.count - a.count).slice(0, top);
}
