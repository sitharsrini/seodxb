import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_PDPL_SOURCES: Source[] = [
  { name: "Data protection laws, the official portal of the UAE Government (u.ae)", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
  { name: "Federal Decree by Law No. 45 of 2021 Concerning the Protection of Personal Data, UAE Legislation portal", url: "https://uaelegislation.gov.ae/en/legislations/1972" },
  { name: "Cabinet Resolution No. 56 of 2024 on marketing by phone calls, UAE Legislation portal", url: "https://uaelegislation.gov.ae/en/legislations/2519" },
  { name: "Mohammed bin Rashid approves establishing Artificial Intelligence and Data Authority, Emirates News Agency (WAM)", url: "https://www.wam.ae/en/article/c0pz7ku-mohammed-bin-rashid-approves-establishing" },
  { name: "UAE establishes new federal authority for AI and data, Al Tamimi & Company", url: "https://www.tamimi.com/law_update_articles/uae-establishes-new-federal-authority-for-ai-and-data-a-significant-step-in-the-evolution-of-digital-regulation/" },
  { name: "UAE: Cookies, Online Tracking and Direct Marketing, Baker McKenzie Global Data and Cyber Handbook", url: "https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/uae/topics/cookies-online-tracking-and-direct-marketing" },
  { name: "Office of Data Protection, Abu Dhabi Global Market (ADGM)", url: "https://www.adgm.com/operating-in-adgm/office-of-data-protection/overview" },
];

const D = "2026-11-30";

export const GUIDE_PDPL_POSTS: Post[] = [
  {
    slug: "uae-pdpl-marketing-consent-guide",
    title: "UAE PDPL for Marketers: Consent, Lead Forms, Cookies and Contact Lists Explained",
    seoTitle: "UAE PDPL for Marketing: Consent and Lead Forms",
    description:
      "A plain guide to the UAE Personal Data Protection Law for marketers: consent, lead forms, cookies and pixels, CRM and WhatsApp lists, with a checklist.",
    category: "Strategy",
    date: D,
    updated: D,
    answer:
      "The UAE Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, has been in force since 2 January 2022. Its starting rule is that personal data may not be processed without the owner's consent, with a short list of exceptions. For marketers, that means clear opt-in wording on lead forms, an easy way to withdraw, a privacy notice that matches what you really do, and care with pixels and contact lists. Law firm commentary says the executive regulations had still not been issued in 2026.",
    keywords: ["uae pdpl marketing", "uae personal data protection law consent", "pdpl lead forms uae", "cookie consent uae", "pdpl executive regulations", "marketing consent uae"],
    takeaways: [
      "The PDPL has been in force since 2 January 2022, and its starting rule is consent before personal data is processed.",
      "Law firm commentary in 2026 says the executive regulations had not yet been issued, so several practical details are still open.",
      "The law gives people the right to withdraw consent at any time and to stop processing for direct marketing.",
      "DIFC and ADGM have their own data protection laws and regulators, so check which regime applies to your company.",
      "Clear opt-in wording, a truthful privacy notice and a record of consent are sensible steps under every version of the rules.",
    ],
    body: [
      {
        t: "p",
        text: "Every lead form, tracking pixel and WhatsApp broadcast list handles personal data. In the UAE, that data is covered by a federal law that many marketing teams have heard of but few have read. This guide explains what the UAE Personal Data Protection Law says about consent and marketing, what is still waiting for detailed rules, and what you can put right on your website and lead forms this month.",
      },
      {
        t: "callout",
        title: "General information, not legal advice",
        text: "This guide is general information and is not legal advice. SEODXB is a marketing consultancy, not a law firm. It is based on the published law, official government pages and law firm commentary available on the date shown. Parts of the framework are still being completed, so confirm the current position with the federal data authority, or with a lawyer, before you rely on it.",
      },
      { t: "h2", text: "What the PDPL is and who it applies to", id: "what-it-is" },
      {
        t: "p",
        text: "The PDPL is Federal Decree-Law No. 45 of 2021 Concerning the Protection of Personal Data. The UAE Legislation portal records that it was published in the Official Gazette in September 2021 and took effect on 2 January 2022. The UAE Government portal describes it as an integrated framework to keep information confidential and protect the privacy of individuals in the UAE.",
      },
      {
        t: "p",
        text: "Personal data is any information that relates to an identified or identifiable person. For a marketing team, that covers names, phone numbers, email addresses, enquiry details and, in many cases, online identifiers collected by tracking tools.",
      },
      {
        t: "p",
        text: "The law applies to the processing of personal data by electronic systems or by other means. According to the text on the UAE Legislation portal, it covers controllers and processors located in the UAE, and also those located outside the UAE who process the personal data of people inside the country. So an overseas company that runs lead generation campaigns aimed at UAE residents should not assume it is outside the law.",
      },
      {
        t: "p",
        text: "The law also lists what it does not cover. The exclusions include government data, personal health data and personal banking and credit data where separate legislation already regulates them, and companies in free zones that have their own data protection legislation. That last point matters for firms in the DIFC and ADGM, which we cover below.",
      },
      { t: "h2", text: "Where the executive regulations and the regulator stand", id: "current-status" },
      {
        t: "p",
        text: "This is the part of the picture that changes, so we will be careful about it. The PDPL leaves many practical details to executive regulations. A note from Al Tamimi & Company, written after a new federal authority was announced in June 2026, said that although the PDPL came into force on 2 January 2022, the executive regulations had not yet been issued at the time of writing. The firm said this had created uncertainty about implementation, enforcement and practical compliance requirements.",
      },
      {
        t: "p",
        text: "When we prepared this guide in November 2026, we did not find an official announcement that the executive regulations had been issued. Some websites state that they have been, and quote different decision numbers for them. Because those claims conflict with each other and with law firm commentary, treat them with caution and check the UAE Legislation portal yourself.",
      },
      {
        t: "p",
        text: "The regulator is also changing. The UAE Government portal describes the UAE Data Office as the federal data regulator, with responsibility for policies, standards, complaints and guidance under the law. On 14 June 2026, the Emirates News Agency reported that the establishment of an Artificial Intelligence and Data Authority had been approved. Al Tamimi & Company notes that the new authority brings together the functions of three bodies, one of which is the UAE Data Office.",
      },
      {
        t: "callout",
        title: "What we could not confirm",
        text: "We could not confirm a published schedule of penalties under the PDPL, a date for the executive regulations, or any public enforcement decision. Commentary also describes a compliance period that begins when the regulations are issued. We do not quote fines or deadlines here because we could not trace them to an official source. Confirm these points with the authority or a lawyer.",
      },
      {
        t: "p",
        text: "The law is in force and the detailed rules could arrive at any time, so work that follows its plain principles now will not be wasted.",
      },
      { t: "h2", text: "Consent is the starting rule", id: "consent-rule" },
      {
        t: "p",
        text: "The UAE Government portal sums up the core rule in one line: the law prohibits the processing of personal data without the consent of its owner, except in some cases. The law lists those cases. They include processing that is needed to perform a contract with the person, to meet a legal obligation, or to protect the public interest.",
      },
      {
        t: "p",
        text: "Marketers who know European rules often look for a legitimate interests basis that would let them send marketing to existing customers. Law firm commentary on the PDPL points out that the federal law does not offer a general alternative of that kind for marketing, even where there is an existing customer relationship. In practice, plan on consent for marketing.",
      },
      {
        t: "p",
        text: "The law also sets conditions for consent to be valid. In summary:",
      },
      {
        t: "ul",
        items: [
          "The business must be able to prove that the person consented.",
          "The request must be clear, simple, unambiguous and easy to access, whether it is in writing or in electronic form.",
          "Consent should come from a clear action by the person, which is why commentary advises against boxes that are ticked in advance.",
          "The request must tell the person that they have the right to withdraw, and withdrawing must be easy.",
        ],
      },
      {
        t: "p",
        text: "People may withdraw consent at any time. Commentary on the law also describes a specific right to object to, and stop, the processing of personal data for direct marketing purposes. Separately, the UAE Government portal notes that the consumer protection law protects consumers' data and prohibits suppliers from using it for marketing.",
      },
      {
        t: "img",
        photo: { id: "photo-1486312338219-ce68d2c6f44d", alt: "Hands typing personal details into an online enquiry form on a laptop keyboard", by: "Glenn Carstens-Peters", user: "glenncarstenspeters" },
        caption: "A lead form is the point where most marketing consent is collected, so the wording beside the button matters.",
      },
      { t: "h2", text: "How to set up a lead form", id: "lead-forms" },
      {
        t: "p",
        text: "A lead form does two different jobs, and it helps to separate them. The first job is answering the enquiry. When someone asks for a quote, you need their details to reply. The second job is future marketing, such as newsletters, offers and remarketing. The first is tied to the request the person has made. The second needs its own clear consent.",
      },
      {
        t: "ol",
        items: [
          "Ask only for the fields you need to answer the enquiry. Every extra field is extra data to protect.",
          "State beside the button what will happen, for example that you will contact the person about this enquiry by phone, email or WhatsApp.",
          "Add a separate, unticked box for marketing messages, and name the channels you will use.",
          "Link to the privacy notice next to the form, not only in the footer.",
          "Store the date, time, form version and consent wording with each lead in your CRM.",
          "Make sure native lead forms on Meta, TikTok, LinkedIn and Google carry the same consent wording and privacy link as your website.",
        ],
      },
      {
        t: "p",
        text: "The fifth step is the one most businesses miss. We build this into [lead tracking and attribution](/services/lead-tracking-and-attribution) set-ups, and into the forms on every [landing page](/services/landing-page-design) we design.",
      },
      { t: "h2", text: "Cookies, pixels and analytics", id: "cookies-pixels" },
      {
        t: "p",
        text: "The PDPL does not have a separate chapter on cookies. Law firm commentary takes the view that cookies and similar tools are caught by the general rules when they collect data that can identify a person. Advertising pixels, remarketing tags and analytics tools that build a profile of a visitor are the clearest examples.",
      },
      {
        t: "p",
        text: "Until detailed rules or guidance say otherwise, a cautious set-up looks like this:",
      },
      {
        t: "ul",
        items: [
          "Show a consent banner that explains, in plain words, which tools you use and why.",
          "Let visitors accept or refuse advertising and analytics tags separately from the tags the site needs in order to work.",
          "Use your tag manager so that advertising pixels load only after the visitor agrees.",
          "List the tools in your privacy notice, and name the companies that receive the data.",
          "Review the list twice a year, because old tags from past campaigns tend to stay on a site.",
        ],
      },
      {
        t: "p",
        text: "A consent banner will reduce the data that reaches your ad platforms, and that affects reporting. It is better to plan for this in your [analytics and reporting](/services/marketing-analytics-and-reporting) than to discover it later. The law also has rules on sending personal data outside the UAE. Most marketing tools store data abroad, so keep a list of where each one holds its data and ask your lawyer how the transfer rules apply.",
      },
      { t: "h2", text: "CRM records, WhatsApp lists and bought data", id: "crm-whatsapp-lists" },
      {
        t: "p",
        text: "The principles of the law apply to the lists you already hold, not only to new leads. Data should be collected for a clear purpose, kept accurate, kept secure and not held for longer than it is needed.",
      },
      {
        t: "ul",
        items: [
          "**CRM hygiene:** record the source and consent status of every contact, and remove or archive contacts you no longer need.",
          "**WhatsApp broadcasts:** send marketing messages only to people who agreed to receive them on WhatsApp, and act on every request to stop. Our guide to [WhatsApp marketing rules in the UAE](/blog/whatsapp-marketing-rules-uae) covers this channel in detail.",
          "**Purchased lists:** a list bought from a third party rarely comes with proof that each person agreed to hear from you. Without that proof, you cannot show consent.",
          "**Marketing phone calls:** a separate Cabinet resolution regulates marketing by phone calls in the UAE, so check that as well before you run a calling campaign.",
          "**Access:** limit who can export contacts, and remove access when a staff member or agency stops working with you.",
        ],
      },
      {
        t: "p",
        text: "Some sectors carry extra duties. Health data has its own federal legislation, and healthcare advertising has its own approval rules, which we explain in our guide to [DHA and MOHAP advertising rules for clinics](/blog/dha-mohap-healthcare-advertising-rules-clinics).",
      },
      {
        t: "img",
        photo: { id: "photo-1592890288564-76628a30a657", alt: "Person reading a promotional message that has arrived on a smartphone", by: "Jonas Leupe", user: "jonasleupe" },
        caption: "A marketing message should reach only people who agreed to receive it on that channel.",
      },
      { t: "h2", text: "What a privacy notice should cover", id: "privacy-notice" },
      {
        t: "p",
        text: "The law gives people the right to obtain information about how their data is used. A privacy notice is how most businesses meet that expectation. Write it in plain language, describe what your business really does, and ask a lawyer to review the final text. At a minimum, cover:",
      },
      {
        t: "ul",
        items: [
          "Who you are and how to contact you about personal data.",
          "What data you collect, through forms, calls, chat and tracking tools.",
          "Why you collect it, with marketing listed as its own purpose.",
          "Who you share it with, such as ad platforms, your CRM provider and agencies.",
          "Whether data is stored or sent outside the UAE.",
          "How long you keep it.",
          "The rights people have, including how to withdraw consent and stop marketing.",
        ],
      },
      { t: "h2", text: "DIFC and ADGM have their own regimes", id: "difc-adgm" },
      {
        t: "p",
        text: "The federal PDPL excludes free zone companies that are covered by their own data protection legislation. The two financial free zones are the main examples. The Dubai International Financial Centre has its Data Protection Law, DIFC Law No. 5 of 2020, which the UAE Government portal lists among the country's data protection laws. Abu Dhabi Global Market has its own data protection regulations, supervised by its Office of Data Protection.",
      },
      {
        t: "p",
        text: "Both regimes are established, with their own regulators, guidance and enforcement powers. If your company is licensed in the DIFC or ADGM, start with that free zone's rules. If you have a mainland entity and a free zone entity, or you market from a free zone to customers across the UAE, ask a lawyer which regime applies to which activity.",
      },
      { t: "h2", text: "A checklist for your website and lead forms", id: "website-checklist" },
      {
        t: "ol",
        items: [
          "List every place you collect personal data: forms, chat, call tracking, WhatsApp, events and ad platform lead forms.",
          "Cut each form down to the fields you need.",
          "Add clear wording beside each button, plus a separate unticked marketing box.",
          "Store proof of consent with each lead.",
          "Set tags to wait for consent before advertising and analytics tools load.",
          "Rewrite the privacy notice so that it matches your real tools and practices.",
          "Put an unsubscribe link or a stop instruction in every marketing message, and test that it works.",
          "Name one person who handles requests to withdraw consent or delete data.",
          "Check which regime applies to you: federal, DIFC or ADGM.",
          "Set a reminder to check for the executive regulations every quarter.",
        ],
      },
      {
        t: "p",
        text: "Most of this is website and tracking work, not legal drafting. A lawyer should confirm the wording and the legal position. A marketing team can then build the forms, the tag set-up and the CRM fields so that the promise in the notice matches what the site does. If you would like help with that part during a [website build](/services/website-design-and-development) or a tracking review, [contact SEODXB](/contact).",
      },
    ],
    faqs: [
      {
        q: "Is the UAE PDPL in force?",
        a: "Yes. Federal Decree-Law No. 45 of 2021 took effect on 2 January 2022, according to the UAE Legislation portal and the UAE Government portal. Law firm commentary published in 2026 said the executive regulations, which fill in practical details, had not yet been issued. Check the UAE Legislation portal for the current status.",
      },
      {
        q: "Do I need consent to send marketing emails or WhatsApp messages in the UAE?",
        a: "The starting rule of the PDPL is that personal data may not be processed without the owner's consent, apart from listed exceptions. Law firm commentary says the federal law offers no general alternative basis for marketing, so plan on clear opt-in consent and an easy way to stop.",
      },
      {
        q: "Does the UAE PDPL require a cookie banner?",
        a: "The law has no chapter that deals only with cookies. Commentary says tracking tools that collect data able to identify a person fall under the general consent rule. A banner that lets visitors agree to advertising and analytics tags before they load is the cautious approach until official guidance says otherwise.",
      },
      {
        q: "Does the PDPL apply to companies in the DIFC or ADGM?",
        a: "The federal law excludes free zone companies that have their own data protection legislation. The DIFC and ADGM each have their own data protection law and regulator. A company licensed there should start with that free zone's rules and take advice where it also operates on the mainland.",
      },
      {
        q: "What are the penalties for breaking the UAE PDPL?",
        a: "We could not find an official published schedule of penalties under the PDPL when we prepared this guide. Figures quoted on some websites could not be traced to an official source, so we do not repeat them. Confirm the position with the federal data authority or a lawyer.",
      },
    ],
  },
];
