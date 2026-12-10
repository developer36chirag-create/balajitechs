import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PortfolioGrid from "@/components/PortfolioGrid";
import Magnetic from "@/components/Magnetic";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/portfolio";
import "./portfolio.css";

export const metadata = {
  title: "Portfolio",
  description:
    "Explore 140+ real client projects delivered by Balaji Technologies across Shopify, WordPress, GoHighLevel, Webflow and more.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Discover our portfolio"
        desc="140+ real client sites across Shopify, WordPress, GoHighLevel, Webflow, ClickFunnels and more."
        crumbs={[{ label: "Portfolio" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <Reveal>
            <PortfolioGrid projects={PORTFOLIO} categories={PORTFOLIO_CATEGORIES} />
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-banner">
            <div className="cta-banner-inner">
              <h2>Want your project here next?</h2>
              <p>Tell us about your business and we&apos;ll propose a plan — no obligation, no fluff.</p>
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
