export type FaqItem = { q: string; a: string };

export const CORE_FAQS: Record<string, FaqItem[]> = {
  "/": [
    {
      q: "What does SEODXB do?",
      a: "SEODXB is a marketing consultancy in Dubai. We plan marketing strategy and run SEO, AEO and GEO (search and AI search visibility), performance advertising, websites, content and social media for businesses across the UAE, all measured against leads and revenue.",
    },
    {
      q: "What is the difference between a marketing consultancy and an agency?",
      a: "An agency usually sells channels such as SEO or ads. A consultancy starts with the business question of where growth should come from, then decides which channels to use. SEODXB does both: the strategy and the hands-on execution.",
    },
    {
      q: "Which businesses do you work with?",
      a: "Mostly established small and mid-sized businesses in the UAE, across sectors including real estate, construction, healthcare, education, hospitality, home services, wellness and retail.",
    },
    {
      q: "What does SEODXB being powered by Listi mean?",
      a: "SEODXB is powered by Listi, a UAE business platform that helps companies get listed, found and contacted. SEODXB provides the consultancy and marketing services that help those businesses grow further.",
    },
    {
      q: "How do I get started?",
      a: "Book a free 30-minute consultation through the contact page, WhatsApp or phone. We review your market and current marketing and tell you plainly what we would do first.",
    },
  ],
  "/industries": [
    {
      q: "Do you work with industries that are not listed here?",
      a: "Yes. The industries on this page are the ones we have written detailed guides for. The same approach works for most business-to-business and consumer services in the UAE. Tell us what you sell and who buys it, and we will say honestly whether we can help.",
    },
    {
      q: "Why does marketing need to be different for each industry?",
      a: "Buyers in each industry search, compare and decide in different ways. A patient reads reviews and checks a clinic's licence. A developer shortlists contractors from a prequalification list. A tenant books a cleaner from Google Maps on their phone. The channels, content and tracking have to match how your buyers actually behave.",
    },
    {
      q: "Which industries get the best results from SEO and AI search?",
      a: "Industries where customers research before they contact a business: healthcare, professional services, education, property, home services and travel. Products with short decision cycles usually depend more on paid ads and social media, with search supporting them.",
    },
    {
      q: "Do you follow the advertising rules for regulated industries?",
      a: "Yes. Healthcare advertising in the UAE needs approval from the relevant health authority, and property advertising in Dubai needs a Trakheesi permit. We plan campaigns within those rules from the start, so approved ads are not paused later.",
    },
  ],
  "/free-marketing-audit": [
    {
      q: "Is the marketing audit really free?",
      a: "Yes. The first review and the 30-minute call are free and carry no obligation. If you want a full audit with access to your analytics, ad accounts and Search Console, that is part of a paid engagement and we will say so clearly before any work starts.",
    },
    {
      q: "What do you need from me?",
      a: "Your website address, a short description of what you sell and who you sell to, and what you want marketing to achieve. We do not need any logins for the first review, because it uses what is publicly visible.",
    },
    {
      q: "How long does the audit take?",
      a: "We reply within one working day to arrange the call. On the call we walk through what we found in each area and what we would fix first.",
    },
    {
      q: "Will I get a written report?",
      a: "The free review is delivered on the call, so you can ask questions as we go. A written audit with a prioritised fix list is part of the first 30 days when we work together.",
    },
    {
      q: "Do you audit businesses outside Dubai?",
      a: "Yes. We review businesses across the UAE, including Abu Dhabi, Sharjah and the northern emirates, and international companies entering the UAE market.",
    },
  ],
  "/ai-search-readiness-checker": [
    { q: "What does the AI Search Readiness Checker test?", a: "It fetches one page plus the site's robots.txt and llms.txt. It checks whether AI crawlers such as GPTBot, ClaudeBot and PerplexityBot are allowed, whether the main text is in the HTML without JavaScript, whether structured data, an author and a date are present, and whether headings are written as questions. Each check carries points that add up to a score out of 100." },
    { q: "Does a high score mean ChatGPT will recommend my business?", a: "No. A high score means the page can be reached, read and understood, which is the part you control on your own website. Whether an assistant cites you also depends on how often trusted websites, directories and reviews mention your business." },
    { q: "Which AI crawlers should I allow in robots.txt?", a: "If you want to appear in AI answers, allow the crawlers the main assistants use: GPTBot and OAI-SearchBot for ChatGPT, ClaudeBot for Claude, PerplexityBot for Perplexity and Google-Extended for Google's AI products. Blocking one of them removes your pages from that assistant's reach." },
    { q: "Is the checker free, and do you keep the addresses people test?", a: "It is free and needs no sign-up. The page you enter is fetched once, the result is cached for ten minutes to avoid repeat requests, and it is not saved in our database." },
  ],
  "/whatsapp-link-generator": [
    { q: "How do I create a WhatsApp link with a pre-filled message?", a: "Use the format https://wa.me/ followed by the full number with country code and no plus sign, spaces or leading zero, then add ?text= and your message with spaces and symbols URL-encoded. For a UAE number it starts https://wa.me/971. The generator on this page builds the link and encodes the message for you." },
    { q: "Does the WhatsApp QR code expire?", a: "No. The QR code simply contains the link, so it works for as long as the phone number stays on WhatsApp. If you change the number, you need a new code." },
    { q: "How can I tell which link or QR code a WhatsApp chat came from?", a: "WhatsApp does not report the source of a chat. A simple method is to make a separate link for each place you use it and put a short label in the pre-filled message, such as (Ref: Menu QR). The first message you receive then shows where the customer found you." },
    { q: "Is my phone number stored when I use this generator?", a: "No. The link and the QR code are created in your browser. The number and message are not sent to SEODXB and are not saved." },
  ],
  "/google-ads-cost-calculator": [
    { q: "How do I calculate cost per lead for Google Ads?", a: "Divide your total monthly cost, which is ad spend plus any management fee, by the number of enquiries the ads produced. To estimate it in advance, divide the budget by the average cost per click to get clicks, then multiply clicks by the share of visitors who enquire." },
    { q: "What is a good return on ad spend?", a: "It depends on your margin. Return on ad spend is revenue divided by ad spend, so a business that keeps half of its revenue as gross profit needs more than 2x just to cover the ads, before fees and overheads. Work out your own break-even figure instead of using a general target." },
    { q: "What cost per click should I enter?", a: "Use the average from your own Google Ads account if you have one. If not, look up your keywords in Google Keyword Planner, which shows a low and high range for top-of-page bids in your target location, and enter a figure inside that range." },
    { q: "Why is my real cost per lead higher than the calculator shows?", a: "The usual causes are clicks from searches that do not match what you sell, a landing page that converts fewer visitors than you assumed, and enquiries that are never counted because calls and WhatsApp chats are not tracked. Check the search terms report and your tracking first." },
  ],
  "/marketing-budget-calculator": [
    {
      q: "How do I calculate a marketing budget?",
      a: "Start with the new revenue you want marketing to add. Divide it by the average value of a new customer to get customers needed, divide that by your close rate to get qualified leads needed, then multiply by your cost per qualified lead. The result is the media budget for the period.",
    },
    {
      q: "What percentage of revenue should a UAE business spend on marketing?",
      a: "There is no single right percentage. Two businesses with the same revenue can need very different budgets, because customer value, close rate and click costs differ. Working backwards from a revenue target gives a number you can explain and test.",
    },
    {
      q: "What if I do not know my cost per qualified lead?",
      a: "Use your own ad data if you have run campaigns. If you have not, enter a cautious guess, then run a short test campaign with tracking in place to replace the guess with a real number. Industry averages vary too much to rely on.",
    },
    {
      q: "Does the result include agency or staff costs?",
      a: "No. The calculator shows media spend only. Add the cost of the people or agency doing the work, plus content, design and tools, to get the full budget.",
    },
    {
      q: "Is the result a forecast?",
      a: "No. It is a model built from the numbers you enter. It shows what your target requires if those numbers hold, which makes it a good starting point for a plan and a test, not a promise of results.",
    },
  ],
  "/marketing-agency-abu-dhabi": [
    {
      q: "Do you work with businesses in Abu Dhabi?",
      a: "Yes. SEODXB is based in Dubai and works with businesses across the UAE, including Abu Dhabi and Al Ain. We plan around Abu Dhabi search areas, regulators and buyers, and we work by video call and phone.",
    },
    {
      q: "How is marketing in Abu Dhabi different from Dubai?",
      a: "The regulators are different, so advertising rules for sectors such as healthcare and education differ. People search by Abu Dhabi areas, many contracts go through procurement, and Arabic search often carries more weight. A campaign copied from Dubai usually needs changes.",
    },
    {
      q: "Can you help us rank in Abu Dhabi map results?",
      a: "Yes. Local visibility depends on an accurate Google Business Profile for your Abu Dhabi address, location pages for the areas you serve, consistent listings and reviews from local customers. Results depend on Google, so we commit to the work and to clear reporting.",
    },
    {
      q: "Do you create Arabic content?",
      a: "Yes. We research Arabic keywords separately from English ones and structure bilingual websites correctly. Arabic content is written or edited by native speakers, not machine translated.",
    },
    {
      q: "How do we get started?",
      a: "Send an enquiry or book a free 30-minute consultation. We reply within one working day. You can also request a free marketing audit, where we review your website, tracking and search visibility first.",
    },
  ],
  "/services": [
    {
      q: "Can I hire SEODXB for just one service?",
      a: "Yes. You can engage us for a single service such as SEO or Google Ads. Many clients get better results when one team owns the plan across channels, but it is your choice.",
    },
    {
      q: "Do you require long contracts?",
      a: "We prefer an initial term long enough to show results, followed by a short notice period. Terms are agreed in writing before work starts.",
    },
    {
      q: "Who owns the ad accounts, analytics and website?",
      a: "You do. Accounts are created in your company's name with SEODXB added as a user, and you own your website, domain and content.",
    },
    {
      q: "How is pricing decided?",
      a: "Pricing depends on scope: the services involved, the number of markets and languages, and how much content or ad management is needed. We quote after the free consultation, and ad spend is always paid directly to the platforms.",
    },
    {
      q: "How do you report results?",
      a: "Monthly reporting in plain language: enquiries, cost per lead, revenue impact where it can be measured, what we learned and what we will change next month.",
    },
  ],
  "/about": [
    {
      q: "Where is SEODXB based?",
      a: "SEODXB is based in Dubai, United Arab Emirates, and works with businesses across the UAE and with international companies entering the UAE market.",
    },
    {
      q: "Who writes the SEODXB blog?",
      a: "Articles are written by Srinivasan Ramachandran for SEODXB. Each article shows when it was published and last updated, opens with a short answer and ends with an FAQ.",
    },
    {
      q: "What languages do you work in?",
      a: "We work in English and Arabic, and can support campaigns for other source markets where needed.",
    },
    {
      q: "What makes SEODXB different?",
      a: "Strategy first, one team across channels, honest advice about what will not work, and reporting tied to leads and revenue rather than vanity metrics.",
    },
  ],
  "/results": [
    {
      q: "Can you guarantee results?",
      a: "No one can honestly guarantee rankings, AI mentions or a fixed number of leads. We commit to agreed KPIs, transparent reporting and moving budget towards what works.",
    },
    {
      q: "Which KPIs do you track?",
      a: "It depends on the service, but typically qualified leads, cost per qualified lead, conversion rates, revenue impact where measurable, rankings for buying-intent searches and visibility in AI answers.",
    },
    {
      q: "Can we see case studies?",
      a: "Yes. Many clients prefer not to publish their numbers, so we share relevant, anonymised case studies during your consultation, matched to your industry.",
    },
    {
      q: "How soon will we see results?",
      a: "Paid campaigns can produce enquiries within weeks once tracking is in place. SEO and content usually take several months to build momentum. We agree review points in advance.",
    },
  ],
  "/contact": [
    {
      q: "How quickly will you reply?",
      a: "We reply to enquiries within one working day. For anything urgent, call or message us on WhatsApp.",
    },
    {
      q: "Is the first consultation really free?",
      a: "Yes. The first 30-minute consultation is free and there is no obligation. You will leave with at least one thing you can act on.",
    },
    {
      q: "What should I prepare for the consultation?",
      a: "Your website address, a rough idea of your goals and budget, and any current marketing results you have. It is fine if you do not have all of this yet.",
    },
    {
      q: "Do you work with businesses outside Dubai?",
      a: "Yes. We work with businesses across the UAE, including Abu Dhabi, Sharjah and the northern emirates, and with international companies entering the UAE. Consultations can take place by video call or phone.",
    },
  ],
};
