/**
 * Single source of truth for brand, contact and product content.
 * Everything marked `null` is a "to be filled before launch" item from the brief —
 * the UI renders a graceful placeholder until a real value is added here.
 */

export const site = {
  name: "DNA",
  longName: "DNA — Dr. Neha Answers",
  expansion: "Dr. Neha Answers",
  tagline: "Your health. Your questions. Personalised care.",
  description:
    "DNA is a digital healthcare platform by Dr. Neha Ghugare, offering online homoeopathic consultations, health education and selected wellness products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  doctor: {
    name: "Dr. Neha Ghugare",
    shortName: "Dr. Neha",
    title: "Homoeopathic Physician",
    qualifications: [
      { label: "BHMS", detail: "Bachelor of Homoeopathic Medicine & Surgery", status: "Completed" },
      { label: "MD (Hom.)", detail: "Doctor of Medicine in Homoeopathy", status: "Currently pursuing" },
    ],
    interests: ["Detailed case-taking", "Individualised homoeopathic consultation", "Patient education"],
    /** Registration number — must be verified and added before going live. */
    registration: null as string | null,
    /** Drop a portrait into /public/images and set the path, e.g. "/images/dr-neha.jpg". */
    portrait: "/images/dr-neha.jpg" as string | null,
  },
  contact: {
    phone: null as string | null, // e.g. "+91 98xxxxxxx"
    whatsapp: null as string | null, // digits only with country code, e.g. "9198xxxxxxxx"
    email: null as string | null,
    address: null as string | null,
    instagram: null as string | null,
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

/** Hover / focus dropdowns in the header: a one-line summary and quick links per page. */
export const navDetails: Record<string, { title: string; blurb: string; links: { href: string; label: string; hint: string }[] }> = {
  "/about": {
    title: "Meet Dr. Neha",
    blurb: "Homoeopathic physician (BHMS, MD in Homoeopathy pursuing), consulting online by appointment.",
    links: [
      { href: "/about", label: "Her profile", hint: "Background and why she started DNA" },
      { href: "/about#qualifications", label: "Qualifications", hint: "Education and registration" },
      { href: "/about#approach", label: "Her approach", hint: "What to expect in every consultation" },
    ],
  },
  "/services": {
    title: "Online consultations",
    blurb: "Detailed homoeopathic consultations over video. First visit about 60–90 minutes.",
    links: [
      { href: "/services", label: "At a glance", hint: "Where, how long, follow-ups and fees" },
      { href: "/services#steps", label: "How it works", hint: "Four steps from enquiry to your plan" },
      { href: "/services#book", label: "Book a consultation", hint: "Send a request in about a minute" },
    ],
  },
  "/products": {
    title: "Avelyn hair care",
    blurb: "Hair and scalp care from Dr. Neha's product concept, every ingredient listed openly.",
    links: [
      { href: "/products/avelyn-hair-oil", label: "Avelyn Hair Oil", hint: "30 ml hair and scalp oil" },
      { href: "/products/avelyn-hair-care-duo", label: "Avelyn Hair Care Duo", hint: "Oil + scalp toner, 30 ml each" },
      { href: "/products#enquire", label: "Purchase enquiry", hint: "Price and delivery confirmed with you" },
    ],
  },
  "/contact": {
    title: "Get in touch",
    blurb: "Every message is answered personally. No payment is taken on this website.",
    links: [
      { href: "/contact?type=consultation", label: "Book a consultation", hint: "Request an online appointment" },
      { href: "/contact?type=purchase", label: "Buy Avelyn", hint: "Send a purchase enquiry" },
      { href: "/contact?type=general", label: "Ask a question", hint: "Anything else" },
    ],
  },
};

export const policies = [
  { slug: "privacy-policy", label: "Privacy policy" },
  { slug: "terms-of-use", label: "Terms of use" },
  { slug: "consultation-policy", label: "Consultation policy" },
  { slug: "shipping-and-returns", label: "Shipping & returns" },
  { slug: "product-disclaimer", label: "Product disclaimer" },
] as const;

export type Product = {
  slug: "avelyn-hair-oil" | "avelyn-hair-care-duo";
  name: string;
  short: string;
  size: string;
  summary: string;
  description: string;
  ingredients: { name: string; note: string }[];
  contents?: { name: string; size: string }[];
  tone: "sage" | "plum";
};

export const products: Product[] = [
  {
    slug: "avelyn-hair-oil",
    name: "Avelyn Hair Oil",
    short: "Hair Oil",
    size: "30 ml",
    summary: "A hair and scalp oil blend with coconut oil, botanical mother tinctures, lavender and vitamin E.",
    description:
      "A hair and scalp oil blend concept developed under Dr. Neha's product concept, bringing together a coconut oil base with Arnica and Jaborandi mother tinctures, lavender essential oil and vitamin E.",
    ingredients: [
      { name: "Coconut oil", note: "Base oil" },
      { name: "Arnica mother tincture", note: "Homoeopathic tincture" },
      { name: "Jaborandi mother tincture", note: "Homoeopathic tincture" },
      { name: "Lavender essential oil", note: "Essential oil" },
      { name: "Vitamin E", note: "Antioxidant" },
    ],
    tone: "sage",
  },
  {
    slug: "avelyn-hair-care-duo",
    name: "Avelyn Hair Care Duo",
    short: "Hair Care Duo",
    size: "30 ml + 30 ml",
    summary: "Avelyn Hair Oil paired with a scalp toner made with Wiesbaden mother tincture and rose water.",
    description:
      "The duo pairs Avelyn Hair Oil (30 ml) with a scalp toner (30 ml). The toner concept includes a homoeopathic alcohol base, Wiesbaden mother tincture and rose water.",
    ingredients: [
      { name: "Avelyn Hair Oil", note: "As listed for the oil" },
      { name: "Homoeopathic alcohol base", note: "Toner base" },
      { name: "Wiesbaden mother tincture", note: "Homoeopathic tincture" },
      { name: "Rose water", note: "Botanical water" },
    ],
    contents: [
      { name: "Avelyn Hair Oil", size: "30 ml" },
      { name: "Avelyn Scalp Toner", size: "30 ml" },
    ],
    tone: "plum",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const approach = [
  { title: "Listen carefully", body: "Understand each person's concerns in full before anything else." },
  { title: "Explain clearly", body: "Walk you through the consultation process and the services available." },
  { title: "Decide together", body: "Encourage informed decisions and appropriate medical care." },
  { title: "Protect your privacy", body: "Keep your personal information safe and communicate transparently." },
];

export const consultationSteps = [
  { title: "Send an enquiry", body: "Request an appointment through the website in under a minute." },
  { title: "We confirm", body: "The clinic contacts you to confirm availability and explain the process." },
  { title: "Meet online", body: "Your consultation takes place over an agreed video-call platform." },
  { title: "Your plan", body: "Any follow-up plan and fees are communicated to you directly." },
];

export const purchaseSteps = [
  { title: "Choose & enquire", body: "Select a product and submit the purchase enquiry form." },
  { title: "We confirm details", body: "DNA contacts you to confirm stock, price and delivery." },
  { title: "Secure payment", body: "You receive payment instructions through an approved method." },
  { title: "Order confirmed", body: "Your order is confirmed after payment, followed by an order update." },
];

export const faqs = [
  {
    q: "How long is the first consultation?",
    a: "The first consultation may take approximately 60–90 minutes, to allow time for a detailed case history. Follow-up appointments are arranged according to your needs.",
  },
  {
    q: "Where do consultations take place?",
    a: "Consultations are held online, by prior appointment, through a video-call platform agreed with you when your appointment is confirmed.",
  },
  {
    q: "How much does a consultation cost?",
    a: "Fees are communicated directly when the clinic confirms your appointment, along with any follow-up plan.",
  },
  {
    q: "When is my product order confirmed?",
    a: "After you submit a purchase enquiry, DNA contacts you to confirm availability, total price, delivery and payment. Your order is considered confirmed only once these details are agreed and payment is complete.",
  },
  {
    q: "Is this an emergency service?",
    a: "No. Online consultation is not an emergency service. If you are experiencing severe or urgent symptoms, please contact local emergency services or visit an appropriate medical facility.",
  },
];

export const emergencyNote =
  "Online consultation is not an emergency service. Anyone experiencing severe or urgent symptoms should contact local emergency services or attend an appropriate medical facility.";

/**
 * Patient reviews shown on the home page.
 * Add ONLY genuine reviews, with the patient's written permission to publish them.
 * Use first name + initial (or initials only), never full names or medical details
 * they haven't agreed to share. Check current homoeopathy council rules on
 * testimonials before publishing.
 * The section stays hidden on the live site until this list has at least one entry.
 */
export type Review = { quote: string; name: string; context?: string; rating?: 1 | 2 | 3 | 4 | 5 };
export const reviews: Review[] = [];

/** Layout preview only: shown in local development, never in production builds. */
export const sampleReviews: Review[] = [
  { quote: "Sample review text. A patient's own words about their consultation will appear here.", name: "Sample A.", context: "Online consultation", rating: 5 },
  { quote: "Sample review text. Keep each review short, two or three sentences reads best.", name: "Sample B.", context: "Follow-up consultation", rating: 5 },
  { quote: "Sample review text. Product reviews for Avelyn can be added too.", name: "Sample C.", context: "Avelyn Hair Oil", rating: 5 },
];
