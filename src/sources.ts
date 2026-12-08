import { GUIDE_SEOCOST_SOURCES } from "./blog/posts-guide-seocost";
import { GUIDE_WEBCOST_SOURCES } from "./blog/posts-guide-webcost";
import { GUIDE_ADSCOST_SOURCES } from "./blog/posts-guide-adscost";
import { GUIDE_DHA_SOURCES } from "./blog/posts-guide-dha";
import { GUIDE_PERMIT_SOURCES } from "./blog/posts-guide-permit";
import { GUIDE_COREUPDATE_SOURCES } from "./blog/posts-guide-coreupdate";
import { GUIDE_AIMODEADS_SOURCES } from "./blog/posts-guide-aimodeads";
import { GUIDE_GBPOFFERS_SOURCES } from "./blog/posts-guide-gbpoffers";
import { GUIDE_REVIEWS_SOURCES } from "./blog/posts-guide-reviews";
import { GUIDE_NEWCO_SOURCES } from "./blog/posts-guide-newco";
import { GUIDE_INHOUSE_SOURCES } from "./blog/posts-guide-inhouse";
import { GUIDE_MUSIC_SOURCES } from "./blog/posts-guide-music";
import { GUIDE_PDPL_SOURCES } from "./blog/posts-guide-pdpl";
import { GUIDE_RAMADAN_SOURCES } from "./blog/posts-guide-ramadan";
import { GUIDE_CALENDAR_SOURCES } from "./blog/posts-guide-calendar";
import { GUIDE_CHATGPTADS_SOURCES } from "./blog/posts-guide-chatgptads";
import { GUIDE_WHATSAPP_SOURCES } from "./blog/posts-guide-whatsapp";
import { GUIDE_SOCIALCOST_SOURCES } from "./blog/posts-guide-socialcost";
import { GUIDE_BUDGET2027_SOURCES } from "./blog/posts-guide-budget2027";
import { GUIDE_BESTSEO_SOURCES } from "./blog/posts-guide-bestseo";

// Official and primary sources cited on industry pages and guides.
// Guides inherit their industry's sources unless listed in POST_SOURCES.
export interface Source {
  name: string;
  url: string;
}

