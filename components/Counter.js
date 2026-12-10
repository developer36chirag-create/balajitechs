"use client";

import { useRef, useState } from "react";
import { motion, animate } from "framer-motion";

export default function Counter({ value, suffix = "", duration = 1.8 }) {
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  function start() {
    if (started.current) return;
    started.current = true;
    animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
  }

  return (
    <motion.span
      className="counter"
      viewport={{ once: true, amount: 0, margin: "200px 0px 200px 0px" }}
      onViewportEnter={start}
    >
      {display}
      {suffix}
    </motion.span>
  );
}
