"use client";

import { motion } from "framer-motion";

export default function SplitReveal({ text, as: Tag = "span", delay = 0, className = "" }) {
  const words = text.split(" ");

  return (
    <Tag className={`split-reveal ${className}`}>
      {words.map((word, i) => (
        <span className="split-reveal-mask" key={`${word}-${i}`}>
          <motion.span
            className="split-reveal-word"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
