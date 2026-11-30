import type { Post } from "./types";
import type { Source } from "../sources";

export const GUIDE_WHATSAPP_SOURCES: Source[] = [
  { name: "Telecommunications: law regulating telemarketing calls, the official portal of the UAE Government (u.ae)", url: "https://u.ae/en/information-and-services/infrastructure/telecommunications" },
  { name: "Ministry of Economy, TDRA announce new resolutions on controls, procedures regulating telemarketing, Emirates News Agency (WAM)", url: "https://www.wam.ae/article/13yhgc9-ministry-economy-tdra-announce-new-resolutions" },
  { name: "Telemarketing / Voice Spam: Do Not Call Registry steps, Telecommunications and Digital Government Regulatory Authority (TDRA)", url: "https://tdra.gov.ae/en/consumer-tool-hub/topics/telemarketing-voice-spam" },
  { name: "Data protection laws: Personal Data Protection Law, the official portal of the UAE Government (u.ae)", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
  { name: "WhatsApp Business Messaging Policy, WhatsApp", url: "https://business.whatsapp.com/policy" },
  { name: "Get opt-in for WhatsApp, Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in" },
  { name: "Pricing on the WhatsApp Business Platform, Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
];

const D = "2026-11-30";

export const GUIDE_WHATSAPP_POSTS: Post[] = [
  {
    slug: "whatsapp-marketing-rules-uae",
    title: "WhatsApp Marketing in the UAE: What the Rules Allow and What They Do Not",
    seoTitle: "WhatsApp Marketing Rules in the UAE: What Is Allowed",
    description:
      "A plain guide to WhatsApp marketing rules in the UAE: Meta's opt-in policy, the telemarketing regulations, PDPL consent and safe ways to build a list.",
    category: "Strategy",
    date: D,
    updated: D,
    answer:
      "A UAE business may send marketing messages on WhatsApp only to people who gave their number and opted in to hear from that business. This is a condition of WhatsApp's own Business Messaging Policy. UAE law adds more: the telemarketing regulations in Cabinet Resolution No. 56 of 2024 are reported to cover marketing messages sent through social media applications, and the Personal Data Protection Law requires consent to use personal data. Bought lists and messages to strangers are the main things to avoid.",
    keywords: ["whatsapp marketing rules uae", "is whatsapp marketing legal in uae", "whatsapp business opt-in", "uae telemarketing rules whatsapp", "whatsapp broadcast uae", "cabinet resolution 56 of 2024"],
    takeaways: [
      "WhatsApp's Business Messaging Policy allows you to contact a person only if they gave you their number and opted in to messages from your business.",
      "The UAE telemarketing regulations took effect in August 2024, and the official announcement describes them as covering marketing text messages and messages sent through social media applications.",
      "The Personal Data Protection Law prohibits processing personal data without the owner's consent, apart from set exceptions, and gives people the right to stop the processing.",
      "Do not buy number lists, scrape numbers or add customers to broadcasts they did not ask for.",
      "Build the list through click-to-WhatsApp ads, a website button, QR codes and a clear tick box, and keep a record of every opt-in.",
    ],
    body: [
      {
        t: "p",
        text: "WhatsApp is where most UAE customers prefer to talk to a business. A message there lands beside messages from family, so an unwanted offer feels more intrusive than an email. This guide explains what a UAE business may do, what it may not do, and how to build a list of people who want to hear from you.",
      },
      {
        t: "callout",
        title: "General information, not legal advice",
        text: "This guide is general information and is not legal advice. It is based on official UAE government pages, the Emirates News Agency and Meta's published policies, read on the date shown above. Always confirm the current requirements with the Ministry of Economy or the TDRA, or with a lawyer, before you run a campaign.",
      },
      { t: "h2", text: "Two sets of rules apply at the same time", id: "two-rule-sets" },
      {
        t: "p",
        text: "A WhatsApp marketing message is governed by two separate sets of rules, and passing one does not mean you pass the other.",
      },
      {
        t: "ul",
        items: [
          "**Platform rules.** WhatsApp is owned by Meta. Its Business Messaging Policy sets the conditions for every business account. If you break it, Meta can limit or block your number.",
          "**UAE law.** The telemarketing regulations and the Personal Data Protection Law apply to how a business in the UAE contacts people and uses their personal data. If you break these, the consequence is a penalty from a regulator.",
        ],
      },
      {
        t: "p",
        text: "Meta's policy makes the link between the two clear. It says the business is solely responsible for obtaining opt-in in a way that complies with the laws that apply to its communications.",
      },
      { t: "h2", text: "What Meta's WhatsApp Business policy requires", id: "meta-policy" },
      {
        t: "p",
        text: "The WhatsApp Business Messaging Policy states that you may only contact people on WhatsApp if two conditions are met. First, they have given you their mobile phone number or username. Second, you have received opt-in permission from the recipient confirming that they wish to receive later messages or calls from you.",
      },
      {
        t: "p",
        text: "Meta's developer guidance on opt-in adds three requirements for how you collect that permission:",
      },
      {
        t: "ol",
        items: [
          "You must clearly state that the person is opting in to receive communication from the business.",
          "You must clearly state the name of the business that the person is opting in to receive messages from.",
          "You must comply with applicable law.",
        ],
      },
      {
        t: "p",
        text: "Meta says the opt-in can be general and does not have to mention WhatsApp by name, as long as local law is followed. The examples it gives of supported methods are SMS, a website, a phone flow and a paper form signed in person. It also recommends telling people which kinds of messages they will receive and how to opt out.",
      },
      {
        t: "p",
        text: "The policy has two more lines that every marketer should know. You must respect every request to block, stop or opt out, including by removing the person from your contact list. And you must not confuse, deceive, mislead, spam or surprise people with your messages.",
      },
      {
        t: "img",
        photo: { id: "photo-1592890288564-76628a30a657", alt: "Person holding a smartphone and reading a new chat message", by: "Jonas Leupe", user: "jonasleupe" },
        caption: "A marketing message arrives beside personal chats, so it should only go to people who asked for it.",
      },
      { t: "h2", text: "The Business app and the Business Platform are different tools", id: "app-vs-platform" },
      {
        t: "p",
        text: "Meta offers two products, and the rules work a little differently in each.",
      },
      { t: "h3", text: "The WhatsApp Business app" },
      {
        t: "p",
        text: "This is the free app that a small business installs on a phone. It gives you a business profile, a catalogue, labels and quick replies. Staff type and send messages by hand. The app also has broadcast lists, and WhatsApp's help pages describe a paid business broadcast feature that is available in some countries. Check your own app to see what is offered in the UAE. The opt-in rule in the Business Messaging Policy applies to the app in the same way.",
      },
      { t: "h3", text: "The WhatsApp Business Platform" },
      {
        t: "p",
        text: "This is the API version, used by larger teams through Meta's Cloud API or a software provider. It connects WhatsApp to a CRM or a shared inbox. The policy sets two extra rules here:",
      },
      {
        t: "ul",
        items: [
          "You may only start a conversation with an approved message template. Meta can review, approve, pause or reject any template.",
          "You may reply freely, without a template, only inside the 24-hour customer service window. That window opens and resets each time the user sends you a message.",
        ],
      },
      {
        t: "p",
        text: "Templates fall into three categories. **Marketing** templates carry offers and promotions. **Utility** templates carry transactional information such as an order or appointment update. **Authentication** templates carry verification codes. Each template must be used only for its stated purpose, so an offer should not be placed inside a utility template.",
      },
      { t: "h2", text: "How Meta charges for messages on the Platform", id: "pricing-model" },
      {
        t: "p",
        text: "The Business app is free to use for normal chats. The Business Platform is charged. Meta's pricing page describes the model as follows, and you should read the live page for the current rates because we do not quote them here.",
      },
      {
        t: "ul",
        items: [
          "Meta charges per delivered message. Earlier pricing was based on conversations, and Meta's pages now mark that model as deprecated.",
          "The rate depends on the message category and on the market, which is set by the country calling code of the recipient's number.",
          "Meta does not charge for messages that a WhatsApp user sends to a business.",
          "If a user messages you from an ad that clicks to WhatsApp and you reply within the customer service window, Meta opens a free entry point window of up to seven days, in which marketing, utility, authentication and service messages are not charged.",
        ],
      },
      {
        t: "p",
        text: "If you use a software provider, it will normally add its own fee on top of Meta's charge. Ask for both figures separately.",
      },
      { t: "h2", text: "What the UAE telemarketing rules say", id: "uae-telemarketing" },
      {
        t: "p",
        text: "The UAE Government portal lists two instruments. Cabinet Resolution No. 56 of 2024 Concerning the Telemarketing Regulations sets the rules, and Cabinet Resolution No. 57 of 2024 sets the administrative penalties for breaking them. The portal says the regulations aim to make companies keep to permitted channels and times, and to reduce unwanted marketing calls.",
      },
      {
        t: "p",
        text: "The Ministry of Economy and the TDRA announced the resolutions in June 2024 through the Emirates News Agency, and the announcement said they would take effect in mid-August 2024. It describes the following points:",
      },
      {
        t: "ul",
        items: [
          "The definition of marketing phone calls includes marketing text messages and marketing messages sent through social media applications.",
          "The rules apply to licensed companies in the UAE, including companies in free zones.",
          "A company needs prior approval from the competent authority before it carries out telemarketing.",
          "Marketing must come from local numbers registered under the company's commercial licence. Individuals may not market from personal numbers.",
          "Companies must not contact people who are on the Do Not Call Registry.",
          "Marketing calls are limited to the hours between 9 am and 6 pm.",
          "Penalties rise in steps, from a warning and fines to suspension and cancellation of the licence. The announcement lists company fines of up to AED 150,000.",
        ],
      },
      {
        t: "p",
        text: "The TDRA manages the Do Not Call Registry. Its consumer page tells people to register by sending DNCR to 2211 or 1012, and to report an unwanted telemarketing call by sending the number to the same short codes.",
      },
      {
        t: "callout",
        title: "What is not fully clear",
        text: "The official announcement refers to social media applications in general and does not name WhatsApp. We also could not find official guidance on how the rules treat a WhatsApp message sent to a customer who has clearly opted in, or how the Do Not Call Registry is applied to messaging apps. Treat marketing on WhatsApp as covered, and confirm the details with the Ministry of Economy or the TDRA before you send campaigns at scale. Banks, insurers and securities firms should check with their own regulators, which handle telemarketing in those sectors.",
      },
      { t: "h2", text: "Where the Personal Data Protection Law fits", id: "pdpl" },
      {
        t: "p",
        text: "A phone number linked to a name is personal data. The UAE Government portal summarises Federal Decree Law No. 45 of 2021, the Personal Data Protection Law or PDPL, in these terms: it prohibits the processing of personal data without the consent of its owner, except in certain cases, and it gives the owner the right to restrict or stop the processing of their data. The portal says the law came into force on 2 January 2022.",
      },
      {
        t: "p",
        text: "For WhatsApp marketing, this supports the same practical steps that Meta asks for. Collect the number yourself, say what you will use it for, keep proof of consent, and stop when the person asks. Some free zones, including DIFC and ADGM, have their own data protection laws, so a company licensed there should check which law applies to it. We cover consent in more detail in our [guide to PDPL and marketing consent](/blog/uae-pdpl-marketing-consent-guide).",
      },
      { t: "h2", text: "What a business should not do", id: "do-not" },
      {
        t: "ul",
        items: [
          "**Do not buy or rent number lists.** The people on them did not opt in to your business, which fails Meta's policy and the consent rule in the PDPL.",
          "**Do not scrape numbers** from directories, groups or social profiles.",
          "**Do not add customers to a broadcast or group** because they once sent an enquiry. An enquiry is a reason to reply. It is not an opt-in to offers.",
          "**Do not send promotions from a personal number.** Use a number registered to the business.",
          "**Do not disguise an offer** as an order update or a reminder.",
          "**Do not keep messaging after someone asks you to stop,** and do not make opting out difficult.",
          "**Do not message late at night.** The telemarketing rules set calling hours of 9 am to 6 pm, and keeping messages inside the same hours is the cautious choice.",
        ],
      },
      {
        t: "img",
        photo: { id: "photo-1616094620696-15a31bf047ed", alt: "Woman using a smartphone with both hands while seated at a wooden table", by: "Clay Banks", user: "claybanks" },
        caption: "The safest list is one where every person started the conversation or ticked a clear box.",
      },
      { t: "h2", text: "Safe ways to build an opt-in list", id: "opt-in-list" },
      {
        t: "p",
        text: "The aim is simple. The customer should take the first step, and should know what they are agreeing to.",
      },
      {
        t: "ul",
        items: [
          "**Click-to-WhatsApp ads.** An ad on Facebook or Instagram opens a chat with your business. The person starts the conversation, and Meta's pricing page says replies inside the free entry point window are not charged. Ask in the chat whether they would like offers in future, and record the answer. We set these campaigns up under [Meta Ads management](/services/meta-ads-management).",
          "**A WhatsApp button on your website.** Place it on service and contact pages. Add a short line under forms with a separate, unticked box, for example: I agree to receive offers from this business on WhatsApp, with your business name written in full.",
          "**QR codes.** Put a code on receipts, menus, packaging or the reception desk that opens a chat with a pre-filled message such as: Please send me your offers.",
          "**In person or on paper.** Meta lists a signed paper form as a supported method. Name your business and the kind of messages on the form.",
          "**After a purchase or booking.** Ask whether the customer wants updates and offers, as two separate questions.",
        ],
      },
      {
        t: "p",
        text: "Whichever method you use, keep a record of who opted in, when, how and to what. A spreadsheet or a CRM field is enough for a small business.",
      },
      { t: "h2", text: "A checklist before you send", id: "checklist" },
      {
        t: "ol",
        items: [
          "Every person on the list gave their number to your business directly.",
          "Every person opted in, and the opt-in named your business.",
          "You hold a record of each opt-in with a date and a source.",
          "The message says who you are in the first line.",
          "The message includes a simple way to stop, such as replying STOP.",
          "Opt-outs are removed from the list on the same day.",
          "The message is sent from a business number, inside working hours.",
          "On the Business Platform, the template is approved and sits in the correct category.",
          "The offer is true, and the price and terms match your website.",
          "You have checked any sector rules, for example health authority approval for clinic advertising.",
        ],
      },
      { t: "h2", text: "Measure the replies, not only the sends", id: "measure" },
      {
        t: "p",
        text: "A delivered message is not a result. If WhatsApp chats are not recorded as leads, you cannot compare the channel with Google Ads or SEO. Our guide to [tracking WhatsApp, call and form leads](/blog/track-whatsapp-call-form-leads-uae) explains the method, and we set it up for clients under [lead tracking and attribution](/services/lead-tracking-and-attribution).",
      },
      {
        t: "p",
        text: "SEODXB helps businesses plan how WhatsApp fits into their [marketing strategy](/services/marketing-strategy), run the ads that start conversations and track the leads that follow. If you want a second opinion on your opt-in flow or your tracking, [contact us](/contact).",
      },
    ],
    faqs: [
      {
        q: "Is WhatsApp marketing legal in the UAE?",
        a: "Messaging people who gave you their number and opted in to hear from your business is allowed under WhatsApp's policy. UAE law adds conditions through the telemarketing regulations and the Personal Data Protection Law. Messaging strangers or bought lists is the clear risk. This is general information and not legal advice, so confirm your own case with the Ministry of Economy, the TDRA or a lawyer.",
      },
      {
        q: "Do the UAE telemarketing rules apply to WhatsApp messages?",
        a: "The official announcement of Cabinet Resolution No. 56 of 2024 describes marketing phone calls as including marketing text messages and marketing messages sent through social media applications. It does not name WhatsApp, and we found no official guidance on opted-in WhatsApp messages. The cautious reading is that WhatsApp marketing is covered.",
      },
      {
        q: "Can I send offers to customers who messaged my business before?",
        a: "Not automatically. A past enquiry lets you reply to that enquiry. WhatsApp's policy requires opt-in permission confirming that the person wishes to receive later messages from you. Ask the customer clearly, name your business, and record the answer before you add them to any marketing list.",
      },
      {
        q: "What is the difference between the WhatsApp Business app and the Business Platform?",
        a: "The Business app is a free phone app for small teams who send messages by hand. The Business Platform is the API version that connects to a CRM. On the Platform you may start a conversation only with an approved template, and Meta charges per delivered message at rates that depend on the category and the market.",
      },
      {
        q: "How much does WhatsApp marketing cost?",
        a: "The Business app has no charge for normal chats. On the Business Platform, Meta charges per delivered message, and the rate varies by message category and by the recipient's market. Meta publishes the current rate card on its pricing page. A software provider may add its own fee, so ask for both figures.",
      },
    ],
  },
];
