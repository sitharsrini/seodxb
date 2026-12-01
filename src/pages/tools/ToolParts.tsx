// Page sections shared by the free tools: copy button, steps and links to the other tools.
import { useState } from "react";
import { delay } from "../../motion";
import { TOOLS, copyText } from "./shared";

export function CopyButton({ text, label, className = "btn-outline" }: { text: () => string; label: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        if (await copyText(text())) {
          setDone(true);
          window.setTimeout(() => setDone(false), 2000);
        }
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}

export function Steps({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: { title: string; body: string }[] }) {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h2 className="mt-5 font-display text-3xl font-semibold sm:text-4xl" data-reveal style={delay(1)}>{title}</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-white p-6" data-reveal style={delay(i + 1, 100)}>
              <span className="step-num">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-medium tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OtherTools({ current }: { current: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="other-tools">
      <h2 id="other-tools" className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>More free tools</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {TOOLS.filter((t) => t.href !== current).map((t, i) => (
          <li key={t.href} data-reveal style={delay(i, 100)}>
            <a href={t.href} className="block h-full rounded-2xl border border-line bg-white p-6 transition hover:border-brand">
              <h3 className="text-lg font-medium tracking-tight text-ink">{t.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.short}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
