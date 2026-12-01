// Settings: change the admin password and see what the dashboard is connected to.
import { useState, type FormEvent } from "react";
import { call } from "./api";
import { Card, btnPrimary, input } from "./ui";

const CONNECTIONS: { name: string; state: "On" | "Not connected"; detail: string }[] = [
  { name: "Lead database (Supabase)", state: "On", detail: "Every website enquiry and contact click is saved here." },
  { name: "Email alert for each new lead", state: "On", detail: "Sent from the database when an enquiry arrives. The sending key is stored in Supabase Vault." },
  { name: "Phone notification (ntfy)", state: "On", detail: "A push notification for each new lead." },
  { name: "Search Console and Analytics", state: "Not connected", detail: "See the Search Console section for the steps." },
];

export default function Settings({ adminKey, weak, onKeyChanged }: { adminKey: string; weak: boolean; onKeyChanged: (k: string) => void }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (a.length < 10) return setMsg({ ok: false, text: "Use at least 10 characters." });
    if (a !== b) return setMsg({ ok: false, text: "The two passwords do not match." });
    setBusy(true);
    try {
      await call(adminKey, "set_key", { new_key: a });
      onKeyChanged(a);
      setA("");
      setB("");
      setMsg({ ok: true, text: "Password changed. Use the new password next time you sign in." });
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not change the password." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold tracking-tight text-[#14171f]">Settings</h1>

      <Card title="Admin password" hint="The password is stored encrypted in Supabase Vault. It is not kept in the website code.">
        {weak && <p className="mb-3 rounded-lg bg-[#fde8e7] px-3 py-2 text-sm text-[#7a1610]" role="alert">The current password is short and easy to guess. Please change it now.</p>}
        <form onSubmit={submit} className="grid max-w-md gap-3">
          <label className="text-xs text-[#727a8a]">New password (at least 10 characters)<input type="password" autoComplete="new-password" value={a} onChange={(e) => setA(e.target.value)} className={`${input} mt-1`} /></label>
          <label className="text-xs text-[#727a8a]">Repeat the new password<input type="password" autoComplete="new-password" value={b} onChange={(e) => setB(e.target.value)} className={`${input} mt-1`} /></label>
          {msg && <p className={`text-sm ${msg.ok ? "text-[#0f6b50]" : "text-[#a11b12]"}`} role="status">{msg.text}</p>}
          <button type="submit" className={`${btnPrimary} justify-self-start`} disabled={busy}>{busy ? "Saving..." : "Change password"}</button>
        </form>
      </Card>

      <Card title="Connections">
        <ul className="divide-y divide-[#eef0f5]">
          {CONNECTIONS.map((c) => (
            <li key={c.name} className="flex flex-wrap items-start justify-between gap-3 py-3">
              <div className="min-w-0"><p className="text-sm font-medium text-[#14171f]">{c.name}</p><p className="text-xs text-[#727a8a]">{c.detail}</p></div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c.state === "On" ? "bg-[#e3f4ed] text-[#0f6b50]" : "bg-[#fff2db] text-[#8a5200]"}`}>{c.state}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Editing pages and blog posts">
        <p className="text-sm leading-relaxed text-[#3b4150]">
          Pages and blog posts on this site are built from the code repository, so they are edited there and published with a deploy. This dashboard shows them with their target keywords, but it cannot change them.
        </p>
      </Card>
    </div>
  );
}
