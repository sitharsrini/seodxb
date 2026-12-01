import { CtaBand, PageHero } from "../../components/Layout";
import { Faq } from "../../components/Faq";
import { CORE_FAQS } from "../../core-faqs";
import { PAGES_UPDATED } from "../../site";
import { PUBLISHED } from "../../published";
import { delay } from "../../motion";
import { CopyButton, OtherTools, Steps } from "./ToolParts";
import { useShareState } from "./shared";

const PATH = "/google-ads-cost-calculator";
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const FIELDS = [
  { key: "budget", label: "Monthly ad spend (AED)", hint: "What you pay Google for clicks, not including any management fee." },
  { key: "cpc", label: "Average cost per click (AED)", hint: "Use your own account data, or Google Keyword Planner estimates for your keywords." },
  { key: "conv", label: "Clicks that become enquiries (%)", hint: "Calls, forms and WhatsApp chats divided by clicks. If you do not know it, treat your number as a guess to test." },
  { key: "close", label: "Enquiries that become customers (%)", hint: "Your close rate on qualified enquiries." },
  { key: "value", label: "Average value of a new customer (AED)", hint: "Revenue from one new customer. Be conservative." },
  { key: "fee", label: "Monthly management fee (AED, optional)", hint: "Agency or freelancer fee, if someone runs the account for you." },
] as const;
type Key = (typeof FIELDS)[number]["key"];

const STEPS = [
  { title: "Budget to clicks", body: "Divide the monthly ad spend by the average cost per click to see how many visits the budget buys." },
  { title: "Clicks to enquiries", body: "Multiply clicks by the share of visitors who call, message or fill in a form. This is where the landing page earns its keep." },
  { title: "Enquiries to customers", body: "Multiply enquiries by your close rate to see how many new customers the month should bring." },
  { title: "Customers to return", body: "Multiply customers by their average value, then compare that revenue with everything you spent, including the fee." },
];

export default function AdsCalculator() {
  // Illustrative starting numbers, not benchmarks.
  const { v, set, link } = useShareState<Key>({ budget: "10000", cpc: "8", conv: "5", close: "20", value: "6000", fee: "0" });
  const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, Number(x) || 0])) as Record<Key, number>;
  const valid = n.budget > 0 && n.cpc > 0 && n.conv > 0 && n.conv <= 100 && n.close > 0 && n.close <= 100 && n.value > 0 && n.fee >= 0;
  const clicks = valid ? n.budget / n.cpc : 0;
  const leads = clicks * (n.conv / 100);
  const customers = leads * (n.close / 100);
  const total = n.budget + n.fee;
  const cpl = leads > 0 ? total / leads : 0;
  const cpa = customers > 0 ? total / customers : 0;
  const revenue = customers * n.value;
  const roas = n.budget > 0 ? revenue / n.budget : 0;
  const breakEvenCpc = valid ? ((n.conv / 100) * (n.close / 100) * n.value * n.budget) / total : 0;

  return (
    <>
      <PageHero lead="Free Google Ads cost per lead calculator" title={<>See what a Google Ads budget should <span className="text-gradient">bring back</span></>} art="cube">
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft" data-reveal style={delay(2)}>
          Enter a monthly budget, a cost per click and your conversion rates. The calculator shows the clicks, enquiries, cost per
          lead, cost per customer and return on ad spend that follow from those numbers.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="calc-title">
        <h2 id="calc-title" className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>Your numbers</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <form className="space-y-5 rounded-3xl border border-line bg-white p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} data-reveal>
            {FIELDS.map((f) => (
              <label key={f.key} className="block text-sm font-medium">
                {f.label}
                <input type="number" inputMode="decimal" min="0" step="any" className="field mt-2" value={v[f.key]} onChange={(e) => set(f.key, e.target.value)} />
                <span className="mt-1.5 block text-xs font-normal text-ink-soft">{f.hint}</span>
              </label>
            ))}
          </form>

          <div className="relative self-start overflow-hidden rounded-3xl bg-brand p-6 text-white sm:p-8" aria-live="polite" data-reveal="scale" style={delay(1)}>
            <div className="dots-light absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="relative">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white/80">Your result</h3>
              {valid ? (
                <>
                  <p className="mt-5 text-[15px] text-white/80">Cost per enquiry</p>
                  <p className="text-[clamp(40px,6vw,64px)] font-medium leading-none tracking-[-0.04em]">AED {fmt(cpl)}</p>
                  <p className="mt-2 text-lg">About {fmt(leads)} enquiries from {fmt(clicks)} clicks a month</p>
                  <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-white/25 pt-6">
                    <div><dt className="text-sm text-white/75">New customers a month</dt><dd className="mt-1 text-3xl font-medium tracking-tight">{customers.toFixed(1)}</dd></div>
                    <div><dt className="text-sm text-white/75">Cost per new customer</dt><dd className="mt-1 text-3xl font-medium tracking-tight">AED {fmt(cpa)}</dd></div>
                    <div><dt className="text-sm text-white/75">Revenue from those customers</dt><dd className="mt-1 text-3xl font-medium tracking-tight">AED {fmt(revenue)}</dd></div>
                    <div><dt className="text-sm text-white/75">Return on ad spend</dt><dd className="mt-1 text-3xl font-medium tracking-tight">{roas.toFixed(1)}x</dd></div>
                  </dl>
                  <p className="mt-6 text-sm leading-relaxed text-white/85">
                    {revenue >= total
                      ? `Revenue covers the AED ${fmt(total)} you spend. You break even while the cost per click stays under about AED ${breakEvenCpc.toFixed(2)}.`
                      : `Revenue is below the AED ${fmt(total)} you spend. To break even at these rates, the cost per click would need to fall to about AED ${breakEvenCpc.toFixed(2)}, or your conversion rates would need to rise.`}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">This is arithmetic on your inputs, not a forecast. Revenue is not profit: take your own margin into account.</p>
                </>
              ) : (
                <p className="mt-5 text-lg">Enter numbers above zero. Both percentages must be between 0 and 100.</p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/contact" className="btn-accent">Talk through your numbers</a>
                <CopyButton className="btn-ghost-light" label="Copy link to these numbers" text={link} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Steps eyebrow="The method" title="How the calculator works" steps={STEPS} />

      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl" data-reveal>Where to find honest inputs</h2>
        <p className="mt-5 leading-relaxed text-ink-soft" data-reveal>
          The result is only as good as the numbers you enter. Click costs in the UAE vary widely by industry, so check them for your own keywords. Our guide{" "}
          <a href="/blog/google-ads-cost-dubai" className="font-medium text-brand underline underline-offset-4">How Much Do Google Ads Cost in Dubai?</a> explains how the auction sets the price and how to look it up in Keyword Planner.
        </p>
        <p className="mt-4 leading-relaxed text-ink-soft" data-reveal>
          Conversion rates should come from tracking, not from hope. If calls and WhatsApp chats are not counted yet, start with{" "}
          <a href="/services/lead-tracking-and-attribution" className="font-medium text-brand underline underline-offset-4">lead tracking</a>. If the account is live and the cost per enquiry is too high, see{" "}
          <a href="/services/google-ads-management" className="font-medium text-brand underline underline-offset-4">Google Ads management</a> and{" "}
          <a href="/services/landing-page-design" className="font-medium text-brand underline underline-offset-4">landing page design</a>.
        </p>
      </section>

      <OtherTools current={PATH} />
      <Faq faqs={CORE_FAQS[PATH]} reviewed={PAGES_UPDATED} published={PUBLISHED[PATH]} />
      <CtaBand />
    </>
  );
}
