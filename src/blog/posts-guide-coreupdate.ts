import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_COREUPDATE_SOURCES: Source[] = [
  { name: "Google Search Status Dashboard: ranking updates and their durations", url: "https://status.search.google.com/summary" },
  { name: "Google Search's core updates and your website, Google Search Central", url: "https://developers.google.com/search/docs/appearance/core-updates" },
  { name: "Debugging drops in Google Search traffic, Google Search Central", url: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" },
  { name: "Creating helpful, reliable, people-first content, Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  { name: "Google Confirms November 2026 Core Update Is Complete, Search Engine Journal", url: "https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/" },
  { name: "Google November 2026 core update rollout is now complete, Search Engine Land", url: "https://searchengineland.com/google-november-2026-core-update-rollout-is-now-complete-502268" },
  { name: "Google makes Gemini 4 Hydrogen the default model in AI Mode, Search Engine Journal", url: "https://www.searchenginejournal.com/google-gemini-4-hydrogen-default-ai-mode/597096/" },
];

const D = "2026-11-30";

export const GUIDE_COREUPDATE_POSTS: Post[] = [
  {
    slug: "google-november-2026-core-update-uae-businesses",
    title: "Google's November 2026 Core Update Is Finished: What UAE Businesses Should Check",
    seoTitle: "Google November 2026 Core Update: What to Check in UAE",
    description:
      "Google's November 2026 core update ran from 10 to 24 November. Here is how a UAE business should check Search Console, and what not to panic about.",
    category: "SEO & AI Search",
    date: D,
    updated: D,
    answer:
      "Google's Search Status Dashboard shows the November 2026 core update started on 10 November 2026 and ran for 13 days and 20 hours, so it finished on 24 November. Google advises waiting a full week after an update ends before judging the effect. From 1 December, compare the week after the update with a week before 10 November in Search Console, look at your top pages and queries, and only act on large, sustained drops. Small position changes need no action.",
    keywords: ["google november 2026 core update", "google core update uae", "core update search console check", "google core update traffic drop", "december 2026 core update"],
    takeaways: [
      "Google's own dashboard lists the November 2026 core update as starting on 10 November and lasting 13 days and 20 hours.",
      "Google says to wait a full week after the update ends, so the first fair comparison starts on 1 December.",
      "Compare the week after the update with a week before 10 November, and check pages, queries and countries separately.",
      "A small position change needs no action. A large, sustained drop needs a calm review of the pages that lost the most.",
      "The dashboard already lists a December 2026 core update, so avoid rushed fixes and keep notes on what you change.",
    ],
    body: [
      {
        t: "p",
        text: "Google has finished its November 2026 core update. If your enquiries from Google went up or down in the last three weeks, this is the likely reason people will give you. Before you change anything on your website, it helps to know what Google has confirmed, when you can fairly measure the effect, and which movements are normal.",
      },
      {
        t: "callout",
        title: "What is confirmed and what is reported",
        text: "The start date and duration come from Google's own Search Status Dashboard, read on 30 November 2026. The AI Mode model change comes from a Search Engine Journal report. Google has not published a list of sites or industries that gained or lost.",
      },
      { t: "h2", text: "What Google has confirmed about the update", id: "what-is-confirmed" },
      {
        t: "p",
        text: "Google's Search Status Dashboard lists the **November 2026 core update** with a start date of 10 November 2026 and a duration of 13 days and 20 hours. That puts the end of the rollout on 24 November. Search Engine Journal and Search Engine Land both reported the completion that day.",
      },
      {
        t: "p",
        text: "A core update is a broad change to how Google ranks pages. Google's documentation says these updates do not target specific sites or individual pages. Google also says most sites do not need to worry and may not even notice one has happened. A page that moves down has not necessarily done anything wrong. Other pages may simply be judged more helpful for that search.",
      },
      { t: "h2", text: "The AI Mode change in the same fortnight", id: "ai-mode-model-change" },
      {
        t: "p",
        text: "Search Engine Journal reported that on 12 November Google made a model called Gemini 4 Hydrogen the default for answers in AI Mode. We could not find a matching announcement on Google's own blog, so treat this as reported, not confirmed.",
      },
      {
        t: "p",
        text: "If you track how often your brand is cited in AI Overviews or AI Mode, your November data covers both a ranking update and a reported model change, so a rise or fall cannot be pinned on one cause. Keep two questions separate: how your pages rank, and how often AI answers mention you. Our guide on [how to get recommended by ChatGPT and Google AI Overviews](/blog/get-recommended-by-chatgpt-google-ai-overviews) explains the second one.",
      },
      {
        t: "img",
        photo: { id: "photo-1460925895917-afdab827c52f", alt: "Laptop on a desk showing a website analytics dashboard with traffic charts", by: "Carlos Muza", user: "kmuza" },
        caption: "Judge the update on a full week of data after it ended, not on a single day.",
      },
      { t: "h2", text: "How to check your site in Search Console", id: "search-console-check" },
      {
        t: "p",
        text: "Google's guidance is to wait at least a full week after the update finishes, then compare that week with a week before it started. Here, 25 November to 1 December is the first full week after completion.",
      },
      {
        t: "ol",
        items: [
          "In the **Performance** report, compare 25 November to 1 December against 3 November to 9 November. Both ranges start on the same weekday.",
          "Look at clicks, impressions and average position together. A fall in clicks with steady position usually points to demand or page layout, not to ranking.",
          "In the **Pages** tab, sort by click difference and note the five pages that lost the most and the five that gained the most.",
          "Do the same in the **Queries** tab, and separate brand searches from non-brand searches.",
          "Filter by **Country** for the United Arab Emirates, and check any other market you sell to on its own.",
        ],
      },
      {
        t: "p",
        text: "If Search Console is not set up, or the data is hard to read, that is a job for [marketing analytics and reporting](/services/marketing-analytics-and-reporting).",
      },
      { t: "h2", text: "What not to panic about", id: "what-not-to-panic-about" },
      {
        t: "ul",
        items: [
          "**Small position changes.** Google's own example is a move from position 2 to position 4. Its advice is to avoid changing content that already performs well.",
          "**Seasonal demand.** The comparison weeks sit next to late November sales and the UAE National Day holiday at the start of December. Check last year's figures for the same weeks before you blame the update.",
          "**Lists of winners and losers.** These come from third-party tools and mostly from other countries.",
          "**Fewer clicks with the same impressions.** This can come from AI Overviews answering the question on the results page. It is not a ranking penalty.",
        ],
      },
      {
        t: "callout",
        title: "Do not make quick fixes",
        text: "Google warns against quick-fix changes, such as removing a page element because someone said it was bad for SEO. It also says deleting content is a last resort.",
      },
      { t: "h2", text: "What to do if you see a large, sustained drop", id: "large-sustained-drop" },
      {
        t: "p",
        text: "Google describes a large drop with the example of a page moving from position 4 to position 29. If you see movement of that size across many pages for the full comparison week, do a deeper review, starting with the pages that lost the most clicks.",
      },
      {
        t: "p",
        text: "For each of those pages, search for its main query and read the pages that now rank above it. Do they answer the question faster? Do they show who wrote the page? Do they give prices, steps, locations or examples that yours leaves out? Google's self-assessment questions for helpful, reliable, people-first content are a good checklist for this.",
      },
      {
        t: "p",
        text: "Also rule out technical causes. A site migration, changed URLs or blocked pages in the same weeks can look like an update effect. A [technical SEO](/services/technical-seo-services) check of indexing and crawl reports will separate the two.",
      },
      {
        t: "img",
        photo: { id: "photo-1486312338219-ce68d2c6f44d", alt: "Hands typing on a laptop keyboard while reviewing website pages at a desk", by: "Glenn Carstens-Peters", user: "glenncarstenspeters" },
        caption: "Review the pages that lost the most clicks first, and compare them with the pages that now rank above them.",
      },
      {
        t: "p",
        text: "Be realistic about timing. Google says some improvements show within days, but it can take several months for its systems to confirm that a site is producing helpful content. Nobody outside Google can promise a date.",
      },
      { t: "h2", text: "A short checklist for this week", id: "checklist-this-week" },
      {
        t: "ul",
        items: [
          "Wait until 1 December has passed, then run the Search Console comparison described above.",
          "Check enquiries as well as traffic. If you cannot see them, read our guide on [tracking WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae).",
          "Compare with the same weeks last year to allow for seasonal demand.",
          "If the drop is small, change nothing and check again in two weeks.",
          "If the drop is large and sustained, review the affected pages against the pages that outrank them.",
          "Keep a dated log of every change you make, so you can tell later what helped.",
        ],
      },
      { t: "h2", text: "What comes next: the December update", id: "december-update" },
      {
        t: "p",
        text: "The Search Status Dashboard already carries an entry called **December 2026 core update**, dated 24 November and marked as information. Trade press reports describe it as an advance notice with no exact release date. Rankings may move again within weeks, which is one more reason to avoid rushed changes now.",
      },
      {
        t: "p",
        text: "If you want a second pair of eyes on your data, our [SEO, AEO and GEO service](/services/seo-aeo-geo) covers this kind of review. You can also [contact us](/contact) with the pages and dates you are worried about.",
      },
    ],
    faqs: [
      {
        q: "When did the Google November 2026 core update start and finish?",
        a: "Google's Search Status Dashboard shows that it started on 10 November 2026 and lasted 13 days and 20 hours, which means the rollout finished on 24 November 2026.",
      },
      {
        q: "When should I check Search Console after a core update?",
        a: "Google recommends waiting at least a full week after the update completes. For this update the first full week is 25 November to 1 December. Compare that week with a week before 10 November, such as 3 to 9 November.",
      },
      {
        q: "My rankings dropped a few positions. Should I rewrite my pages?",
        a: "Usually not. Google's guidance says a small drop, such as position 2 to position 4, needs no drastic action, and it advises against changing content that already performs well.",
      },
      {
        q: "Is a core update a penalty against my website?",
        a: "No. Google says core updates are broad changes that do not target specific sites or pages. A page that moves down may still be good. A manual action is a different thing and has its own report in Search Console.",
      },
      {
        q: "Will there be another Google core update soon?",
        a: "Google's dashboard already lists a December 2026 core update as an information notice dated 24 November, and reports say no exact date has been given. Expect rankings to move again.",
      },
    ],
  },
];
