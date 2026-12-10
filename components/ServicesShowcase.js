"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ServicesShowcase({ items }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="services-showcase">
      <div className="services-showcase-list">
        {items.map((item, i) => (
          <button
            key={item.href}
            className={`services-showcase-item ${i === active ? "is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            data-cursor-hover
          >
            <span className="services-showcase-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="services-showcase-title">{item.title}</span>
            <ArrowUpRight size={22} className="services-showcase-arrow" />
          </button>
        ))}
      </div>

      <div className="services-showcase-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.href}
            className="services-showcase-panel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="services-showcase-media">
              <Image
                src={current.image}
                alt={`${current.title} visual`}
                width={640}
                height={460}
              />
            </div>
            <p>{current.desc}</p>
            <Link href={current.href} className="btn btn-outline" data-cursor-hover>
              Learn more <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
