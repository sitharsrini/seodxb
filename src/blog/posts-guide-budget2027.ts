import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_BUDGET2027_SOURCES: Source[] = [
  { name: "Gartner 2026 CMO Spend Survey press release, 11 May 2026, Gartner", url: "https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-2026-cmo-spend-survey-finds-cmos-allocate-15-point-3-percent-of-marketing-budgets-to-ai-but-only-30-percent-are-ready-to-scale-ai-capabilities" },
  { name: "AI remains a top priority for CMOs, but spending lags: Gartner, Marketing Dive", url: "https://www.marketingdive.com/news/ai-remains-a-top-priority-for-cmos-but-spending-lags-gartner/819806/" },
  { name: "When is Ramadan 2027? Potential dates announced for the UAE, The National", url: "https://www.thenationalnews.com/news/uae/2026/09/02/expected-ramadan-2027-start-date-and-eid-al-fitr-holiday-dates-in-uae/" },
  { name: "Ramadan, Eid Al Fitr and Eid Al Adha 2027: UAE dates and public holidays, Gulf News", url: "https://gulfnews.com/living-in-uae/ask-us/ramadan-2027-eid-al-fitr-eid-al-adha-uae-public-holidays-1.500712923" },
  { name: "Ramadan 2027 in UAE: Shoppers set to plan earlier and celebrate more at home, Khaleej Times", url: "https://www.khaleejtimes.com/ramadan-2027-uae-shoppers-set-to-plan-earlier-and-celebrate-more-at-home" },
  { name: "About average daily budgets, Google Ads Help", url: "https://support.google.com/google-ads/answer/6385083" },
];

const D = "2026-11-30";

