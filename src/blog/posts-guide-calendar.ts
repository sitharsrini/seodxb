import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_CALENDAR_SOURCES: Source[] = [
  { name: "Public holidays, the official portal of the UAE Government (u.ae)", url: "https://u.ae/en/information-and-services/public-holidays-and-religious-affairs/public-holidays" },
  { name: "UAE holidays 2027: Possible 6-day break, multiple long weekends expected, Khaleej Times", url: "https://www.khaleejtimes.com/uae/uae-holidays-2027-possible-6-day-break-multiple-long-weekends-expected" },
  { name: "Ministry of Education announces the academic calendar for the next three years, UAE Ministry of Education", url: "https://www.moe.gov.ae/En/MediaCenter/News/Pages/MOE-announces-the-academic-calendar-for-the-next-3-years.aspx" },
  { name: "Citywide Dubai Shopping Festival returns with most action-packed season yet, Zawya (press release)", url: "https://www.zawya.com/en/press-release/government-news/citywide-dubai-shopping-festival-returns-with-most-action-packed-season-yet-1650724" },
  { name: "Gulfood 2027 exhibitor information, Gulfood (organiser website)", url: "https://gulfood.com/exhibit-gulfood" },
  { name: "WHX Dubai 2027, World Health Expo (organiser website)", url: "https://www.worldhealthexpo.com/events/healthcare/dubai/en.html" },
  { name: "UAE e-invoicing countdown begins: New deadlines, rules and risks explained, Gulf News", url: "https://gulfnews.com/business/tax-news/uae-e-invoicing-countdown-begins-new-deadlines-rules-and-risks-explained-1.500583910" },
];

const D = "2026-11-30";

