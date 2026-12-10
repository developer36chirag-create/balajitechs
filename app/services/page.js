import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import ServicesShowcase from "@/components/ServicesShowcase";
import Magnetic from "@/components/Magnetic";

export const metadata = {
  title: "Our Services",
  description:
    "Web development, web design, SEO & digital marketing, and CRM management (HubSpot, ActiveCampaign, GoHighLevel) from Balaji Technologies — Rajkot, Gujarat.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  {
    href: "/services/web-development",
    title: "Web Development",
    desc: "Stunning, user-friendly websites crafted on WordPress, Shopify, Wix, Squarespace and custom stacks — built on the latest technologies and optimized for performance.",
    image: "/assets/images/code-laptop.jpg",
  },
  {
    href: "/services/web-design",
    title: "Web Design",
    desc: "Visually captivating design focused on engaging your audience and standing out — every element aligned with your brand identity and objectives.",
    image: "/assets/images/team-startup.jpg",
  },
  {
    href: "/services/seo",
    title: "SEO & Digital Marketing",
    desc: "Search engine optimization, pay-per-click advertising and social media marketing strategies that reach your target audience and deliver results.",
    image: "/assets/images/seo-growth.jpg",
  },
  {
    href: "/services/crm-management",
    title: "CRM Management",
    desc: "Streamline processes, automate tasks and improve efficiency across HubSpot, ActiveCampaign, GoHighLevel or custom CRM solutions.",
    image: "/assets/images/crm-dashboard.jpg",
  },
];

const FAQ_ITEMS = [
  { q: "Which platforms do you build on?", a: "WordPress, Shopify, Wix, Squarespace, ClickFunnels, GoHighLevel, Kartra, Kajabi, Unbounce and GrooveFunnels, plus custom React/Next.js builds for teams that need full control." },
  { q: "Do you offer ongoing support after launch?", a: "Yes — every project includes a handover period, and we offer ongoing maintenance, CRM administration and SEO retainers for clients who want continued support." },
  { q: "Can you work with our existing CRM?", a: "Yes. We regularly optimize existing HubSpot, ActiveCampaign and GoHighLevel accounts rather than rebuilding from scratch, when that is the better outcome for you." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive solutions, tailored to your needs"
        desc="From website development to CRM management, we provide solutions tailored to your business objectives and designed to drive success."
        crumbs={[{ label: "Services" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What We Do</span>
            <h2>We elevate your software to experiences people fall in love with</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ServicesShowcase items={SERVICES} />
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions about our services</h2>
          </Reveal>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-banner">
            <div className="cta-banner-inner">
              <h2>Let&apos;s scope your project</h2>
              <p>Contact us today to learn more about how we can help you achieve your goals.</p>
              <div className="cta-banner-actions">
                <Magnetic>
                  <Link href="/contact" className="btn btn-gold" data-cursor-hover>Get Proposal <ArrowRight size={16} /></Link>
                </Magnetic>
                <Magnetic>
                  <Link href="/schedule-a-call" className="btn btn-outline-light" data-cursor-hover>Schedule a Call</Link>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
