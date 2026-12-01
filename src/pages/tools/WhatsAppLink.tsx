import { useEffect, useRef, useState } from "react";
import { CtaBand, PageHero } from "../../components/Layout";
import { Faq } from "../../components/Faq";
import { CORE_FAQS } from "../../core-faqs";
import { PAGES_UPDATED } from "../../site";
import { PUBLISHED } from "../../published";
import { delay } from "../../motion";
import { CopyButton, OtherTools, Steps } from "./ToolParts";
import { useShareState } from "./shared";

const PATH = "/whatsapp-link-generator";

const STEPS = [
  { title: "Enter the number", body: "Use the full international number, for example 971 for the UAE followed by the mobile number without the first zero." },
  { title: "Write the first message", body: "A pre-filled message saves the customer typing and tells you what they want before you reply." },
  { title: "Add a source label", body: "A short label such as Menu QR or Instagram bio is added to the message, so you can see which link each chat came from." },
  { title: "Copy the link or download the QR", body: "Use the link in ads, bios, emails and buttons. Print the QR code on menus, flyers, packaging and shop windows." },
];

interface QrApi {
  (type: number, level: string): { addData(s: string): void; make(): void; getModuleCount(): number; isDark(r: number, c: number): boolean };
}

// The QR library (MIT, by Kazuhiko Arase) is loaded only when this page needs it.
let qrLoading: Promise<QrApi> | null = null;
const loadQr = () =>
  (qrLoading ??= new Promise<QrApi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/vendor/qrcode.js";
    s.onload = () => resolve((window as unknown as { qrcode: QrApi }).qrcode);
    s.onerror = () => reject(new Error("QR library failed to load"));
    document.head.appendChild(s);
  }));