const S = {
  starter: { name: "SEO Starter Guide, Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  helpful: { name: "Creating helpful, reliable, people-first content, Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  ai: { name: "AI features and your website, Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
  sd: { name: "Introduction to structured data, Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
  multi: { name: "Managing multi-regional and multilingual sites, Google Search Central", url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" },
  cwv: { name: "Core Web Vitals, Google Search Central", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
  job: { name: "Job posting structured data, Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/job-posting" },
  gbpRank: { name: "Tips to improve your local ranking on Google, Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
  gbpGuide: { name: "Guidelines for representing your business on Google, Google Business Profile Help", url: "https://support.google.com/business/answer/3038177" },
  conv: { name: "About conversion measurement, Google Ads Help", url: "https://support.google.com/google-ads/answer/1722022" },
  ga4: { name: "Introducing the next generation of Google Analytics, Analytics Help", url: "https://support.google.com/analytics/answer/10089681" },
  fta: { name: "Federal Tax Authority (UAE)", url: "https://tax.gov.ae" },
  mof: { name: "Ministry of Finance (UAE)", url: "https://mof.gov.ae" },
  moec: { name: "Ministry of Economy (UAE)", url: "https://www.moec.gov.ae" },
  mohre: { name: "Ministry of Human Resources and Emiratisation (MOHRE)", url: "https://www.mohre.gov.ae" },
  dld: { name: "Dubai Land Department", url: "https://dubailand.gov.ae" },
  det: { name: "Dubai Department of Economy and Tourism (DET)", url: "https://www.dubaidet.gov.ae" },
  dm: { name: "Dubai Municipality", url: "https://www.dm.gov.ae" },
  rta: { name: "Roads and Transport Authority (RTA), Dubai", url: "https://www.rta.ae" },
  khda: { name: "Knowledge and Human Development Authority (KHDA), Dubai", url: "https://www.khda.gov.ae" },
  adek: { name: "Abu Dhabi Department of Education and Knowledge (ADEK)", url: "https://www.adek.gov.ae" },
  moe: { name: "Ministry of Education (UAE)", url: "https://www.moe.gov.ae" },
  dha: { name: "Dubai Health Authority (DHA)", url: "https://www.dha.gov.ae" },
  doh: { name: "Department of Health, Abu Dhabi", url: "https://www.doh.gov.ae" },
  mohap: { name: "Ministry of Health and Prevention (MOHAP)", url: "https://mohap.gov.ae" },
  moj: { name: "Ministry of Justice (UAE)", url: "https://www.moj.gov.ae" },
  lad: { name: "Legal Affairs Department, Government of Dubai", url: "https://legal.dubai.gov.ae" },
  difc: { name: "Dubai International Financial Centre (DIFC)", url: "https://www.difc.ae" },
  adgm: { name: "Abu Dhabi Global Market (ADGM)", url: "https://www.adgm.com" },
  cbuae: { name: "Central Bank of the UAE (insurance regulator)", url: "https://www.centralbank.ae" },
  uae: { name: "The official portal of the UAE Government (u.ae)", url: "https://u.ae" },
  iata: { name: "International Air Transport Association (IATA)", url: "https://www.iata.org" },
  icp: { name: "Federal Authority for Identity, Citizenship, Customs and Port Security (ICP)", url: "https://icp.gov.ae" },
  dct: { name: "Department of Culture and Tourism, Abu Dhabi", url: "https://dct.gov.ae" },
  dwtc: { name: "Dubai World Trade Centre (DWTC)", url: "https://www.dwtc.com" },
  listonics: { name: "Listonics: services and company information (llms.txt)", url: "https://listonics.com/llms.txt" },
  listonicsAbout: { name: "About Listonics", url: "https://listonics.com/about/" },
  listi: { name: "Listi Partners Portal", url: "https://listi.ae/" },
  fofLlms: { name: "Food On Focus Media: company information and pages (llms.txt)", url: "https://foodonfocus.com/llms.txt" },
  fofAbout: { name: "About Food On Focus Media", url: "https://foodonfocus.com/about-us/" },
  incArabia: { name: "Inc. Arabia: Women of Influence 2026, Logeswari K. M.", url: "https://en.incarabia.com/inc-arabia%E2%80%99s-women-of-influence-2026-food-on-focus-medias-zarak-media-and-zarak-events-logeswari-k-m-882495.html" },
  zarakLlms: { name: "Zarak Events: services, work and articles (llms.txt)", url: "https://www.zarakevents.com/llms.txt" },
  zarakHome: { name: "Zarak Events website", url: "https://www.zarakevents.com/" },
  dewa: { name: "Dubai Electricity and Water Authority (DEWA)", url: "https://www.dewa.gov.ae" },
  dcd: { name: "Dubai Civil Defence", url: "https://www.dcd.gov.ae" },
} satisfies Record<string, Source>;

export const INDUSTRY_SOURCES: Record<string, Source[]> = {
  "real-estate": [S.dld, S.gbpRank, S.helpful],
  construction: [S.dm, S.gbpRank, S.helpful],
  "car-dealers": [S.rta, S.gbpRank, S.gbpGuide],
  "cleaning-companies": [S.det, S.gbpRank, S.gbpGuide],
  "maid-services": [S.mohre, S.gbpRank, S.gbpGuide],
  "painting-carpentry": [S.det, S.gbpRank, S.gbpGuide],
  "home-furniture": [S.det, S.gbpRank, S.sd],
  education: [S.khda, S.adek, S.moe, S.helpful],
  "spas-wellness": [S.dm, S.gbpRank, S.gbpGuide],
  "beauty-salons": [S.dm, S.gbpRank, S.gbpGuide],
  "holistic-healing": [S.dha, S.doh, S.helpful],
  "mental-health-therapists": [S.dha, S.doh, S.helpful],
  "yoga-studios": [S.gbpRank, S.gbpGuide, S.helpful],
  "hospitals-clinics": [S.dha, S.doh, S.mohap, S.helpful],
  "dental-clinics": [S.dha, S.doh, S.gbpRank],
  "cardiology-heart-clinics": [S.dha, S.doh, S.helpful],
  "gyms-fitness": [S.gbpRank, S.gbpGuide, S.conv],
  restaurants: [S.dm, S.gbpRank, S.sd],
  hotels: [S.det, S.gbpRank, S.multi],
  "dermatology-clinics": [S.dha, S.doh, S.helpful],
  "physiotherapy-clinics": [S.dha, S.doh, S.gbpRank],
  "aesthetic-clinics": [S.dha, S.doh, S.mohap, S.helpful],
  "ac-maintenance": [S.det, S.gbpRank, S.gbpGuide],
  "pest-control": [S.dm, S.gbpRank, S.gbpGuide],
  "movers-packers": [S.det, S.gbpRank, S.gbpGuide],
  "business-setup-consultants": [S.det, S.moec, S.uae, S.helpful],
  "accounting-firms": [S.moec, S.fta, S.helpful],
  "vat-corporate-tax-consultants": [S.fta, S.mof, S.helpful],
  "interior-design": [S.dm, S.gbpRank, S.helpful],
  "car-rental": [S.rta, S.gbpRank, S.conv],
  "tuition-centres": [S.khda, S.gbpRank, S.helpful],
  "certification-training": [S.khda, S.helpful, S.sd],
  "desert-safari": [S.det, S.gbpRank, S.multi],
  "yacht-charters": [S.det, S.gbpRank, S.multi],
  "recruitment-agencies": [S.mohre, S.job, S.helpful],
  "property-management": [S.dld, S.gbpRank, S.helpful],
  "holiday-homes": [S.det, S.gbpRank, S.sd],
  "coworking-spaces": [S.det, S.gbpRank, S.gbpGuide],
  "law-firms": [S.moj, S.lad, S.difc, S.adgm],
  "insurance-brokers": [S.cbuae, S.dha, S.doh, S.helpful],
  "travel-agencies": [S.det, S.iata, S.gbpRank, S.helpful],
  "event-management": [S.det, S.dct, S.gbpRank, S.helpful],
  "mep-contractors": [S.dm, S.dewa, S.dcd, S.helpful],
};

export const POST_SOURCES: Record<string, Source[]> = {
  "questions-to-ask-before-hiring-a-marketing-agency-dubai": [S.helpful, S.starter],
  "get-recommended-by-chatgpt-google-ai-overviews": [S.ai, S.sd, S.helpful],
  "track-whatsapp-call-form-leads-uae": [S.conv, S.ga4],
  "google-business-profile-setup-checklist-dubai": [S.gbpRank, S.gbpGuide],
  "how-much-should-a-uae-business-spend-on-marketing": [S.conv, S.helpful],
  "seo-vs-google-ads-dubai-which-first": [S.starter, S.conv],
  "arabic-english-bilingual-website-seo-uae": [S.multi, S.starter],
  "website-traffic-but-no-enquiries-conversion-checklist": [S.cwv, S.ga4, S.conv],
  "seo-vs-aeo-vs-geo-explained": [S.starter, S.ai, S.sd],
  "job-posting-seo-attract-candidates-uae": [S.job, S.mohre],
  "trakheesi-permit-property-advertising-dubai": [S.dld, S.uae],
  "landlord-content-ejari-rental-index-property-managers": [S.dld, S.helpful],
  "dtcm-holiday-home-licence-guide-operators": [S.det, S.uae],
  "pro-services-marketing-dubai": [S.mohre, S.uae, S.gbpRank],
  "abu-dhabi-business-setup-leads": [S.uae, S.adgm, S.gbpGuide],
  "marketing-company-formation-to-foreign-founders": [S.uae, S.moec, S.multi],
  "audit-firm-marketing-dubai": [S.moec, S.fta, S.helpful],
  "bookkeeping-services-marketing-dubai": [S.fta, S.helpful],
  "vat-consultant-marketing-dubai": [S.fta, S.gbpRank, S.helpful],
  "e-invoicing-services-marketing-uae": [
    { name: "Ministry of Finance announces targeted amendments to eInvoicing system decisions (UAE Ministry of Finance)", url: "https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/" },
    { name: "UAE: Phased implementation of e-invoicing beginning January 1, 2027 (KPMG)", url: "https://kpmg.com/us/en/taxnewsflash/news/2026/07/tnf-uae-phased-implementation-of-e-invoicing-beginning-january-1-2027.html" },
    S.mof, S.fta, S.ai,
  ],
  "tax-consultant-marketing-uae": [S.fta, S.mof, S.helpful],
  "law-firm-practice-area-pages-seo": [S.moj, S.lad, S.sd, S.ai],
  "ethical-marketing-for-therapists-uae": [S.dha, S.doh, S.helpful],
  "medical-tourism-marketing-uae-hospitals": [S.dha, S.doh, S.mohap, S.multi],
  "medical-content-eeat-hospital-websites": [S.helpful, S.dha, S.doh, S.sd],
  "hospital-local-seo-multiple-locations-departments": [S.gbpGuide, S.gbpRank, S.dha],
  "school-admissions-funnel-dubai": [S.khda, S.adek, S.conv],
  "school-marketing-relocating-families-uae": [S.khda, S.adek, S.moe, S.multi],
  "school-website-pages-that-rank-uae": [S.khda, S.adek, S.sd, S.helpful],
  "listonics-office-it-services-dubai": [S.listonics, S.listonicsAbout, S.listi],
  "food-on-focus-media-fb-creative-agency-dubai": [S.fofLlms, S.fofAbout, S.incArabia],
  "zarak-events-event-management-agency-dubai": [S.zarakLlms, S.zarakHome, S.incArabia],
  "holiday-package-pages-seo-uae": [S.sd, S.multi, S.helpful],
  "wedding-planner-marketing-dubai": [S.det, S.gbpRank, S.gbpGuide],
  "exhibition-stand-builder-marketing-dubai": [S.dwtc, S.helpful, S.conv],
  "how-travel-agencies-get-more-bookings-uae": [S.det, S.icp, S.gbpRank, S.helpful],
  "corporate-travel-management-marketing-uae": [S.iata, S.helpful, S.conv],
  "seo-cost-dubai": GUIDE_SEOCOST_SOURCES,
  "website-cost-dubai": GUIDE_WEBCOST_SOURCES,
  "google-ads-cost-dubai": GUIDE_ADSCOST_SOURCES,
  "dha-mohap-healthcare-advertising-rules-clinics": GUIDE_DHA_SOURCES,
  "uae-advertiser-permit-influencer-marketing-businesses": GUIDE_PERMIT_SOURCES,
  "google-november-2026-core-update-uae-businesses": GUIDE_COREUPDATE_SOURCES,
  "google-ai-mode-ads-uae-advertisers": GUIDE_AIMODEADS_SOURCES,
  "google-business-profile-offers-ai-answers": GUIDE_GBPOFFERS_SOURCES,
  "get-more-google-reviews-dubai": GUIDE_REVIEWS_SOURCES,
  "marketing-new-company-dubai-first-90-days": GUIDE_NEWCO_SOURCES,
  "in-house-marketer-vs-agency-vs-freelancer-dubai": GUIDE_INHOUSE_SOURCES,
  "uae-music-licensing-business-social-media-video": GUIDE_MUSIC_SOURCES,
  "uae-pdpl-marketing-consent-guide": GUIDE_PDPL_SOURCES,
  "ramadan-2027-marketing-plan-uae": GUIDE_RAMADAN_SOURCES,
  "uae-marketing-calendar-2027": GUIDE_CALENDAR_SOURCES,
  "chatgpt-ads-uae-guide": GUIDE_CHATGPTADS_SOURCES,
  "whatsapp-marketing-rules-uae": GUIDE_WHATSAPP_SOURCES,
  "social-media-management-cost-dubai": GUIDE_SOCIALCOST_SOURCES,
  "marketing-budget-2027-uae-plan": GUIDE_BUDGET2027_SOURCES,
  "best-seo-agency-dubai-how-to-choose": GUIDE_BESTSEO_SOURCES,
};

// Date the industry pages were last reviewed for accuracy.
export const INDUSTRY_REVIEWED = "2026-09-27";

export const GENERAL_SOURCES: Source[] = [S.helpful, S.starter];
