import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_INHOUSE_SOURCES: Source[] = [
  { name: "Salary Guide United Arab Emirates 2025, Cooper Fitch (PDF)", url: "https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf" },
  { name: "UAE salary guides, latest editions, Cooper Fitch", url: "https://cooperfitch.ae/salary-guides/united-arab-emirates/" },
  { name: "Average Digital Marketing Manager Salary in United Arab Emirates, PayScale", url: "https://www.payscale.com/research/AE/Job=Digital_Marketing_Manager/Salary" },
  { name: "UAE end-of-service gratuity: How much are employees entitled to and when must it be paid?, Gulf News", url: "https://gulfnews.com/uae/government/uae-end-of-service-gratuity-how-much-are-employees-entitled-to-and-when-must-it-be-paid-1.500719938" },
  { name: "Health Insurance Scheme, Ministry of Human Resources and Emiratisation (MOHRE)", url: "https://mohre.gov.ae/en/media-center/awareness-and-guidance/health-insurance-scheme.aspx" },
  { name: "Is it legal for employers in the UAE to deduct visa costs from your salary?, Gulf News", url: "https://gulfnews.com/living-in-uae/ask-us/is-it-legal-for-employers-in-the-uae-to-deduct-visa-costs-from-your-salary-1.500098387" },
  { name: "Work permits, the official portal of the UAE Government (u.ae)", url: "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/work-permits" },
];

const D = "2026-11-30";

