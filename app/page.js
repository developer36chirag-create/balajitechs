import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Rocket, Users, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import Counter from "@/components/Counter";
import ServicesShowcase from "@/components/ServicesShowcase";
import HorizontalRail from "@/components/HorizontalRail";
import TestimonialSwitcher from "@/components/TestimonialSwitcher";
import VideoTestimonials from "@/components/VideoTestimonials";
import Magnetic from "@/components/Magnetic";
import Faq from "@/components/Faq";
import { FEATURED_TESTIMONIALS } from "@/lib/testimonials";
import "./home.css";

export const metadata = {
  title: "Web Development Company in Rajkot",
  description:
    "Balaji Technologies delivers custom web development, web design, SEO and CRM/GoHighLevel solutions from Rajkot, Gujarat — 10+ years of IT expertise, 300+ projects delivered.",
  alternates: { canonical: "/" },
};

const PROCESS = [
  { n: "01", title: "Planning", desc: "We start by understanding your business, goals, and audience to create a well-structured roadmap.", image: "/assets/images/modern-office.jpg" },
  { n: "02", title: "Meeting", desc: "Collaboration is key — we discuss project requirements, share insights, and finalize expectations.", image: "/assets/images/team-meeting.jpg" },
  { n: "03", title: "Designing", desc: "Our team creates engaging, user-friendly, and visually appealing designs reflecting your brand identity.", image: "/assets/images/team-startup.jpg" },
  { n: "04", title: "Developing", desc: "We transform designs into a fully functional website using clean, efficient, scalable code.", image: "/assets/images/code-laptop.jpg" },
  { n: "05", title: "Testing", desc: "Every aspect of your website is rigorously tested for responsiveness, security and performance.", image: "/assets/images/analytics-dash.jpg" },
  { n: "06", title: "Delivery", desc: "After final refinements, we launch your website smoothly, with ongoing support if needed.", image: "/assets/images/global-business.jpg" },
];

const WHY_US = [
  { title: "Confidentiality & NDA", desc: "Every engagement starts with an NDA — your roadmap and IP stay protected." },
  { title: "Competitive Pricing", desc: "Transparent, India-based pricing without compromising on quality." },
  { title: "Agile Methodology", desc: "Short sprints, visible progress, room to course-correct as you evolve." },
  { title: "Coding Standards", desc: "Clean, documented, scalable code reviewed consistently." },
  { title: "Client-Owned IP", desc: "You own every line of code and asset we hand over — no lock-in." },
  { title: "On-Time Delivery", desc: "Milestone-driven delivery so launches happen on the date we agree." },
];

const SERVICES = [
  { href: "/services/web-development", title: "Web Development", desc: "Stunning, user-friendly websites on WordPress, Shopify, Wix and custom stacks — built to perform.", image: "/assets/images/code-laptop.jpg" },
  { href: "/services/web-design", title: "Web Design", desc: "Brand-true interfaces, aligned to your identity and built to convert.", image: "/assets/images/team-startup.jpg" },
  { href: "/services/seo", title: "SEO & Digital Marketing", desc: "SEO, PPC and social strategies that compound traffic and leads over time.", image: "/assets/images/seo-growth.jpg" },
  { href: "/services/crm-management", title: "CRM Management", desc: "HubSpot, ActiveCampaign and GoHighLevel systems tuned to streamline your pipeline.", image: "/assets/images/crm-dashboard.jpg" },
];

