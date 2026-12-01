// Small building blocks for the admin dashboard: icons, cards, status pill and two simple charts.
import type { ReactNode } from "react";
import { STATUS_LABEL, STATUS_STYLE, type Status } from "./api";

const ICONS: Record<string, ReactNode> = {
  home: (<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /></>),
  leads: (<><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" /><circle cx="17" cy="9" r="2.4" /><path d="M15.6 14.2c2.4.2 4.2 1.8 4.7 4.8" /></>),
  clicks: (<path d="M20 11.7A8.3 8.3 0 0 1 7.8 19L4 20l1.1-3.6A8.3 8.3 0 1 1 20 11.7z" />),
  pages: (<><rect x="3" y="4.5" width="18" height="13" rx="1.5" /><path d="M8 21h8M12 17.5V21" /></>),
  blog: (<><path d="M5 4h11l3 3v13H5z" /><path d="M8.5 10h7M8.5 14h7" /></>),
  analytics: (<path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />),
  settings: (<><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></>),
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  bell: (<><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></>),
  external: (<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />),
  logout: (<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
  back: (<path d="m15 6-6 6 6 6" />),
};

export function Icon({ name, className = "h-[18px] w-[18px]" }: { name: string; className?: string }) {
  return (
    <svg className={`flex-none ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export function Card({ title, hint, action, children, className = "" }: { title?: string; hint?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-[#e3e6ec] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,.06)] ${className}`}>
      {(title || action) && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            {title && <h2 className="text-[15px] font-semibold text-[#14171f]">{title}</h2>}
            {hint && <p className="mt-0.5 text-xs text-[#727a8a]">{hint}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ label, value, note, tone, onClick }: { label: string; value: ReactNode; note?: string; tone?: "up" | "down"; onClick?: () => void }) {
  const body = (
    <>
      <span className="text-xs text-[#727a8a]">{label}</span>
      <b className="mt-1 block text-[28px] font-semibold leading-none tracking-tight text-[#14171f]">{value}</b>
      {note && <small className={`mt-1.5 block text-xs ${tone === "up" ? "text-[#0f6b50]" : tone === "down" ? "text-[#a11b12]" : "text-[#727a8a]"}`}>{note}</small>}
    </>
  );
  const cls = "block rounded-xl border border-[#e3e6ec] bg-white p-4 text-left shadow-[0_1px_2px_rgba(16,24,40,.06)]";
  return onClick ? (
    <button type="button" onClick={onClick} className={`${cls} transition hover:border-brand`}>{body}</button>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function StatusPill({ status }: { status: Status }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[status] ?? STATUS_STYLE.new}`}>{STATUS_LABEL[status] ?? status}</span>;
}

export const Empty = ({ children }: { children: ReactNode }) => <p className="py-6 text-center text-sm text-[#727a8a]">{children}</p>;

export const btn = "inline-flex items-center justify-center gap-2 rounded-lg border border-[#d5d9e2] bg-white px-3.5 py-2 text-sm font-medium text-[#14171f] transition hover:border-brand disabled:opacity-50";
export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-50";
export const input = "w-full rounded-lg border border-[#d5d9e2] bg-white px-3 py-2 text-sm text-[#14171f] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

// Daily counts as thin bars on one axis. One series, so the card title names it and no legend is needed.
export function DayBars({ days, unit }: { days: { key: string; label: string; count: number }[]; unit: string }) {
  const peak = Math.max(1, ...days.map((d) => d.count));
  const total = days.reduce((a, d) => a + d.count, 0);
  return (
    <figure>
      <div className="flex h-40 items-end gap-[2px]" role="img" aria-label={`${total} ${unit} over ${days.length} days, highest day ${peak}`}>
        {days.map((d) => (
          <div key={d.key} className="group relative flex h-full flex-1 items-end">
            <div
              className={`w-full rounded-t-[4px] ${d.count ? "bg-brand" : "bg-[#e9ecf2]"} transition group-hover:bg-brand-dark`}
              style={{ height: d.count ? `${Math.max(6, (d.count / peak) * 100)}%` : "2px" }}
            />
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-[#14171f] px-2 py-1 text-[11px] text-white group-hover:block">
              {d.label}: {d.count}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex justify-between text-[11px] text-[#727a8a]">
        <span>{days[0]?.label}</span>
        <span>Highest day: {peak}</span>
        <span>{days[days.length - 1]?.label}</span>
      </figcaption>
    </figure>
  );
}

// Ranked horizontal bars with the value written beside each one.
export function RankBars({ rows, empty }: { rows: { label: string; count: number }[]; empty: string }) {
  if (!rows.length) return <Empty>{empty}</Empty>;
  const peak = Math.max(1, ...rows.map((r) => r.count));
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.label} title={`${r.label}: ${r.count}`}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 truncate text-[#3b4150]">{r.label}</span>
            <b className="font-semibold tabular-nums text-[#14171f]">{r.count}</b>
          </div>
          <div className="mt-1 h-2 rounded-full bg-[#eef0f5]">
            <div className="h-2 rounded-full bg-brand" style={{ width: `${Math.max(3, (r.count / peak) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
