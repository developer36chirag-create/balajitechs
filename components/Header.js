"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import "./header.css";

const SERVICES = [
  {
    href: "/services/web-development",
    title: "Web Development",
    desc: "Custom, scalable websites built on modern frameworks.",
  },
  {
    href: "/services/web-design",
    title: "Web Design",
    desc: "Brand-true interfaces that convert visitors into clients.",
  },
  {
    href: "/services/seo",
    title: "SEO & Digital Marketing",
    desc: "Search, social and paid strategies that compound.",
  },
  {
    href: "/services/crm-management",
    title: "CRM Management",
    desc: "HubSpot, ActiveCampaign & GoHighLevel, tuned for growth.",
  },
];

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Plain `overflow: hidden` on body doesn't stop background scroll on iOS
    // Safari, so the body is pinned with `position: fixed` instead and the
    // scroll offset is restored on close.
    if (!mobileOpen) return;
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-header-bar">
        <div className="container site-header-inner">
          <Link href="/" className="brand" aria-label="Balaji Technologies — Home">
            <Image
              src="/assets/images/logo.png"
              alt="Balaji Technologies logo"
              width={170}
              height={46}
              priority
              className="brand-mark"
            />
          </Link>

          <nav className="main-nav" aria-label="Primary">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>

            <div
              className="nav-item has-mega"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="nav-trigger"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
              >
                Services <ChevronDown size={15} />
              </button>
              <div className={`mega-menu ${servicesOpen ? "is-open" : ""}`}>
                <div className="mega-menu-grid">
                  {SERVICES.map((s) => (
                    <Link key={s.href} href={s.href} className="mega-item">
                      <span className="mega-item-title">{s.title}</span>
                      <span className="mega-item-desc">{s.desc}</span>
                    </Link>
                  ))}
                </div>
                <div className="mega-menu-side">
                  <p className="mega-side-eyebrow">Need something custom?</p>
                  <p className="mega-side-copy">
                    From GoHighLevel builds to full sales funnels — tell us the goal,
                    we&apos;ll architect the stack.
                  </p>
                  <Link href="/services" className="btn btn-sm btn-gold">
                    View all services
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/portfolio">Portfolio</Link>
            <Link href="/testimonials">Testimonials</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className="header-cta">
            <a href="tel:+918780290170" className="header-phone">
              <Phone size={15} /> +91 87802 90170
            </a>
            <Link href="/schedule-a-call" className="btn btn-sm btn-gold">
              Schedule a Call
            </Link>
          </div>

          <button
            className="mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? "is-open" : ""}`}>
        <nav className="mobile-nav" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <p className="mobile-nav-sub-label">Services</p>
          {SERVICES.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="mobile-nav-sub"
              onClick={() => setMobileOpen(false)}
            >
              {s.title}
            </Link>
          ))}
          <Link
            href="/schedule-a-call"
            className="btn btn-gold mobile-cta"
            onClick={() => setMobileOpen(false)}
          >
            Schedule a Call
          </Link>
        </nav>
      </div>
    </header>
  );
}
