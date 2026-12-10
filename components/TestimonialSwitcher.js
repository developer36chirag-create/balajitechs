"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function TestimonialSwitcher({ items }) {
  const [i, setI] = useState(0);
  const t = items[i];

  function go(dir) {
    setI((prev) => (prev + dir + items.length) % items.length);
  }

  return (
    <div className="testimonial-editorial">
      <span className="testimonial-editorial-mark">&ldquo;</span>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="testimonial-editorial-quote">{t.quote}</p>
          <div className="testimonial-editorial-author">
            <strong>{t.name}</strong>
            <span>{t.role}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="testimonial-editorial-nav">
        <button onClick={() => go(-1)} aria-label="Previous testimonial" data-cursor-hover>
          <ArrowLeft size={18} />
        </button>
        <span>{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button onClick={() => go(1)} aria-label="Next testimonial" data-cursor-hover>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