export default function WhatsAppLink() {
  const { v, set, link: shareLink } = useShareState({ phone: "", text: "Hello, I would like to know more about your services.", label: "" });
  const canvas = useRef<HTMLCanvasElement>(null);
  const [qrReady, setQrReady] = useState(false);

  const phone = v.phone.replace(/\D/g, "").replace(/^00/, "");
  const valid = phone.length >= 8 && phone.length <= 15;
  const message = [v.text.trim(), v.label.trim() ? `(Ref: ${v.label.trim()})` : ""].filter(Boolean).join(" ");
  const link = valid ? `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}` : "";

  useEffect(() => {
    setQrReady(false);
    if (!link || !canvas.current) return;
    let live = true;
    loadQr()
      .then((qrcode) => {
        if (!live || !canvas.current) return;
        const qr = qrcode(0, "M");
        qr.addData(link);
        qr.make();
        const n = qr.getModuleCount();
        const quiet = 4;
        const scale = Math.max(4, Math.floor(880 / (n + quiet * 2)));
        const size = (n + quiet * 2) * scale;
        const c = canvas.current;
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = "#000000";
        for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (qr.isDark(r, col)) ctx.fillRect((col + quiet) * scale, (r + quiet) * scale, scale, scale);
        setQrReady(true);
      })
      .catch(() => setQrReady(false));
    return () => {
      live = false;
    };
  }, [link]);

  function download() {
    const c = canvas.current;
    if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `whatsapp-qr-${phone}${v.label.trim() ? `-${v.label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : ""}.png`;
    a.click();
  }

  return (
    <>
      <PageHero lead="Free WhatsApp link and QR code generator" title={<>Create a WhatsApp link and QR code <span className="text-gradient">you can track</span></>} art="capsules">
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft" data-reveal style={delay(2)}>
          Make a click-to-chat link with a pre-filled message and a source label, then download the QR code. Everything runs in
          your browser. Your number and message are not sent to us or stored.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="gen-title">
        <h2 id="gen-title" className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>Your link</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <form className="space-y-5 rounded-3xl border border-line bg-white p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} data-reveal>
            <label className="block text-sm font-medium">
              WhatsApp number with country code
              <input type="tel" inputMode="tel" autoComplete="tel" placeholder="971 50 123 4567" className="field mt-2" value={v.phone} onChange={(e) => set("phone", e.target.value)} />
              <span className="mt-1.5 block text-xs font-normal text-ink-soft">Start with the country code and leave out the first zero of the mobile number. UAE numbers start with 971.</span>
            </label>
            <label className="block text-sm font-medium">
              Pre-filled message
              <textarea rows={3} maxLength={400} className="field mt-2" value={v.text} onChange={(e) => set("text", e.target.value)} />
              <span className="mt-1.5 block text-xs font-normal text-ink-soft">The customer sees this text ready to send and can change it.</span>
            </label>
            <label className="block text-sm font-medium">
              Source label (optional)
              <input type="text" maxLength={40} placeholder="Menu QR, Instagram bio, Google Ads" className="field mt-2" value={v.label} onChange={(e) => set("label", e.target.value)} />
              <span className="mt-1.5 block text-xs font-normal text-ink-soft">Added to the end of the message as (Ref: label). Make one link per place you use it.</span>
            </label>
          </form>

          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8" aria-live="polite" data-reveal="scale" style={delay(1)}>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-brand">Your result</h3>
            {valid ? (
              <>
                <p className="mt-4 break-all rounded-2xl bg-sand px-4 py-3 font-mono text-sm text-ink">{link}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <CopyButton className="btn-primary" label="Copy link" text={() => link} />
                  <a href={link} target="_blank" rel="noopener" className="btn-outline">Test the link</a>
                </div>
                <div className="mt-6 flex flex-wrap items-end gap-5">
                  <canvas ref={canvas} className="h-44 w-44 rounded-xl border border-line" role="img" aria-label="QR code that opens the WhatsApp chat" />
                  <div className="space-y-3">
                    <button type="button" className="btn-outline" onClick={download} disabled={!qrReady}>Download QR code (PNG)</button>
                    <p className="max-w-[16rem] text-xs text-ink-soft">Print it at 3 cm wide or larger, and test it with a phone before you print a batch.</p>
                  </div>
                </div>
                <p className="mt-6 text-sm text-ink-soft">
                  Message the customer will send: <span className="text-ink">{message || "(no message)"}</span>
                </p>
                <CopyButton className="mt-4 text-sm font-medium text-brand underline underline-offset-4" label="Copy a link to this set-up" text={shareLink} />
              </>
            ) : (
              <p className="mt-5 text-lg text-ink-soft">Enter a WhatsApp number with its country code, 8 to 15 digits in total.</p>
            )}
          </div>
        </div>
      </section>

      <Steps eyebrow="How to use it" title="A link for every place a customer finds you" steps={STEPS} />

      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>Why the source label matters</h2>
        <p className="mt-5 leading-relaxed text-ink-soft" data-reveal>
          WhatsApp does not tell you where a chat started. If the same link sits on your website, your menu and your ads, every enquiry looks the same. A label in the first
          message fixes that without any software. For a full method, read our guide on{" "}
          <a href="/blog/track-whatsapp-call-form-leads-uae" className="font-medium text-brand underline underline-offset-4">tracking WhatsApp, call and form leads</a>, or see our{" "}
          <a href="/services/lead-tracking-and-attribution" className="font-medium text-brand underline underline-offset-4">lead tracking service</a>.
        </p>
        <p className="mt-4 leading-relaxed text-ink-soft" data-reveal>
          Before you send offers to the people who message you, read{" "}
          <a href="/blog/whatsapp-marketing-rules-uae" className="font-medium text-brand underline underline-offset-4">what a UAE business may and may not do with WhatsApp marketing</a>.
        </p>
      </section>

      <OtherTools current={PATH} />
      <Faq faqs={CORE_FAQS[PATH]} reviewed={PAGES_UPDATED} published={PUBLISHED[PATH]} />
      <CtaBand />
    </>
  );
}