const PORTFOLIO = [
  { img: "proj-002-blinglane.webp", name: "Bling Lane", cat: "Shopify", size: "lg" },
  { img: "proj-009-honestglowco-au.webp", name: "Honest Glow Co.", cat: "Shopify", size: "md" },
  { img: "proj-004-fleurs-de-peau.webp", name: "Fleurs de Peau", cat: "Shopify", size: "sm" },
  { img: "proj-024-royalpalmproperties-in.webp", name: "Royal Palm Properties", cat: "WordPress", size: "lg" },
  { img: "proj-030-sera-tech.webp", name: "Sera Tech", cat: "WordPress", size: "md" },
  { img: "proj-092-businesswarriors-global.webp", name: "Business Warriors", cat: "GoHighLevel", size: "sm" },
  { img: "proj-125-serenityinleadership.webp", name: "Serenity in Leadership", cat: "Web Flow", size: "lg" },
  { img: "proj-127-giantcoffeeaz.webp", name: "Giant Coffee", cat: "Web Flow", size: "md" },
  { img: "proj-063-sqtaustralia-au.webp", name: "SQT Australia", cat: "Wix", size: "sm" },
  { img: "proj-105-thesorrygirls.webp", name: "The Sorry Girls", cat: "Squarespace", size: "md" },
];

