// Build-only: every route with its title, description and structured data.
import { POSTS, postPath, wordCount } from "./blog/posts";
import { SITE_URL, AUTHOR, AUTHOR_ID, ORG_ID, WEBSITE_ID, CONTACT, PAGES_UPDATED, type Route } from "./site";
import { INDUSTRIES, industryPath } from "./industries";
import { SERVICE_PAGES, servicePath } from "./service-pages";
import { CORE_FAQS } from "./core-faqs";
import { citationLd, industrySources, postSources } from "./citations";
import { INDUSTRY_REVIEWED } from "./sources";
import { PUBLISHED } from "./published";
import { INDUSTRY_PHOTOS, POST_PHOTOS, photoUrl, photographerUrl, type Photo } from "./images";
import type { Post } from "./blog/types";

const photoLd = (ph: Photo) => ({
  "@type": "ImageObject",
  url: photoUrl(ph, 1200, 675),
  caption: ph.alt,
  creditText: `Photo by ${ph.by} on Unsplash`,
  copyrightNotice: `© ${ph.by} / Unsplash`,
  creator: { "@type": "Person", name: ph.by, url: photographerUrl(ph) },
  license: "https://unsplash.com/license",
  acquireLicensePage: "https://unsplash.com/license",
});

// OG card, hero photo and every in-article photo, in reading order.
const postImages = (p: Post) => {
  const inline = p.body.flatMap((b) => (b.t === "img" ? [photoLd(b.photo)] : []));
  const hero = POST_PHOTOS[p.slug];
  if (!hero && !inline.length) return `${SITE_URL}/og/${p.slug}.jpg`;
  return [`${SITE_URL}/og/${p.slug}.jpg`, ...(hero ? [photoLd(hero)] : []), ...inline];
};

const authorLd = () => ({
  "@type": "Person",
  "@id": AUTHOR_ID,
  name: AUTHOR.name,
  url: AUTHOR.url,
  ...(AUTHOR.sameAs.length ? { sameAs: AUTHOR.sameAs } : {}),
});

// Full organisation details live in index.html (on every page) under the same @id.
const ORG = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "SEODXB",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
  sameAs: [CONTACT.linkedin],
  contactPoint: { "@type": "ContactPoint", telephone: "+971521551198", contactType: "customer service", areaServed: "AE", availableLanguage: ["English", "Arabic"] },
};
const WEBSITE_REF = { "@type": "WebSite", "@id": WEBSITE_ID, name: "SEODXB", url: SITE_URL };
// Bare @id reference to the ORG node on the same page; a typed stub would be validated as an incomplete Organization.
const ORG_REF = { "@id": ORG_ID };


const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE_URL + it.path })),
});

const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

// Page node carrying the review date and reviewer shown in the byline on the core and service pages.
const pageLd = (r: Pick<Route, "path" | "title" | "description">, type: string, extra: object = {}) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": SITE_URL + r.path,
  url: SITE_URL + r.path,
  name: r.title,
  description: r.description,
  isPartOf: WEBSITE_REF,
  inLanguage: "en",
  datePublished: PUBLISHED[r.path] ?? PAGES_UPDATED,
  dateModified: PAGES_UPDATED,
  lastReviewed: PAGES_UPDATED,
  reviewedBy: authorLd(),
  publisher: ORG,
  ...extra,
});
const withPageLd = (r: Route, type: string, extra: object = {}): Route => ({ ...r, jsonLd: [pageLd(r, type, extra), ...(r.jsonLd ?? [])] });

