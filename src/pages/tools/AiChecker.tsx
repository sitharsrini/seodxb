import { useEffect, useState, type FormEvent } from "react";
import { CtaBand, PageHero } from "../../components/Layout";
import { Faq } from "../../components/Faq";
import { CORE_FAQS } from "../../core-faqs";
import { PAGES_UPDATED } from "../../site";
import { PUBLISHED } from "../../published";
import { delay } from "../../motion";
import { CopyButton, OtherTools, Steps } from "./ToolParts";

const PATH = "/ai-search-readiness-checker";

interface Check {
  id: string;
  label: string;
  points: number;
  pass: boolean;
  detail: string;
  fix: string;
}
interface Result {
  url: string;
  host: string;
  score: number;
  checks: Check[];
}

const STEPS = [
  { title: "Can assistants reach the page?", body: "The checker reads your robots.txt and looks for rules that block GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot or Google-Extended." },
  { title: "Can they read it without JavaScript?", body: "Many AI crawlers do not run scripts. The checker counts the words that are in the HTML before any script runs." },
  { title: "Can they understand it?", body: "It looks for structured data: what the page is, who the business is, and whether questions and answers are marked up." },
  { title: "Can they trust it?", body: "It looks for an author, a published or updated date, a clear title and description, and headings written as real questions." },
];

const verdict = (s: number) => (s >= 85 ? "Ready. Keep it that way." : s >= 60 ? "A good base with gaps to close." : "AI assistants will struggle with this page.");

export default function AiChecker() {
  const [site, setSite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function run(target: string) {
    const t = target.trim();
    if (!t) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ai-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: t }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "The check failed. Try again in a moment.");
      setResult(j as Result);
      history.replaceState(null, "", `${PATH}?site=${encodeURIComponent(t)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The check failed. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  // A shared link such as ?site=example.ae runs the check straight away.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("site");
    if (s) {
      setSite(s.slice(0, 300));
      run(s);
    }
  }, []);

  const failed = result?.checks.filter((c) => !c.pass) ?? [];
  const summary = () =>
    result
      ? `AI search readiness for ${result.host}: ${result.score}/100\n` +
        result.checks.map((c) => `${c.pass ? "PASS" : "FIX "} ${c.label}${c.pass ? "" : `: ${c.fix}`}`).join("\n") +
        `\nChecked with ${window.location.origin}${PATH}`
      : "";

  return (
    <>
      <PageHero lead="Free AI search readiness checker" title={<>Can ChatGPT, Claude and Perplexity <span className="text-gradient">read your website?</span></>} art="planet">
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft" data-reveal style={delay(2)}>
          Enter a page address. In a few seconds you get a score out of 100 and a list of what to fix so AI assistants and
          Google AI results can read, understand and cite the page. No sign-up, and nothing is stored.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="check-title">
        <h2 id="check-title" className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>Check a page</h2>
        <form
          className="mt-8 flex flex-col gap-3 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-end sm:p-8"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            run(site);
          }}
          data-reveal
        >
          <label className="block flex-1 text-sm font-medium">
            Website or page address
            <input type="text" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="yourcompany.ae" className="field mt-2" value={site} onChange={(e) => setSite(e.target.value)} />
          </label>
          <button type="submit" className="btn-primary justify-center py-3 disabled:opacity-60" disabled={busy || !site.trim()}>
            {busy ? "Checking..." : "Check readiness"}
          </button>
        </form>
        {error && <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-800" role="alert">{error}</p>}

        <div aria-live="polite">
          {result && (
            <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
              <div className="relative self-start overflow-hidden rounded-3xl bg-brand p-6 text-white sm:p-8">
                <div className="dots-light absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="relative">
                  <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white/80">AI search readiness</h3>
                  <p className="mt-4 text-[clamp(56px,8vw,84px)] font-medium leading-none tracking-[-0.04em]">
                    {result.score}<span className="text-3xl text-white/70">/100</span>
                  </p>
                  <p className="mt-3 text-lg">{verdict(result.score)}</p>
                  <p className="mt-2 break-all text-sm text-white/80">{result.url}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/80">
                    {failed.length === 0 ? "Every check passed." : `${failed.length} of ${result.checks.length} checks need work.`} A high score means the page can be read and
                    understood. It does not promise that an assistant will cite it, because that also depends on how well known and trusted your business is.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <CopyButton className="btn-accent" label="Copy results" text={summary} />
                    <CopyButton className="btn-ghost-light" label="Copy link" text={() => window.location.href} />
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {result.checks.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-line bg-white p-5">
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 flex-none rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.pass ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>{c.pass ? "Pass" : "Fix"}</span>
                      <div className="min-w-0">
                        <h3 className="font-medium text-ink">{c.label} <span className="text-sm font-normal text-ink-soft">({c.pass ? c.points : 0}/{c.points})</span></h3>
                        <p className="mt-1 text-[15px] text-ink-soft [overflow-wrap:anywhere]">{c.detail}</p>
                        {!c.pass && <p className="mt-2 text-[15px] text-ink"><strong>What to do:</strong> {c.fix}</p>}
                      </div>
                    </div>
                  </li>
                ))}
                <li className="rounded-2xl border border-brand/30 bg-sand p-6">
                  <h3 className="text-lg font-medium text-ink">Want this checked across your whole site?</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    This tool checks one page. Our free marketing audit looks at your key pages, your Google Business Profile and how your business appears in AI answers, then tells you what to fix first.
                  </p>
                  <a href="/free-marketing-audit" className="btn-primary mt-4">Request a free audit</a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      <Steps eyebrow="The method" title="What the checker looks at" steps={STEPS} />

      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>What the score does and does not tell you</h2>
        <p className="mt-5 leading-relaxed text-ink-soft" data-reveal>
          The score covers the technical side of AI search: access, readable text, structured data and trust signals on the page. These are the parts you control
          directly, and they are covered in our guide on{" "}
          <a href="/blog/get-recommended-by-chatgpt-google-ai-overviews" className="font-medium text-brand underline underline-offset-4">how to get recommended by ChatGPT and Google AI Overviews</a>.
        </p>
        <p className="mt-4 leading-relaxed text-ink-soft" data-reveal>
          It does not measure reputation. Assistants also look at what other websites say about you, such as directories, reviews and press. That work sits under{" "}
          <a href="/services/generative-engine-optimization" className="font-medium text-brand underline underline-offset-4">generative engine optimization</a> and{" "}
          <a href="/services/answer-engine-optimization" className="font-medium text-brand underline underline-offset-4">answer engine optimization</a>.
        </p>
      </section>

      <OtherTools current={PATH} />
      <Faq faqs={CORE_FAQS[PATH]} reviewed={PAGES_UPDATED} published={PUBLISHED[PATH]} />
      <CtaBand />
    </>
  );
}
