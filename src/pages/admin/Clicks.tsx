// Contact clicks: who tapped WhatsApp, phone, email or social links, and on which page.
import { useMemo, useState } from "react";
import { CLICK_LABEL, DAY, ageMs, dayKey, downloadCsv, fmtDateTime, fmtDay, pathOf, tally, type AdminData, type ClickKind } from "./api";
import { Card, DayBars, Empty, Kpi, RankBars, btnPrimary, input } from "./ui";

const KINDS = Object.keys(CLICK_LABEL) as ClickKind[];

export default function Clicks({ data }: { data: AdminData }) {
  const [range, setRange] = useState(7);
  const [kind, setKind] = useState<"" | ClickKind>("");

  const inRange = useMemo(() => data.clicks.filter((c) => ageMs(c.created_at) < range * DAY), [data.clicks, range]);
  const shown = useMemo(() => inRange.filter((c) => !kind || c.kind === kind), [inRange, kind]);
  const days = useMemo(() => {
    const out = Array.from({ length: range }, (_, i) => {
      const d = new Date(Date.now() - (range - 1 - i) * DAY);
      return { key: dayKey(d), label: fmtDay(d.toISOString()), count: 0 };
    });
    const idx = new Map(out.map((d, i) => [d.key, i]));
    for (const c of shown) {
      const i = idx.get(dayKey(c.created_at));
      if (i !== undefined) out[i].count++;
    }
    return out;
  }, [shown, range]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-[#14171f]">Contact clicks</h1>
        <div className="flex flex-wrap gap-2">
          <select value={range} onChange={(e) => setRange(Number(e.target.value))} aria-label="Date range" className={`${input} w-40`}>
            <option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option>
          </select>
          <select value={kind} onChange={(e) => setKind(e.target.value as "" | ClickKind)} aria-label="Type of click" className={`${input} w-48`}>
            <option value="">All types</option>
            {KINDS.map((k) => <option key={k} value={k}>{CLICK_LABEL[k]}</option>)}
          </select>
          <button
            type="button"
            className={btnPrimary}
            disabled={!shown.length}
            onClick={() => downloadCsv("seodxb-contact-clicks", ["Date (Dubai)", "Type", "Link", "Page", "Channel", "First referrer", "Country", "Device"], shown.map((c) => [fmtDateTime(c.created_at), CLICK_LABEL[c.kind], c.target, c.page_url, c.channel, c.first_referrer, c.country, c.device]))}
          >
            Download CSV
          </button>
        </div>
      </div>

      <p className="text-sm text-[#727a8a]">
        Many people message or call without filling in a form. This screen counts those taps. No cookie and no IP address are stored. Counting started when this dashboard went live, and the last 90 days are kept on screen.
      </p>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {KINDS.map((k) => (
          <Kpi key={k} label={CLICK_LABEL[k]} value={inRange.filter((c) => c.kind === k).length} note={`Last ${range} days`} onClick={() => setKind(kind === k ? "" : k)} />
        ))}
      </div>

      <Card title={kind ? `${CLICK_LABEL[kind]} per day` : "Contact clicks per day"} hint={`Last ${range} days, Dubai time`}>
        <DayBars days={days} unit="clicks" />
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Pages that start conversations">
          <RankBars rows={tally(shown, (c) => pathOf(c.page_url) || "(unknown)")} empty="No clicks in this period." />
        </Card>
        <Card title="Where those visitors came from">
          <RankBars rows={tally(shown, (c) => c.channel || "Direct")} empty="No clicks in this period." />
        </Card>
      </div>

      <Card title="Every click" hint={`${shown.length} in this period, newest first`}>
        {shown.length === 0 ? (
          <Empty>No clicks in this period.</Empty>
        ) : (
          <div className="-mx-5 overflow-x-auto px-5">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-xs text-[#727a8a]"><th className="pb-2 font-medium">When</th><th className="pb-2 font-medium">Type</th><th className="pb-2 font-medium">Page</th><th className="pb-2 font-medium">Came from</th><th className="pb-2 font-medium">Device</th></tr>
              </thead>
              <tbody>
                {shown.slice(0, 300).map((c) => (
                  <tr key={c.id} className="border-t border-[#eef0f5]">
                    <td className="whitespace-nowrap py-2 pr-3 text-[#727a8a]">{fmtDateTime(c.created_at)}</td>
                    <td className="py-2 pr-3 font-medium text-[#14171f]">{CLICK_LABEL[c.kind].replace(/ clicks| taps/, "")}</td>
                    <td className="max-w-[260px] truncate py-2 pr-3 text-[#3b4150]">{pathOf(c.page_url) || "-"}</td>
                    <td className="py-2 pr-3 text-[#3b4150]">{c.channel || "Direct"}</td>
                    <td className="py-2 text-[#727a8a]">{[c.device, c.country].filter(Boolean).join(" · ") || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shown.length > 300 && <p className="mt-2 text-xs text-[#727a8a]">Showing the newest 300. Download the CSV for the full list.</p>}
          </div>
        )}
      </Card>
    </div>
  );
}
