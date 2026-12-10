"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function HorizontalRail({ children, className = "", trackClassName = "" }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const [pinnable, setPinnable] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Viewport size is an external system we can only read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPinnable(window.innerWidth >= 1000 && !reduced);
  }, []);

  useEffect(() => {
    if (!pinnable) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - wrap.clientWidth;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.scrollTrigger && tween.scrollTrigger.kill();
    }, wrap);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [pinnable]);

  return (
    <div
      ref={wrapRef}
      className={`horizontal-rail ${className} ${pinnable ? "" : "is-native-scroll-wrap"}`}
    >
      <div
        ref={trackRef}
        className={`horizontal-rail-track ${trackClassName} ${pinnable ? "" : "is-native-scroll"}`}
      >
        {children}
      </div>
    </div>
  );
}
