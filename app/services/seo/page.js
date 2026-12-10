import ServiceDetail from "@/components/ServiceDetail";

export const metadata = {
  title: "SEO & Digital Marketing Services",
  description:
    "SEO, PPC and social media marketing services from Balaji Technologies — strategies that reach your target audience and deliver measurable results.",
  alternates: { canonical: "/services/seo" },
};

const data = {
  title: "SEO & Digital Marketing",
  heroDesc:
    "SEO services in Rajkot — search engine optimization, PPC advertising and social media marketing that compound traffic and leads over time.",
  subhead: "Strategies that reach your target audience",
  intro:
    "In addition to our development and design services, we offer comprehensive digital marketing solutions to help you reach your target audience and achieve your business goals. From search engine optimization (SEO) to pay-per-click (PPC) advertising and social media marketing, we have the expertise to create and execute strategies that deliver results.",
  benefits: [
    "Technical & on-page SEO",
    "Local SEO for Rajkot & beyond",
    "Pay-per-click (PPC) campaigns",
    "Social media marketing",
    "Content & keyword strategy",
    "Monthly reporting & iteration",
  ],
  image: "/assets/images/seo-growth.jpg",
  tools: ["Google Search Console", "Google Analytics", "Google Tag Manager", "Google Ads", "Ahrefs", "SEMrush"],
  portfolioCategories: ["WordPress", "Shopify"],
  processTitle: "Search visibility, built to compound",
  process: [
    { title: "Audit", desc: "Technical SEO, content and backlink audit to find the highest-leverage fixes first." },
    { title: "Strategy", desc: "Keyword themes and content plan built around real search intent, not guesswork." },
    { title: "Execute", desc: "On-page, technical and content work shipped on a consistent monthly cadence." },
    { title: "Report & Refine", desc: "Clear reporting on rankings, traffic and leads — and a plan adjusted each month." },
  ],
  related: [
    { href: "/services/web-development", title: "Web Development", desc: "A fast, technically sound site is the foundation of SEO." },
    { href: "/services/web-design", title: "Web Design", desc: "Design that keeps visitors on the page once they land." },
    { href: "/services/crm-management", title: "CRM Management", desc: "Turn SEO traffic into tracked, nurtured leads." },
  ],
  faq: [
    { q: "How long until SEO shows results?", a: "Most clients see meaningful movement in 3–6 months; competitive local and national terms can take longer — we report on progress monthly." },
    { q: "Do you run paid ads too?", a: "Yes — Google Ads and social media ad campaigns are part of our digital marketing services, run alongside organic SEO." },
    { q: "Is local SEO for Rajkot businesses included?", a: "Yes — Google Business Profile optimization and local SEO are core to our process for Rajkot and Gujarat-based clients." },
  ],
  ctaTitle: "Ready to get found by the right people?",
  ctaDesc: "Get a free marketing plan tailored to your industry, keywords and goals.",
};

export default function SeoPage() {
  return <ServiceDetail data={data} />;
}
