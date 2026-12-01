// Admin dashboard shell: sign-in, dark top bar, grouped sidebar and the screen router.
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import SeoKeywords, { useSeoReport } from "./admin/SeoKeywords";
import SearchConsole from "./admin/SearchConsole";
import Home from "./admin/Home";
import { LeadDetail, LeadList } from "./admin/Leads";
import Clicks from "./admin/Clicks";
import Settings from "./admin/Settings";
import { AuthError, call, type AdminData } from "./admin/api";
import { Card, Icon, btn } from "./admin/ui";

const KEY_STORE = "seodxb_admin_key";
const store = {
  get: () => {
    try {
      return localStorage.getItem(KEY_STORE) || "";
    } catch {
      return "";
    }
  },
  set: (v: string) => {
    try {
      if (v) localStorage.setItem(KEY_STORE, v);
      else localStorage.removeItem(KEY_STORE);
    } catch {
      /* storage unavailable */
    }
  },
};

interface NavItem {
  id: string;
  label: string;
  icon?: string;
  badge?: number;
}
const VIEWS = ["home", "leads", "clicks", "gsc", "pages", "blog", "settings"];

// The address after # decides the screen, for example #leads?status=new or #leads/12.
function parseHash(hash: string) {
  const raw = hash.replace(/^#/, "");
  const [pathPart, query = ""] = raw.split("?");
  const [view = "", sub = ""] = pathPart.split("/");
  return { view: VIEWS.includes(view) ? view : "home", sub, params: new URLSearchParams(query) };
}

export default function Admin() {
  const [key, setKey] = useState("");
  const [input, setInput] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [hash, setHash] = useState("");
  const [menu, setMenu] = useState(false);
  const seo = useSeoReport(data ? key : "");

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = useCallback((h: string) => {
    window.location.hash = h;
    setMenu(false);
    window.scrollTo({ top: 0 });
  }, []);

  const load = useCallback(async (k: string, quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const d = await call<AdminData>(k, "data");
      setData(d);
      setKey(k);
      store.set(k);
      setError("");
      return true;
    } catch (e) {
      if (e instanceof AuthError) {
        store.set("");
        setData(null);
        setKey("");
        setError("That password is not correct.");
      } else if (!quiet) setError(e instanceof Error ? e.message : "Could not load the dashboard.");
      return false;
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = store.get();
    if (saved) load(saved);
  }, [load]);

  // Check for new leads and clicks every minute while the tab is open and visible.
  useEffect(() => {
    if (!key) return;
    const t = window.setInterval(() => document.visibilityState === "visible" && load(key, true), 60000);
    return () => window.clearInterval(t);
  }, [key, load]);

  const act = useCallback(
    async (action: string, payload: Record<string, unknown>) => {
      try {
        await call(key, action, payload);
        await load(key, true);
        setToast("Saved.");
        window.setTimeout(() => setToast(""), 2500);
        return true;
      } catch (e) {
        if (e instanceof AuthError) await load(key);
        else setToast(e instanceof Error ? e.message : "Could not save.");
        return false;
      }
    },
    [key, load],
  );

  function lock() {
    store.set("");
    setKey("");
    setData(null);
    setInput("");
  }

  const newCount = useMemo(() => (data ? data.leads.filter((l) => l.status === "new").length : 0), [data]);

  if (!data) {
    return (
      <section className="grid min-h-screen place-items-center bg-[#f1f3f7] px-4 py-16">
        <form
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (input.trim()) load(input.trim());
          }}
          className="w-full max-w-sm rounded-2xl border border-[#e3e6ec] bg-white p-8 shadow-xl shadow-[#101828]/10"
        >
          <p className="flex items-center gap-2 text-sm font-semibold text-[#14171f]"><img src="/favicon.svg" alt="" width="24" height="24" className="h-6 w-6" />SEODXB</p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#14171f]">Dashboard sign-in</h1>
          <p className="mt-1.5 text-sm text-[#727a8a]">Enter the admin password to see leads, contact clicks and SEO reports.</p>
          <label className="mt-6 block text-sm font-medium text-[#14171f]">
            Password
            <input type="password" autoComplete="current-password" value={input} onChange={(e) => setInput(e.target.value)} className="field mt-2" autoFocus />
          </label>
          {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full justify-center py-3 disabled:opacity-60">{loading ? "Checking..." : "Sign in"}</button>
          <a href="/" className="mt-4 block text-center text-sm text-[#727a8a] hover:text-brand">Back to the website</a>
        </form>
      </section>
    );
  }

  const { view, sub, params } = parseHash(hash);
  const lead = view === "leads" && /^\d+$/.test(sub) ? data.leads.find((l) => l.id === Number(sub)) : undefined;

  const GROUPS: { title?: string; items: NavItem[] }[] = [
    { items: [{ id: "home", label: "Home", icon: "home" }, { id: "leads", label: "Customers & Leads", icon: "leads", badge: newCount }] },
    { title: "Marketing", items: [{ id: "clicks", label: "Contact clicks", icon: "clicks" }, { id: "gsc", label: "Search Console & Analytics", icon: "analytics" }] },
    { title: "Content", items: [{ id: "pages", label: "Pages & keywords", icon: "pages" }, { id: "blog", label: "Blog & keywords", icon: "blog" }] },
    { title: "Admin", items: [{ id: "settings", label: "Settings", icon: "settings" }] },
  ];

  return (
    <div className="min-h-screen bg-[#f1f3f7] text-[14px] text-[#3b4150]">
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 bg-[#0b0d12] px-3 text-white sm:px-4">
        <button type="button" className="rounded-md p-1.5 text-white lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name="menu" className="h-5 w-5" /></button>
        <button type="button" onClick={() => go("home")} className="flex items-center gap-2.5 font-semibold">
          <img src="/favicon.svg" alt="" width="22" height="22" className="h-[22px] w-[22px]" />
          <span>SEODXB</span>
          <span className="hidden border-l border-[#3a3f4b] pl-2.5 text-[13px] font-normal text-[#d9dce3] sm:inline">Dashboard</span>
        </button>
        <form
          role="search"
          className="mx-auto hidden h-9 max-w-xl flex-1 items-center gap-2 rounded-lg border border-[#2e333f] bg-[#1d2029] px-3 text-[#9aa1b0] md:flex"
          onSubmit={(e) => {
            e.preventDefault();
            const q = new FormData(e.currentTarget).get("q")?.toString().trim() || "";
            go(`leads${q ? `?q=${encodeURIComponent(q)}` : ""}`);
          }}
        >
          <Icon name="search" />
          <input type="search" name="q" placeholder="Search leads by name, email, company or phone" aria-label="Search leads" className="h-full flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#8b92a1]" />
        </form>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={() => go("leads?status=new")} className="relative rounded-md p-2 text-[#d9dce3] hover:text-white" title="New leads waiting for a reply" aria-label={`${newCount} new leads waiting for a reply`}>
            <Icon name="bell" className="h-5 w-5" />
            {newCount > 0 && <b className="absolute right-0 top-0 min-w-4 rounded-full bg-[#e5484d] px-1 text-center text-[10px] leading-4 text-white">{newCount > 99 ? "99+" : newCount}</b>}
          </button>
          <a href="/" target="_blank" rel="noopener" className="hidden items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] text-[#d9dce3] hover:text-white sm:flex"><Icon name="external" className="h-4 w-4" />View website</a>
          <button type="button" onClick={lock} className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] text-[#d9dce3] hover:text-white"><Icon name="logout" className="h-4 w-4" />Sign out</button>
        </div>
      </header>

      <div className="flex">
        {menu && <button type="button" aria-label="Close menu" className="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden" onClick={() => setMenu(false)} />}
        <aside className={`fixed bottom-0 left-0 top-14 z-30 w-64 flex-none overflow-y-auto bg-[#16181d] pb-6 text-[#c9ccd3] transition-transform lg:sticky lg:h-[calc(100vh-3.5rem)] lg:translate-x-0 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <details className="relative mx-3.5 mb-2 mt-3.5">
            <summary className="flex h-9 cursor-pointer list-none items-center justify-center rounded-full bg-white text-sm font-semibold text-[#14171f] [&::-webkit-details-marker]:hidden">Quick actions</summary>
            <div className="absolute left-0 right-0 top-11 z-10 rounded-xl border border-[#e3e6ec] bg-white p-1.5 text-sm text-[#14171f] shadow-xl">
              {[
                ["Reply to new leads", "leads?status=new"],
                ["See won leads", "leads?status=won"],
                ["See contact clicks", "clicks"],
                ["Change the password", "settings"],
              ].map(([label, h]) => (
                <button key={h} type="button" onClick={(e) => { (e.currentTarget.closest("details") as HTMLDetailsElement).open = false; go(h); }} className="block w-full rounded-lg px-2.5 py-2 text-left hover:bg-[#f1f3f7]">{label}</button>
              ))}
            </div>
          </details>
          <nav aria-label="Dashboard sections">
            {GROUPS.map((g, i) => (
              <div key={g.title || i} className="pt-1.5">
                {g.title && <p className="px-5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-[#7d8494]">{g.title}</p>}
                {g.items.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => go(n.id)}
                    aria-current={view === n.id ? "page" : undefined}
                    className={`flex w-full items-center gap-3 px-5 py-2.5 text-left text-[14.5px] ${view === n.id ? "bg-[#20232a] text-white shadow-[inset_3px_0_0_#1d5bff]" : "hover:bg-[#2a2e37] hover:text-white"}`}
                  >
                    {n.icon && <Icon name={n.icon} />}
                    <span className="flex-1">{n.label}</span>
                    {n.badge ? <b className="rounded-full bg-[#e5484d] px-1.5 text-[11px] font-semibold leading-[18px] text-white">{n.badge}</b> : null}
                  </button>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            {view === "home" && <Home data={data} go={go} />}
            {view === "leads" &&
              (sub ? (
                lead ? <LeadDetail key={`${lead.id}-${lead.updated_at ?? ""}`} lead={lead} data={data} act={act} go={go} /> : <Card title="Lead not found"><p className="text-sm">This lead does not exist.</p><button type="button" className={`${btn} mt-3`} onClick={() => go("leads")}>Back to leads</button></Card>
              ) : (
                <LeadList data={data} params={params} go={go} />
              ))}
            {view === "clicks" && <Clicks data={data} />}
            {(view === "pages" || view === "blog") &&
              (seo.report ? <SeoKeywords key={view} report={seo.report} kind={view === "pages" ? "page" : "blog"} /> : <Card><p className="text-sm">{seo.error || "Loading keyword report..."}</p></Card>)}
            {view === "gsc" && <SearchConsole />}
            {view === "settings" && <Settings adminKey={key} weak={data.weak_key} onKeyChanged={(k) => { store.set(k); setKey(k); load(k, true); }} />}
          </div>
        </main>
      </div>

      {toast && <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#14171f] px-4 py-2 text-sm text-white shadow-lg" role="status">{toast}</div>}
    </div>
  );
}
