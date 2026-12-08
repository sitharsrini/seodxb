import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_BESTSEO_SOURCES: Source[] = [
  { name: "Do you need an SEO?, Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
  { name: "Spam policies for Google web search, Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
  { name: "SEO Starter Guide, Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  { name: "Managing owners, users and permissions, Search Console Help", url: "https://support.google.com/webmasters/answer/7687615" },
];

const D = "2026-12-08";

export const GUIDE_BESTSEO_POSTS: Post[] = [
  {
    slug: "best-seo-agency-dubai-how-to-choose",
    title: "Best SEO Agency in Dubai: How to Choose the Right One for Your Business",
    seoTitle: "Best SEO Agency in Dubai: How to Choose One",
    description:
      "An honest buyer's guide to finding the best SEO agency in Dubai for your business: why best-of lists mislead, what to check, red flags and a scorecard.",
    category: "SEO & AI Search",
    date: D,
    updated: D,
    answer:
      "There is no single best SEO agency in Dubai. The best one for you is the agency that fits your goal, your market and your budget, and that can prove its work. Treat best-of lists with care, because many are paid placements or written by an agency ranking itself. Shortlist three or four firms, check their own search visibility, ask for proof you can verify, read the contract for account ownership, and score every proposal on the same criteria.",
    keywords: [
      "best seo agency in dubai",
      "best seo company in dubai",
      "how to choose an seo agency in dubai",
      "seo agency dubai",
      "top seo agencies dubai",
      "seo consultant dubai",
    ],
    takeaways: [
      "No list can name the best SEO agency in Dubai for every business, and many best-of lists are paid placements or written by an agency that puts itself first.",
      "Start with your own goal and budget, then shortlist three or four firms from directories, referrals and your own searches.",
      "Ask for proof you can check yourself: named references, Search Console data shown live, and a clear account of the work done.",
      "Your contract should leave you as the owner of your website, content, analytics and Search Console, with a fair notice period and monthly reporting.",
      "Walk away from ranking promises, paid link schemes and secret methods, all of which Google warns about in its own documentation.",
    ],
    body: [
      {
        t: "p",
        text: "Search for the best SEO agency in Dubai and you get pages of lists. Each one names a different winner, and the winner is often the company that published the list. That is not much help when you have to choose a firm, sign a contract and trust it with your website.",
      },
      {
        t: "p",
        text: "This guide does not rank agencies. It gives you a method to find the best SEO agency in Dubai for your business, with checks you can run yourself and a scorecard for comparing proposals. It is written for owners and marketing leads who will approve the spend.",
      },
      {
        t: "callout",
        title: "Our interest, stated plainly",
        text: "SEODXB is an SEO consultancy in Dubai, so we have an interest in who you hire. For that reason this guide names no agencies, including as examples of good or bad practice. Every check in it applies to SEODXB as well. If you speak to us, use the same scorecard and the same questions.",
      },
      { t: "h2", text: "Why best SEO agency lists are unreliable", id: "why-lists-mislead" },
      {
        t: "p",
        text: "A list looks like research, but most lists are marketing. This is a general caution, not a claim about any one website. Before you trust a ranking, look at how it was made.",
      },
      {
        t: "ul",
        items: [
          "**The author is on the list.** Many best-of articles are written by an agency that places itself at number one. That is a sales page with a list format.",
          "**Placement can be bought.** Some directories and publishers sell featured or sponsored positions. A paid position should be labelled, but the label is easy to miss.",
          "**The method is missing.** A useful ranking explains its criteria and how each firm was assessed. Most lists give neither.",
        ],
      },
      {
        t: "p",
        text: "Lists still have one use. They give you names to research. Treat them as a starting point for a shortlist, and never as the decision.",
      },
      { t: "h2", text: "Step 1: Define your goal and budget first", id: "goal-and-budget" },
      {
        t: "p",
        text: "You cannot judge an agency until you know what you want from it. Write down the answers to these questions before you contact anyone.",
      },
      {
        t: "ul",
        items: [
          "**What result do you want?** More enquiries for one service, more online sales, more visits to a branch, or visibility in AI answers as well as in Google.",
          "**Which markets and languages?** One Dubai community, the whole city, the UAE or the wider Gulf, in English, Arabic or both.",
          "**What can you spend each month, and for how long?** Google's SEO Starter Guide says some changes take effect in a few hours and others can take several months, so plan for a programme and not a one-month test.",
        ],
      },
      {
        t: "p",
        text: "If you are unsure what a fair budget looks like, our guide to [SEO cost in Dubai](/blog/seo-cost-dubai) sets out published price ranges and what drives them.",
      },
      { t: "h2", text: "Step 2: Build a shortlist of three or four", id: "build-a-shortlist" },
      {
        t: "p",
        text: "Use more than one route to find names, because each route has its own bias.",
      },
      {
        t: "ol",
        items: [
          "**Referrals.** Ask business owners in a similar field who they use and what changed after six months. A referral from someone who measured results is worth more than any directory rating.",
          "**Review directories.** Read the written reviews, not the star score. Look for reviews that name the work done and the person who did it. Remember that directory positions can be sponsored.",
          "**Your own searches.** Search for the service the way a buyer would, in Google and in an AI assistant. Note which firms appear without an ad label.",
        ],
      },
      {
        t: "p",
        text: "Three or four firms is enough to check each one properly.",
      },
      { t: "img", photo: { id: "photo-1551836022-d5d88e9218df", alt: "Two women in a meeting comparing notes across a table with a laptop and notebook", by: "Amy Hirschi", user: "amyhirschi" }, caption: "A referral from a business owner who measured the results is one of the most useful ways to start a shortlist." },
      { t: "h2", text: "Step 3: Check the agency's own site and search visibility", id: "check-their-own-seo" },
      {
        t: "p",
        text: "An SEO firm's website is its own case study. You do not need tools to run a first check.",
      },
      {
        t: "ul",
        items: [
          "**Does the site load quickly on a phone and read clearly?** A firm that sells [technical SEO](/services/technical-seo-services) should have a fast, tidy site.",
          "**Is the content useful?** Read two or three articles. Look for specific, practical advice with sources, not general text that could describe any city.",
          "**Does the firm appear for searches in its own field?** Be fair here. Ranking for the phrase best SEO agency in Dubai is very competitive, and a strong small firm may not be on page one. Look for visibility on more specific searches too.",
          "**Does it cover local and AI search?** Ask how it handles Google Business Profile, [local SEO](/services/local-seo-services), AEO and GEO, since buyers now find businesses in maps and AI answers as well as in classic results.",
        ],
      },
      { t: "h2", text: "Step 4: Ask for proof you can verify", id: "verifiable-proof" },
      {
        t: "p",
        text: "Screenshots and logo walls are easy to produce and hard to check. Ask for evidence that you can confirm on your own.",
      },
      {
        t: "ul",
        items: [
          "**References you can call.** Google's guidance on hiring an SEO says to check business references and ask past clients whether the service was useful, easy to work with and produced positive results.",
          "**Live data, not slides.** Ask the agency to share its screen and open Search Console or analytics for a client who has agreed to this. Live data is harder to dress up than a chart in a deck.",
          "**The work behind the result.** Ask what was done, in what order, and why. A good answer names specific pages, fixes and content.",
          "**Business outcomes.** Rankings and traffic are steps on the way. Ask what happened to enquiries or sales, and how they were tracked.",
        ],
      },
      {
        t: "p",
        text: "An audit shows how a team thinks before you sign. Google's guidance says an SEO audit should give realistic estimates of improvement and of the work involved, and that at this stage you should grant read access to Search Console only. You can start with our [free marketing audit](/free-marketing-audit) and compare it with what other firms send you.",
      },
      { t: "img", photo: { id: "photo-1460925895917-afdab827c52f", alt: "Laptop on a desk showing website analytics charts used to verify SEO results", by: "Carlos Muza", user: "kmuza" }, caption: "Ask to see results in live analytics or Search Console, with the client's permission, and not only in a slide." },
      { t: "h2", text: "Step 5: Read the contract before the proposal", id: "read-the-contract" },
      {
        t: "p",
        text: "Most problems with agencies show up when the relationship ends. The contract decides what you keep. Check these points and ask for changes where needed.",
      },
      {
        t: "ul",
        items: [
          "**Account ownership.** Your business should be the owner of the website, domain, hosting, analytics, Google Business Profile and Search Console. Search Console has separate owner and user permission levels, so the agency can be added as a user or delegated owner while you remain the verified owner.",
          "**Content ownership.** Pages and articles you paid for should belong to you and stay on your site if you leave.",
          "**Notice period and minimum term.** A minimum term of a few months is reasonable, because SEO needs time. A long lock-in with no exit for poor delivery is not.",
          "**Reporting.** The contract or scope should say what is reported each month. Ask for the work completed, the changes made to your site, and results measured in enquiries or sales.",
          "**Links.** Ask for a written statement that the firm will not buy links or use link networks for your site.",
        ],
      },
      {
        t: "callout",
        title: "Keep your own logins",
        text: "Create the accounts yourself, with a company email address, and then give the agency access. If an agency sets up analytics or Search Console under its own account, you may lose your data history when you part ways. Google's guidance also says an SEO with access to your server should be willing to explain every change it makes to your site.",
      },
      { t: "img", photo: { id: "photo-1564846824172-dee7b0a26785", alt: "Person at a desk reading and signing the pages of a printed service contract", by: "Leon Seibert", user: "yapics" }, caption: "Read the terms on ownership, notice and reporting before you compare prices." },
      { t: "h2", text: "Red flags that should end the conversation", id: "red-flags" },
      {
        t: "p",
        text: "These warnings come from Google's own documentation, which makes them easy to defend if a salesperson pushes back.",
      },
      {
        t: "ul",
        items: [
          "**Ranking promises.** Google states that no one can promise a number one ranking on Google. It tells site owners to beware of firms that promise rankings, claim a special relationship with Google or advertise a priority submit service.",
          "**Paid links and link schemes.** Google's spam policies list buying or selling links for ranking purposes, excessive link exchanges and automated link building as link spam. Google says sites that break its spam policies may rank lower or not appear in results at all. The risk sits with your site, not the agency's.",
          "**Secret methods.** Google advises care if a company is secretive or will not clearly explain what it intends to do. Its SEO Starter Guide says there are no secrets that will automatically rank a site first.",
          "**Unsolicited emails.** Google tells site owners to be sceptical of unsolicited emails about search engines, including messages that claim your site is not listed.",
          "**Links back to the agency.** Google says you should never have to link to an SEO.",
        ],
      },
      { t: "h2", text: "Questions to ask every agency", id: "questions-to-ask" },
      {
        t: "p",
        text: "Ask each firm the same questions so the answers can be compared. Several of these come from Google's own list of questions for an SEO.",
      },
      {
        t: "ol",
        items: [
          "Can you show examples of previous work, and may I speak to those clients?",
          "Do you follow Google Search Essentials, and how do you earn backlinks?",
          "What results do you expect for a business like mine, in what timeframe, and how do you measure success?",
          "What is your experience in my industry and in Dubai, including Arabic search?",
          "Will you share every change you make to my site and the reasoning behind it?",
          "How do you approach AEO and GEO, and how do you report visibility in AI answers?",
          "What happens to my accounts, content and data if we stop working together?",
        ],
      },
      {
        t: "p",
        text: "Notice whether the agency asks you questions too. Google's guidance says a good SEO should want to know what makes your business unique, who your competitors are and how your customers find you. For a longer list covering all marketing services, see our [questions to ask before hiring a marketing agency](/blog/questions-to-ask-before-hiring-a-marketing-agency-dubai).",
      },
      { t: "h2", text: "How to compare proposals with a scorecard", id: "scorecard" },
      {
        t: "p",
        text: "Proposals arrive in different formats, with different package names, which makes them hard to compare. Score each firm from 1 to 5 on the same criteria. If one criterion matters more to you, count it twice. Decide this before you read the prices.",
      },
      {
        t: "table",
        caption: "Scorecard for comparing SEO agency proposals in Dubai (score each criterion from 1 to 5)",
        head: ["Criterion", "What good looks like", "Warning sign"],
        rows: [
          ["Understanding of your business", "The proposal names your services, your competitors and your goal in plain terms.", "A standard package with your logo added to the cover."],
          ["Scope of work", "Tasks are listed month by month, with who does each one.", "Vague labels such as gold package or full optimisation."],
          ["Proof", "Named references you can call and results shown in live data.", "Screenshots only, or case studies with no client named."],
          ["Method and links", "Work follows Google Search Essentials, and links are earned through content and relationships.", "A fixed number of backlinks each month, or methods the firm will not explain."],
          ["Expected results", "A realistic range with a timeframe and the assumptions behind it.", "A promised position on page one by a set date."],
          ["Reporting", "A monthly report of work done, site changes and enquiries or sales.", "Reports that show rankings only, or no reporting terms at all."],
          ["Ownership", "You own the website, content, analytics and Search Console.", "Accounts created under the agency's own login."],
          ["Contract terms", "A fair minimum term and a clear notice period.", "A long lock-in with no exit for poor delivery."],
          ["Price against scope", "The fee matches the hours and deliverables listed.", "The lowest price with no scope, or a high price with no detail."],
        ],
      },
      {
        t: "p",
        text: "Add up the scores, then look at the price. The cheapest proposal is often the one with the least work in it. The firm with the highest score and a fee you can sustain for a year is usually the better choice.",
      },
      { t: "h2", text: "When a consultant or an in-house hire suits better", id: "consultant-or-in-house" },
      {
        t: "p",
        text: "An agency is not always the right answer. The best choice depends on how much work there is and who can carry it out.",
      },
      {
        t: "ul",
        items: [
          "**An agency** suits a business that needs several skills at once, such as technical work, content, local SEO and reporting, and has no team to do them.",
          "**A consultant** suits a business that has a developer or a writer already and needs senior direction, an audit or a second opinion. You deal with the person who does the thinking. This is how an [SEO expert in Dubai](/services/seo-expert-dubai) usually works.",
          "**An in-house hire** suits a business with a large site, constant content needs and enough work to fill a full-time role.",
        ],
      },
      {
        t: "p",
        text: "Our comparison of an [in-house marketer, an agency and a freelancer](/blog/in-house-marketer-vs-agency-vs-freelancer-dubai) covers the trade-offs in more detail. Whichever model you choose, the same checks apply: proof, clear scope, your ownership of accounts, and no ranking promises.",
      },
      { t: "h2", text: "Putting the method to work", id: "next-steps" },
      {
        t: "p",
        text: "Set your goal and budget, shortlist three or four firms, check their own sites, ask for proof you can verify, read the contract and score the proposals.",
      },
      {
        t: "p",
        text: "If you would like SEODXB on your shortlist, read about our [SEO, AEO and GEO service](/services/seo-aeo-geo) and then [contact us](/contact). Bring the scorecard and hold us to it.",
      },
    ],
    faqs: [
      {
        q: "Which is the best SEO agency in Dubai?",
        a: "There is no single best SEO agency in Dubai for every business. The right firm depends on your goal, your market, your languages and your budget. Use best-of lists only to collect names, then check each firm's proof, contract terms and method yourself, and score the proposals on the same criteria.",
      },
      {
        q: "Can I trust lists of the top SEO companies in Dubai?",
        a: "Treat them with care. Many lists are written by an agency that ranks itself first, and some directories sell featured positions. Few explain how firms were assessed. A list can give you names to research, but it should not make the decision for you.",
      },
      {
        q: "Can an SEO agency promise a number one ranking on Google?",
        a: "No. Google states that no one can promise a number one ranking, and it tells site owners to beware of firms that promise rankings or claim a special relationship with Google. A trustworthy agency gives a realistic range, a timeframe and the assumptions behind it.",
      },
      {
        q: "What should an SEO contract in Dubai include?",
        a: "It should list the scope of work, the monthly reporting, the minimum term and the notice period. It should also confirm that you own the website, the content, analytics, Google Business Profile and Search Console, and that the agency will not buy links for your site.",
      },
      {
        q: "Should I hire an SEO agency, a consultant or an in-house specialist?",
        a: "An agency suits a business that needs several skills and has no team. A consultant suits a business that has people to carry out the work and needs senior direction or an audit. An in-house hire suits a business with enough constant work to fill a full-time role.",
      },
    ],
  },
];