const FAQ_ITEMS = [
  { q: "What services does Balaji Technologies offer?", a: "We offer web development, web design, SEO and digital marketing, and CRM management — including GoHighLevel builds, sales funnels, landing pages and e-commerce development." },
  { q: "Where is Balaji Technologies located?", a: "Our office is in Rajkot, Gujarat, India, and we work with clients globally." },
  { q: "Who are Balaji Technologies' services for?", a: "Founders, coaches, e-commerce brands and agencies who need a fast, high-converting website or a CRM/GoHighLevel system that actually gets used." },
  { q: "How do I get started with a project?", a: "Request a free estimate or schedule a call — we'll scope your goals and propose a plan before any design work begins." },
  { q: "How can I contact Balaji Technologies?", a: "Call +91 87802 90170, email info@balajitechs.com, or use the contact form — Monday–Saturday, 10 AM–7 PM IST." },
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

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero />

      <section className="stats-strip">
        <div className="container stats-strip-grid">
          {[
          { icon: Clock, value: 10, suffix: "+", label: "Years IT expertise" },
          { icon: Rocket, value: 300, suffix: "+", label: "Projects delivered" },
          { icon: Users, value: 1500, suffix: "+", label: "Trusted clients" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal as="div" key={s.label} delay={i * 0.08} className="stat-card">
              <span className="stat-card-icon"><Icon size={20} /></span>
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span className="stat-card-label">{s.label}</span>
            </Reveal>
          );
        })}
        <Reveal delay={0.24} className="stat-card stat-card-gold">
          <span className="stat-card-icon"><Sparkles size={20} /></span>
          <strong>Excellent</strong>
          <span className="stat-card-label">Client satisfaction</span>
        </Reveal>
        </div>
      </section>

      {/* ============ ABOUT — editorial asymmetry ============ */}
      <section className="section surface-cream about-editorial">
        <div className="container about-editorial-main">
          <Reveal className="about-editorial-copy">
            <span className="eyebrow">Who We Are</span>
            <h2>
              <SplitReveal text="Transforming business" as="span" className="block-heading" />
              <SplitReveal text="with web technology" as="span" className="block-heading" delay={0.1} />
            </h2>
            <p>
              At Balaji Technologies, Rajkot&apos;s trusted web development and
              designing company, we deliver advanced digital solutions, CRM
              systems, and eCommerce platforms that enhance engagement and
              empower businesses to scale.
            </p>
            <p>
              With a proven track record in GoHighLevel website development,
              CRM automation and high-converting sales funnels, we help
              businesses scale effortlessly — blending strategy with
              technology for future-ready results.
            </p>
            <Link href="/about" className="btn btn-outline" data-cursor-hover>
              More About Us <ArrowRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="about-editorial-media">
            <span className="about-editorial-number">10+</span>
            <div className="about-editorial-frame">
              <Image
                src="/assets/images/team-meeting.jpg"
                alt="Balaji Technologies team collaborating"
                width={560}
                height={500}
              />
            </div>
            <div className="about-editorial-tag">
              <strong><Counter value={300} suffix="+" /></strong>
              <span>Projects delivered worldwide</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES — interactive index ============ */}
      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our Services</span>
            <h2>Experiences your audience falls in love with</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ServicesShowcase items={SERVICES} />
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS — horizontal pinned journey ============ */}
      <section className="process-journey-wrap">
        <div className="container process-journey-head">
          <Reveal className="section-head text-light">
            <span className="eyebrow">Our Process</span>
            <h2 style={{ color: "#fff" }}>A journey from idea to launch</h2>
          </Reveal>
        </div>
        <HorizontalRail className="process-journey-rail" trackClassName="process-journey-track">
          <div className="process-journey-spacer" aria-hidden="true" />
          {PROCESS.map((p) => (
            <div className="process-journey-panel" key={p.n}>
              <div className="process-journey-media">
                <Image src={p.image} alt={`${p.title} stage`} width={360} height={240} />
              </div>
              <span className="process-journey-num">{p.n}</span>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </HorizontalRail>
      </section>

      {/* ============ WHY CHOOSE US — editorial statements ============ */}
      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Why Balaji Technologies for your software solutions?</h2>
          </Reveal>
          <div className="why-editorial">
            {WHY_US.map((w, i) => (
              <Reveal as="div" key={w.title} delay={i * 0.05} className="why-row">
                <span className="why-row-index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="why-row-title">{w.title}</h3>
                <p className="why-row-desc">{w.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO — horizontal exhibition ============ */}
      <section className="surface-cream">
        <div className="container" style={{ paddingTop: 110, paddingBottom: 50 }}>
          <Reveal className="portfolio-teaser-head">
            <div>
              <span className="eyebrow">Featured Work</span>
              <h2>A premium exhibition of our work</h2>
            </div>
            <Link href="/portfolio" className="btn btn-outline" data-cursor-hover>
              View All Projects <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
        <HorizontalRail className="portfolio-exhibit-rail" trackClassName="portfolio-exhibit-track">
          {PORTFOLIO.map((p) => (
            <div className={`portfolio-exhibit-item size-${p.size}`} key={p.img}>
              <Image
                src={`/assets/portfolio/${p.img}`}
                alt={`${p.name} project screenshot`}
                width={700}
                height={880}
              />
              <div className="portfolio-exhibit-caption">
                <span>{p.cat}</span>
                <strong>{p.name}</strong>
              </div>
            </div>
          ))}
        </HorizontalRail>
      </section>

      {/* ============ TESTIMONIALS — editorial magazine ============ */}
      <section className="section surface-dark text-light">
        <div className="container">
          <Reveal className="section-head" style={{ margin: "0 auto 60px", textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Testimonials</span>
            <h2>Our clients say...</h2>
          </Reveal>
          <Reveal>
            <TestimonialSwitcher items={FEATURED_TESTIMONIALS} />
          </Reveal>
        </div>
      </section>

      {/* ============ VIDEO TESTIMONIALS ============ */}
      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Hear It From Them</span>
            <h2>Real clients, real video testimonials</h2>
          </Reveal>
          <VideoTestimonials items={FEATURED_TESTIMONIALS} />
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently asked questions</h2>
          </Reveal>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ============ FINAL CTA — immersive full screen ============ */}
      <section className="cta-immersive">
        <span className="cta-immersive-field" aria-hidden="true" />
        <Reveal className="cta-immersive-inner">
          <span className="cta-immersive-eyebrow">Let&apos;s build the future together</span>
          <h2>
            Unlock a personalized
            <br />
            marketing strategy.
          </h2>
          <div className="cta-immersive-actions">
            <Magnetic>
              <Link href="/contact" className="btn btn-gold" data-cursor-hover>
                Get Your Free Estimate <ArrowRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/schedule-a-call" className="btn btn-outline-light" data-cursor-hover>
                Schedule a Call
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>
    </>
  );
}