const PAGE_ROUTES: Route[] = [
  withPageLd({
    path: "/",
    file: "index.html",
    title: "Marketing Agency & Consultancy in Dubai | SEODXB",
    description:
      "Dubai marketing consultancy for strategy, SEO and AI search, performance ads, websites, content and social. Plans built around revenue, not vanity metrics.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "SEODXB",
        alternateName: "SEO DXB",
        url: SITE_URL,
        description: "Marketing consultancy in Dubai: strategy, SEO, AEO and GEO, performance advertising, websites, content and social media.",
        inLanguage: "en",
        publisher: ORG,
      },
      faqLd(CORE_FAQS["/"]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/services",
    file: "services.html",
    title: "Digital Marketing Services in Dubai | SEODXB",
    description:
      "Digital marketing services in Dubai: strategy, SEO, AEO and GEO, Google and Meta ads, websites, content and social media for UAE businesses.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "SEODXB services",
        itemListElement: SERVICE_PAGES.map((sp, i) => ({ "@type": "ListItem", position: i + 1, name: sp.title.replace(/ \| SEODXB$/, ""), url: SITE_URL + servicePath(sp) })),
      },
      faqLd(CORE_FAQS["/services"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/results",
    file: "results.html",
    title: "How We Deliver Results | SEODXB",
    description:
      "How SEODXB plans, runs and measures marketing work: clear KPIs per channel, monthly reporting and decisions tied to leads and revenue.",
    jsonLd: [faqLd(CORE_FAQS["/results"])],
  }, "WebPage"),
  withPageLd({
    path: "/about",
    file: "about.html",
    title: "About SEODXB | Dubai Marketing Consultancy",
    description:
      "SEODXB is a Dubai marketing consultancy, powered by Listi, helping UAE businesses turn search, ads and content into a steady flow of enquiries.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        ...authorLd(),
        description: "Marketing consultant in Dubai working on SEO, AI search, advertising and lead tracking for UAE businesses, and author of the Listonics guides.",
        worksFor: ORG,
        knowsAbout: ["Marketing strategy", "Search engine optimization", "Generative engine optimization", "Performance advertising"],
      },
      faqLd(CORE_FAQS["/about"]),
    ],
  }, "AboutPage", { mainEntity: ORG }),
  withPageLd({
    path: "/contact",
    file: "contact.html",
    title: "Contact SEODXB | Book a Marketing Consultation",
    description:
      "Tell us about your business and goals. We reply within one working day with a clear next step. Call, WhatsApp or send an enquiry.",
    jsonLd: [faqLd(CORE_FAQS["/contact"])],
  }, "ContactPage", { about: ORG }),
  withPageLd({
    path: "/free-marketing-audit",
    file: "free-marketing-audit.html",
    title: "Free Marketing and SEO Audit in Dubai | SEODXB",
    description:
      "Request a free marketing audit in Dubai. We review your website, tracking, Google and AI search visibility and ads, then tell you what to fix first.",
    jsonLd: [
      faqLd(CORE_FAQS["/free-marketing-audit"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Free marketing audit", path: "/free-marketing-audit" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/ai-search-readiness-checker",
    file: "ai-search-readiness-checker.html",
    title: "Free AI Search Readiness Checker for Websites | SEODXB",
    description:
      "Free AI search readiness checker. Enter a page to see if ChatGPT, Claude, Perplexity and Google AI can read, understand and cite it, with fixes.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${SITE_URL}/ai-search-readiness-checker#app`,
        name: "AI Search Readiness Checker",
        url: `${SITE_URL}/ai-search-readiness-checker`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
        description: "Free AI search readiness checker. Enter a page to see if ChatGPT, Claude, Perplexity and Google AI can read, understand and cite it, with fixes.",
        publisher: ORG_REF,
      },
      faqLd(CORE_FAQS["/ai-search-readiness-checker"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "AI search readiness checker", path: "/ai-search-readiness-checker" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/whatsapp-link-generator",
    file: "whatsapp-link-generator.html",
    title: "Free WhatsApp Link and QR Code Generator | SEODXB",
    description:
      "Free WhatsApp link generator. Create a click-to-chat link and QR code with a pre-filled message and a source label, with no sign-up needed.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${SITE_URL}/whatsapp-link-generator#app`,
        name: "WhatsApp Link and QR Code Generator",
        url: `${SITE_URL}/whatsapp-link-generator`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
        description: "Free WhatsApp link generator. Create a click-to-chat link and QR code with a pre-filled message and a source label, with no sign-up needed.",
        publisher: ORG_REF,
      },
      faqLd(CORE_FAQS["/whatsapp-link-generator"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "WhatsApp link generator", path: "/whatsapp-link-generator" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/google-ads-cost-calculator",
    file: "google-ads-cost-calculator.html",
    title: "Google Ads Cost per Lead and ROAS Calculator | SEODXB",
    description:
      "Free Google Ads calculator. Enter budget, cost per click and conversion rates to see leads, cost per lead, cost per customer and return on ad spend.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${SITE_URL}/google-ads-cost-calculator#app`,
        name: "Google Ads Cost per Lead Calculator",
        url: `${SITE_URL}/google-ads-cost-calculator`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
        description: "Free Google Ads calculator. Enter budget, cost per click and conversion rates to see leads, cost per lead, cost per customer and return on ad spend.",
        publisher: ORG_REF,
      },
      faqLd(CORE_FAQS["/google-ads-cost-calculator"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Google Ads cost calculator", path: "/google-ads-cost-calculator" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/marketing-budget-calculator",
    file: "marketing-budget-calculator.html",
    title: "Marketing Budget Calculator for UAE Businesses | SEODXB",
    description:
      "Free marketing budget calculator. Enter your revenue target, customer value, close rate and cost per lead to see the leads and budget you need.",
    jsonLd: [
      faqLd(CORE_FAQS["/marketing-budget-calculator"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Marketing budget calculator", path: "/marketing-budget-calculator" }]),
    ],
  }, "WebPage"),
  withPageLd({
    path: "/marketing-agency-abu-dhabi",
    file: "marketing-agency-abu-dhabi.html",
    title: "Marketing Agency for Abu Dhabi Businesses | SEODXB",
    description:
      "Marketing strategy, SEO, ads, websites and content for Abu Dhabi and Al Ain businesses, planned around local search areas, regulators and buyers.",
    jsonLd: [
      faqLd(CORE_FAQS["/marketing-agency-abu-dhabi"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Abu Dhabi", path: "/marketing-agency-abu-dhabi" }]),
    ],
  }, "WebPage", { areaServed: { "@type": "City", name: "Abu Dhabi" } }),
];

const latestPost = POSTS.reduce((a, p) => (p.updated > a ? p.updated : a), "");

const BLOG_ROUTES: Route[] = [
  {
    path: "/blog",
    file: "blog.html",
    title: "Digital Marketing & SEO Blog for UAE Businesses | SEODXB",
    description:
      "Practical guides on marketing strategy, SEO and AI search, performance ads and lead tracking for businesses in Dubai and the UAE.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "SEODXB Blog",
        url: `${SITE_URL}/blog`,
        description: "Practical guides on marketing strategy, SEO and AI search, performance ads and lead tracking for businesses in Dubai and the UAE.",
        inLanguage: "en",
        datePublished: PUBLISHED["/blog"],
        dateModified: latestPost,
        publisher: ORG,
        blogPost: POSTS.map((p) => ({
          "@type": "BlogPosting",
          "@id": `${SITE_URL}${postPath(p)}#article`,
          headline: p.title,
          url: SITE_URL + postPath(p),
          image: `${SITE_URL}/og/${p.slug}.jpg`,
          datePublished: p.date,
          dateModified: p.updated,
          author: authorLd(),
          publisher: ORG_REF,
        })),
      },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
    ],
  },
  ...POSTS.map((p): Route => ({
    path: postPath(p),
    file: `blog/${p.slug}.html`,
    title: `${p.seoTitle ?? p.title} | SEODXB`,
    description: p.description,
    ogType: "article",
    image: `/og/${p.slug}.jpg`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${SITE_URL}${postPath(p)}#article`,
        url: SITE_URL + postPath(p),
        headline: p.title,
        description: p.description,
        abstract: p.answer,
        image: postImages(p),
        datePublished: p.date,
        dateModified: p.updated,
        inLanguage: "en",
        wordCount: wordCount(p),
        keywords: p.keywords.join(", "),
        articleSection: p.category,
        mainEntityOfPage: { "@type": "WebPage", "@id": SITE_URL + postPath(p), isPartOf: WEBSITE_REF },
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, name: "SEODXB Blog", url: `${SITE_URL}/blog` },
        author: { ...authorLd(), worksFor: ORG },
        publisher: ORG,
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#short-answer", "h1"] },
        citation: citationLd(postSources(p.slug)),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: p.title, path: postPath(p) },
      ]),
    ],
  })),
];

const INDUSTRIES_TITLE = "Industries We Serve | SEODXB Marketing Consultancy Dubai";
const INDUSTRIES_DESCRIPTION = `SEO, AI search, ads and websites for ${INDUSTRIES.length} UAE industries: healthcare, home services, professional services, education, property, tourism and more.`;

const INDUSTRY_ROUTES: Route[] = [
  {
    path: "/industries",
    file: "industries.html",
    title: INDUSTRIES_TITLE,
    description: INDUSTRIES_DESCRIPTION,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/industries`,
        url: `${SITE_URL}/industries`,
        name: INDUSTRIES_TITLE,
        description: INDUSTRIES_DESCRIPTION,
        isPartOf: WEBSITE_REF,
        inLanguage: "en",
        datePublished: PUBLISHED["/industries"],
        dateModified: INDUSTRY_REVIEWED,
        lastReviewed: INDUSTRY_REVIEWED,
        author: authorLd(),
        reviewedBy: authorLd(),
        publisher: ORG,
        mainEntity: { "@id": `${SITE_URL}/industries#list` },
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${SITE_URL}/industries#list`,
        name: "Industries served by SEODXB",
        itemListElement: INDUSTRIES.map((ind, i) => ({ "@type": "ListItem", position: i + 1, name: ind.name, url: SITE_URL + industryPath(ind) })),
      },
      faqLd(CORE_FAQS["/industries"]),
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }]),
    ],
  },
  ...INDUSTRIES.map((ind): Route => ({
    path: industryPath(ind),
    file: `industries/${ind.slug}.html`,
    title: ind.title,
    description: ind.description,
    image: `/og/industry-${ind.slug}.jpg`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE_URL}${industryPath(ind)}#service`,
        name: `Marketing and SEO for ${ind.name} businesses`,
        serviceType: ["Search engine optimization", "Generative engine optimization", "Performance advertising", "Website design", "Marketing strategy"],
        description: ind.answer,
        audience: { "@type": "BusinessAudience", name: `${ind.name} businesses` },
        areaServed: { "@type": "Country", name: "United Arab Emirates" },
        provider: { ...ORG, "@type": "ProfessionalService", telephone: "+971521551198", address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } },
        url: SITE_URL + industryPath(ind),
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": SITE_URL + industryPath(ind),
        url: SITE_URL + industryPath(ind),
        name: ind.title,
        isPartOf: WEBSITE_REF,
        about: { "@id": `${SITE_URL}${industryPath(ind)}#service` },
        description: ind.description,
        inLanguage: "en",
        datePublished: PUBLISHED[industryPath(ind)] ?? INDUSTRY_REVIEWED,
        dateModified: INDUSTRY_REVIEWED,
        lastReviewed: INDUSTRY_REVIEWED,
        author: authorLd(),
        reviewedBy: authorLd(),
        publisher: ORG,
        citation: citationLd(industrySources(ind.slug)),
        ...(INDUSTRY_PHOTOS[ind.slug] ? { primaryImageOfPage: photoLd(INDUSTRY_PHOTOS[ind.slug]) } : {}),
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#short-answer", "h1"] },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: ind.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Industries", path: "/industries" },
        { name: ind.name, path: industryPath(ind) },
      ]),
    ],
  })),
];

