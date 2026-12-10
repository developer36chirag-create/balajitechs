import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import Magnetic from "./Magnetic";
import Faq from "./Faq";
import { PORTFOLIO } from "@/lib/portfolio";
import "./service-detail.css";

export default function ServiceDetail({ data }) {
  const featuredWork = data.portfolioCategories
    ? PORTFOLIO.filter((p) => data.portfolioCategories.includes(p.category)).slice(0, 3)
    : [];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: data.title,
    provider: { "@type": "Organization", name: "Balaji Technologies" },
    areaServed: "IN",
    description: data.intro,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageHero
        eyebrow="Our Services"
        title={data.title}
        desc={data.heroDesc}
        crumbs={[{ label: "Services", href: "/services" }, { label: data.title }]}
      />

      <section className="section surface-cream">
        <div className="container service-detail-grid">
          <Reveal>
            <span className="eyebrow">Overview</span>
            <h2><SplitReveal text={data.subhead} /></h2>
            <p style={{ color: "var(--slate)", fontSize: "1.05rem", lineHeight: 1.75, marginTop: 18 }}>
              {data.intro}
            </p>
            <div className="service-benefits">
              {data.benefits.map((b) => (
                <div className="service-benefit" key={b}>
                  <CheckCircle2 size={18} /> {b}
                </div>
              ))}
            </div>
            <Magnetic>
              <Link href="/contact" className="btn btn-gold" data-cursor-hover>
                Get Free Quote <ArrowRight size={16} />
              </Link>
            </Magnetic>
          </Reveal>
          <Reveal delay={0.1} className="service-detail-media">
            <Image src={data.image} alt={`${data.title} at Balaji Technologies`} width={640} height={440} />
          </Reveal>
        </div>
      </section>

      <section className="section surface-dark text-light">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">How We Work</span>
            <h2>{data.processTitle}</h2>
          </Reveal>
          <div className="service-workflow">
            {data.process.map((p, i) => (
              <Reveal as="div" key={p.title} delay={i * 0.08} className="service-workflow-step" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "var(--radius-md)" }}>
                <span className="step-num">0{i + 1}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {data.tools && (
        <section className="section surface-cream">
          <div className="container">
            <Reveal className="section-head" style={{ margin: "0 auto 40px", textAlign: "center" }}>
              <span className="eyebrow">Tools &amp; Platforms</span>
              <h2>What we build {data.title.toLowerCase()} with</h2>
            </Reveal>
            <Reveal className="tech-marquee">
              {data.tools.map((t) => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {featuredWork.length > 0 && (
        <section className="section surface-cream" style={{ paddingTop: data.tools ? 0 : undefined }}>
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Real Work</span>
              <h2>{data.title} projects we&apos;ve shipped</h2>
            </Reveal>
            <div className="service-work-grid">
              {featuredWork.map((p) => (
                <a
                  key={p.id}
                  href={p.projectUrl || undefined}
                  target={p.projectUrl ? "_blank" : undefined}
                  rel={p.projectUrl ? "noopener noreferrer" : undefined}
                  className="service-work-item"
                  data-cursor-hover
                  data-cursor-text={p.projectUrl ? "Visit" : "View"}
                >
                  <Image src={p.image} alt={`${p.title} — ${p.category} project screenshot`} width={700} height={880} />
                  <div className="service-work-overlay">
                    <span>{p.category}</span>
                    <strong>{p.title}</strong>
                    {p.projectUrl && (
                      <span className="service-work-link">
                        Visit site <ExternalLink size={13} />
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 36 }}>
              <Link href="/portfolio" className="btn-ghost" data-cursor-hover>
                View All Projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section surface-cream" style={{ paddingTop: (data.tools || featuredWork.length > 0) ? 0 : undefined }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Related Services</span>
            <h2>Pair it with</h2>
          </Reveal>
          <div className="related-services-grid">
            {data.related.map((r) => (
              <div className="related-service-card surface-card" key={r.href}>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
                <Link href={r.href} className="btn-ghost" data-cursor-hover>Learn more</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>{data.title} — frequently asked questions</h2>
          </Reveal>
          <Faq items={data.faq} />
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-banner">
            <div className="cta-banner-inner">
              <h2>{data.ctaTitle}</h2>
              <p>{data.ctaDesc}</p>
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
