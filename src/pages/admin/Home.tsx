// Home: how the website is doing at bringing in enquiries, at a glance.
import { useMemo } from "react";
import { CLICK_LABEL, DAY, ageMs, channelOf, dayKey, fmtDateTime, fmtDay, isReal, pathOf, tally, type AdminData, type ClickKind } from "./api";
import { Card, DayBars, Empty, Kpi, RankBars, StatusPill, btn, btnPrimary } from "./ui";

export default function Home({ data, go }: { data: AdminData; go: (hash: string) => void }) {
  const s = useMemo(() => {
    const real = data.leads.filter(isReal);
    const within = (d: number) => real.filter((l) => ageMs(l.created_at) < d * DAY);
    const month = within(30).length;
    const prev = real.filter((l) => ageMs(l.created_at) >= 30 * DAY && ageMs(l.created_at) < 60 * DAY).length;
    const won = within(90).filter((l) => l.status === "won");
    const today = dayKey(new Date());
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date(Date.now() - (29 - i) * DAY);
      return { key: dayKey(d), label: fmtDay(d.toISOString()), count: 0 };
    });
    const idx = new Map(days.map((d, i) => [d.key, i]));
    for (const l of real) {
      const i = idx.get(dayKey(l.created_at));
      if (i !== undefined) days[i].count++;
    }
    const clicks7 = data.clicks.filter((c) => ageMs(c.created_at) < 7 * DAY);
    const byKind = (k: ClickKind, list = clicks7) => list.filter((c) => c.kind === k).length;
    const clicksToday = data.clicks.filter((c) => dayKey(c.created_at) === today);
    return {
      week: within(7).length,
      month,
      trend: prev > 0 ? Math.round(((month - prev) / prev) * 100) : null,
      waiting: real.filter((l) => l.status === "new").length,
      won: won.length,
      wonValue: won.reduce((a, l) => a + (Number(l.value_aed) || 0), 0),
      days,
      sources: tally(within(90), channelOf),
      pages: tally(within(90), (l) => pathOf(l.page_url) || "(unknown)"),
      recent: data.leads.filter((l) => l.status !== "deleted").slice(0, 8),
      due: real.filter((l) => l.follow_up && l.follow_up <= today && l.status !== "won" && l.status !== "lost").sort((a, b) => (a.follow_up! < b.follow_up! ? -1 : 1)),
      kinds: (Object.keys(CLICK_LABEL) as ClickKind[]).map((k) => ({ kind: k, week: byKind(k), today: byKind(k, clicksToday) })),
      recentClicks: data.clicks.filter((c) => ageMs(c.created_at) < 3 * DAY).slice(0, 12),
    };
  }, [data]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-[#14171f]">Welcome back</h1>
        <div className="flex gap-2">
          <a className={btn} href="/" target="_blank" rel="noopener">View site</a>
          <button type="button" className={btnPrimary} onClick={() => go("leads?status=new")}>Reply to new leads</button>
        </div>
      </div>

      {data.weak_key && (
        <div className="rounded-xl border border-[#f3b4ae] bg-[#fde8e7] px-4 py-3 text-sm text-[#7a1610]" role="alert">
          <b>Change the admin password now.</b> The current password is short and easy to guess, and it protects your leads' contact details.{" "}
          <button type="button" className="font-semibold underline" onClick={() => go("settings")}>Open Settings</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Leads, last 7 days" value={s.week} note="Spam excluded" onClick={() => go("leads")} />
        <Kpi
          label="Leads, last 30 days"
          value={s.month}
          note={s.trend === null ? "No earlier period to compare" : `${s.trend >= 0 ? "Up" : "Down"} ${Math.abs(s.trend)}% on the 30 days before`}
          tone={s.trend === null ? undefined : s.trend >= 0 ? "up" : "down"}
          onClick={() => go("leads")}
        />
        <Kpi label="Waiting for a reply" value={s.waiting} note="Status: New" onClick={() => go("leads?status=new")} />
        <Kpi label="Won, last 90 days" value={s.won} note={s.wonValue ? `AED ${s.wonValue.toLocaleString("en-GB")} recorded` : "No value recorded"} onClick={() => go("leads?status=won")} />
      </div>

      <div>
        <h2 className="mb-2 text-[15px] font-semibold text-[#14171f]">Contact actions, last 7 days</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {s.kinds.map((k) => (
            <Kpi key={k.kind} label={CLICK_LABEL[k.kind]} value={k.week} note={`${k.today} today`} onClick={() => go("clicks")} />
          ))}
        </div>
      </div>

      <Card title="Leads per day" hint="Last 30 days, Dubai time. Spam and deleted leads are left out.">
        <DayBars days={s.days} unit="leads" />
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Where leads came from" hint="Last 90 days">
          <RankBars rows={s.sources} empty="No leads in the last 90 days." />
        </Card>
        <Card title="Pages that convert" hint="The page each enquiry was sent from, last 90 days">
          <RankBars rows={s.pages} empty="No leads in the last 90 days." />
        </Card>
      </div>

      {s.due.length > 0 && (
        <Card title="Follow-ups due" hint="Leads with a follow-up date of today or earlier">
          <ul className="divide-y divide-[#eef0f5]">
            {s.due.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => go(`leads/${l.id}`)} className="flex w-full items-center justify-between gap-3 py-2.5 text-left text-sm hover:text-brand">
                  <span className="min-w-0 truncate font-medium">{l.name || "No name"}</span>
                  <span className="flex flex-none items-center gap-2 text-xs text-[#727a8a]">Due {l.follow_up} <StatusPill status={l.status} /></span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card title="Latest leads" action={<button type="button" className={btn} onClick={() => go("leads")}>All leads</button>}>
        {s.recent.length === 0 ? (
          <Empty>No leads yet. New enquiries from the website forms will appear here.</Empty>
        ) : (
          <div className="-mx-5 overflow-x-auto px-5">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="text-left text-xs text-[#727a8a]">
                  <th className="pb-2 font-medium">Name</th><th className="pb-2 font-medium">Channel</th><th className="pb-2 font-medium">Page</th><th className="pb-2 font-medium">Status</th><th className="pb-2 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                {s.recent.map((l) => (
                  <tr key={l.id} onClick={() => go(`leads/${l.id}`)} className="cursor-pointer border-t border-[#eef0f5] hover:bg-[#f7f8fb]">
                    <td className="py-2.5 pr-3 font-medium text-[#14171f]">{l.name || "No name"}</td>
                    <td className="py-2.5 pr-3 text-[#3b4150]">{channelOf(l)}</td>
                    <td className="max-w-[220px] truncate py-2.5 pr-3 text-[#3b4150]">{pathOf(l.page_url) || "-"}</td>
                    <td className="py-2.5 pr-3"><StatusPill status={l.status} /></td>
                    <td className="whitespace-nowrap py-2.5 text-[#727a8a]">{fmtDateTime(l.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Last 3 days: contact actions" hint="WhatsApp, phone, email and social clicks, newest first" action={<button type="button" className={btn} onClick={() => go("clicks")}>All contact clicks</button>}>
        {s.recentClicks.length === 0 ? (
          <Empty>Nothing in the last 3 days. Clicks are recorded from the moment this dashboard went live.</Empty>
        ) : (
          <ul className="divide-y divide-[#eef0f5] text-sm">
            {s.recentClicks.map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <span><b className="font-medium text-[#14171f]">{CLICK_LABEL[c.kind].replace(/ clicks| taps/, "")}</b> <span className="text-[#3b4150]">on {pathOf(c.page_url) || "-"}</span></span>
                <span className="text-xs text-[#727a8a]">{c.channel || "Direct"} · {c.device || "-"} · {fmtDateTime(c.created_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
