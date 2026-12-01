// Customers & Leads: the pipeline list, and one lead with its status, notes and source.
import { useMemo, useState, type FormEvent } from "react";
import {
  DAY, STATUSES, STATUS_LABEL, ageMs, campaignOf, channelOf, digits, downloadCsv, fmtDateTime, isReal, pathOf,
  type AdminData, type Lead, type Status,
} from "./api";
import { Card, Empty, Icon, StatusPill, btn, btnPrimary, input } from "./ui";

type Act = (action: string, payload: Record<string, unknown>) => Promise<boolean>;

const TABS: { id: "all" | Status; label: string }[] = [
  { id: "all", label: "All" },
  ...STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] })),
];

export function LeadList({ data, params, go }: { data: AdminData; params: URLSearchParams; go: (hash: string) => void }) {
  const status = (params.get("status") || "all") as "all" | Status;
  const q = (params.get("q") || "").trim().toLowerCase();
  const [channel, setChannel] = useState("");
  const [range, setRange] = useState("0");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: data.leads.filter(isReal).length };
    for (const s of STATUSES) c[s] = data.leads.filter((l) => l.status === s).length;
    return c;
  }, [data.leads]);
  const channels = useMemo(() => [...new Set(data.leads.map(channelOf))].sort(), [data.leads]);

  const shown = useMemo(
    () =>
      data.leads.filter(
        (l) =>
          (status === "all" ? isReal(l) : l.status === status) &&
          (!channel || channelOf(l) === channel) &&
          (range === "0" || ageMs(l.created_at) < Number(range) * DAY) &&
          (!q || [l.name, l.email, l.phone, l.company_url, l.message, l.page_url, l.channel].some((v) => (v || "").toLowerCase().includes(q))),
      ),
    [data.leads, status, channel, range, q],
  );

  const setParam = (k: string, v: string) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    go(`leads${p.toString() ? `?${p}` : ""}`);
  };

  function exportCsv() {
    downloadCsv(
      "seodxb-leads",
      ["Date (Dubai)", "Status", "Name", "Email", "Phone", "Company", "Channel", "Page", "Referrer", "First landing page", "First referrer", "Campaign", "Ad click ID", "Country", "Device", "Form", "Follow-up", "Value (AED)", "Message"],
      shown.map((l) => [fmtDateTime(l.created_at), STATUS_LABEL[l.status], l.name, l.email, l.phone, l.company_url, l.channel, l.page_url, l.referrer, l.landing_page, l.first_referrer, campaignOf(l), l.click_id, l.country, l.device, l.source, l.follow_up, l.value_aed, l.message]),
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-[#14171f]">Customers &amp; Leads</h1>
        <button type="button" className={btnPrimary} onClick={exportCsv} disabled={!shown.length}>Download CSV</button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Lead status">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={status === t.id}
            onClick={() => setParam("status", t.id === "all" ? "" : t.id)}
            className={`flex flex-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm ${status === t.id ? "border-brand bg-brand text-white" : "border-[#d5d9e2] bg-white text-[#3b4150] hover:border-brand"}`}
          >
            {t.label}
            <span className={`rounded-full px-1.5 text-[11px] ${status === t.id ? "bg-white/20" : "bg-[#eef0f5] text-[#4a5160]"}`}>{counts[t.id] ?? 0}</span>
          </button>
        ))}
      </div>

      <Card>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input type="search" defaultValue={params.get("q") || ""} key={params.get("q") || ""} onKeyDown={(e) => e.key === "Enter" && setParam("q", e.currentTarget.value.trim())} onBlur={(e) => e.currentTarget.value.trim() !== (params.get("q") || "") && setParam("q", e.currentTarget.value.trim())} placeholder="Search name, email, phone, company or message" aria-label="Search leads" className={`${input} sm:flex-1`} />
          <select value={channel} onChange={(e) => setChannel(e.target.value)} aria-label="Filter by channel" className={`${input} sm:w-52`}>
            <option value="">All channels</option>
            {channels.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Filter by date" className={`${input} sm:w-40`}>
            <option value="0">Any time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option>
          </select>
        </div>
        <p className="mt-3 text-xs text-[#727a8a]">Showing {shown.length} lead{shown.length === 1 ? "" : "s"}</p>

        {shown.length === 0 ? (
          <Empty>{data.leads.length === 0 ? "No leads yet. New enquiries from the website forms will appear here." : "No leads match these filters."}</Empty>
        ) : (
          <div className="-mx-5 mt-2 overflow-x-auto px-5">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="text-left text-xs text-[#727a8a]">
                  <th className="pb-2 font-medium">Name</th><th className="pb-2 font-medium">Contact</th><th className="pb-2 font-medium">Channel</th><th className="pb-2 font-medium">Page</th><th className="pb-2 font-medium">Status</th><th className="pb-2 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((l) => (
                  <tr key={l.id} onClick={() => go(`leads/${l.id}`)} className="cursor-pointer border-t border-[#eef0f5] hover:bg-[#f7f8fb]">
                    <td className="py-2.5 pr-3">
                      <button type="button" className="font-medium text-[#14171f] hover:text-brand" onClick={(e) => { e.stopPropagation(); go(`leads/${l.id}`); }}>{l.name || "No name"}</button>
                      {l.follow_up && <span className="block text-[11px] text-[#8a5200]">Follow up {l.follow_up}</span>}
                    </td>
                    <td className="max-w-[220px] truncate py-2.5 pr-3 text-[#3b4150]">{l.email || l.phone || "-"}</td>
                    <td className="py-2.5 pr-3 text-[#3b4150]">{channelOf(l)}</td>
                    <td className="max-w-[200px] truncate py-2.5 pr-3 text-[#3b4150]">{pathOf(l.page_url) || "-"}</td>
                    <td className="py-2.5 pr-3"><StatusPill status={l.status} /></td>
                    <td className="whitespace-nowrap py-2.5 text-[#727a8a]">{fmtDateTime(l.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

const PIPELINE: Status[] = ["new", "contacted", "qualified", "proposal", "won", "lost"];

export function LeadDetail({ lead, data, act, go }: { lead: Lead; data: AdminData; act: Act; go: (hash: string) => void }) {
  const notes = useMemo(() => data.notes.filter((n) => n.lead_id === lead.id).sort((a, b) => b.id - a.id), [data.notes, lead.id]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [followUp, setFollowUp] = useState(lead.follow_up || "");
  const [value, setValue] = useState(lead.value_aed != null ? String(lead.value_aed) : "");

  const run = async (action: string, payload: Record<string, unknown>) => {
    setBusy(true);
    const ok = await act(action, { id: lead.id, ...payload });
    setBusy(false);
    return ok;
  };
  const setStatus = (status: Status) => run("update_lead", { patch: { status } });

  async function addNote(e: FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    if (await run("add_note", { body: note.trim() })) setNote("");
  }

  const wa = digits(lead.phone || "");
  const facts: [string, string | null | undefined][] = [
    ["Channel", channelOf(lead)],
    ["Sent from page", lead.page_title ? `${lead.page_title} (${pathOf(lead.page_url)})` : pathOf(lead.page_url)],
    ["Referrer", lead.referrer || "None (direct or same site)"],
    ["First landing page", pathOf(lead.landing_page)],
    ["First referrer", lead.first_referrer || "None"],
    ["Campaign", campaignOf(lead)],
    ["Ad click ID", lead.click_id],
    ["Country / device", [lead.country, lead.device].filter(Boolean).join(" / ")],
    ["Form", lead.source],
  ];

  return (
    <div className="space-y-4">
      <button type="button" onClick={() => go("leads")} className="inline-flex items-center gap-1 text-sm text-[#3b4150] hover:text-brand"><Icon name="back" className="h-4 w-4" />All leads</button>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#14171f]">{lead.name || "No name"}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#727a8a]">Received {fmtDateTime(lead.created_at)} <StatusPill status={lead.status} /></p>
        </div>
        <div className="flex flex-wrap gap-2">
          {lead.email && <a className={btnPrimary} href={`mailto:${lead.email}?subject=${encodeURIComponent("Your enquiry to SEODXB")}`}>Email</a>}
          {wa.length >= 7 && <a className={btn} href={`tel:${(lead.phone || "").replace(/[^\d+]/g, "")}`}>Call</a>}
          {wa.length >= 7 && <a className={btn} href={`https://wa.me/${wa}`} target="_blank" rel="noopener">WhatsApp</a>}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-4">
          <Card title="Their message">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#14171f] [overflow-wrap:anywhere]">{lead.message || "No message."}</p>
          </Card>

          <Card title="Notes and history" hint="Notes are private to this dashboard. Status changes are recorded automatically.">
            <form onSubmit={addNote} className="flex flex-col gap-2 sm:flex-row">
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={5000} placeholder="Add a note, for example what was discussed on the call" aria-label="New note" className={`${input} sm:flex-1`} />
              <button type="submit" className={`${btnPrimary} sm:self-start`} disabled={busy || !note.trim()}>Add note</button>
            </form>
            {notes.length === 0 ? (
              <Empty>No notes yet.</Empty>
            ) : (
              <ul className="mt-4 space-y-3">
                {notes.map((n) => (
                  <li key={n.id} className="rounded-lg bg-[#f7f8fb] px-3.5 py-2.5 text-sm">
                    <p className="whitespace-pre-wrap text-[#14171f] [overflow-wrap:anywhere]">{n.kind === "status" ? `Status changed: ${n.body.split(" -> ").map((s) => STATUS_LABEL[s as Status] ?? s).join(" to ")}` : n.body}</p>
                    <p className="mt-1 text-[11px] text-[#727a8a]">{fmtDateTime(n.created_at)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Where they came from">
            <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 [overflow-wrap:anywhere]">
              {facts.filter(([, v]) => v).map(([k, v]) => (
                <div key={k}><dt className="text-xs text-[#727a8a]">{k}</dt><dd className="text-[#14171f]">{v}</dd></div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="Pipeline status">
            <div className="grid grid-cols-2 gap-2">
              {PIPELINE.map((s) => (
                <button key={s} type="button" disabled={busy} aria-pressed={lead.status === s} onClick={() => setStatus(s)} className={`rounded-lg border px-3 py-2 text-sm ${lead.status === s ? "border-brand bg-brand text-white" : "border-[#d5d9e2] bg-white text-[#14171f] hover:border-brand"}`}>
                  {STATUS_LABEL[s]}
                </button>
              ))}
            </div>
          </Card>

          <Card title="Follow-up and value">
            <form onSubmit={(e) => { e.preventDefault(); run("update_lead", { patch: { follow_up: followUp, value_aed: value } }); }} className="space-y-3">
              <label className="block text-xs text-[#727a8a]">Follow-up date<input type="date" value={followUp} onChange={(e) => setFollowUp(e.target.value)} className={`${input} mt-1`} /></label>
              <label className="block text-xs text-[#727a8a]">Deal value (AED)<input type="number" min="0" step="1" inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} className={`${input} mt-1`} /></label>
              <button type="submit" className={btn} disabled={busy}>Save</button>
            </form>
          </Card>

          <Card title="Contact details">
            <dl className="space-y-2 text-sm [overflow-wrap:anywhere]">
              <div><dt className="text-xs text-[#727a8a]">Email</dt><dd>{lead.email || "-"}</dd></div>
              <div><dt className="text-xs text-[#727a8a]">Phone</dt><dd>{lead.phone || "-"}</dd></div>
              <div><dt className="text-xs text-[#727a8a]">Company website</dt><dd>{lead.company_url || "-"}</dd></div>
            </dl>
          </Card>

          <Card title="Remove from the pipeline" hint="Spam and deleted leads are left out of every number. Nothing is erased, and you can restore a lead at any time.">
            <div className="flex flex-wrap gap-2">
              {lead.status === "spam" || lead.status === "deleted" ? (
                <button type="button" className={btn} disabled={busy} onClick={() => setStatus("new")}>Restore to New</button>
              ) : (
                <>
                  <button type="button" className={btn} disabled={busy} onClick={() => setStatus("spam")}>Mark as spam</button>
                  <button type="button" className={btn} disabled={busy} onClick={() => window.confirm(`Move the lead from ${lead.name || "this person"} to Deleted?`) && setStatus("deleted")}>Delete</button>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
