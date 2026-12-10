import ServiceDetail from "@/components/ServiceDetail";

export const metadata = {
  title: "Web Design Services",
  description:
    "Visually stunning, brand-true web design services from Balaji Technologies — engaging interfaces that stand out and convert. Website designing company in Rajkot.",
  alternates: { canonical: "/services/web-design" },
};

const data = {
  title: "Web Design",
  heroDesc:
    "Website designing services in Rajkot — captivating design that engages your audience and stands out in a crowded digital landscape.",
  subhead: "Design that reflects your brand, not a template",
  intro:
    "A captivating design is essential for engaging your audience and standing out in a crowded digital landscape. Our web design services focus on creating visually stunning websites that not only look great but also deliver an exceptional user experience. We work closely with you to understand your brand identity and objectives, ensuring every design element is perfectly aligned with your vision.",
  benefits: [
    "Brand-true visual identity",
    "Custom UI/UX, not templates",
    "Mobile-first responsive design",
    "Conversion-focused layouts",
    "Design systems & component libraries",
    "Accessibility built in from the start",
  ],
  image: "/assets/images/team-startup.jpg",
  tools: ["Figma", "Webflow", "Framer", "Wix", "Squarespace"],
  portfolioCategories: ["Web Flow", "Wix", "Squarespace"],
  processTitle: "Design, reviewed and refined with you",
  process: [
    { title: "Brand Audit", desc: "We study your logo, voice and existing assets to define a cohesive visual language." },
    { title: "Wireframe", desc: "Low-fidelity structure first, so the experience is right before the polish goes on." },
    { title: "Visual Design", desc: "High-fidelity screens across breakpoints, with your feedback built into every round." },
    { title: "Handover", desc: "Clean design files and specs handed to development — or built directly by our own team." },
  ],
  related: [
    { href: "/services/web-development", title: "Web Development", desc: "Turn the design into a fast, live website." },
    { href: "/services/seo", title: "SEO & Digital Marketing", desc: "Make sure the new design gets found." },
    { href: "/services/crm-management", title: "CRM Management", desc: "Pair your new site with a CRM that converts leads." },
  ],
  faq: [
    { q: "Do you design before or alongside development?", a: "Design always comes first — we finalize the experience in wireframes and visual comps before any development begins." },
    { q: "Can you redesign an existing site without losing our content?", a: "Yes — we audit the existing site, preserve real content, testimonials and portfolio work, and rebuild the visual layer around it." },
    { q: "Do you provide design files?", a: "Yes, we hand over source design files as part of the engagement, along with any design system documentation." },
  ],
  ctaTitle: "Ready for a design people remember?",
  ctaDesc: "Share your brand and goals — we'll propose a direction that looks premium and converts.",
};

export default function WebDesignPage() {
  return <ServiceDetail data={data} />;
}
