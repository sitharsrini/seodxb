import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_AIMODEADS_SOURCES: Source[] = [
  { name: "About ads in AI-powered experiences in Google Search, Google Ads Help", url: "https://support.google.com/google-ads/answer/16297775" },
  { name: "Ads in AI Mode expand to new markets, Google Ads and Commerce Blog (28 October 2026)", url: "https://blog.google/products/ads-commerce/ads-in-ai-mode-global/" },
  { name: "AI features and your website, Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
  { name: "Advertisers in 10 more countries can't opt out of Google's AI Mode ads, PPC Land", url: "https://ppc.land/advertisers-in-10-more-countries-cant-opt-out-of-googles-ai-mode-ads/" },
  { name: "Google Expands AI Mode Ads to 10 More Countries: What Businesses Should Check, SEO Sherpa", url: "https://seosherpa.com/google-expands-ai-mode-ads-to-10-more-countries-what-businesses-should-check/" },
  { name: "Google AI Mode ads: Everything you need to know, Search Engine Land", url: "https://searchengineland.com/google-ai-mode-ads-everything-you-need-to-know-494628" },
];

const D = "2026-11-30";

export const GUIDE_AIMODEADS_POSTS: Post[] = [
  {
    slug: "google-ai-mode-ads-uae-advertisers",
    title: "Ads in Google AI Mode: What Is Live, What Is Not, and What UAE Advertisers Should Do",
    seoTitle: "Google AI Mode Ads: What UAE Advertisers Should Do Now",
    description:
      "Ads inside Google AI Mode are live in 11 countries, and the UAE is not on the list yet. See which campaigns are eligible and what to set up now.",
    category: "Performance Ads",
    date: D,
    updated: D,
    answer:
      "As of 30 November 2026, Google's help page does not list the UAE among the countries where ads can show inside AI Mode or inside AI Overviews, and those placements run in English only. In the UAE, your Search ads can still appear above or below an AI Overview. Where the format is live, existing Search, Shopping and Performance Max campaigns are eligible automatically, and Google says you cannot opt out separately from Search. UAE advertisers should fix conversion tracking, test broad match with care, and check any campaigns that target the live countries.",
    keywords: ["google ai mode ads uae", "ads in ai mode", "ads in ai overviews", "ai max for search campaigns", "google ads ai mode opt out", "performance max ai mode"],
    takeaways: [
      "Google's help page lists 11 countries for ads inside AI Mode, in English only. The UAE is not on that list as of 30 November 2026.",
      "Ads above or below AI Overviews are available in every market where AI Overviews run, so UAE Search campaigns already sit next to AI answers.",
      "Existing Search, Shopping and Performance Max campaigns are eligible automatically. There is no separate AI Mode campaign and no separate opt-out.",
      "Broad match, AI Max for Search, Shopping and Performance Max can match to the AI answer as well as the query. Exact and phrase match only match clear commercial searches.",
      "The useful preparation is the same everywhere: accurate conversion tracking, tidy negative keywords, and clear website content.",
    ],
    body: [
      {
        t: "p",
        text: "Google now shows ads inside its AI answers in a growing list of countries. On 28 October 2026 it announced ten more markets for ads in AI Mode, and trade press quickly pointed out that advertisers in those markets cannot switch the placement off. If you run Google Ads for a business in the UAE, two questions follow. Is this live here? And is there anything you should change in your account today? This guide answers both, using Google's own help page and announcement as the main sources.",
      },
      {
        t: "callout",
        title: "Checked on 30 November 2026",
        text: "The country list in this guide was read from Google's Ads Help page on 30 November 2026. Google says it continuously tests and expands ad serving, and that its list may not be exhaustive. Check the help page again before you make a budget decision based on it.",
      },
      { t: "h2", text: "The short version for the UAE", id: "uae-status" },
      {
        t: "p",
        text: "Google's help page separates two things. **Ads above or below AI Overviews** are available in all of the 200 plus countries and territories, and all languages, where AI Overviews are available. **Ads within AI Overviews and AI Mode** are a much shorter list: the United States, Australia, Canada, India, Indonesia (AI Overviews only), Kenya, Malaysia, New Zealand, Nigeria, Pakistan (text ads only), the Philippines and Singapore. The language is English.",
      },
      {
        t: "p",
        text: "The UAE is not on the second list, and Arabic is not a listed language. Google's announcement names Brazil, Mexico and the United Kingdom as planned for the fourth quarter of 2026. It does not name the UAE or any other Gulf market. So the honest position is simple: a UAE business cannot yet expect its ads to appear inside an AI Mode answer for a searcher in the UAE, but its Search ads can already appear directly above or below an AI Overview.",
      },
      { t: "h2", text: "Where ads appear in AI Overviews and AI Mode", id: "where-ads-appear" },
      {
        t: "p",
        text: "AI Overviews are the short AI summaries at the top of a normal results page. AI Mode is the longer, conversational experience where a person asks follow-up questions. According to Google, when a search or conversation has commercial relevance, ads can appear within or alongside the AI response, in sections labelled **Sponsored**. In the United States, Google has also launched what it calls multiturn ads, which can appear on follow-up questions in AI Mode and not only on the first one.",
      },
      {
        t: "p",
        text: "Google's announcement gives a reason for the push. It says queries in AI Mode are, on average, three times longer than traditional searches, based on its own US report from May 2026. It also says click-through rates are similar between sponsored and organic product list items in AI Mode, based on internal US data from 20 August to 3 September 2026. Both figures are Google's own, both are from the United States, and the second covers product listings. They should not be read as a forecast for a service business in Dubai.",
      },
      {
        t: "img",
        photo: { id: "photo-1675352161828-c07170f1b114", alt: "Smartphone showing the Google search page held in front of a Google logo", by: "Shutter Speed", user: "shutter_speed_" },
        caption: "Ads inside AI Mode answers are labelled Sponsored. In the UAE, ads can show above or below an AI Overview for now.",
      },
      { t: "h2", text: "Which campaigns are eligible", id: "eligible-campaigns" },
      {
        t: "p",
        text: "There is no new campaign type to build. Google states that advertisers do not need to create new campaigns or set separate budgets. Existing **Search, Shopping and Performance Max** campaigns are automatically eligible to serve within AI Overviews and AI Mode through the normal Google Ads auction.",
      },
      {
        t: "ul",
        items: [
          "**Ad formats:** text ads and Shopping ads. Google says it is also experimenting with other types, such as local inventory ads and vehicle ads.",
          "**Assets used:** headlines, descriptions, images, pricing and landing pages from your existing campaigns.",
          "**AI explainers:** in some placements Google's Gemini models write a short piece of text that explains how an ad, or a group of ads, relates to the question. Google says advertisers cannot write, edit, approve or opt out of these explainers, and that they can draw on public sources including your website.",
          "**Billing:** the same auction and the same cost-per-click or conversion-based bidding as standard Search ads. Google says there is no extra charge to take part.",
        ],
      },
      { t: "h2", text: "How ad matching works: direct and contextual", id: "ad-matching" },
      {
        t: "p",
        text: "This is the part that affects account setup most. Google describes two ways an ad can be matched. **Direct query matching** happens when the search itself shows clear commercial intent, as on a normal results page. **Contextual matching** happens when someone asks a longer, exploratory question and Google matches ads to both the question and the AI response.",
      },
      {
        t: "p",
        text: "Your targeting decides which of these you can take part in. Google says AI-powered targeting, meaning AI Max for Search campaigns, broad match on Search, Shopping campaigns and Performance Max, is eligible for both kinds of matching. Exact match and phrase match keywords are eligible only when the query shows direct commercial intent. They are not eligible for contextual matching on broader exploratory questions.",
      },
      {
        t: "p",
        text: "In plain terms, an account built only on exact and phrase match will still show for clear buying searches, but it will miss the long conversational questions that AI Mode invites. That is a real trade-off, not an instruction to switch everything to broad match. Broad match without good conversion data and a careful negative keyword list can spend money on searches you never wanted.",
      },
      { t: "h2", text: "The no opt-out point, explained", id: "no-opt-out" },
      {
        t: "p",
        text: "PPC Land reported the October expansion under the headline that advertisers in ten more countries cannot opt out. Google's own help page confirms the substance. Its answer to the question of whether you can target only AI Overviews or AI Mode, or opt out of them, is no. Google describes them as core experiences within Search, and says you cannot target ads only to them or opt out of them separately from Search.",
      },
      {
        t: "p",
        text: "You do keep the usual controls. Google says negative keywords and brand exclusions continue to work, and that existing guardrails such as asset pinning still apply. What you lose is a clean view of results. Performance in AI Overviews and AI Mode is included in your standard campaign reports and in the search terms report, but in aggregate. As far as Google's help page describes, there is no separate line that says how many clicks came from inside an AI answer.",
      },
      {
        t: "callout",
        title: "Do not switch everything to broad match overnight",
        text: "Google's best-practice advice favours broad match, AI Max and Performance Max, because they are eligible for contextual matching. That advice also serves Google. Test one campaign at a time, with Smart Bidding fed by real lead data, and compare cost per qualified lead before and after. Keep what works for your business.",
      },
      { t: "h2", text: "What is confirmed and what is not for the UAE", id: "confirmed-and-not" },
      {
        t: "ul",
        items: [
          "**Confirmed by Google:** ads above or below AI Overviews are available wherever AI Overviews are available, in all languages.",
          "**Confirmed by Google:** ads inside AI Mode are listed for 11 countries, in English. The UAE is not among them.",
          "**Confirmed by Google:** Brazil, Mexico and the United Kingdom are planned for the fourth quarter of 2026.",
          "**Not confirmed:** any date for the UAE, Saudi Arabia or another Gulf market. We found no Google statement on this.",
          "**Not confirmed:** when Arabic will be supported for ads inside AI answers.",
          "**Not known:** how these ads will perform for UAE service businesses. There is no local data yet, and SEODXB has not run campaigns in this placement.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1707157284454-553ef0a4ed0d", alt: "Printed performance charts, a notebook and a phone on an office desk", by: "Jakub Żerdzicki", user: "jakubzerdzicki" },
        caption: "AI Mode results are reported in aggregate, so your own lead tracking matters more than ever.",
      },
      { t: "h2", text: "What a UAE advertiser should do in Google Ads now", id: "what-to-do-now" },
      {
        t: "ol",
        items: [
          "**Check your location targeting.** Many UAE businesses advertise to people in India, Pakistan, the Philippines, Singapore or the United States, for example for property, education or medical travel. If your campaigns target any of the listed countries in English, your ads may already be eligible inside AI answers there.",
          "**Fix conversion tracking first.** Google's advice is to pair AI-powered targeting with Smart Bidding backed by accurate first-party conversion data, through the Google tag or offline conversion imports. For a UAE lead business that means calls, WhatsApp clicks and forms, and ideally which leads became customers. See our guide to [tracking WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae) or our [lead tracking and attribution](/services/lead-tracking-and-attribution) service.",
          "**Tidy your negative keywords and brand exclusions.** These are the controls Google says still apply. Review the search terms report every week while you test.",
          "**Test broad match or AI Max in one campaign.** Choose a campaign with steady conversion volume. Run it for a few weeks and judge it on cost per qualified lead, not on clicks.",
          "**Decide on text customisation and final URL expansion.** Google recommends turning these on in AI Max and Performance Max. They let Google rewrite ad text and choose the landing page. In regulated sectors such as healthcare and property, check what your approvals allow before you let ad text change automatically.",
          "**Make your website clear and current.** AI explainers can use information from your website. Prices, service areas, opening hours and licence details should be correct on the page. Strong [landing pages](/services/landing-page-design) help both the ad and the explainer.",
          "**Keep product feeds complete if you sell online.** For Shopping ads, Google asks for accurate prices, clear titles, good images, ratings, and shipping and return policies in Merchant Center.",
          "**Review the help page monthly.** When the UAE is added, eligible campaigns will join automatically. You want to know that before your reports change.",
        ],
      },
      {
        t: "p",
        text: "If you want help with any of these steps, our [Google Ads management](/services/google-ads-management) service covers account structure, tracking and testing. For budget planning, the published ranges in our guide to [Google Ads costs in Dubai](/blog/google-ads-cost-dubai) are a useful starting point.",
      },
      { t: "h2", text: "Paid and organic AI visibility are separate", id: "paid-and-organic" },
      {
        t: "p",
        text: "Google is clear on one point that business owners often ask about. Paid advertising does not influence the organic responses generated by its AI, and whether your site is cited organically does not affect your eligibility in the ad auction. Buying ads will not make an AI Overview recommend you, and being cited will not lower your click costs.",
      },
      {
        t: "p",
        text: "For the UAE this matters, because the organic side is the only way to appear inside an AI Mode answer today. That work is about clear, well-structured, trustworthy content and consistent business information across the web. Our guide on [how to get recommended by ChatGPT and Google AI Overviews](/blog/get-recommended-by-chatgpt-google-ai-overviews) explains the steps, and [generative engine optimization](/services/generative-engine-optimization) is the service that covers them.",
      },
      { t: "h2", text: "How this compares with ChatGPT ads", id: "compared-with-chatgpt-ads" },
      {
        t: "p",
        text: "It is easy to mix up the two. Google's AI Mode ads use your existing Google Ads campaigns and are not yet listed for the UAE. ChatGPT ads are a separate product bought through OpenAI, and reports say UAE advertisers can already buy them. The setup, the reporting and the audience are different. We cover that product in our [ChatGPT ads guide for the UAE](/blog/chatgpt-ads-uae-guide).",
      },
      { t: "h2", text: "A sensible plan for the next quarter", id: "next-quarter-plan" },
      {
        t: "p",
        text: "You do not need a new budget line for AI Mode ads in the UAE yet. What you need is an account that is ready when the format arrives: tracking you trust, a tested view on broad match, clean negatives, and a website that states the facts about your business plainly. Each of those improves your results on normal Search today, so none of the effort is wasted if the UAE launch takes longer than expected.",
      },
      {
        t: "p",
        text: "If you would like a second opinion on your account, [contact us](/contact) and tell us which countries you target and how you track leads. We will tell you which of the steps above apply to you.",
      },
    ],
    faqs: [
      {
        q: "Are ads in Google AI Mode available in the UAE?",
        a: "Not according to Google's Ads Help page as read on 30 November 2026. It lists the United States, Australia, Canada, India, Kenya, Malaysia, New Zealand, Nigeria, Pakistan, the Philippines and Singapore for AI Mode, in English. Google says the list may not be exhaustive, so check it again before acting.",
      },
      {
        q: "Can my Google Ads appear next to AI Overviews in the UAE today?",
        a: "Yes. Google says ads above or below AI Overviews are available in all countries and languages where AI Overviews are available. These are your normal Search ads in their usual positions. Ads inside the AI Overview itself are limited to the shorter country list.",
      },
      {
        q: "Can I opt out of showing ads in AI Mode?",
        a: "No, not separately. Google's help page says you cannot target ads only to AI Overviews or AI Mode, or opt out of them separately from Search. You can still use negative keywords, brand exclusions and asset pinning to control when and how your ads serve.",
      },
      {
        q: "Do I need a new campaign or budget for AI Mode ads?",
        a: "No. Google says existing Search, Shopping and Performance Max campaigns are automatically eligible, with no new campaign and no separate budget. Billing uses the same auction and bidding models as standard Search ads, and Google says there is no extra charge.",
      },
      {
        q: "Does buying Google Ads help my business get cited in AI answers?",
        a: "No. Google states that paid advertising does not influence the organic responses its AI generates, and that organic citations do not affect ad auction eligibility. Paid visibility and organic AI visibility are separate, and each needs its own work.",
      },
    ],
  },
];
