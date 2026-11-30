import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_CHATGPTADS_SOURCES: Source[] = [
  { name: "A milestone in expanding access to AI (31 August 2026), OpenAI", url: "https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/" },
  { name: "Ads in ChatGPT: general FAQ, OpenAI Help Center", url: "https://help.openai.com/en/articles/20001047-ads-in-chatgpt" },
  { name: "Creating campaigns for ChatGPT Ads, OpenAI Help Center", url: "https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads" },
  { name: "Ad policies (updated 20 November 2026), OpenAI", url: "https://openai.com/policies/ad-policies/" },
  { name: "Building advertising for the way people use AI (5 October 2026), OpenAI", url: "https://openai.com/index/new-chatgpt-ads-format-and-measurement/" },
  { name: "UAE among 44 new markets for OpenAI's ChatGPT expansion (17 November 2026), Gulf Today", url: "https://www.gulftoday.ae/news/2026/11/17/uae-among-44-new-markets-for-openais-chatgpt-expansion" },
];

const D = "2026-11-30";

export const GUIDE_CHATGPTADS_POSTS: Post[] = [
  {
    slug: "chatgpt-ads-uae-guide",
    title: "ChatGPT Ads in the UAE: How They Work and Who Should Test Them First",
    seoTitle: "ChatGPT Ads in the UAE: How They Work, Who Should Test",
    description:
      "A plain guide to ChatGPT ads for UAE businesses: where the ads appear, who sees them, how buying works, the policy limits and how to plan a small first test.",
    category: "Performance Ads",
    date: D,
    updated: D,
    answer:
      "ChatGPT ads are paid placements that appear below a ChatGPT answer for people on the Free and Go plans. OpenAI says the ads are labelled, kept separate from the answer and do not change what ChatGPT says. OpenAI opened self-service buying to the Middle East on 31 August 2026, and Gulf Today reported on 17 November 2026 that UAE businesses can also buy through a local reseller. A UAE business with working conversion tracking and an allowed product category can run a small, time-limited test.",
    keywords: ["chatgpt ads uae", "chatgpt advertising dubai", "how to advertise on chatgpt", "openai ads manager", "chatgpt ads cost", "ai search advertising uae"],
    takeaways: [
      "ChatGPT ads appear below an answer for Free and Go users. OpenAI says paid plans such as Plus, Pro, Business and Enterprise do not show ads.",
      "OpenAI states that ads are labelled, run on separate systems from the chat model and do not influence answers. Advertisers do not see conversations.",
      "UAE businesses have two reported routes: OpenAI's own Ads Manager, and a local reseller that offers local invoicing and onboarding.",
      "You choose an objective of views, clicks or conversions. OpenAI's help page lists a minimum daily budget of AED 65 for accounts billed in dirhams.",
      "Healthcare, financial and legal services need pre-approval from OpenAI, and alcohol, tobacco, gambling and political ads are not allowed.",
    ],
    body: [
      {
        t: "p",
        text: "For most of 2026, a UAE business that wanted to appear in ChatGPT had one route: earn a mention in the answer itself. There is now a second route. OpenAI sells advertising inside ChatGPT, and that advertising has reached this region. This guide explains what the ads are, what OpenAI has published about how they work, and how a UAE business can decide whether to test them.",
      },
      {
        t: "callout",
        title: "What this guide is based on",
        text: "This is an explainer built from OpenAI's own announcements, help pages and ad policies, plus news reports, all read on the date shown above. It does not contain campaign results from SEODXB, and it gives no performance benchmarks. The product is new and changes often, so check the live OpenAI pages before you spend money.",
      },
      { t: "h2", text: "What ChatGPT ads are", id: "what-they-are" },
      {
        t: "p",
        text: "A ChatGPT ad is a paid placement shown to a person while they use ChatGPT. According to OpenAI's help centre, testing began in the United States on 9 February 2026. In May 2026 OpenAI introduced a self-service tool called Ads Manager, which it says opened the platform to small and medium-sized businesses. By 31 August 2026 OpenAI said ads were available in more than 40 countries.",
      },
      {
        t: "p",
        text: "The important difference from a search ad is the starting point. A search ad answers a short query. A ChatGPT ad is matched to a conversation, where a person may already have explained their budget, their location and what they are trying to decide.",
      },
      { t: "h2", text: "Can a UAE business buy ChatGPT ads today?", id: "uae-availability" },
      {
        t: "p",
        text: "Based on what has been published, yes, and there appear to be two routes.",
      },
      {
        t: "ul",
        items: [
          "**OpenAI Ads Manager.** OpenAI's announcement of 31 August 2026 said self-service access was launching across India, Europe, the Middle East and North Africa. Its help page on campaign budgets also lists a minimum daily budget in UAE dirhams, which suggests that accounts can be billed in AED.",
          "**A local reseller.** Gulf Today reported on 17 November 2026 that OpenAI had appointed Aleph as its exclusive reseller in 44 more markets, including the UAE, Saudi Arabia, Kuwait and Qatar. The report says UAE brands and agencies can contract locally, receive local invoices and get onboarding and first-line support from the reseller's team.",
        ],
      },
      {
        t: "p",
        text: "OpenAI's announcement names regions, not individual countries, so we cannot confirm from that page alone that every feature is live for every UAE account. Check OpenAI's current availability list in its help centre, or ask the reseller, before you plan a launch date.",
      },
      {
        t: "img",
        photo: { id: "photo-1697577418970-95d99b5a55cf", alt: "Close view of a computer chip marked AI on a green circuit board", by: "Igor Omilaev", user: "omilaev" },
        caption: "Ads in ChatGPT are matched to the conversation a person is having, not to a typed keyword.",
      },
      { t: "h2", text: "Where the ads appear and who sees them", id: "placement" },
      {
        t: "p",
        text: "OpenAI's help centre describes the placement in simple terms. A person may see one ad unit below a ChatGPT response, and that unit may contain one image or several. OpenAI is also testing a visual format with several images that appears while ChatGPT generates an image. OpenAI said on 5 October 2026 that this test would begin in the United States.",
      },
      {
        t: "p",
        text: "OpenAI says every ad is clearly labelled and shown separately from the answer or the image. A user can open a panel to see why a particular ad was shown, and can dismiss or report it.",
      },
      {
        t: "p",
        text: "Not everyone sees ads. The help centre sets out these limits:",
      },
      {
        t: "ul",
        items: [
          "Ads may appear for users on the Free and Go plans.",
          "Plus, Pro, Business, Enterprise and Edu accounts do not have ads.",
          "Ads are not shown to accounts that OpenAI identifies as belonging to people under 18.",
          "Temporary Chats do not show ads.",
          "Ads are not eligible to appear near sensitive topics, including personal health, mental health and politics.",
        ],
      },
      {
        t: "p",
        text: "For a UAE advertiser, the first point matters most. Your audience on this channel is people who use ChatGPT without a higher paid plan. If your buyers are mostly senior staff whose companies pay for ChatGPT Business or Enterprise, they will not see your ad while they work in those accounts.",
      },
      { t: "h2", text: "How ads are chosen, and what OpenAI says about privacy", id: "targeting-privacy" },
      {
        t: "p",
        text: "There is no keyword list of the kind you build in Google Ads. OpenAI says its system selects an ad based on expected relevance and outcomes. The signals it lists include the context and intent of the current conversation, the ad's landing page, title and copy, and the context hints and targeting selections that the advertiser provides. Where a user has ad personalisation switched on, select signals from their wider ChatGPT use may also be considered. When several ads are eligible, OpenAI says it weighs relevance together with advertiser bids. Advertisers can also set country targeting, optional platform targeting and custom audiences.",
      },
      {
        t: "p",
        text: "OpenAI makes three commitments that an advertiser should understand, because they limit what you will receive:",
      },
      {
        t: "ol",
        items: [
          "**Answer independence.** OpenAI states that ads do not influence ChatGPT's answers, that ads run on separate systems from the chat model, and that advertisers cannot shape, rank or alter responses. Buying ads will not make ChatGPT recommend you in the answer.",
          "**Conversation privacy.** OpenAI states that it does not share conversations with advertisers and does not sell user data to them. Advertisers receive aggregated performance information such as views and clicks.",
          "**User control.** Users can turn off ad personalisation, clear the data used for ads and dismiss ads.",
        ],
      },
      {
        t: "p",
        text: "OpenAI also says that an ad is a paid placement and does not mean OpenAI endorses the advertiser. Do not describe your business as recommended by ChatGPT because you ran an ad there.",
      },
      { t: "h2", text: "How buying works: objectives, bids and budgets", id: "buying" },
      {
        t: "p",
        text: "OpenAI's help page on campaigns describes a structure that will feel familiar to anyone who has used Google Ads or Meta Ads. A campaign holds ad groups and ads, and you set its objective, budget, dates and countries.",
      },
      {
        t: "p",
        text: "There are three objectives, and each one decides how you pay:",
      },
      {
        t: "ul",
        items: [
          "**Views (CPM).** You pay per 1,000 impressions served. OpenAI suggests this for visibility.",
          "**Clicks (CPC).** You pay per valid click. OpenAI suggests this for sending people to your website.",
          "**Conversions.** Delivery is optimised toward a conversion event that you choose. You are still billed per valid click or per 1,000 impressions. You do not pay per conversion.",
        ],
      },
      {
        t: "p",
        text: "For budgets, you choose either a total for the whole campaign or a daily budget. OpenAI explains that a daily budget is an average across a seven-day period. Spend on a single day can be up to twice the daily figure, but the week will not be more than seven times it. OpenAI recommends that new advertisers start with a daily budget.",
      },
      {
        t: "p",
        text: "OpenAI's help page lists a minimum daily budget for each billing currency. On the date of this guide, the figure for accounts billed in UAE dirhams was AED 65 a day, and the figure for US dollar accounts was USD 25 a day. These are minimum budgets, not prices. OpenAI does not publish a fixed cost per click, because the price depends on bids and competition.",
      },
      {
        t: "callout",
        title: "A limit that affects regional campaigns",
        text: "OpenAI's help page says some new self-service accounts can at first advertise only in their home country, which is the country linked to the ad account. If you plan to reach Saudi Arabia or other Gulf markets from a UAE account, confirm that your account is eligible before you build the campaign.",
      },
      { t: "h2", text: "What you may not advertise", id: "policy-limits" },
      {
        t: "p",
        text: "OpenAI's ad policies, updated on 20 November 2026, are narrower than those of the older ad platforms. The policy page says that during the initial rollout, ads are mainly limited to consumer categories such as lifestyle and household goods, local services, travel and experiences, and digital products or education.",
      },
      {
        t: "ul",
        items: [
          "**Allowed only with pre-approval:** the policy says ads for financial services, legal services and healthcare are allowed on a limited basis when OpenAI has approved them in advance.",
          "**Not allowed:** the policy lists alcohol and tobacco, gambling, dating and adult content, and political content among the categories that are currently disallowed.",
          "**Standards for every ad:** ads must be truthful, must match the landing page, and must not copy the look or voice of ChatGPT in a way that could make a person think the ad is part of the product.",
        ],
      },
      {
        t: "p",
        text: "UAE rules still apply on top of OpenAI's policy. A clinic, for example, needs to follow the health authority advertising rules that we describe in our guide to [healthcare advertising rules for clinics](/blog/dha-mohap-healthcare-advertising-rules-clinics), whatever platform carries the ad.",
      },
      {
        t: "img",
        photo: { id: "photo-1460925895917-afdab827c52f", alt: "Laptop on a desk showing charts on a website analytics dashboard", by: "Carlos Muza", user: "kmuza" },
        caption: "Set up conversion tracking before the first ad runs, so that a small test still gives a clear answer.",
      },
      { t: "h2", text: "How results are measured", id: "measurement" },
      {
        t: "p",
        text: "OpenAI's announcement says a Pixel and a Conversions API are the foundations for measurement on the platform. The Pixel is a piece of code on your website. The Conversions API sends conversion events from your own server or CRM. In October 2026 OpenAI also announced links with attribution partners, and said its work on incrementality testing was still at an early stage. OpenAI has published a few advertiser examples, but they are chosen by the platform. Your own cost per qualified lead on existing channels is the better benchmark.",
      },
      {
        t: "p",
        text: "In the UAE, many enquiries arrive by WhatsApp or phone and never touch a form. If those are not recorded as conversions, no ad platform can optimise toward them. Our guide to [tracking WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae) explains the setup, and it is the work we do under [lead tracking and attribution](/services/lead-tracking-and-attribution).",
      },
      { t: "h2", text: "Who should test now and who should wait", id: "who-should-test" },
      { t: "h3", text: "A test makes sense if" },
      {
        t: "ul",
        items: [
          "Your product or service sits in a category that OpenAI's policy currently supports.",
          "People research your kind of purchase with long questions, such as comparing courses, travel plans, software or home services.",
          "Conversion tracking already works, including WhatsApp and call leads.",
          "Your landing page answers the question in the ad and loads quickly on a phone.",
          "You can fund a few weeks of testing without cutting a channel that already brings leads.",
        ],
      },
      { t: "h3", text: "It is better to wait if" },
      {
        t: "ul",
        items: [
          "You are in healthcare, finance or legal services and do not yet have OpenAI's pre-approval.",
          "You have no tracking, so you could not tell whether the test worked.",
          "Your Google Ads account is not yet profitable. Fix the channel with proven demand first. Our guide to [Google Ads costs in Dubai](/blog/google-ads-cost-dubai) covers what to check.",
          "Your buyers mostly use paid ChatGPT plans at work, where ads are not shown.",
        ],
      },
      { t: "h2", text: "How to set up a small first test", id: "first-test" },
      {
        t: "ol",
        items: [
          "**Check eligibility.** Read OpenAI's ad policies for your category and confirm that your country and billing currency are supported.",
          "**Choose the buying route.** Use Ads Manager if you are comfortable with self-service. Speak to the local reseller if you need a local contract and invoice.",
          "**Install measurement.** Add the Pixel, and send lead events through the Conversions API if you can.",
          "**Pick one offer and one page.** Use a single service and a dedicated landing page. See [landing page design](/services/landing-page-design).",
          "**Write for a conversation.** State who the service is for, where you operate and the next step.",
          "**Start with a daily budget.** Begin near the minimum, and let the campaign run for a few full budget weeks.",
          "**Judge it on qualified leads.** Compare cost per qualified lead with your other channels.",
          "**Decide and write it down.** Stop, continue or scale. Use our [marketing budget calculator](/marketing-budget-calculator) to see what a lead can cost before the channel stops making sense.",
        ],
      },
      { t: "h2", text: "How ChatGPT ads fit beside Google Ads and GEO", id: "fit" },
      { t: "p", text: "Each of the three does a different job." },
      {
        t: "ul",
        items: [
          "**Google Ads** captures people who search with clear intent today. For most UAE service businesses it remains the main paid source of leads. See [Google Ads management](/services/google-ads-management). Google is also placing ads inside its own AI answers, which we cover in our guide to [Google AI Mode ads](/blog/google-ai-mode-ads-uae-advertisers).",
          "**ChatGPT ads** are a paid placement below an answer. They can put your name in front of a person who is still comparing options, but they do not change the answer.",
          "**GEO, or generative engine optimisation,** is the work of being named inside the answer itself. It depends on clear pages, consistent business details and mentions on sources that AI systems trust. Our guide on [how to get recommended by ChatGPT and Google AI Overviews](/blog/get-recommended-by-chatgpt-google-ai-overviews) explains the steps, and we offer it as [generative engine optimisation](/services/generative-engine-optimization).",
        ],
      },
      {
        t: "p",
        text: "Because OpenAI keeps ads and answers apart, an ad cannot replace organic visibility. A person may see your ad below an answer that recommends three competitors, so the stronger position is to be present in both places.",
      },
      {
        t: "p",
        text: "If you would like a second opinion on whether a ChatGPT ads test suits your business, or you want your tracking checked first, [contact SEODXB](/contact) and tell us what you sell and where your leads come from today.",
      },
    ],
    faqs: [
      {
        q: "Are ChatGPT ads available in the UAE?",
        a: "OpenAI announced on 31 August 2026 that self-service buying through Ads Manager was launching across the Middle East, and Gulf Today reported on 17 November 2026 that UAE businesses can also buy through a local reseller, Aleph. Confirm your account's status in OpenAI's help centre before you plan a campaign.",
      },
      {
        q: "How much do ChatGPT ads cost?",
        a: "OpenAI does not publish a fixed price per click, because cost depends on bids and competition. Its help page lists a minimum daily budget by billing currency, which was AED 65 a day for dirham accounts on the date of this guide. You pay per 1,000 impressions or per valid click, depending on the objective you choose.",
      },
      {
        q: "Do ChatGPT ads change what ChatGPT recommends?",
        a: "OpenAI says no. Its help centre states that ads run on separate systems from the chat model and that advertisers cannot shape, rank or alter responses. Being named inside the answer still depends on your content and reputation, which is the work known as GEO.",
      },
      {
        q: "Can a clinic or a financial firm advertise on ChatGPT?",
        a: "Only with approval. OpenAI's ad policies say healthcare, financial services and legal services ads are allowed on a limited basis when pre-approved by OpenAI. UAE sector rules, such as health authority advertising approvals, apply as well.",
      },
      {
        q: "Should a small business move budget from Google Ads to ChatGPT ads?",
        a: "Not as a first step. Google Ads reaches people with proven search demand, while ChatGPT ads are new and have no local track record yet. A sensible approach is a small, separate test with working conversion tracking, judged on cost per qualified lead against your existing channels.",
      },
    ],
  },
];
