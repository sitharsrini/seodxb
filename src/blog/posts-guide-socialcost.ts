import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_SOCIALCOST_SOURCES: Source[] = [
  { name: "How Much Does Social Media Marketing Cost in Dubai?, Red Berries", url: "https://redberries.ae/how-much-does-social-media-marketing-cost-in-dubai/" },
  { name: "Digital Marketing Agency Cost in Dubai (2026 Guide), Branex", url: "https://www.branex.ae/blog/digital-marketing-agency-cost-in-dubai/" },
  { name: "How Much Does a Digital Marketing Agency Cost in Dubai, Digital Gravity", url: "https://www.digitalgravity.ae/blog/how-much-does-a-digital-marketing-agency-cost-in-dubai/" },
  { name: "How Much Does Digital Marketing Cost in Dubai in 2026?, Apptunix", url: "https://www.apptunix.com/blog/digital-marketing-cost-in-dubai/" },
  { name: "How Much Does It Cost to Hire a Digital Marketing Agency in UAE, Abtach", url: "https://www.abtach.ae/blog/how-much-does-it-cost-to-hire-a-digital-marketing-agency-in-uae/" },
  { name: "About Boosted Posts, Meta Business Help Center", url: "https://www.facebook.com/business/help/240208966080581" },
];

const D = "2026-11-30";