export const GUIDE_INHOUSE_POSTS: Post[] = [
  {
    slug: "in-house-marketer-vs-agency-vs-freelancer-dubai",
    title: "In-House Marketer vs Agency vs Freelancer in Dubai: How to Choose",
    seoTitle: "In-House Marketer vs Agency vs Freelancer in Dubai",
    description:
      "An honest guide for UAE business owners: what an employee, an agency and a freelancer are each good at, the true cost of hiring, and which fits your stage.",
    category: "Strategy",
    date: D,
    updated: D,
    answer:
      "Choose by the work you need, not by the label. An in-house marketer suits a business with steady daily marketing work and someone to manage it. An agency or consultancy suits work that needs several skills at once, such as SEO, ads and tracking. A freelancer suits one clear, limited task. In the UAE, an employee also costs more than the salary, because the employer pays for the work permit and visa, health insurance, end-of-service gratuity and tools. Many businesses end up with a mix.",
    keywords: ["in-house marketer vs agency dubai", "marketing agency vs freelancer dubai", "hire a marketing manager or agency uae", "cost of hiring a marketer in dubai", "outsource marketing dubai"],
    takeaways: [
      "No option is best for everyone. The right choice depends on how much work there is, how many skills it needs and who will manage it.",
      "A UAE employee costs more than the salary: add the work permit and visa, health insurance, end-of-service gratuity, tools and management time.",
      "One marketer rarely covers strategy, SEO, ads, design, content and tracking well, so a single hire often still needs outside specialists.",
      "A freelancer is good value for one defined task, but the business carries more risk on continuity and coordination.",
      "An agency or consultant is the wrong choice when the offer is not yet clear, when nobody can answer leads, or when the budget is too small for the scope.",
    ],
    body: [
      {
        t: "p",
        text: "At some point every growing business in the UAE asks the same question. Should we hire a marketing person, pay an agency, or find a freelancer? Each group will tell you that its own model is the best one. We are a marketing consultancy, so we have an interest too. This guide tries to be fair about it, including the cases where hiring us, or any outside firm, would be the wrong decision.",
      },
      {
        t: "callout",
        title: "About the figures in this guide",
        text: "The salary figures below are published estimates from recruitment and salary survey sources. They are not SEODXB prices and not a quote. The notes on gratuity, health insurance and visa costs are general information based on official and news sources, not legal or HR advice. Confirm the current rules with the Ministry of Human Resources and Emiratisation (MOHRE) or your free zone authority before you hire.",
      },
      { t: "h2", text: "The three options in plain terms", id: "three-options" },
      {
        t: "table",
        caption: "In-house marketer, agency and freelancer compared",
        head: ["Option", "What it is", "How you pay", "Who manages the work", "Who carries the risk"],
        rows: [
          ["In-house marketer", "An employee on your payroll and visa who works only for you.", "Salary plus all the employment costs.", "You direct the work every day.", "You."],
          ["Agency or consultancy", "A company that gives you part of the time of several specialists.", "A monthly fee or a project fee.", "The firm manages its specialists.", "The firm. You pay more per hour so that it does."],
          ["Freelancer", "An independent individual with one person's skill.", "By the task, the hour or the month.", "You manage that person yourself.", "Mostly you, which is why the price is lower."],
        ],
      },
      {
        t: "p",
        text: "The real difference is not the price. It is who carries the risk and who does the managing. With an employee, you carry both. With an agency, you pay more per hour so that the firm carries them. With a freelancer, the price is lower because most of the risk and the coordination stay with you.",
      },
      { t: "h2", text: "What an in-house marketer does well, and where one person struggles", id: "in-house-marketer" },
      {
        t: "p",
        text: "An employee learns your business in a way no outside firm can. They sit near the sales team, hear customer calls and can react the same day. They are the right choice for work that is daily and needs internal knowledge.",
      },
      {
        t: "ul",
        items: [
          "Good at: daily social media and community replies, coordinating events and suppliers, briefing sales, keeping the website and price lists current, gathering photos and customer stories.",
          "Struggles with: covering every specialism. Strategy, SEO, paid ads, design, video, copywriting, analytics and tracking are different trades.",
        ],
      },
      {
        t: "p",
        text: "The common mistake is to hire one junior marketer and expect a full department. The result is often a busy person who posts every day but cannot set up conversion tracking or structure a Google Ads account. That is a failure of the brief and not of the person.",
      },
      { t: "h2", text: "The true cost of an employee in the UAE", id: "true-cost-of-an-employee" },
      {
        t: "p",
        text: "Salary is the largest cost, and published figures vary a great deal. The Cooper Fitch Salary Guide for the UAE, 2025 edition, lists monthly pay of AED 38,000 to 48,000 for a Marketing Manager and AED 30,000 to 43,000 for a Digital Marketing Manager in consumer businesses, including basic salary and fixed allowances and excluding bonus. PayScale, which collects self-reported pay, shows a much lower average for a Digital Marketing Manager in the UAE of about AED 122,000 a year, which is roughly AED 10,000 a month, based on 94 profiles with a very wide range.",
      },
      {
        t: "p",
        text: "These two sources do not agree. A recruiter's guide tends to reflect experienced hires at larger employers, while self-reported data includes small companies and less experienced people. Treat both as rough guides, check the latest edition, and ask recruiters what your specific role pays today.",
      },
      {
        t: "p",
        text: "Then add the costs that sit on top of the salary.",
      },
      {
        t: "ul",
        items: [
          "**Work permit and residence visa.** No one may work in the UAE without a work permit from MOHRE, and the labour law prohibits employers from charging workers for recruitment or employment costs, directly or indirectly. The employer pays. Fees differ between the mainland and each free zone, so ask your PRO or free zone for the current total.",
          "**Health insurance.** Employers are responsible for health insurance for their employees. Gulf News reports that this has been mandatory in Dubai since the Dubai Health Insurance Law took effect in January 2014. MOHRE states that from 1 January 2025 private sector employers in the northern emirates also carry the cost when a residence permit is issued or renewed, and it lists its basic package at AED 320 a year. Broader plans are priced by insurers, so get a quote.",
          "**End-of-service gratuity.** According to MOHRE guidance reported by Gulf News in October 2026, an employee who completes at least one year of service is entitled to 21 days of basic salary for each of the first five years and 30 days for each year after that, capped at two years of wages, and the employer must pay it within 14 days of the contract ending. As a rough illustration, on a basic salary of AED 10,000 a month, 21 days is about AED 7,000 for each year of service.",
          "**Tools and equipment.** A laptop, design software, an SEO tool, a scheduling tool and stock images add up. An agency already owns most of them.",
          "**Recruitment and management time.** Interviewing, onboarding and weekly direction take hours from the owner or a senior manager.",
          "**Paid leave and gaps.** Marketing stops or slows when one person is on leave or resigns, and replacing them means paying the hiring costs again.",
        ],
      },
      {
        t: "p",
        text: "None of this means that hiring is a bad idea. It means the fair comparison is the full yearly cost of the employee against the full yearly cost of the alternative, not the salary against the retainer.",
      },
      {
        t: "img",
        photo: { id: "photo-1698047682091-782b1e5c6536", alt: "Recruiter greeting a candidate at the start of a job interview in an office", by: "Resume Genius", user: "resumegenius" },
        caption: "An employee's cost includes the visa, insurance, gratuity, tools and the time it takes to recruit and manage them.",
      },
      { t: "h2", text: "What an agency or consultancy does well, and where it falls short", id: "agency-or-consultancy" },
      {
        t: "p",
        text: "An agency gives you a share of several specialists for less than the cost of employing each one. It owns the tools, and the work continues when one person is away.",
      },
      {
        t: "ul",
        items: [
          "Good at: work that needs several skills together, such as strategy, SEO, paid ads, landing pages and tracking.",
          "Good at: specialist setup work that you need done correctly once, such as analytics, conversion tracking or an ad account rebuild.",
          "Falls short on: speed for small daily requests. You are one of several clients, so same-hour changes are not realistic.",
          "Falls short on: inside knowledge. It only knows what you tell it.",
          "Falls short when: nobody on your side owns the relationship. An agency without a client contact drifts.",
        ],
      },
      {
        t: "p",
        text: "Agencies also differ widely in quality. Before you sign, use our list of [questions to ask before hiring a marketing agency in Dubai](/blog/questions-to-ask-before-hiring-a-marketing-agency-dubai), and insist that ad accounts, analytics and the website stay in your company's name. For price ranges, see our guides to [SEO costs](/blog/seo-cost-dubai), [Google Ads costs](/blog/google-ads-cost-dubai) and [social media management costs](/blog/social-media-management-cost-dubai) in Dubai.",
      },
      { t: "h2", text: "What a freelancer does well, and where the risk sits", id: "freelancer" },
      {
        t: "p",
        text: "A good freelancer is often a former agency specialist who now works alone. For one defined task, such as writing ten service pages, designing a brochure, editing videos or managing one ad account, a freelancer can be the best value of the three options.",
      },
      {
        t: "ul",
        items: [
          "Good at: one skill, done well, at a lower price than an agency.",
          "Good at: direct contact. You speak to the person who does the work.",
          "Risk: continuity. If the freelancer is ill, busy with a larger client or leaves the country, the work stops.",
          "Risk: coordination. If you use a writer, a designer and an ads specialist, you become the project manager.",
          "Risk: paperwork. Ask whether the freelancer holds a valid UAE freelance permit or trade licence and can issue a proper invoice, and put the scope, deadlines and ownership of the work in writing.",
        ],
      },
      { t: "h2", text: "Which option fits which stage of business", id: "which-fits-which-stage" },
      {
        t: "p",
        text: "The stage of the business usually decides the answer more than the industry does.",
      },
      {
        t: "ul",
        items: [
          "**New company, first year.** The founder does the basics, with a freelancer or a small project from a consultancy for the website and tracking. A full-time hire is rarely justified yet. Our plan for the [first 90 days of marketing a new Dubai company](/blog/marketing-new-company-dubai-first-90-days) covers this stage.",
          "**Small business with steady sales.** One outside partner for the specialist work, such as SEO and ads, and one internal person who gives part of their week to marketing coordination.",
          "**Growing business with daily marketing work.** A full-time marketing coordinator or manager inside, plus an agency or specialists for the skills that one person cannot cover.",
          "**Larger business with several product lines.** An internal team that owns strategy and brand, with agencies used for capacity and for narrow specialisms.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1542744173-8e7e53415bb0", alt: "Consultant presenting a marketing plan to a small team around a meeting table", by: "Campaign Creators", user: "campaign_creators" },
        caption: "Many businesses settle on a mix: one person inside who owns the work, and outside specialists for the skills that person does not have.",
      },
      { t: "h2", text: "Hybrid models that work", id: "hybrid-models" },
      {
        t: "p",
        text: "In practice, many small and mid-sized companies use a mix. Three patterns are common.",
      },
      {
        t: "ol",
        items: [
          "**Coordinator inside, specialists outside.** An internal coordinator handles daily content, approvals and sales feedback. An outside firm handles SEO, paid ads and reporting. It works when the coordinator has real authority.",
          "**Strategy outside, production inside.** A consultant sets the plan, the targets and the measurement. Your own team or freelancers produce the content and run the campaigns. This suits businesses that already have capable people who lack direction. Our [marketing strategy](/services/marketing-strategy) service is built for this model.",
          "**Agency first, then hire.** An agency builds the tracking, the campaigns and the reporting. Once the work is steady and documented, you hire someone to take over the daily parts and keep the agency for a smaller scope.",
        ],
      },
      {
        t: "p",
        text: "Whichever mix you choose, keep one shared report that everyone works from, so that meetings are not spent arguing about whose numbers are right. Our [marketing analytics and reporting](/services/marketing-analytics-and-reporting) service sets one up.",
      },
      { t: "h2", text: "When an agency or consultant is the wrong choice", id: "when-an-agency-is-wrong" },
      {
        t: "p",
        text: "Outside firms, ours included, are not the answer to every problem. In these cases we would advise a business to wait or to choose another option.",
      },
      {
        t: "ul",
        items: [
          "**The offer is not clear yet.** If you cannot say who the customer is and why they should choose you, more marketing will only spread the confusion. Fix the offer first.",
          "**Nobody answers the leads.** If WhatsApp messages and calls go unanswered for hours, extra enquiries are wasted money. Fix the response process first.",
          "**The budget does not fit the scope.** If the monthly budget cannot cover both a fee and enough media spend to learn anything, a freelancer or a short one-off project is more honest than a retainer. The [marketing budget calculator](/marketing-budget-calculator) will show whether the numbers work.",
          "**The work is mostly daily and internal.** If what you need is someone to post every day, attend events and update price lists, hire a person.",
          "**You expect a set number of sales.** No agency controls your prices, your product or your sales team, so treat any promise of fixed results with caution.",
          "**You have no time to brief or review.** Outside help still needs an hour or two of your attention each week.",
        ],
      },
      { t: "h2", text: "Questions to ask before you decide", id: "questions-before-you-decide" },
      {
        t: "ol",
        items: [
          "What marketing work needs doing every week, and what is a one-off project?",
          "Which skills does that work need, and can one person truly cover them?",
          "Who inside the company will manage the person or the firm, and how many hours a week can they give?",
          "What is the full yearly cost of each option, including visa, insurance, gratuity, tools and management time?",
          "What happens to the work if the person leaves or the contract ends? Who owns the accounts, the data and the content?",
          "How will you judge success after six months, and can you measure it today?",
        ],
      },
      {
        t: "callout",
        title: "A simple test",
        text: "Write down the ten marketing tasks that matter most for the next six months. Mark each one as daily or occasional, and as general or specialist. If most are daily and general, hire. If most are occasional and specialist, use an agency or freelancers. If the list is mixed, plan a hybrid and decide who inside the company owns it.",
      },
      {
        t: "p",
        text: "If you would like a second opinion on your own list, [contact us](/contact) and describe your team, your budget and your targets. We will tell you plainly which model we think fits, including when that answer is to hire someone and not to use us. Our guide on [how much a UAE business should spend on marketing](/blog/how-much-should-a-uae-business-spend-on-marketing) is a useful next read.",
      },
    ],
    faqs: [
      {
        q: "Is it cheaper to hire a marketer or use an agency in Dubai?",
        a: "It depends on the scope. Compare the full yearly cost of an employee, which includes salary, work permit and visa, health insurance, end-of-service gratuity, tools and management time, with the yearly cost of the agency for the same work. For a narrow scope, an agency or freelancer usually costs less. For constant daily work, an employee often does.",
      },
      {
        q: "What does a marketing employee cost in the UAE beyond salary?",
        a: "The employer pays for the work permit and residence visa, health insurance and end-of-service gratuity, and also for tools, equipment, recruitment and management time. MOHRE guidance reported by Gulf News sets gratuity at 21 days of basic salary a year for the first five years and 30 days a year after that. Confirm current rules with MOHRE or your free zone.",
      },
      {
        q: "Can one marketing person do SEO, ads, social media and design?",
        a: "One person can coordinate all of them, but few people do all of them well. These are separate specialisms. A common solution is an internal coordinator for daily work, with an agency or freelancers for technical SEO, paid ads, tracking and design.",
      },
      {
        q: "When should a small business hire its first marketer?",
        a: "Hire when there is enough daily marketing work to fill most of a week, when someone senior can direct the person, and when the business can afford the full employment cost for at least a year. Before that point, a founder working with a freelancer or a small agency scope is usually enough.",
      },
      {
        q: "What should I check before working with a freelancer in the UAE?",
        a: "Ask to see earlier work for similar businesses, and ask whether the freelancer holds a valid UAE freelance permit or trade licence and can issue a proper invoice. Put the scope, deadlines, fees and ownership of the work in writing, and keep all accounts and logins in your company's name.",
      },
    ],
  },
];
