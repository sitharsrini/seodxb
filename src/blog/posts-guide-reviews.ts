import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_REVIEWS_SOURCES: Source[] = [
  { name: "Prohibited and restricted content (Fake Engagement and Rating Manipulation), Google Maps User Contributed Content Policy", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=en" },
  { name: "Tips to get more reviews, Google Business Profile Help", url: "https://support.google.com/business/answer/7035772?hl=en" },
  { name: "Create a Google link or QR code to request reviews, Google Business Profile Help", url: "https://support.google.com/business/answer/16816815?hl=en" },
  { name: "Report inappropriate reviews on your Business Profile, Google Business Profile Help", url: "https://support.google.com/business/answer/4596773?hl=en" },
  { name: "Business Profile restrictions for policy violations, Google Business Profile Help", url: "https://support.google.com/business/answer/14114287?hl=en" },
  { name: "Tips to improve your local ranking on Google, Google Business Profile Help", url: "https://support.google.com/business/answer/7091?hl=en" },
  { name: "Federal Decree-Law No. 34 of 2021 on Countering Rumors and Cybercrimes, UAE Legislation portal", url: "https://uaelegislation.gov.ae/en/legislations/1526" },
];

const D = "2026-11-30";

export const GUIDE_REVIEWS_POSTS: Post[] = [
  {
    slug: "get-more-google-reviews-dubai",
    title: "How to Get More Google Reviews in Dubai Without Breaking Google's Rules",
    seoTitle: "How to Get More Google Reviews in Dubai, Within the Rules",
    description:
      "A practical guide for Dubai businesses: what Google's review policy bans, how to use the review link and QR code, how to ask, reply and report fake reviews.",
    category: "Local SEO",
    date: D,
    updated: D,
    answer:
      "A Dubai business gets more Google reviews by asking every real customer, soon after the service, with a direct review link or QR code from its Business Profile. Google allows you to ask. It does not allow payment, discounts or gifts for reviews, asking only happy customers, pressuring people on the premises, or telling them what to write. Reply to reviews politely, report the ones that break Google's policy, and count new reviews every month.",
    keywords: ["get more google reviews dubai", "google review policy", "google review link qr code", "how to ask for google reviews", "report fake google reviews uae"],
    takeaways: [
      "Google allows a business to ask for reviews, as long as there is no incentive and no attempt to influence the rating or the wording.",
      "Discounts, gifts or payment for posting, changing or removing a review are prohibited, and so is asking only satisfied customers.",
      "Your Business Profile gives you a review link and a QR code. The QR code can only be generated in a computer browser.",
      "Google's policy bans review quotas for staff and requests that a review names a staff member.",
      "Report a review only when it breaks Google's policy. For anything else, a calm public reply is the better tool.",
    ],
    body: [
      {
        t: "p",
        text: "Ask a Dubai resident how they chose their dentist, their AC company or the restaurant for Friday lunch, and Google reviews usually come into the answer. Reviews are public, they sit beside your business name in Search and Maps, and customers read them before they call.",
      },
      {
        t: "p",
        text: "Most businesses know this. Fewer know what Google's policy actually says, and some popular shortcuts are against it. This guide sets out the rules as Google publishes them and then gives a simple way to earn more reviews inside those rules.",
      },
      { t: "h2", text: "Why reviews matter for a local business", id: "why-reviews-matter" },
      {
        t: "p",
        text: "Google says local results are mainly based on relevance, distance and how well known a business is, which its guidance calls prominence. Google explains that prominence takes into account how many reviews a business has, and it states that more reviews and positive ratings can help a business's local ranking. So reviews help in two ways. They can help you appear, and they help a customer choose you once you do.",
      },
      {
        t: "p",
        text: "Google also says that a mix of positive and negative feedback often feels more trustworthy, and that negative reviews are not necessarily a sign of poor business practices. The aim is a steady flow of honest reviews, not a perfect score.",
      },
      {
        t: "img",
        photo: { id: "photo-1633613286991-611fe299c4be", alt: "Row of five yellow stars laid out on a pink and blue background", by: "Towfiqu barbhuiya", user: "towfiqu999999" },
        caption: "The star rating is the first thing people see, but they also read what recent customers wrote and how you replied.",
      },
      { t: "h2", text: "What Google's review policy does not allow", id: "what-is-not-allowed" },
      {
        t: "p",
        text: "Reviews on Google Maps and Search are governed by the Maps User Contributed Content Policy. Its sections on fake engagement and rating manipulation set out what is prohibited. In plain words, these are the practices a business must avoid:",
      },
      {
        t: "ul",
        items: [
          "**Paying for reviews, in money or in kind.** The policy prohibits incentives such as payment, discounts, free goods or free services in exchange for posting a review.",
          "**Paying to change or remove a review.** The same ban covers incentives for revising or removing a negative review.",
          "**Review gating.** Merchants may not discourage or prohibit negative reviews, or selectively solicit positive reviews from customers. A feedback form that sends happy customers to Google and unhappy ones to a private inbox is selective solicitation.",
          "**Reviews that are not based on a real experience.** This includes reviews written by the business, and content posted from several accounts at one person's request.",
          "**Conflicts of interest.** The policy names current or former employment, contractual relationships, family relationships and industry competitors as examples.",
          "**Reviewing a competitor to damage its reputation.**",
          "**Pressure on the premises.** Merchants should not require or pressure customers to leave ratings or write reviews while they are on the premises.",
          "**Scripted content.** Merchants should not ask for specific content to be included in a review.",
          "**Staff quotas.** The policy lists merchants asking staff to solicit a certain number of reviews, and asking staff to solicit reviews that identify a staff member, as examples of what is not allowed.",
        ],
      },
      {
        t: "callout",
        title: "Three common habits that break the policy",
        text: "A free dessert or a discount on the next visit in return for a review is an incentive. A monthly review target for each staff member is a quota. Asking customers to mention the name of the person who served them is a request for specific content. All three are easy habits to fall into, and all three are covered by Google's policy as things merchants should not do.",
      },
      { t: "h2", text: "What Google does allow", id: "what-is-allowed" },
      {
        t: "p",
        text: "The policy is just as clear about what you may do. Google says merchants are allowed to solicit or encourage reviews that represent a genuine experience, without offering incentives and without attempting to influence the rating or the contents of the review.",
      },
      {
        t: "p",
        text: "Google's Business Profile help pages go further and suggest ways to ask. They recommend reminding customers that leaving a review is quick and easy, and they list places to share your review link or QR code: on receipts, in thank you emails, at the end of a chat conversation and on a printed sign in your store. Google also says you can send review requests through email, a WhatsApp message or a Facebook post.",
      },
      {
        t: "p",
        text: "So the rule is short. Ask everyone, ask the same way, offer nothing in return and leave the words to the customer.",
      },
      { t: "h2", text: "Get your review link and QR code", id: "review-link-qr" },
      {
        t: "p",
        text: "The link and QR code open the review box for your business directly, which removes the step where a customer has to search for you. To create them, follow the steps on Google's help page:",
      },
      {
        t: "ol",
        items: [
          "Sign in with the Google account that manages your business and open your Business Profile.",
          "Select **Read reviews**, then **Get more reviews**.",
          "Select **Copy** to copy the review link.",
          "To save the QR code, right-click it and choose **Save image as**. Google notes that the QR code can currently only be generated in a computer browser, not on a mobile device.",
        ],
      },
      {
        t: "p",
        text: "Save the link somewhere every team member can find it, such as a pinned note or a saved reply in your messaging tool. Print the QR code on a counter card or on the invoice. Remember that customers must be signed in to a Google Account to leave a review. Google says an account can be set up with a non-Gmail email address.",
      },
      {
        t: "p",
        text: "If your profile is not verified or is missing basic details, fix that first. Our [Google Business Profile setup checklist for Dubai](/blog/google-business-profile-setup-checklist-dubai) covers the steps.",
      },
      { t: "h2", text: "When to ask for a review", id: "when-to-ask" },
      {
        t: "p",
        text: "Timing decides whether a customer acts. Ask when the service is complete and the result is fresh in the customer's mind.",
      },
      {
        t: "ul",
        items: [
          "**Home services** such as AC maintenance, cleaning or pest control: after the job is finished and the customer has seen the result.",
          "**Clinics and salons:** after the appointment, in the follow-up message you already send.",
          "**Restaurants and cafes:** on the bill folder or receipt, with the QR code.",
          "**Professional services** such as accounting or business setup: at a clear milestone, for example when the licence is issued or the filing is done.",
          "**Retail:** on the receipt or in the delivery confirmation message.",
        ],
      },
      {
        t: "p",
        text: "Make the request part of the normal process for every customer. If staff only ask people who seem pleased, the business is selectively soliciting positive reviews, which Google's policy prohibits.",
      },
      {
        t: "img",
        photo: { id: "photo-1633681926022-84c23e8cb2d6", alt: "Modern beauty salon interior with styling chairs facing round wall mirrors", by: "Benyamin Bohlouli", user: "benyamin_bohlouli" },
        caption: "A printed QR code at the counter is allowed. Pressuring a customer to write the review before they leave is not.",
      },
      { t: "h2", text: "How to ask, with wording you can adapt", id: "how-to-ask" },
      {
        t: "p",
        text: "Many UAE businesses already talk to customers on WhatsApp, so a short personal message from the staff member who handled the customer is the natural way to ask. Keep it neutral. The message should not hint at a rating or suggest what to write.",
      },
      {
        t: "ul",
        items: [
          "**WhatsApp, after a service:** \"Hello Ms Fatima, this is Arun from the service team. Thank you for having us today. If you have a minute, we would be grateful for an honest review on Google. Here is the link: [your review link]. Thank you.\"",
          "**Email, after an appointment:** \"Thank you for visiting us. We read every review and use the feedback to improve. If you would like to share your experience on Google, this link opens the review form directly.\"",
          "**Counter card with the QR code:** \"Tell us how we did. Scan to leave a Google review.\"",
        ],
      },
      {
        t: "p",
        text: "Three cautions apply. First, send the request once. Repeated reminders start to look like pressure. Second, send it only to people who were your customers and who gave you their number for that service. A bulk broadcast to a bought or old contact list is a different activity and needs its own checks before you send anything. Third, do not ask for five stars, for particular words or for a staff member's name.",
      },
      { t: "h2", text: "Replying to reviews", id: "replying" },
      {
        t: "p",
        text: "Replies are public, and future customers read them. Google's advice on replies is practical:",
      },
      {
        t: "ul",
        items: [
          "**Be professional and polite**, and keep the reply short and direct.",
          "**Do not paste the same thank you under every review.** Google suggests focusing on reviews where you can share a helpful update or answer a question.",
          "**Be conversational, not promotional.** Google advises against using a reply to offer deals, because reviewers are already customers.",
          "**Protect privacy.** Never share a reviewer's private information or make personal attacks. If the matter is complex, invite the reviewer to contact you by phone or email.",
          "**Be honest about what went wrong** and what you can and cannot do. Apologise when it is appropriate.",
          "**Reply promptly**, and sign off with a name or initials.",
        ],
      },
      {
        t: "p",
        text: "A fair reply to a negative review can do more for trust than several positive reviews. Google notes that a constructive reply may even encourage the customer to update the review.",
      },
      { t: "h2", text: "Dealing with unfair or fake reviews", id: "unfair-reviews" },
      {
        t: "p",
        text: "Start by separating two cases. A review you disagree with is not the same as a review that breaks Google's policy. Google says you can report any review, but only those that violate its policies are eligible for removal, and it does not get involved in conflicts between businesses and customers.",
      },
      {
        t: "p",
        text: "If a review does break the policy, for example it is spam, it comes from a competitor or it describes an experience that never happened at your business, follow this path:",
      },
      {
        t: "ol",
        items: [
          "Open your Business Profile, select **Read reviews**, and select **Report** next to the review. Choose the reason that fits.",
          "Use Google's Reviews Management Tool to check the status of the report. Google says evaluation typically takes several days.",
          "If Google finds no violation and you still believe there is one, submit the one-time appeal that the tool offers. You can select up to 10 reviews in an appeal.",
          "While you wait, post a short, calm reply that states the facts, so readers see your side.",
        ],
      },
      {
        t: "p",
        text: "Google also has a separate reporting route for extortion scams, where someone threatens negative reviews unless the business pays. Do not pay. Report it through the link on Google's help page.",
      },
      {
        t: "callout",
        title: "A note on UAE law. This is not legal advice",
        text: "The UAE has a federal law on countering rumours and cybercrimes, Federal Decree-Law No. 34 of 2021, and legal commentary says that statements published online can fall under UAE rules on defamation and false information. This is one more reason to keep your own replies factual and polite, and never to publish a customer's personal details. If a review dispute becomes serious, speak to a UAE lawyer before you act. This guide is general information and is not legal advice, so confirm any legal point with a qualified adviser.",
      },
      { t: "h2", text: "What happens if a business breaks the rules", id: "penalties" },
      {
        t: "p",
        text: "Google states that it takes fake and incentivised reviews very seriously. Violating reviews are removed, and Google may also place restrictions on the Business Profile. Its help page gives these examples:",
      },
      {
        t: "ul",
        items: [
          "The profile cannot receive new reviews or ratings for a set period of time.",
          "Existing reviews and ratings are unpublished for a set period of time.",
          "The profile displays a warning that tells consumers fake reviews were removed.",
        ],
      },
      {
        t: "p",
        text: "Google says it notifies the business owner by email before a restriction is applied, and that the business can appeal. A public warning label on your profile costs far more trust than a handful of bought reviews could ever add.",
      },
      { t: "h2", text: "Tracking reviews month by month", id: "tracking" },
      {
        t: "p",
        text: "What you count improves. A simple sheet, updated on the first working day of each month, is enough for most businesses.",
      },
      {
        t: "ul",
        items: [
          "**New reviews in the month** and the total so far.",
          "**Average rating** at the end of the month.",
          "**Requests sent**, so you can see how many customers were actually asked. Count this for the business as a whole, and do not turn it into a review target for individual staff.",
          "**Reviews without a reply**, which should be zero.",
          "**Themes**, meaning the two or three things customers praised or complained about most. Share these with the team.",
          "**Reports filed** and their status in the Reviews Management Tool.",
        ],
      },
      {
        t: "p",
        text: "If the same complaint appears more than once, fix the service before you ask for more reviews. Reviews also work together with the rest of your profile. An accurate offer, for example, gives a reader a reason to act, and we explain how in our guide to [Google Business Profile offers and AI answers](/blog/google-business-profile-offers-ai-answers). To see which reviews and listings lead to real enquiries, read our guide on how to [track WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae).",
      },
      {
        t: "p",
        text: "If you would like a team to set up the review link, the request process and the monthly report for you, see our [Google Business Profile management](/services/google-business-profile-management) and [local SEO](/services/local-seo-services) services. You can also [contact us](/contact) with a link to your profile and we will tell you where to start.",
      },
    ],
    faqs: [
      {
        q: "Is it against Google's rules to ask customers for reviews?",
        a: "No. Google's policy allows merchants to solicit or encourage reviews that represent a genuine experience. The conditions are that you offer no incentive and do not try to influence the rating or the contents of the review. Google's own help pages suggest sharing a review link or QR code.",
      },
      {
        q: "Can I offer a discount or a free item in exchange for a Google review?",
        a: "No. Google prohibits incentives such as payment, discounts, free goods or free services in exchange for posting a review, and also for changing or removing a negative one. Reviews gained this way can be removed, and Google may restrict the Business Profile.",
      },
      {
        q: "Can I send my Google review link by WhatsApp?",
        a: "Yes. Google's help page says review requests can be sent through email, a WhatsApp message or a Facebook post. Send one personal message to a customer you have just served, keep the wording neutral, and do not send bulk messages to people who did not give you their number for that service.",
      },
      {
        q: "How do I remove a fake Google review?",
        a: "A business cannot delete a review itself. Report it from your Business Profile, choose the reason, and track the report in Google's Reviews Management Tool. Google says evaluation typically takes several days. If the report is rejected, you can submit a one-time appeal. Only reviews that break Google's policy are removed.",
      },
      {
        q: "Can I set review targets for my staff?",
        a: "Google's policy lists merchants requesting that staff solicit a certain number of reviews as something that is not allowed. It also rules out asking for reviews that identify a staff member. Train every staff member to ask each customer once, in the same neutral way, and measure the process at business level.",
      },
    ],
  },
];