export const GUIDE_SOCIALCOST_POSTS: Post[] = [
  {
    slug: "social-media-management-cost-dubai",
    title: "How Much Does Social Media Management Cost in Dubai? Prices, Scope and What to Check",
    seoTitle: "Social Media Management Cost in Dubai: Price Guide",
    description:
      "Published estimates for social media management prices in Dubai, what drives the cost, the pricing models, and how to judge a quote by enquiries, not likes.",
    category: "Websites & Content",
    date: D,
    updated: D,
    answer:
      "Published 2026 pricing guides put social media management in Dubai at roughly AED 2,000 to 5,000 a month for basic posting on one or two platforms, and AED 6,000 to 15,000 a month for programmes with video, community management and paid ads. Ad spend is paid on top of the fee. These are estimates from agency guides, not audited data and not SEODXB prices. Judge any quote by the work it lists and by the enquiries it brings, not by likes or follower counts.",
    keywords: [
      "social media management cost dubai",
      "social media marketing cost dubai",
      "social media packages dubai",
      "social media agency pricing uae",
      "social media manager cost dubai",
      "instagram management price dubai",
    ],
    takeaways: [
      "Published guides put most Dubai social media retainers between about AED 2,000 and AED 15,000 a month, and the sources do not agree with each other.",
      "Video shoots, the number of platforms, community management and Arabic content move the price more than the number of posts.",
      "The management fee and the ad spend are two separate costs. Ad spend is paid to Meta, TikTok or LinkedIn, ideally from your own ad account.",
      "A fair scope lists posts, videos, shoot days, reply times and reporting in writing, and leaves you owning your pages and content.",
      "Judge social media by enquiries, bookings and cost per lead, not by likes, reach or follower growth.",
    ],
    body: [
      {
        t: "p",
        text: "A cafe owner in Jumeirah gets two quotes for social media management. One is AED 2,500 a month and the other is AED 14,000. Both promise to grow the Instagram page. The owner cannot tell whether the second agency is expensive or the first one is leaving most of the work out.",
      },
      {
        t: "p",
        text: "This guide explains what published sources say about social media management prices in Dubai, what makes a quote go up or down, and how to check whether a price is fair for the work on offer.",
      },
      {
        t: "callout",
        title: "About the numbers in this guide",
        text: "Every figure here is a published estimate, taken from pricing guides that Dubai agencies released or updated in 2026. The guides are written by agencies, none is an audited survey, and they do not agree with each other. They are not SEODXB prices. Use them to see whether a quote sits in a normal range, then compare the actual scope line by line.",
      },
      { t: "h2", text: "What published guides say social media management costs in Dubai", id: "published-ranges" },
      {
        t: "p",
        text: "We read five current pricing guides and grouped their figures by the kind of work. Where the sources disagree, we show the spread instead of picking one number.",
      },
      {
        t: "table",
        caption: "Published social media management prices in Dubai, by level of work (third-party estimates, not SEODXB prices)",
        head: ["Level of work", "Published monthly range", "Source and what it covers"],
        rows: [
          ["Basic posting and upkeep", "AED 2,500 to 5,000", "Red Berries: 8 to 12 static posts, template design, scheduled posting and a short monthly summary. Apptunix gives AED 2,000 to 8,000 for social media marketing as a whole."],
          ["Standalone agency management", "AED 2,500 to 15,000 or more", "Branex says AED 4,000 to 10,000. Abtach lists AED 3,000 to 12,000 or more. Digital Gravity gives the widest range, AED 2,500 to 15,000 or more."],
          ["Growth programmes with video and ads", "AED 6,000 to 15,000", "Red Berries: a multi-channel strategy, short-form video shoots, ad account management, community engagement and copy in two languages."],
          ["Enterprise and full production", "AED 16,000 to 45,000 or more", "Red Berries: dedicated production crews, influencer management, landing pages and advanced tracking. Treat the top of the range with care, because a high number in an agency's own guide also helps the agency."],
          ["Freelancers", "AED 1,000 to 5,000", "Digital Gravity's estimate for freelance digital marketing support in general. Apptunix quotes hourly rates from AED 150 to more than AED 500."],
        ],
      },
      {
        t: "p",
        text: "Put together, the guides run from about AED 2,000 to more than AED 45,000 a month. A spread that wide tells you that the words social media management cover very different jobs. So the first question is never the price. It is what work the price pays for.",
      },
      {
        t: "img",
        photo: { id: "photo-1616094620696-15a31bf047ed", alt: "Woman holding a smartphone in both hands while checking a social media feed at a wooden table", by: "Clay Banks", user: "claybanks" },
        caption: "Two quotes for social media management can cover very different work, so compare the scope before the price.",
      },
      { t: "h2", text: "What drives the price up or down", id: "price-drivers" },
      { t: "h3", text: "Platforms" },
      {
        t: "p",
        text: "Each platform needs its own format, tone and schedule. The entry tier in the Red Berries guide and the starter scope in the Branex guide are both built around one or two channels. Every extra platform adds planning, design and reporting time.",
      },
      { t: "h3", text: "Post volume and format" },
      {
        t: "p",
        text: "Volume matters less than format. Twelve static posts made from a template take a few hours. Branex describes a typical scope as 12 to 15 static posts and carousels a month plus 4 to 8 short videos, and the videos are where most of the hours go.",
      },
      { t: "h3", text: "Video and shoots" },
      {
        t: "p",
        text: "Short-form video for Reels, TikTok and YouTube Shorts is the largest single cost driver. Branex estimates AED 3,000 to 5,000 for one half-day shoot that produces four to six basic vertical edits, and AED 10,000 to 20,000 for a shoot with a full crew and several locations. Always ask whether shoot days are inside the retainer or billed separately.",
      },
      { t: "h3", text: "Community management" },
      {
        t: "p",
        text: "Somebody has to answer comments, direct messages and WhatsApp enquiries that arrive from your posts. Basic packages often leave this out. Red Berries includes active community engagement only from its growth tier upward. If replies are in the scope, ask about hours of cover and the agreed reply time, because an enquiry answered the next day is often an enquiry lost.",
      },
      { t: "h3", text: "Paid boosting and ad management" },
      {
        t: "p",
        text: "Organic reach on most platforms is limited, so many programmes include paid promotion. This creates two separate costs. The first is the fee for planning and running the ads. The second is the ad spend itself, which goes to the platform. Meta explains that a boosted post is still an ad and needs a budget. For anything beyond simple boosting, proper [Meta ads management](/services/meta-ads-management) or [TikTok ads management](/services/tiktok-ads-management) is a separate piece of work with its own targets.",
      },
      { t: "h3", text: "Arabic and English" },
      {
        t: "p",
        text: "A page that speaks to both Arabic and English audiences needs captions written for each, not translated word for word. Branex says adding a native Arabic copywriter alongside English adds about AED 1,500 to 3,000 a month. Red Berries also lists dual-language work as a reason for higher fees.",
      },
      { t: "h2", text: "The management fee and the ad spend are separate", id: "fee-vs-ad-spend" },
      {
        t: "p",
        text: "This is the point that causes the most confusion in budgets. The monthly fee pays people for strategy, content and management. The ad spend pays the platform to show your content to more people. The published guides treat them as two different lines, and you should too.",
      },
      {
        t: "ul",
        items: [
          "Ask whether the quote includes any ad spend. In most cases it does not.",
          "Pay the ad spend from your own card, in an ad account that your business owns. Then you see every dirham and you keep the account history if you change supplier.",
          "Agree a monthly ad budget in writing, and agree who may change it.",
        ],
      },
      {
        t: "p",
        text: "If you are still deciding how much to put into ads at all, our [marketing budget calculator](/marketing-budget-calculator) works back from a revenue target to the number of leads and the media budget you need.",
      },
      { t: "h2", text: "Pricing models you will meet", id: "pricing-models" },
      {
        t: "ul",
        items: [
          "**Monthly retainer.** The most common model. You pay a fixed fee for an agreed set of posts, videos and hours each month.",
          "**Project or campaign fee.** A fixed price for a defined job, such as a launch campaign, a Ramadan content set or a batch of videos from one shoot.",
          "**Hourly or ad-hoc work.** Used for extras outside the retainer. Branex notes that unplanned requests are often billed at AED 250 to 500 an hour, so check what counts as an extra.",
          "**Retainer plus performance.** Red Berries describes a hybrid model with a lower base fee and a bonus when agreed KPIs such as cost per lead (CPL) or return on ad spend (ROAS) are met. It can work well, but only when tracking is reliable and both sides agree how a lead is counted.",
        ],
      },
      {
        t: "p",
        text: "No model is best in itself. SEODXB does not publish fixed packages, because the right scope depends on your platforms, your content needs and your goals.",
      },
      { t: "h2", text: "What a monthly scope usually includes", id: "monthly-scope" },
      {
        t: "p",
        text: "Whatever the price, a serious quote says what will be done each month. Look for these items in writing.",
      },
      {
        t: "ol",
        items: [
          "A monthly content calendar that you approve before anything is published.",
          "A stated number of static posts, carousels, stories and short videos.",
          "Shoot days, if any, with who brings the camera, lighting and talent.",
          "Community management: which channels, which hours and the agreed reply time.",
          "Paid promotion, if included, with the management fee shown apart from the ad spend.",
          "A monthly report that shows enquiries and leads, not only reach and likes.",
          "Ownership: your pages, ad accounts, raw footage and design files stay with your business.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1570459724998-1d291147bddd", alt: "Videographer filming a driver in a classic car with a camera mounted on a hand-held stabiliser", by: "Kyle Loftus", user: "kyleloftusstudios" },
        caption: "Video shoots are the biggest single cost in most social media scopes, so check whether shoot days are included or billed separately.",
      },
      { t: "h2", text: "Freelancer, agency or in-house: how the costs compare", id: "freelancer-agency-in-house" },
      {
        t: "p",
        text: "The same work can be bought in three ways, and each has a different cost shape.",
      },
      {
        t: "ul",
        items: [
          "**Freelancer.** Digital Gravity estimates AED 1,000 to 5,000 a month. This is the lowest cost and you deal with one person directly. The limits are capacity and cover. One person rarely does strategy, design, video, copywriting in two languages and ads equally well, and the work stops when that person is ill or busy.",
          "**Agency.** The published retainers above mostly sit between AED 2,500 and AED 15,000 a month for social media alone. You get a team with several skills and cover during holidays. You pay for that structure, and you need a clear scope so the hours go where they matter.",
          "**In-house.** Digital Gravity puts an in-house marketing specialist at AED 6,000 to 30,000 or more per person each month, before visa, insurance and workspace costs. In-house gives the closest knowledge of your business, but one employee still cannot cover every skill.",
        ],
      },
      {
        t: "p",
        text: "Many UAE businesses mix the models. Our guide to [in-house, agency or freelancer](/blog/in-house-marketer-vs-agency-vs-freelancer-dubai) compares the three in more detail.",
      },
      { t: "h2", text: "Red flags in a social media quote", id: "red-flags" },
      {
        t: "ul",
        items: [
          "**A promised number of followers or likes.** Nobody controls the algorithm, and a promised follower count is often met with bought or irrelevant followers.",
          "**No named deliverables.** If the quote says social media management and nothing else, you cannot check what you received.",
          "**The agency owns the page or the ad account.** You should be the owner and admin of every asset, with the agency added as a partner.",
          "**Ad spend hidden inside the fee.** You cannot tell how much reached the platform and how much was kept.",
          "**Reports made only of reach and impressions.** These numbers always look large and say little about sales.",
        ],
      },
      { t: "h2", text: "Questions to ask before you sign", id: "questions-to-ask" },
      {
        t: "ol",
        items: [
          "Which platforms are included, and how many posts, stories and videos on each?",
          "How many shoot days are included, and what does an extra shoot cost?",
          "Who replies to comments and messages, during which hours, and how fast?",
          "Is ad spend included? If not, what monthly ad budget do you recommend and why?",
          "Will the ads run in our own ad account, with our own payment card?",
          "How will you track enquiries from social media to WhatsApp, calls and forms?",
          "What is the notice period, and what do you hand over when we leave?",
        ],
      },
      {
        t: "p",
        text: "For a wider checklist that covers any marketing supplier, read our [12 questions to ask before hiring a marketing agency in Dubai](/blog/questions-to-ask-before-hiring-a-marketing-agency-dubai).",
      },
      { t: "h2", text: "How to judge value: enquiries, not likes", id: "judge-value" },
      {
        t: "p",
        text: "Likes and followers are easy to count, which is why most reports lead with them. They are also weak signals. The numbers that matter are the ones closest to revenue.",
      },
      {
        t: "ul",
        items: [
          "**Enquiries:** WhatsApp chats, direct messages, calls and form fills that started from social media.",
          "**Qualified leads:** the enquiries that fit your service, area and budget.",
          "**Cost per lead (CPL):** the monthly fee plus ad spend, divided by qualified leads.",
          "**Bookings or sales:** how many of those leads became customers, and what they were worth.",
        ],
      },
      {
        t: "callout",
        title: "A simple way to compare two quotes",
        text: "Add the monthly fee and the planned ad spend for each quote. Then ask each supplier how many qualified enquiries a month they expect after three months, and how they will count them. Divide the total cost by that number. A quote of AED 12,000 that brings 40 qualified enquiries costs less per lead than a quote of AED 4,000 that brings 5. These figures are only an illustration of the arithmetic, not a forecast.",
      },
      {
        t: "p",
        text: "None of this works without tracking. Tagged links, click-to-WhatsApp tracking and a simple lead log let you see which posts and ads bring enquiries. Our [lead tracking and attribution service](/services/lead-tracking-and-attribution) sets this up, and it is worth doing before you increase any budget.",
      },
      { t: "h2", text: "Where SEODXB fits", id: "where-seodxb-fits" },
      {
        t: "p",
        text: "SEODXB provides [social media management](/services/social-media-management) for UAE businesses as part of a wider marketing plan. We do not publish fixed packages. We scope the content, replies and paid promotion around what the page needs to achieve. If you would like a second opinion on a quote, or a scope built for your business, [book a consultation](/contact) or ask for a [free marketing audit](/free-marketing-audit).",
      },
    ],
    faqs: [
      {
        q: "How much does social media management cost in Dubai per month?",
        a: "Published 2026 guides from Dubai agencies put basic management at about AED 2,000 to 5,000 a month and fuller programmes with video, community management and ads at about AED 6,000 to 15,000. Enterprise scopes are quoted at AED 16,000 to 45,000 or more. These are estimates from agency guides and they vary by source. They are not SEODXB prices.",
      },
      {
        q: "Is ad spend included in a social media management fee?",
        a: "Usually not. The management fee pays for strategy, content and account handling. The ad spend is a separate amount that goes to Meta, TikTok or LinkedIn. Ask for both lines to be shown separately, and pay the ad spend from an ad account that your own business owns.",
      },
      {
        q: "Is a freelancer cheaper than an agency for social media?",
        a: "Yes, on the monthly fee. One Dubai guide estimates AED 1,000 to 5,000 a month for a freelancer, against roughly AED 2,500 to 15,000 for agency social media retainers. The trade-off is capacity. A freelancer is one person with one main skill set, so video, Arabic copy and ads may need extra suppliers.",
      },
      {
        q: "How many posts a month does a business need?",
        a: "There is no fixed number. Published scopes range from 8 to 12 static posts at entry level to 12 to 15 posts plus 4 to 8 short videos in fuller programmes. Quality and consistency matter more than volume. Three useful posts a week that bring enquiries are worth more than a daily post nobody acts on.",
      },
      {
        q: "How long does social media take to bring enquiries?",
        a: "Paid campaigns can bring enquiries within days if the offer, the creative and the tracking are right. Organic content usually takes a few months of steady posting before it brings regular enquiries. Agree what will be measured at the start, review it every month, and judge the programme on qualified leads and cost per lead.",
      },
    ],
  },
];