export const GUIDE_CALENDAR_POSTS: Post[] = [
  {
    slug: "uae-marketing-calendar-2027",
    title: "UAE Marketing Calendar 2027: Holidays, Seasons and Deadlines, Month by Month",
    seoTitle: "UAE Marketing Calendar 2027: Month by Month",
    description:
      "A month-by-month UAE marketing calendar for 2027: expected public holidays, Ramadan and Eid, school dates, shopping seasons, trade shows and deadlines.",
    category: "Strategy",
    date: D,
    updated: D,
    answer:
      "The main dates in the 2027 UAE marketing calendar are Ramadan, expected from 8 February, Eid Al Fitr, expected on 9 or 10 March, Eid Al Adha, expected from 15 to 18 May, the new school year on 30 August, White Friday on 26 November and Eid Al Etihad on 2 and 3 December. Islamic dates depend on the moon sighting, so they are expected dates only. Some events, including Dubai Summer Surprises and GITEX Global, had not announced 2027 dates at the time of writing.",
    keywords: ["uae marketing calendar 2027", "uae public holidays 2027 marketing", "dubai marketing calendar 2027", "ramadan eid 2027 dates uae", "white friday 2027 uae", "back to school 2027 uae"],
    takeaways: [
      "Ramadan is expected from 8 February 2027 and Eid Al Fitr on 9 or 10 March, so the first quarter is the busiest planning period of the year.",
      "Eid Al Adha is expected from 15 to 18 May, and three other holidays are expected to fall on weekends, where they cannot be moved.",
      "The school year ends on 2 July and the next one starts on 30 August 2027, which sets the summer and back-to-school windows.",
      "E-invoicing becomes mandatory on 1 January 2027 for larger businesses and on 1 July 2027 for smaller ones.",
      "Dates for Dubai Summer Surprises, GITEX Global and the retailers' White Friday sales were not announced at the time of writing.",
    ],
    body: [
      {
        t: "p",
        text: "A marketing calendar is useful only if the dates in it are right. Many 2027 calendars online mix confirmed dates with guesses and do not say which is which. This one separates them. Each date below is marked as fixed, expected or not yet announced, and each comes from a source listed at the end of the page.",
      },
      {
        t: "p",
        text: "The calendar is written for UAE businesses that plan campaigns, offers and content in advance. It covers public holidays, Ramadan and the two Eids, the school year, Dubai's shopping seasons, three large trade shows and the e-invoicing deadlines that many finance teams will be busy with.",
      },
      { t: "h2", text: "How to read the dates in this calendar", id: "how-to-read" },
      {
        t: "ul",
        items: [
          "**Fixed** dates are set by law or already published by the organiser, such as New Year's Day or the school term dates.",
          "**Expected** dates follow the Islamic calendar. They are based on astronomical calculations and are confirmed only when the crescent moon is sighted, so they can move by a day.",
          "**Not announced** means the organiser had not published 2027 dates when this guide was written. We do not guess these.",
        ],
      },
      {
        t: "callout",
        title: "Islamic holidays are expected dates",
        text: "The UAE Government's portal states that Islamic holidays are determined according to the moon sighting. The expected dates here come from Khaleej Times, which based them on astronomical calculations. Keep one day of flexibility in every campaign that depends on them, and confirm the dates with official announcements nearer the time.",
      },
      {
        t: "p",
        text: "One rule matters for planning. Under Cabinet Resolution No. 27 of 2024, the Cabinet can move most public holidays to the start or end of a week, but not the two Eids. A holiday that falls on a Saturday or Sunday cannot be transferred to another day. In 2027, several holidays are expected to fall on weekends, so there will be fewer long weekends than the list suggests.",
      },
      { t: "h2", text: "The 2027 dates at a glance", id: "at-a-glance" },
      {
        t: "ul",
        items: [
          "**1 January (fixed):** New Year's Day, a Friday. E-invoicing becomes mandatory for businesses with annual revenue of AED 50 million or more.",
          "**Until 17 January (fixed):** Dubai Shopping Festival, which began on 4 December 2026.",
          "**25 to 28 January (fixed):** WHX Dubai, the healthcare trade show.",
          "**8 February (expected):** start of Ramadan.",
          "**9 or 10 March (expected):** start of Eid Al Fitr.",
          "**15 to 19 March (fixed):** Gulfood, the food and beverage trade show.",
          "**5 to 11 April (fixed):** school spring break.",
          "**15 to 18 May (expected):** Arafat Day and Eid Al Adha.",
          "**6 June (expected):** Islamic New Year, a Sunday.",
          "**1 July (fixed):** e-invoicing becomes mandatory for businesses with revenue below AED 50 million.",
          "**2 July (fixed):** last day of the school year.",
          "**14 August (expected):** the Prophet's birthday, a Saturday.",
          "**30 August (fixed):** first day of the 2027 to 2028 school year.",
          "**11 to 17 October (fixed):** school mid-term break.",
          "**11 November and 26 November (fixed):** the 11.11 sales day and White Friday.",
          "**2 and 3 December (fixed):** Eid Al Etihad, the UAE National Day, on a Thursday and Friday.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1544092683-c0c9ebb368e5", alt: "Burj Khalifa and the towers of Downtown Dubai on a clear day", by: "K T", user: "_knt" },
        caption: "Dubai's retail and events seasons shape demand for many businesses, even those that sell nothing in a mall.",
      },
      { t: "h2", text: "January to March: a crowded first quarter", id: "january-to-march" },
      { t: "h3", text: "January" },
      {
        t: "p",
        text: "The year opens with a public holiday on Friday 1 January, which makes a three-day weekend. Schools return on Monday 4 January. Dubai Shopping Festival runs until 17 January, so retail advertising is still heavy for the first half of the month.",
      },
      {
        t: "p",
        text: "For business-to-business firms, 1 January is also the date when e-invoicing becomes mandatory for companies with annual revenue of AED 50 million or more, according to Gulf News. Accounting, tax and software firms will see a lot of questions on this. Our guide to [marketing e-invoicing services](/blog/e-invoicing-services-marketing-uae) explains how to answer them.",
      },
      {
        t: "p",
        text: "WHX Dubai, the healthcare trade show previously called Arab Health, is listed by its organiser for 25 to 28 January. Healthcare suppliers should have their stand, pages and follow-up emails ready before the winter school break ends. Most importantly, January is the last month to finish Ramadan preparation.",
      },
      { t: "h3", text: "February" },
      {
        t: "p",
        text: "Ramadan is expected to begin on Monday 8 February. Opening hours, daily routines and the tone of advertising all change from that day. Valentine's Day, on 14 February, falls inside the expected first week of Ramadan, so think carefully before running a promotion for it. Our [Ramadan 2027 marketing plan](/blog/ramadan-2027-marketing-plan-uae) sets out the timeline week by week.",
      },
      { t: "h3", text: "March" },
      {
        t: "p",
        text: "Eid Al Fitr is expected to start on Tuesday 9 March or Wednesday 10 March. If Ramadan lasts 29 days, the holiday is expected to run from 9 to 11 March. If it lasts 30 days, the holiday is expected to run from 9 to 12 March, which joins the weekend to give a six-day break. Plan for reduced office activity for that whole week.",
      },
      {
        t: "p",
        text: "Gulfood follows almost at once. The organiser's website gives 15 to 19 March 2027, which is later in the year than usual. Check the closing day with the organiser before you book, because one part of its site shows 18 March. Food and hospitality suppliers will need to prepare for the show during Ramadan. Mother's Day is marked in the UAE on 21 March. Finally, 31 March is the deadline for businesses with revenue below AED 50 million to appoint an accredited service provider for e-invoicing, as reported by Gulf News.",
      },
      { t: "h2", text: "April to June: Eid Al Adha and the start of summer", id: "april-to-june" },
      { t: "h3", text: "April" },
      {
        t: "p",
        text: "April is the quietest month of the first half. The school spring break runs from 5 to 11 April, with schools returning on 12 April, so family travel and leisure offers belong in late March. For most other businesses, April is the best month for work that has no deadline: fixing the website, improving the Google Business Profile, writing content and reviewing what Ramadan taught you.",
      },
      { t: "h3", text: "May" },
      {
        t: "p",
        text: "Arafat Day and Eid Al Adha are expected to give a four-day holiday from Saturday 15 May to Tuesday 18 May. Two of those days fall on the weekend. Travel, hospitality, gifting and food businesses should have Eid offers live by the end of April. B2B firms should avoid launches in that week.",
      },
      { t: "h3", text: "June" },
      {
        t: "p",
        text: "The Islamic New Year is expected on Sunday 6 June. Because it is expected to fall on a weekend, it cannot be moved to a working day under the current rules. June is also when summer travel begins and outdoor activity drops. Businesses that slow down in summer should use June to plan autumn campaigns, and businesses that peak in summer, such as air conditioning maintenance, should already be advertising.",
      },
      {
        t: "img",
        photo: { id: "photo-1580582932707-520aed937b7b", alt: "Bright school classroom with rows of desks facing a green board", by: "Ivan Aleksic", user: "ivalex" },
        caption: "School term dates set the rhythm for families, and so for retail, travel, education and many local services.",
      },
      { t: "h2", text: "July to September: summer and back to school", id: "july-to-september" },
      { t: "h3", text: "July" },
      {
        t: "p",
        text: "Two fixed dates open the month. On 1 July, e-invoicing becomes mandatory for businesses with annual revenue below AED 50 million. On 2 July, the school year ends. After that, many families travel and many decision makers are away. Dubai Summer Surprises normally fills this period for retailers, but its 2027 dates had not been announced at the time of writing.",
      },
      { t: "h3", text: "August" },
      {
        t: "p",
        text: "The Prophet's birthday is expected on Saturday 14 August, another holiday that is expected to fall on a weekend. The main event of the month is back to school. The Ministry of Education's calendar gives Monday 30 August as the first day of the 2027 to 2028 school year. Uniforms, stationery, transport, tuition, nurseries and after-school activities all sell in the three to four weeks before that date, so campaigns should start in late July. Note that the ministry's calendar does not apply to private schools that follow other curricula, such as Indian or Pakistani schools, which keep their own dates.",
      },
      { t: "h3", text: "September" },
      {
        t: "p",
        text: "September is when the business year restarts. People are back, budgets for the final quarter are approved and enquiries pick up. It is the right month to launch B2B campaigns, publish new service pages and start search work for the winter season. Search engine optimisation started in September has time to show results before the busiest weeks of November and December.",
      },
      { t: "h2", text: "October to December: the busiest season", id: "october-to-december" },
      { t: "h3", text: "October" },
      {
        t: "p",
        text: "The school mid-term break runs from 11 to 17 October. On 1 October, government entities are due to join the e-invoicing system, according to Gulf News. October is also the usual start of the outdoor, events and tourism season as the weather cools. GITEX Global, the technology show, had not announced 2027 dates at the time of writing, so check the organiser's website before you plan around it.",
      },
      { t: "h3", text: "November" },
      {
        t: "p",
        text: "November belongs to online sales. The 11.11 sales day falls on Thursday 11 November. White Friday, the regional name for Black Friday, falls on the last Friday of the month, which is 26 November in 2027. Each retailer sets its own sale period around those days, and those dates were not announced at the time of writing. Competition for ad space is strong in this period, so service businesses with nothing to discount may do better by holding budget for December or January.",
      },
      { t: "h3", text: "December" },
      {
        t: "p",
        text: "Eid Al Etihad, the UAE National Day, falls on Thursday 2 December and Friday 3 December, which makes a four-day weekend from 2 to 5 December. The school winter break runs from 13 December 2027 to 2 January 2028. Dubai Shopping Festival normally begins in December, but the dates for the next edition had not been announced. For most B2B firms, the working year effectively ends in the middle of the month.",
      },
      { t: "h2", text: "Dates that were not announced at the time of writing", id: "not-announced" },
      {
        t: "p",
        text: "We checked each of these and could not find a 2027 date from the organiser or from reliable press. Add them to your calendar as placeholders and fill them in when they are published.",
      },
      {
        t: "ul",
        items: [
          "Dubai Summer Surprises 2027.",
          "The Dubai Shopping Festival edition that would begin in late 2027.",
          "GITEX Global 2027.",
          "The White Friday and 11.11 sale periods of individual retailers and marketplaces.",
          "Any decision by the Cabinet to move a 2027 public holiday to the start or end of a week.",
          "Working hours during Ramadan, which the authorities announce shortly before the month.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1531058020387-3be344556be6", alt: "Audience seated at a conference in a large event hall", by: "Jakob Dalbjörn", user: "jakobdalbjorn" },
        caption: "Trade show dates can change from year to year, so confirm them on the organiser's website before you book or advertise.",
      },
      { t: "h2", text: "How far ahead to start preparing", id: "lead-times" },
      {
        t: "p",
        text: "A date in the calendar is the end of the work, not the beginning. As a working rule, count back from each date using the times below, then adjust them to the size of your team.",
      },
      {
        t: "ul",
        items: [
          "**Search engine optimisation:** three to four months. A new page needs time to be indexed and to rank, so a page for back to school should be live by May.",
          "**Paid ads:** three to four weeks. Campaigns need time to collect data before the peak. See our [Google Ads management](/services/google-ads-management) service.",
          "**Landing pages and offers:** four to six weeks, including Arabic copy and approvals.",
          "**Social media content:** two to four weeks for planning, filming and scheduling. See [social media management](/services/social-media-management).",
          "**Google Business Profile:** set special hours for each public holiday about two weeks before, and again when the date is confirmed.",
          "**Trade shows:** three months for the stand, the pages, the meeting bookings and the follow-up plan.",
        ],
      },
      {
        t: "callout",
        title: "Pick fewer dates and do them well",
        text: "No business needs every date in this calendar. Choose the four or five that match how your customers buy, and give each one a proper plan with a page, a budget and a way to measure the result. A clinic, a law firm and a toy shop should end up with three very different calendars.",
      },
      { t: "h2", text: "Turning the calendar into a plan and a budget", id: "plan-and-budget" },
      {
        t: "ol",
        items: [
          "Mark the dates that matter to your customers, and label each one fixed, expected or not announced.",
          "Count back from each date to find when preparation must start.",
          "Give each period a share of the annual budget, with more in the months when your customers buy.",
          "Decide what you will measure for each campaign before it starts.",
          "Review the calendar at the start of every quarter, and update expected dates as they are confirmed.",
        ],
      },
      {
        t: "p",
        text: "Two of our other guides help with the money side: [how to plan a 2027 marketing budget](/blog/marketing-budget-2027-uae-plan) and [how much a UAE business should spend on marketing](/blog/how-much-should-a-uae-business-spend-on-marketing). The [marketing budget calculator](/marketing-budget-calculator) turns a revenue target into a lead and budget estimate. If you would like help building a calendar for your own business, see our [marketing strategy](/services/marketing-strategy) service or [contact SEODXB](/contact).",
      },
    ],
    faqs: [
      {
        q: "What are the UAE public holidays in 2027?",
        a: "The public holidays are New Year's Day on 1 January, Eid Al Fitr, Arafat Day, Eid Al Adha, the Islamic New Year, the Prophet's birthday and Eid Al Etihad on 2 and 3 December. Expected dates for the Islamic holidays are 9 or 10 March for Eid Al Fitr, 15 to 18 May for Arafat Day and Eid Al Adha, 6 June for the Islamic New Year and 14 August for the Prophet's birthday, all subject to moon sighting.",
      },
      {
        q: "When is Ramadan in 2027?",
        a: "Ramadan is expected to begin on Monday 8 February 2027 and to last 29 or 30 days. Eid Al Fitr is expected to start on 9 or 10 March. The official dates are confirmed only after the crescent moon is sighted, so they may move by a day.",
      },
      {
        q: "When is White Friday in 2027?",
        a: "White Friday is the regional name for Black Friday, which falls on the last Friday of November. In 2027 that is 26 November. The 11.11 sales day is on 11 November. Each retailer and marketplace chooses its own sale period around those days, and those periods had not been announced when this guide was written.",
      },
      {
        q: "When do UAE schools start in 2027?",
        a: "According to the Ministry of Education's calendar, the 2026 to 2027 school year ends on 2 July 2027 and the 2027 to 2028 school year starts on 30 August 2027. The calendar does not apply to private schools that follow other curricula, such as Indian, Bangladeshi or Pakistani schools, so parents should check with their own school.",
      },
      {
        q: "When are Dubai Summer Surprises and GITEX Global in 2027?",
        a: "Neither event had announced 2027 dates at the time of writing. Dubai Summer Surprises normally takes place in the summer months, and its dates are published by Dubai's festivals authority. For GITEX Global, check the organiser's website. We have left both as placeholders instead of guessing.",
      },
    ],
  },
];
