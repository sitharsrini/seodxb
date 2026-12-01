// Inline text supports **bold** and [link text](/url).
export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string; id: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "callout"; title: string; text: string }
  // A comparison table. AI assistants and search engines lift tables whole, so each cell should make sense on its own.
  | { t: "table"; caption: string; head: string[]; rows: string[][] }
  // A stock photo inside the article (Unsplash, credited), with an optional caption.
  | { t: "img"; photo: { id: string; alt: string; by: string; user: string }; caption?: string };

export interface Post {
  slug: string;
  title: string;
  // Shorter title for the <title> tag when the headline is too long for search results.
  seoTitle?: string;
  description: string;
  category: string;
  date: string;
  updated: string;
  // One-paragraph direct answer to the title, shown first and marked speakable for AI answers.
  answer: string;
  keywords: string[];
  takeaways: string[];
  body: Block[];
  faqs: { q: string; a: string }[];
}