export const GUIDE_BUDGET2027_POSTS: Post[] = [
  {
    slug: "marketing-budget-2027-uae-plan",
    title: "How to Plan a 2027 Marketing Budget for a UAE Business, Step by Step",
    seoTitle: "2027 Marketing Budget Plan for UAE Businesses",
    description:
      "A step-by-step way to plan a 2027 marketing budget in the UAE: work back from revenue, split fixed costs from media, and spread spend by quarter.",
    category: "Strategy",
    date: D,
    updated: D,
    answer:
      "To plan a 2027 marketing budget for a UAE business, start from the new revenue you want and work back to customers, qualified leads and media spend. Add the fixed costs of people, content and tracking as a separate line. Split the media budget by channel and by quarter around 2027 dates, such as Ramadan, which is expected to begin on 8 February. Hold back about a tenth as a test reserve, then review cost per lead and close rate every month.",
    keywords: [
      "marketing budget 2027 uae",
      "marketing budget plan dubai",
      "annual marketing plan uae",
      "marketing budget by quarter",
      "ramadan 2027 marketing budget",
      "cost per lead budget planning",
    ],
    takeaways: [
      "Build the 2027 budget from a revenue target, average customer value, close rate and cost per lead, not from last year's spend.",
      "Keep fixed costs (people, content, tracking) and media spend (money paid to ad platforms) on separate lines, because they behave differently.",
      "Spread media by quarter around 2027 dates: Ramadan is expected from 8 February and Eid Al Fitr on 9 or 10 March, subject to moon sighting.",
      "Hold a test reserve of about a tenth of media spend for new channels, new offers and surprises.",
      "Review cost per lead (CPL) and close rate every month, and re-plan the next quarter with real numbers.",
    ],
    body: [
      {
        t: "p",
        text: "Most marketing budgets are written in one afternoon in December. Someone takes last year's number, adds a little, and divides it by twelve. The plan looks tidy, but it has no link to the sales the business needs, and it treats February and August as if they were the same month.",
      },
      {
        t: "p",
        text: "This guide shows a better way to plan 2027, in six steps. It starts with the revenue you want, turns that into leads and money, and then spreads the money across channels and quarters. One worked example runs through the whole guide so you can follow the arithmetic.",
      },
      {
        t: "callout",
        title: "How this guide differs from our budget-size guide",
        text: "Our earlier guide, [How Much Should a UAE Business Spend on Marketing?](/blog/how-much-should-a-uae-business-spend-on-marketing), explains how to decide the size of a budget. This guide takes the next step. It turns one number into a twelve-month plan for 2027, with fixed costs, media, channels, quarters and a review routine.",
      },
      { t: "h2", text: "Step 1: Start from the 2027 revenue target", id: "revenue-target" },
      {
        t: "p",
        text: "Write down the new revenue you want marketing to bring in 2027. Leave out renewals, repeat orders and referrals that would arrive anyway. Then collect four more numbers from your own records for 2026.",
      },
      {
        t: "ul",
        items: [
          "**Average customer value:** what a new customer is worth in the first year.",
          "**Close rate:** the share of qualified enquiries that become customers.",
          "**Cost per lead (CPL):** what one qualified enquiry costs you in media spend today.",
          "**Months:** the period the plan covers, which is twelve for a full-year plan.",
        ],
      },
      {
        t: "p",
        text: "These are the same five inputs as our [marketing budget calculator](/marketing-budget-calculator). If you do not know your close rate or CPL, that is the first finding of the exercise. Set up lead tracking and collect a month or two of real data before you fix the annual figure.",
      },
      { t: "h2", text: "Step 2: Work back to customers, leads and media", id: "work-back" },
      {
        t: "p",
        text: "The arithmetic has three short steps. Divide the revenue target by the average customer value to get the number of customers. Divide the customers by the close rate to get the qualified leads you need. Multiply the leads by your CPL to get the media budget.",
      },
      {
        t: "callout",
        title: "Worked example, part 1 (illustrative, not a benchmark)",
        text: "A Dubai interior fit-out company wants AED 1,800,000 of new revenue from marketing in 2027. A new project is worth AED 45,000 on average, so it needs 40 customers. It closes one qualified lead in five, so it needs 200 qualified leads. Its CPL in 2026 was AED 600, so the media budget is AED 120,000 for the year. Every number in this example is invented to show the method. None is a market average and none is a SEODXB price.",
      },
      {
        t: "p",
        text: "Now test how fragile the plan is. If the close rate in the example falls from 20% to 15%, the company needs about 267 leads and about AED 160,000 of media to reach the same revenue. A small change in the sales process moves the budget by a third. That is why the close rate deserves as much attention as the ads.",
      },
      {
        t: "img",
        photo: { id: "photo-1506784983877-45594efa4cbe", alt: "Cup of coffee resting on an open planner with monthly calendar pages ready for annual planning", by: "Estée Janssens", user: "esteejanssens" },
        caption: "A yearly budget is easier to defend when each month's spend is tied to the leads that month must deliver.",
      },
      { t: "h2", text: "Step 3: Split fixed costs from media spend", id: "fixed-vs-media" },
      {
        t: "p",
        text: "The media budget is only the money paid to Google, Meta, LinkedIn or TikTok. A working plan also needs people and assets. Keep them on a separate line, because the two kinds of cost behave differently. Media can be raised or paused within a day. Fixed costs are commitments that run for months.",
      },
      {
        t: "ul",
        items: [
          "**People:** an in-house marketer, an agency retainer, a freelancer or a mix. Our guide to [in-house, agency or freelancer](/blog/in-house-marketer-vs-agency-vs-freelancer-dubai) compares the options.",
          "**Content and SEO:** pages, guides, photos and video that keep working after the month ends.",
          "**Website and landing pages:** the pages that turn a click into an enquiry.",
          "**Tracking and reporting:** analytics, call and WhatsApp tracking, and a monthly report.",
          "**Software:** a CRM, scheduling tools and design subscriptions.",
        ],
      },
      {
        t: "p",
        text: "For price checks on these lines, see the published ranges in our guides to [SEO costs in Dubai](/blog/seo-cost-dubai), [Google Ads costs](/blog/google-ads-cost-dubai) and [social media management costs](/blog/social-media-management-cost-dubai).",
      },
      {
        t: "callout",
        title: "Worked example, part 2 (illustrative, not a benchmark)",
        text: "The fit-out company plans AED 7,000 a month for campaign management and reporting (AED 84,000 a year), AED 5,000 a month for content and SEO (AED 60,000 a year), and a one-off AED 12,000 for tracking and two landing pages. Fixed costs come to AED 156,000. With AED 120,000 of media, the plan so far is AED 276,000.",
      },
      { t: "h2", text: "Step 4: Split the media budget by channel", id: "by-channel" },
      {
        t: "p",
        text: "Divide media by the job each channel does, not by habit. A simple way is to sort channels into three groups.",
      },
      {
        t: "ul",
        items: [
          "**Capture demand:** search ads and SEO reach people who are already looking for your service. For most service businesses this group earns the largest share.",
          "**Create demand:** social and video ads reach people who fit your customer profile but are not searching yet.",
          "**Bring people back:** remarketing reaches visitors who looked and left without enquiring.",
        ],
      },
      {
        t: "p",
        text: "Use your own 2026 data to set the shares. Give more to the channel with the lowest cost per qualified lead, and keep enough in the second channel to learn from it. In the worked example, the company puts 65% of media (AED 78,000) into Google Search and 35% (AED 42,000) into Meta. A B2B firm might swap Meta for LinkedIn. A restaurant might reverse the split.",
      },
      { t: "h2", text: "Step 5: Spread the year across four quarters", id: "by-quarter" },
      {
        t: "p",
        text: "Demand in the UAE does not arrive evenly. Plan each quarter around the dates that change how people buy, and check them against your own enquiry history.",
      },
      {
        t: "ul",
        items: [
          "**Quarter 1 (January to March):** Ramadan is expected to begin on Monday 8 February 2027, and Eid Al Fitr is expected on 9 or 10 March. Both dates depend on moon sighting and official confirmation.",
          "**Quarter 2 (April to June):** Gulf News reports that Arafah Day and Eid Al Adha are expected to bring a public holiday from 15 to 18 May 2027, also subject to confirmation.",
          "**Quarter 3 (July to September):** many residents travel during the school holidays, and a lot of businesses see fewer enquiries. Late August brings back-to-school demand.",
          "**Quarter 4 (October to December):** for many sectors this is the busiest period, with cooler weather, year-end sales and UAE National Day on 2 December.",
        ],
      },
      {
        t: "p",
        text: "Ramadan needs earlier planning in 2027 than in most years. A consumer analysis by Worldpanel by Numerator, reported by Khaleej Times, expects UAE households to shop earlier, celebrate more at home and spend more selectively during Ramadan 2027. With a start date in early February, campaigns should be ready in January. Our [Ramadan 2027 marketing plan](/blog/ramadan-2027-marketing-plan-uae) and [UAE marketing calendar for 2027](/blog/uae-marketing-calendar-2027) cover the dates in detail.",
      },
      {
        t: "p",
        text: "A slow quarter is not always a reason to cut spend to zero. Clicks can be cheaper when competitors pause, and SEO and content work done in summer pays back in the fourth quarter. Reduce media where your data shows weak demand, and move the saving to the months when customers buy.",
      },
      {
        t: "callout",
        title: "Worked example, part 3 (illustrative, not a benchmark)",
        text: "The fit-out company's past enquiries are weakest in summer and strongest before the new year. It spreads its AED 120,000 of media as 25% in quarter 1 (AED 30,000, about 50 leads), 25% in quarter 2 (AED 30,000, about 50 leads), 15% in quarter 3 (AED 18,000, about 30 leads) and 35% in quarter 4 (AED 42,000, about 70 leads). The total is still 200 leads at a CPL of AED 600.",
      },
      {
        t: "p",
        text: "Turn each quarter into daily budgets before you load them into an ad account. Google Ads works on an average daily budget. Google's help pages explain that spend can reach up to twice that amount on a busy day, but over a month you are not charged more than the daily budget multiplied by 30.4. In the example, the Google share of quarter 4 is AED 27,300, or AED 9,100 a month, which is a daily budget of about AED 299.",
      },
      {
        t: "img",
        photo: { id: "photo-1532622785990-d2c36a76f5a6", alt: "Two colleagues mapping out a marketing plan with notes and arrows on an office whiteboard", by: "Kaleidico", user: "kaleidico" },
        caption: "Map the year by quarter first, then turn each quarter into monthly and daily budgets.",
      },
      { t: "h2", text: "Step 6: Keep a test reserve", id: "test-reserve" },
      {
        t: "p",
        text: "No plan written in December survives the whole year. A new ad format appears, a competitor changes its prices, or one campaign works far better than expected and deserves more money. A test reserve lets you respond without taking budget from campaigns that already work.",
      },
      {
        t: "p",
        text: "As a rule of thumb, we suggest holding back about a tenth of the media budget. Give each test a written question, a fixed amount and an end date. For example: can TikTok bring qualified leads below our current CPL with AED 3,000 over six weeks? If the answer is yes, the channel earns a place in next quarter's plan. If not, you have bought a clear answer at a known price.",
      },
      {
        t: "p",
        text: "In the worked example, the reserve is AED 12,000. That brings the full 2027 plan to AED 288,000: AED 120,000 of media, AED 156,000 of fixed costs and AED 12,000 for tests. It works out at AED 24,000 a month on average and AED 7,200 for each of the 40 new customers, against a customer value of AED 45,000.",
      },
      { t: "h2", text: "Check the total against a published benchmark", id: "benchmark-check" },
      {
        t: "p",
        text: "A benchmark should not set your budget, but it is a useful sanity check at the end. The Gartner 2026 CMO Spend Survey found that marketing budgets averaged 7.8% of company revenue in 2026, compared with 7.7% in 2025. Gartner surveyed 401 marketing leaders between January and March 2026.",
      },
      {
        t: "p",
        text: "Read that figure with care. Most respondents work for companies with more than USD 1 billion in annual revenue, in North America, Europe and the United Kingdom. A small or medium business in the UAE is in a different position. A new company usually needs a higher share, because it has no customer base yet. A firm that lives on referrals may need less.",
      },
      {
        t: "p",
        text: "In the worked example, suppose the company expects AED 4,800,000 of total revenue in 2027, made up of AED 3,000,000 from existing clients and AED 1,800,000 from marketing. Its AED 288,000 plan is 6% of total revenue and 16% of the new revenue. Neither figure is right or wrong. If your own share is far above or below the benchmark, check that you can explain why.",
      },
      { t: "h2", text: "Review every month, re-plan every quarter", id: "monthly-review" },
      {
        t: "p",
        text: "A budget is a set of assumptions. The review is where you replace them with facts. Put a one-hour meeting in the calendar each month and look at the same short list every time.",
      },
      {
        t: "ol",
        items: [
          "Spend against plan, by channel.",
          "Qualified leads against plan, and the real CPL for each channel.",
          "Close rate for leads received two or three months ago, once sales have had time to finish.",
          "Revenue won from marketing leads, against the target for the year so far.",
          "One decision: what to stop, what to continue and what to increase next month.",
        ],
      },
      {
        t: "p",
        text: "Agree the rules for moving money before the year starts, so the review does not turn into a debate. For example, if a channel's CPL stays well above plan for two months in a row, shift part of its budget to the best channel and investigate. At the end of each quarter, rerun the calculation from step 2 with your actual close rate and CPL, and reset the next quarter.",
      },
      {
        t: "img",
        photo: { id: "photo-1460925895917-afdab827c52f", alt: "Laptop on a desk showing a website analytics dashboard with traffic and conversion charts", by: "Carlos Muza", user: "kmuza" },
        caption: "A monthly review of spend, leads and close rate keeps the 2027 plan tied to real results.",
      },
      {
        t: "p",
        text: "The review depends on clean data. If you cannot see which channel produced a WhatsApp chat or a phone call, fix that first with [lead tracking and attribution](/services/lead-tracking-and-attribution) and a clear [monthly marketing report](/services/marketing-analytics-and-reporting).",
      },
      { t: "h2", text: "Put the 2027 plan on one page", id: "one-page-plan" },
      {
        t: "p",
        text: "When the six steps are done, the whole plan should fit on a single page that a partner, a finance manager or a bank can read in two minutes.",
      },
      {
        t: "ul",
        items: [
          "The revenue target, customers, leads, close rate and CPL behind the plan.",
          "Fixed costs by line, with a monthly and yearly figure.",
          "Media by channel and by quarter, with the leads expected from each.",
          "The test reserve and the first two tests you intend to run.",
          "The review dates and the rules for moving budget.",
        ],
      },
      {
        t: "p",
        text: "Building this page with owners is part of our [marketing strategy service](/services/marketing-strategy). SEODXB does not publish fixed packages, because every plan starts from different numbers. If you would like help building or checking your 2027 budget, [book a consultation](/contact).",
      },
    ],
    faqs: [
      {
        q: "When should a UAE business finalise its 2027 marketing budget?",
        a: "Before the end of December 2026 if you can. Ramadan is expected to begin on 8 February 2027, subject to moon sighting, so Ramadan campaigns need to be planned and approved in January. A budget agreed in February leaves too little time to prepare content, offers and tracking for the first major season of the year.",
      },
      {
        q: "What percentage of revenue should go to marketing in 2027?",
        a: "There is no single correct share. The Gartner 2026 CMO Spend Survey reported an average of 7.8% of company revenue, but most of its respondents were large companies outside the UAE. Build your budget from your revenue target, close rate and cost per lead first, then use the benchmark only as a check.",
      },
      {
        q: "Should I cut marketing spend in summer?",
        a: "Reduce it where your own data shows weak demand, but do not stop everything. Many UAE businesses see fewer enquiries in July and August. Clicks can also cost less when competitors pause, and content and SEO work done in summer supports the busy fourth quarter. Move media spend between months instead of deleting it.",
      },
      {
        q: "What is the difference between fixed costs and media spend?",
        a: "Media spend is the money paid to platforms such as Google, Meta, LinkedIn or TikTok to show your ads. Fixed costs are the people, content, website, tracking and software needed to make that spend work. Media can change within a day. Fixed costs are commitments for months, so plan them on separate lines.",
      },
      {
        q: "How big should a test reserve be?",
        a: "We suggest about a tenth of the media budget as a starting point. It is a rule of thumb, not a published standard. The amount matters less than the discipline. Give each test one question, a fixed sum and an end date, and move the channel into the main plan only if it beats your current cost per lead.",
      },
    ],
  },
];
