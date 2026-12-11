import Image from "next/image";
import Link from "next/link";
import {
  Lightbulb,
  HeartHandshake,
  Users2,
  Rocket,
  ArrowRight,
  Code2,
  Palette,
  TrendingUp,
  Workflow,
  ShieldCheck,
  Wallet,
  Repeat2,
  FileCode2,
  KeyRound,
  CalendarCheck2,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import Counter from "@/components/Counter";
import Magnetic from "@/components/Magnetic";
import "./about.css";

export const metadata = {
  title: "About Us",
  description:
    "Balaji Technologies is a Rajkot-based web development and GoHighLevel agency — 10+ years of IT expertise, 300+ projects delivered, shaping businesses through technology.",
  alternates: { canonical: "/about" },
};

const STORY = [
  {
    icon: Lightbulb,
    title: "Our Vision",
    desc: "To empower businesses with cutting-edge digital solutions that drive innovation, efficiency and growth — becoming the most trusted technology partner for GoHighLevel, web development and automation in India and beyond.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    desc: "Excellence, integrity and innovation in everything we do. We prioritize customer satisfaction, data security and high-quality solutions that meet the evolving needs of businesses.",
  },
  {
    icon: Users2,
    title: "Our Culture",
    desc: "A culture of collaboration, creativity and growth. Our GoHighLevel experts, web developers and digital strategists thrive on problem-solving and delivering impactful results.",
  },
  {
    icon: Rocket,
    title: "Our Expertise",
    desc: "A proven track record in GoHighLevel website development, CRM automation, high-converting sales funnels and custom software — tailored to help businesses scale effortlessly.",
  },
];

const TECH = [
  "WordPress", "Shopify", "ClickFunnels", "GoHighLevel", "Kartra", "Wix", "Kajabi", "Unbounce", "GrooveFunnels",
  "Webflow", "Squarespace", "Framer", "Elementor", "Divi",
  "WooCommerce", "BigCommerce",
  "Leadpages", "Instapage", "Systeme.io", "Replo",
  "HubSpot", "Klaviyo", "Mailchimp", "ActiveCampaign",
  "Zapier", "Make", "Calendly", "Jobber",
  "Figma", "React", "Next.js",
  "Google Analytics 4", "Google Tag Manager", "Meta Pixel", "Hotjar",
];

const INDUSTRIES = [
  "FinTech & Banking",
  "EdTech & eLearning",
  "SaaS & Cloud Solutions",
  "Automotive & Manufacturing",
  "Real Estate & PropTech",
];

const WHAT_WE_DO = [
  { icon: Code2, title: "Web Development", desc: "Custom builds on WordPress, Shopify, Wix and Next.js — fast, scalable and documented.", href: "/services/web-development" },
  { icon: Palette, title: "Web Design", desc: "Brand-true, conversion-focused interfaces, not recycled templates.", href: "/services/web-design" },
  { icon: TrendingUp, title: "SEO & Digital Marketing", desc: "Technical SEO, PPC and content strategy that compounds over time.", href: "/services/seo" },
  { icon: Workflow, title: "CRM Management", desc: "GoHighLevel, HubSpot and ActiveCampaign systems your team will use.", href: "/services/crm-management" },
];

const WHY_US = [
  { icon: ShieldCheck, title: "Confidentiality & NDA", desc: "Every engagement starts with an NDA — your roadmap and IP stay protected." },
  { icon: Wallet, title: "Competitive Pricing", desc: "Transparent, India-based pricing without compromising on quality." },
  { icon: Repeat2, title: "Agile Methodology", desc: "Short sprints, visible progress, room to course-correct as you evolve." },
  { icon: FileCode2, title: "Coding Standards", desc: "Clean, documented, scalable code reviewed consistently." },
  { icon: KeyRound, title: "Client-Owned IP", desc: "You own every line of code and asset we hand over — no lock-in." },
  { icon: CalendarCheck2, title: "On-Time Delivery", desc: "Milestone-driven delivery so launches happen on the date we agree." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Empowering Digital Innovation, One Line of Code at a Time"
        title="Shaping businesses through technology"
        desc="At Balaji Technologies, Rajkot's trusted web development and designing company, we deliver advanced digital solutions, CRM systems, and eCommerce platforms that enhance engagement and empower businesses to scale."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="page-hero surface-dark" style={{ padding: "0 0 50px"}}>
        <div className="container">
          <div className="about-hero-stats fade-in-up">
            <div><Counter value={10} suffix="+" /><p>Years IT expertise</p></div>
            <div><Counter value={300} suffix="+" /><p>Projects delivered</p></div>
            <div><Counter value={1500} suffix="+" /><p>Trusted clients</p></div>
            <div><span className="counter" style={{ fontFamily: "var(--font-fraunces)", fontSize: "2.1rem", color: "var(--gold-400)" }}>Excellent</span><p>Client satisfaction</p></div>
          </div>
        </div>
      </section>

      <section className="section surface-cream">
        <div className="container about-feature-grid">
          <Reveal delay={0.1} className="about-feature-copy">
            <span className="eyebrow">Who We Are</span>
            <h2>
              <SplitReveal text="A Rajkot-born agency," as="span" className="block-heading" />
              <SplitReveal text="built for global clients" as="span" delay={0.1} className="block-heading" />
            </h2>
            <div style={{ marginTop: 22 }}>
              <p>
                Balaji Technologies is a custom software development company
                in Rajkot, Gujarat, offering IT staff augmentation, GoHighLevel
                services, sales funnel design, web development, CRM management
                and graphics design.
              </p>
              <p>
                We also specialize in web design, landing pages and
                e-commerce development — ensuring a seamless, high-performing
                experience for founders, coaches and growing brands around the
                world, from Rajkot to Canada, Australia and the US.
              </p>
            </div>
            <Magnetic>
              <Link href="/contact" className="btn btn-gold" data-cursor-hover>
                Get Your Free Estimate <ArrowRight size={16} />
              </Link>
            </Magnetic>
          </Reveal>

          <Reveal className="about-feature-media">
            <span className="about-feature-number">10+</span>
            <div className="about-feature-frame">
              <Image
                src="/assets/images/hero-team.jpg"
                alt="Balaji Technologies leadership and team"
                width={640}
                height={480}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What Drives Us</span>
            <h2>Vision, values, culture &amp; expertise</h2>
          </Reveal>
          <div className="story-grid">
            {STORY.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal as="div" key={s.title} delay={i * 0.08} className="story-card surface-card">
                  <div className="story-card-icon"><Icon size={24} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section surface-dark text-light">
        <div className="container">
          <Reveal className="section-head" style={{ margin: "0 auto 50px", textAlign: "center" }}>
            <span className="eyebrow">Technology We Work With</span>
            <h2>Platforms &amp; tools our team ships on</h2>
          </Reveal>
          <Reveal className="tech-marquee">
            {TECH.map((t) => (
              <span key={t} className="tech-pill" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.14)", color: "#fff" }}>
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Industries We Serve</span>
            <h2>Built for sectors that move fast</h2>
          </Reveal>
          <div className="industries-grid">
            {INDUSTRIES.map((ind, i) => (
              <Reveal as="div" key={ind} delay={i * 0.06} className="industry-card surface-card">
                <p>{ind}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-cream section-pt-0">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What We Do</span>
            <h2>Services built to work together</h2>
          </Reveal>
          <div className="story-grid">
            {WHAT_WE_DO.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal as="div" key={s.title} delay={i * 0.08} className="story-card surface-card">
                  <div className="story-card-icon"><Icon size={24} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link href={s.href} className="btn-ghost" style={{ marginTop: 14 }} data-cursor-hover>
                    Learn more <ArrowRight size={14} />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section surface-dark text-light">
        <div className="container">
          <Reveal className="section-head" style={{ margin: "0 auto 50px", textAlign: "center" }}>
            <span className="eyebrow">Why Businesses Choose Us</span>
            <h2>Built to be a dependable partner, not just a vendor</h2>
          </Reveal>
          <div className="story-grid">
            {WHY_US.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal as="div" key={s.title} delay={i * 0.06} className="story-card" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "var(--radius-md)" }}>
                  <div className="story-card-icon" style={{ background: "rgba(255,255,255,0.08)", color: "var(--gold-400)" }}><Icon size={24} /></div>
                  <h3 style={{ color: "var(--paper)" }}>{s.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.68)" }}>{s.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="cta-banner">
            <div className="cta-banner-inner">
              <h2>Let&apos;s build the future together</h2>
              <p>Looking for the best web and software development partner? Join forces with Balaji Technologies and let&apos;s build something incredible.</p>
              <div className="cta-banner-actions">
                <Magnetic>
                  <Link href="/contact" className="btn btn-gold" data-cursor-hover>Get Your Free Estimate <ArrowRight size={16} /></Link>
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
