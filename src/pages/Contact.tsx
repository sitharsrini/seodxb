import { useState, type FormEvent } from "react";
import { CONTACT, PAGES_UPDATED } from "../site";
import { PUBLISHED } from "../published";
import { SERVICES } from "../services";
import { delay } from "../motion";
import { Faq } from "../components/Faq";
import { CORE_FAQS } from "../core-faqs";
import { leadAttribution } from "../attribution";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function ContactForm({ source = "contact-page" }: { source?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, ...leadAttribution() }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="pop-in self-start rounded-3xl border border-line bg-white p-8 text-center shadow-2xl shadow-brand/10 sm:p-12" role="status">
        <svg className="check-draw mx-auto" width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
          <circle cx="36" cy="36" r="34" fill="var(--color-mint)" />
          <path d="M22 37l10 10 19-21" stroke="var(--color-mint-dark)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 className="mt-6 font-display text-2xl font-semibold">Thank you. We have your enquiry.</h2>
        <p className="mt-3 text-ink-soft">We will reply within one working day. For anything urgent, call or WhatsApp us.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-line bg-white/90 p-6 shadow-2xl shadow-brand/10 backdrop-blur sm:p-8"
      data-reveal="scale"
      style={delay(2)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name *
          <input name="name" required autoComplete="name" className="field mt-2" />
        </label>
        <label className="block text-sm font-medium">
          Work email *
          <input name="email" type="email" required autoComplete="email" className="field mt-2" />
        </label>
        <label className="block text-sm font-medium">
          Phone or WhatsApp *
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+971 50 123 4567" pattern="[+]?[0-9 ()\-]{7,20}" title="Enter your phone number with country code, for example +971 50 123 4567" className="field mt-2" />
        </label>
        <label className="block text-sm font-medium">
          Company website
          <input name="company_url" autoComplete="url" placeholder="example.com" className="field mt-2" />
        </label>
      </div>
      <label className="block text-sm font-medium">
        What do you need help with?
        <select name="service" className="field mt-2" defaultValue="">
          <option value="">Not sure yet</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Tell us about your goals *
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What you sell, who you sell to, and what you want marketing to achieve in the next 6 months."
          className="field mt-2"
        />
      </label>
      {status.kind === "error" && (
        <p className="text-sm text-red-700" role="alert">
          {status.message} Please try again, or email {CONTACT.email}.
        </p>
      )}
      <button type="submit" disabled={status.kind === "sending"} className="btn-primary w-full justify-center py-3 disabled:opacity-60 sm:w-auto">
        {status.kind === "sending" ? (
          <>
            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <>
    <section className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="blob -left-24 top-10 h-80 w-80 bg-brand/15" aria-hidden="true" />
      <div className="blob -right-20 bottom-0 h-80 w-80 bg-mint/70" style={{ animationDelay: "-7s" }} aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.3fr]" data-reveal-now>
        <div>
          <p className="eyebrow" data-reveal>Contact</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl" data-reveal style={delay(1)}>
            Book a <span className="text-gradient">free consultation</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft" data-reveal style={delay(2)}>
            Tell us a bit about your business. We reply within one working day to set up a 30-minute call. There is no
            obligation. You will leave the call with at least one thing you can act on right away.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            {[
              { label: "Email", body: <a href={`mailto:${CONTACT.email}`} className="text-ink-soft hover:text-brand">{CONTACT.email}</a> },
              {
                label: "Phone and WhatsApp",
                body: (
                  <>
                    <a href={CONTACT.phoneHref} className="text-ink-soft hover:text-brand">{CONTACT.phone}</a>
                    {" · "}
                    <a href={CONTACT.whatsapp} className="text-ink-soft underline hover:text-brand">WhatsApp</a>
                  </>
                ),
              },
              { label: "Location", body: <span className="text-ink-soft">{CONTACT.city}</span> },
            ].map((row, i) => (
              <div key={row.label} className="rounded-xl border border-line bg-white/80 px-4 py-3 backdrop-blur" data-reveal="left" style={delay(i + 3)}>
                <dt className="font-semibold">{row.label}</dt>
                <dd className="mt-1">{row.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="eyebrow" data-reveal>What happens next</p>
      <h2 className="mt-3 font-display text-3xl font-semibold" data-reveal style={delay(1)}>From first message to a clear plan</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "We reply within one working day",
            body: "We read your enquiry and get back to you to arrange a time for a call. If it is urgent, call or message us on WhatsApp.",
          },
          {
            title: "A free 30-minute consultation",
            body: "We talk through your market, your goals and your current marketing, by phone or video call. You leave with at least one thing you can act on, whether or not we work together.",
          },
          {
            title: "Your first 30 days, if we work together",
            body: "We audit your current marketing and tracking honestly. We show you which channels can pay back in your market. You get a 90-day plan with a budget, priorities, and clear targets.",
          },
        ].map((step, i) => (
          <li key={step.title} className="rounded-2xl border border-line bg-white p-6" data-reveal style={delay(i + 2)}>
            <span className="font-display text-3xl font-semibold text-brand">{i + 1}</span>
            <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 max-w-3xl leading-relaxed text-ink-soft" data-reveal>
        Not sure what to ask for? See our <a href="/services" className="font-medium text-brand underline underline-offset-4">marketing and SEO services</a>,
        find the guide for <a href="/industries" className="font-medium text-brand underline underline-offset-4">your industry</a>, or read the{" "}
        <a href="/blog" className="font-medium text-brand underline underline-offset-4">marketing guides on our blog</a> first. We work with businesses
        across Dubai, Abu Dhabi, Sharjah and the northern emirates, and with international companies entering the UAE.
      </p>
    </section>
    <Faq faqs={CORE_FAQS["/contact"]} reviewed={PAGES_UPDATED} published={PUBLISHED["/contact"]} />
    </>
  );
}
