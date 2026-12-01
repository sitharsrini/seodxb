// Helpers shared by the free tools.
import { useEffect, useState } from "react";

export const TOOLS = [
  { href: "/ai-search-readiness-checker", name: "AI Search Readiness Checker", short: "See whether ChatGPT, Claude, Perplexity and Google AI can read and cite your website." },
  { href: "/whatsapp-link-generator", name: "WhatsApp Link and QR Generator", short: "Make a click-to-chat link and QR code with a pre-filled message and a source label." },
  { href: "/google-ads-cost-calculator", name: "Google Ads Cost per Lead Calculator", short: "Turn a budget and a click cost into leads, customers and return on ad spend." },
  { href: "/marketing-budget-calculator", name: "Marketing Budget Calculator", short: "Work back from a revenue target to the leads and budget you need." },
];

// Form values that start from defaults, pick up ?key=value from a shared link, and can produce such a link.
export function useShareState<K extends string>(defaults: Record<K, string>) {
  const [v, setV] = useState(defaults);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const next = { ...defaults };
    let found = false;
    for (const k of Object.keys(defaults) as K[]) {
      const x = p.get(k);
      if (x !== null) {
        next[k] = x.slice(0, 600);
        found = true;
      }
    }
    if (found) setV(next);
    // Runs once: the defaults never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const link = () => `${window.location.origin}${window.location.pathname}?${new URLSearchParams(v).toString()}`;
  return { v, set: (k: K, x: string) => setV((old) => ({ ...old, [k]: x })), link };
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
