import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_GBPOFFERS_SOURCES: Source[] = [
  { name: "Create and manage posts on your Business Profile, Google Business Profile Help", url: "https://support.google.com/business/answer/7342169?hl=en" },
  { name: "Manage offers on your Business Profile, Google Business Profile Help", url: "https://support.google.com/business/answer/18888417?hl=en" },
  { name: "Business Profile photos, videos and posts content policy, Google Business Profile Help", url: "https://support.google.com/business/answer/7213077?hl=en" },
  { name: "How to use the new Offers view on your Business Profile, Google blog (The Keyword)", url: "https://www.blog.google/outreach-initiatives/small-business/how-use-new-offers-view-your-business-profile" },
  { name: "Google Business Profiles Manage Offers Help Document, Search Engine Roundtable", url: "https://www.seroundtable.com/google-business-profiles-manage-offers-42471.html" },
  { name: "Google Local Search Updates: What to Fix, Skillful Antics", url: "https://www.skillfulantics.com/google-local-search-updates-small-business/" },
  { name: "Retail promotion certificate of participation, Dubai Department of Economy and Tourism", url: "https://dubaidet.gov.ae/en/our-services/for-consumers-and-students/apply-retail-promotion-certificate" },
];

const D = "2026-11-30";

export const GUIDE_GBPOFFERS_POSTS: Post[] = [
  {
    slug: "google-business-profile-offers-ai-answers",
    title: "Google Business Profile Offers: How to Create One and Where It Can Show in AI Answers",
    seoTitle: "Google Business Profile Offers and AI Answers: A Guide",
    description:
      "How Google Business Profile offer posts work, how to create one, what makes a good offer for a UAE business, and where offers can show in AI answers.",
    category: "Local SEO",
    date: D,
    updated: D,
    answer:
      "An offer is a type of post on your Google Business Profile. It needs a title and start and end dates, and Google adds a View offer button automatically. You can also add a photo, a description, a coupon code, a link and terms. Google's help pages now say that offers can be shown in the Search AI Overview as well as on the profile, in select regions and languages. To use this, publish one clear, honest, dated offer and keep it current.",
    keywords: ["google business profile offers", "google business profile offer post", "offers in ai overviews", "google business profile posts dubai", "local seo offers uae"],
    takeaways: [
      "An offer post needs a title and dates. Google adds the View offer button, and you can add a photo, coupon code, link and terms.",
      "Google's own help page says offers can be shown in the Search AI Overview, but only in select regions and languages.",
      "Reports of an offer label inside AI answers come from secondary sources, so treat the label itself as reported.",
      "A good offer is specific, dated, easy to redeem and true in store, on the website and on the profile.",
      "Hotels cannot create offer posts, and posts for regulated products have extra limits, so check the rules before you publish.",
    ],
    body: [
      {
        t: "p",
        text: "Most businesses in the UAE fill in their Google Business Profile once and then leave it alone. The offer post is one of the parts they skip. That was a small loss when an offer only appeared deep inside the profile. It matters more now, because Google has started to describe offers as something that can appear inside its AI answers too.",
      },
      {
        t: "p",
        text: "This guide explains what an offer post is, how to create one, what a good offer looks like for a UAE local business, and what changed in November 2026. We separate what Google has confirmed from what other websites have only reported.",
      },
      { t: "h2", text: "What an offer post is", id: "what-an-offer-is" },
      {
        t: "p",
        text: "Google Business Profile lets a verified business publish three types of post: updates, events and offers. Google's help page describes an offer as a way to provide promotional sales or offers from your business. An offer is different from an ordinary update in three ways.",
      },
      {
        t: "ul",
        items: [
          "**It has required fields.** Google says an offer requires a title, dates and time. An update only needs a description.",
          "**It has its own button.** Google automatically adds a View offer button to the post. You do not choose the button text.",
          "**It can carry redemption details.** You can add a description, a photo or video, a coupon code, a link and terms and conditions.",
        ],
      },
      {
        t: "p",
        text: "The dates do real work. Google notes that posts older than six months are archived unless a date range is set. An offer always has a date range, so it stays tied to the period when it is actually valid.",
      },
      { t: "h2", text: "Where customers can see an offer", id: "where-offers-show" },
      {
        t: "p",
        text: "Posts appear on your Business Profile in Google Search and Google Maps. Google says customers find them in the Updates or Overview tabs on mobile, and in the From the owner section on a computer. Offers have had extra space on the profile for years. In March 2019, Google announced a dedicated offers area on Business Profiles and said a business could surface up to 10 unique offers in a carousel.",
      },
      {
        t: "p",
        text: "The newer help page, called Manage offers on your Business Profile, lists two places where customers find offers:",
      },
      {
        t: "ul",
        items: [
          "**The profile in Search.** Google describes collapsible offer chips shown beside or below buttons such as Order online or Reserve a table.",
          "**The Search AI Overview.** Google says users can be shown offers when they interact with the Search AI Overview.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1522125670776-3c7abb882bc2", alt: "Close view of two hands holding a smartphone, with a silver watch on one wrist", by: "Paul Hanaoka", user: "plhnk" },
        caption: "Most people meet your offer on a phone, in Search or Maps, before they ever visit your website.",
      },
      { t: "h2", text: "What changed in November 2026", id: "november-2026" },
      {
        t: "p",
        text: "On 6 November 2026, Search Engine Roundtable reported that Google had published the new Manage offers help page. The page says that when customers discover a business on Google Search, they may see special offers, discounts and promotional badges attached to the profile. It also says offers can reach a profile from two sources:",
      },
      {
        t: "ul",
        items: [
          "**Authorised third-party partners.** These are providers that have an active business relationship with you and send offer data to Google, such as an ordering or reservation platform.",
          "**Promotions identified by Google.** Google says promotions you add by creating an offer post, or special offers discovered through linked social media profiles, may also show.",
        ],
      },
      {
        t: "p",
        text: "A round-up of local search changes published by Skillful Antics then reported that, around 14 November 2026, Google's AI answers for local searches had started to display an offer label for offers submitted through the Business Profile dashboard. We have not found a Google page that confirms the label itself or its wording.",
      },
      {
        t: "callout",
        title: "What is confirmed and what is only reported",
        text: "Confirmed by Google's help pages: an offer post can feed the offers shown on your profile, and offers can be shown in the Search AI Overview. Google also states that this feature is available only in select regions and languages and may not be available for all users. Google does not list the regions, so we cannot confirm that it is live for UAE searches today. Reported by secondary sources only: the offer label inside AI answers. The sensible response is the same in both cases. Publish an accurate offer post, because it is an input Google says it uses.",
      },
      { t: "h2", text: "How to create an offer post, step by step", id: "create-an-offer" },
      {
        t: "p",
        text: "You need a verified Business Profile and a manager or owner login. If your profile is not complete yet, start with our [Google Business Profile setup checklist for Dubai](/blog/google-business-profile-setup-checklist-dubai). The steps below follow Google's help page.",
      },
      {
        t: "ol",
        items: [
          "Sign in to the Google account that manages the business and open your Business Profile, either by searching for your business name on Google or in Google Maps.",
          "Select **Posts**, then **Add post**.",
          "Choose **Offer** as the post type.",
          "Enter the offer title. Say what the customer gets, in plain words.",
          "Set the start date and end date, and the times if they matter.",
          "Select the extra elements you want. Add a photo, a short description, a coupon code if staff need one to apply the discount, a link to the page where the offer can be used, and the terms and conditions.",
          "If you want the offer to go live later, turn on **Schedule this post** and choose the date and time. Google also offers a repeat option for posts that should run weekly, monthly or on a custom schedule.",
          "Select **Post**. If you manage several locations, Google lets you choose which profiles should receive the post.",
        ],
      },
      {
        t: "p",
        text: "After you publish, Google reviews the post against its content policy. The post status will show as Live, Pending or Not approved. A pending post does not show on Search or Maps. If a post is not approved, Google shows which policy it breaks, and you can edit the post and try again.",
      },
      { t: "h2", text: "What makes a good offer for a UAE local business", id: "good-offer" },
      {
        t: "p",
        text: "An offer post is short, and an AI answer that quotes it will be shorter still. These points separate an offer that people understand from one they scroll past.",
      },
      {
        t: "ul",
        items: [
          "**Put the whole offer in the title.** Write the benefit and the condition together, for example a free AC inspection with any annual maintenance contract, or 20% off a first dental cleaning for new patients. A title such as Special offer tells the reader nothing.",
          "**State the price in AED where you can.** Residents compare in dirhams, and a clear number is easier for a person or a system to repeat correctly.",
          "**Give real dates.** An offer that never ends is not an offer. Choose a period you will honour, then publish a new post when it ends.",
          "**Make redemption simple.** Say whether the customer should show the post, quote a code, or book through a link. Tell front desk staff about the code before the post goes live.",
          "**Write the terms once, clearly.** Cover which branches take part, whether it can be combined with other discounts, and any limit per customer.",
          "**Link to a page that repeats the offer.** If the link opens your home page and the offer is not there, people leave. A short [landing page](/services/landing-page-design) with the same wording works better.",
          "**Think about language.** Many UAE customers search in Arabic. If your profile serves both audiences, consider a second post in Arabic with the same terms.",
        ],
      },
      {
        t: "p",
        text: "Google's own examples on the Manage offers page are a percentage off, a flat amount off, a buy one get one promotion and a perk tied to a reservation. These are dining examples, but the same shapes suit other sectors we cover, from [restaurants](/industries/restaurants) to [beauty salons](/industries/beauty-salons).",
      },
      {
        t: "img",
        photo: { id: "photo-1579027989536-b7b1f875659b", alt: "Busy restaurant terrace at night with customers seated at outdoor tables", by: "Siyuan", user: "jsycra" },
        caption: "Google's examples of offers are mostly dining deals, but any local business with a clear promotion can use the same post type.",
      },
      { t: "h2", text: "Rules to check before you publish", id: "rules" },
      {
        t: "p",
        text: "An offer post is advertising, so two sets of rules apply: Google's content policy and the law where you trade.",
      },
      { t: "h3", text: "Google's posts content policy" },
      {
        t: "ul",
        items: [
          "**Hotels cannot create offer posts.** Google's policy says hotels cannot create offer posts, or any post that mentions or links to deals, promotions, special offers or discounts.",
          "**Regulated industries have limits.** Google says a business in a regulated industry can use posts but should not include content about the products. Its list includes alcohol, tobacco, pharmaceutical products, health and medical devices, gambling and financial services.",
          "**Contact details can cause a rejection.** Google may remove posts with unverified phone numbers, email addresses or social media handles. It suggests using the Call now button, which uses the verified number on your profile.",
          "**Keep it professional.** Google asks for correct spelling, no distracting or auto-generated text, and links only to websites you trust.",
        ],
      },
      { t: "h3", text: "UAE rules on promotions" },
      {
        t: "p",
        text: "Discounts and sales promotions can need a permit in the UAE. In Dubai, the Department of Economy and Tourism lists a certificate of participation for retailers that run promotions such as discounts, offers and raffles during Dubai festivals and events. Other permits may apply to promotions outside those periods, and the rules differ between emirates and free zones. Healthcare businesses also need to follow health authority advertising rules, which we explain in our [guide to DHA and MOHAP advertising rules for clinics](/blog/dha-mohap-healthcare-advertising-rules-clinics).",
      },
      {
        t: "callout",
        title: "General information, not legal advice",
        text: "This section is general information and is not legal advice. Permit rules change and depend on your licence, your emirate and the type of promotion. Before you advertise a discount, confirm the current requirement with your licensing authority, for example the Dubai Department of Economy and Tourism, and with your health regulator if you are a clinic.",
      },
      { t: "h2", text: "Offers on your profile that you did not create", id: "third-party-offers" },
      {
        t: "p",
        text: "Because partners can send offer data to Google, you may find an offer on your profile that you did not post. This usually comes from an ordering or booking platform you work with. Google says providers may only submit offers for businesses with which they hold a current, direct and signed agreement.",
      },
      {
        t: "p",
        text: "If an offer is wrong, out of date or from a provider you no longer use, Google's help page tells you to contact Business Profile support, type Remove Offers when asked what you need help with, and give the provider's name and a screenshot or description of the offer. Google says providers must remove a third-party offer within 5 business days of a request from the business, and that you can report a violation if they do not.",
      },
      { t: "h2", text: "How to tell whether an offer worked", id: "measure" },
      {
        t: "p",
        text: "Do not judge an offer by views alone. Decide before you publish how you will count the customers it brings. There are three simple ways, and you can combine them.",
      },
      {
        t: "ul",
        items: [
          "**Use a coupon code that exists only in this post.** Every time staff apply the code, you have a counted redemption.",
          "**Tag the link.** Add UTM parameters to the offer link so that visits from the post appear as their own source in Google Analytics 4.",
          "**Ask and record.** For phone and WhatsApp enquiries, have staff ask how the customer heard about the offer and note the answer.",
        ],
      },
      {
        t: "p",
        text: "If most of your enquiries arrive by WhatsApp or phone, set up the tracking first. Our guide on how to [track WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae) covers the method, and [lead tracking and attribution](/services/lead-tracking-and-attribution) is a service we provide.",
      },
      {
        t: "img",
        photo: { id: "photo-1768180316485-2c7306ab38ff", alt: "Green shop front with open signs in the window, potted plants and a chalkboard beside the door", by: "Sara Kozak", user: "sara_kozak" },
        caption: "The offer on your profile, the sign at your door and the price at the till should all say the same thing.",
      },
      { t: "h2", text: "A simple monthly routine", id: "routine" },
      {
        t: "p",
        text: "Offers work best as a habit. This routine is short enough for a small team to keep up.",
      },
      {
        t: "ol",
        items: [
          "Choose one offer for the month that you can afford and that staff can explain in one sentence.",
          "Confirm any permit or regulator approval the promotion needs.",
          "Publish the offer post with a title, dates, a photo, terms and a tagged link.",
          "Put the same offer on your website and brief the team on the code.",
          "Check the post status until it shows as Live.",
          "Search for your business and look at the profile on a phone. Check for any third-party offers you did not expect.",
          "At the end of the period, count redemptions, note what you learned and plan the next one.",
        ],
      },
      {
        t: "p",
        text: "Offers are one input among several. Google's AI features also draw on your categories, services, opening hours, photos and reviews, so the rest of the profile has to be accurate too. Our guide on [how to get more Google reviews in Dubai](/blog/get-more-google-reviews-dubai) covers the review side, and our guide on [how to get recommended by ChatGPT and Google AI Overviews](/blog/get-recommended-by-chatgpt-google-ai-overviews) explains the wider picture.",
      },
      {
        t: "p",
        text: "If you would like someone to run this for you, see our [Google Business Profile management](/services/google-business-profile-management) and [local SEO](/services/local-seo-services) services, or [contact us](/contact) and tell us about your business.",
      },
    ],
    faqs: [
      {
        q: "What is an offer post on Google Business Profile?",
        a: "It is one of three post types on a Business Profile, alongside updates and events. Google says an offer requires a title, dates and time, and it adds a View offer button automatically. You can also add a description, a photo or video, a coupon code, a link and terms and conditions.",
      },
      {
        q: "Do Google Business Profile offers appear in AI Overviews?",
        a: "Google's Manage offers help page says users can be shown offers when they interact with the Search AI Overview. The same page says the feature is available only in select regions and languages, and Google does not list them. So it is confirmed as a feature, but we cannot confirm that it is live for every search in the UAE.",
      },
      {
        q: "Is the offer label in AI answers confirmed by Google?",
        a: "Not that we have found. Secondary sources, including a November 2026 round-up by Skillful Antics, report that AI answers for local searches show an offer label. Google's help page confirms that offers can be shown in the AI Overview but does not describe a label. Treat the label as reported.",
      },
      {
        q: "Does it cost anything to post an offer on Google?",
        a: "Google does not charge for posts on a verified Business Profile, and that includes offers. Your cost is the discount you give and the time it takes to write the post, brief your staff and keep the offer up to date.",
      },
      {
        q: "Can every business create an offer post?",
        a: "No. Google's policy says hotels cannot create offer posts or any post that mentions deals or discounts. Businesses in regulated industries can post but should not include content about the regulated products. In the UAE you should also confirm whether your promotion needs a permit before you advertise it.",
      },
    ],
  },
];
