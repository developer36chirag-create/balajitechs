"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import SplitReveal from "./SplitReveal";
import Magnetic from "./Magnetic";

export default function Hero() {
  const wrapRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const cardX = useTransform(sx, [-1, 1], [-22, 22]);
  const cardY = useTransform(sy, [-1, 1], [-18, 18]);
  const badgeX = useTransform(sx, [-1, 1], [16, -16]);
  const badgeY = useTransform(sy, [-1, 1], [12, -12]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    function onMove(e) {
      const rect = el.getBoundingClientRect();
      mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section className="hero-x" ref={wrapRef}>
      <div className="hero-x-field" aria-hidden="true" />
      <div className="hero-x-vertical-label">
        <span>WEB&nbsp;DEV</span>
        <span className="dot-sep">/</span>
        <span>DESIGN</span>
        <span className="dot-sep">/</span>
        <span>SEO</span>
        <span className="dot-sep">/</span>
        <span>CRM</span>
      </div>

      <div className="container hero-x-grid">
        <div className="hero-x-headline">
          <p className="hero-x-kicker">Rajkot, India — est. web &amp; software studio</p>
          <h1 className="hero-x-title">
            <SplitReveal as="span" className="line line-1" text="Your vision." />
            <SplitReveal as="span" className="line line-2" delay={0.12} text="Our future-" />
            <SplitReveal as="span" className="line line-3 line-outline" delay={0.2} text="ready code." />
          </h1>

          <div className="hero-x-foot">
            <p className="hero-x-lede">
              Balaji Technologies builds GoHighLevel systems, sales funnels, web
              platforms and CRM engines for brands who refuse to look ordinary.
            </p>
            <div className="hero-x-actions">
              <Magnetic>
                <Link href="/contact" className="btn btn-gold" data-cursor-hover>
                  Get Your Free Estimate <ArrowUpRight size={17} />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/portfolio" className="btn btn-outline-light" data-cursor-hover>
                  Explore Our Work
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="hero-x-portrait-wrap">
          <span className="hero-x-portrait-glow" aria-hidden="true" />
          <motion.div
            className="hero-x-portrait"
            initial={{ opacity: 0, clipPath: "inset(8% 8% 8% 8% round 20px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 20px)" }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/assets/images/hero-team.jpg"
              alt="Balaji Technologies developers collaborating around a table"
              width={520}
              height={720}
              priority
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-x-visual"
        style={{ x: cardX, y: cardY }}
      >
        <div className="hero-x-browser">
          <div className="hero-x-browser-bar">
            <span /><span /><span />
          </div>
          <Image
            src="/assets/images/analytics-dash.jpg"
            alt="CRM and analytics dashboard built by Balaji Technologies"
            width={420}
            height={260}
          />
        </div>
      </motion.div>

      <motion.div className="hero-x-badge" style={{ x: badgeX, y: badgeY }}>
        <span className="hero-x-badge-dot" />
        300+ projects shipped
      </motion.div>

      <div className="hero-x-scroll">
        <span className="hero-x-scroll-line" />
        <span>Scroll</span>
      </div>

      <Link href="/portfolio" className="hero-x-corner" data-cursor-hover data-cursor-text="View work">
        <ArrowDownRight size={22} />
      </Link>
    </section>
  );
}