const ADMIN_ROUTE: Route = {
  path: "/admin",
  file: "admin.html",
  title: "Admin | SEODXB",
  description: "SEODXB leads dashboard.",
  hidden: true,
};

const SERVICE_ROUTES: Route[] = SERVICE_PAGES.map((sp) => withPageLd({
  path: servicePath(sp),
  file: `services/${sp.slug}.html`,
  title: sp.title,
  description: sp.description,
  image: `/og/service-${sp.slug}.jpg`,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${servicePath(sp)}#service`,
      name: sp.title.replace(/ \| SEODXB$/, ""),
      description: sp.answer,
      serviceType: sp.title.replace(/ \| SEODXB$/, ""),
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      provider: { ...ORG, "@type": "ProfessionalService", telephone: "+971521551198", address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "What is included",
        itemListElement: sp.deliverables.map((d, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: d.title, description: d.body } })),
      },
      url: SITE_URL + servicePath(sp),
    },
    faqLd(sp.faqs),
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      ...(sp.parent ? (() => { const par = SERVICE_PAGES.find((s) => s.id === sp.parent); return par ? [{ name: par.title.replace(/ \| SEODXB$/, ""), path: servicePath(par) }] : []; })() : []),
      { name: sp.title.replace(/ \| SEODXB$/, ""), path: servicePath(sp) },
    ]),
  ],
}, "WebPage", { about: { "@id": `${SITE_URL}${servicePath(sp)}#service` } }));

// Keep the brand suffix only when the full title still fits in search results.
const fitTitle = (t: string) => (t.length > 60 && t.endsWith(" | SEODXB") ? t.slice(0, -" | SEODXB".length) : t);

const datesFor = (r: Route): Pick<Route, "published" | "modified"> => {
  if (r.hidden) return {};
  const post = POSTS.find((p) => postPath(p) === r.path);
  if (post) return { published: post.date, modified: post.updated };
  const modified = r.path.startsWith("/industries") ? INDUSTRY_REVIEWED : r.path === "/blog" ? latestPost : PAGES_UPDATED;
  return { published: PUBLISHED[r.path] ?? modified, modified };
};

export const ROUTES: Route[] = [...PAGE_ROUTES, ...SERVICE_ROUTES, ...INDUSTRY_ROUTES, ...BLOG_ROUTES, ADMIN_ROUTE].map((r) => ({
  ...r,
  title: fitTitle(r.title),
  ...datesFor(r),
}));

