"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

const PAGE_SIZE = 24;

export default function PortfolioGrid({ projects, categories }) {
  const [active, setActive] = useState("All Projects");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (active === "All Projects" ? projects : projects.filter((p) => p.category === active)),
    [projects, active]
  );

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  function selectCategory(c) {
    setActive(c);
    setVisible(PAGE_SIZE);
  }

  return (
    <>
      <div className="portfolio-filters">
        {["All Projects", ...categories].map((c) => (
          <button
            key={c}
            className={`portfolio-filter-btn ${active === c ? "is-active" : ""}`}
            onClick={() => selectCategory(c)}
            data-cursor-hover
          >
            {c}
          </button>
        ))}
      </div>

      <p className="portfolio-count">
        Showing {shown.length} of {filtered.length} projects
      </p>

      <div className="portfolio-masonry">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.a
              href={p.projectUrl || undefined}
              target={p.projectUrl ? "_blank" : undefined}
              rel={p.projectUrl ? "noopener noreferrer" : undefined}
              className="portfolio-masonry-item"
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              data-cursor-hover
              data-cursor-text={p.projectUrl ? "Visit" : "View"}
            >
              <Image src={p.image} alt={`${p.title} — ${p.category} project screenshot`} width={700} height={880} />
              <div className="portfolio-masonry-overlay">
                <span>{p.category}</span>
                <strong>{p.title}</strong>
                {p.projectUrl && (
                  <span className="portfolio-masonry-link">
                    Visit site <ExternalLink size={13} />
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>

      {hasMore && (
        <div className="portfolio-load-more">
          <button className="btn btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)} data-cursor-hover>
            Load More Projects ({filtered.length - shown.length} remaining)
          </button>
        </div>
      )}
    </>
  );
}
