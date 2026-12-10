import ServiceDetail from "@/components/ServiceDetail";

export const metadata = {
  title: "Web Development Services",
  description:
    "Custom website development on WordPress, Shopify, Wix and Squarespace — fast, scalable, and optimized for performance. Web development company in Rajkot.",
  alternates: { canonical: "/services/web-development" },
};

const data = {
  title: "Web Development",
  heroDesc:
    "Custom website development services in Rajkot — crafted to create stunning, user-friendly websites that leave a lasting impression.",
  subhead: "Websites built on the right platform, for the long run",
  intro:
    "Our web development services are crafted to create stunning, user-friendly websites that leave a lasting impression. Whether you need a simple informational site or a complex e-commerce platform, our team has the expertise to bring your vision to life. We specialize in platforms such as WordPress, Shopify, Wix and Squarespace, ensuring your website is built on the latest technologies and optimized for performance.",
  benefits: [
    "Custom WordPress & Shopify builds",
    "E-commerce development",
    "Landing pages & sales funnels",
    "Performance & Core Web Vitals tuning",
    "Clean, scalable, documented code",
    "Post-launch support & maintenance",
  ],
  image: "/assets/images/code-laptop.jpg",
  tools: ["WordPress", "Shopify", "Wix", "Squarespace", "Next.js", "React"],
  portfolioCategories: ["Shopify", "WordPress"],
  processTitle: "From discovery to a live, high-performing site",
  process: [
    { title: "Discover", desc: "We map your goals, audience and competitors before a single line of code is written." },
    { title: "Architect", desc: "Information architecture, tech stack and CMS choice locked in, matched to your team's workflow." },
    { title: "Build", desc: "Clean, componentized, scalable code — reviewed against consistent engineering standards." },
    { title: "Launch & Support", desc: "Rigorous testing, smooth go-live, and ongoing support when you need it." },
  ],
  related: [
    { href: "/services/web-design", title: "Web Design", desc: "Brand-true interfaces that make your new site convert." },
    { href: "/services/seo", title: "SEO & Digital Marketing", desc: "Get found once the site is live." },
    { href: "/services/crm-management", title: "CRM Management", desc: "Connect your new site to a CRM that actually gets used." },
  ],
  faq: [
    { q: "Which platforms do you build on?", a: "WordPress, Shopify, Wix, Squarespace and custom React/Next.js — we recommend the platform that fits your team's maintenance needs and budget." },
    { q: "Do you build e-commerce sites?", a: "Yes — Shopify and WooCommerce builds are a core part of our web development practice, including custom storefronts and checkout flows." },
    { q: "How long does a typical build take?", a: "A marketing site typically takes 3–6 weeks; e-commerce and custom platforms take longer depending on scope, discussed during planning." },
  ],
  ctaTitle: "Ready to build a website that performs?",
  ctaDesc: "Tell us about your project and we'll propose a plan — no obligation, no fluff, just a clear path to launch.",
};

export default function WebDevelopmentPage() {
  return <ServiceDetail data={data} />;
}
