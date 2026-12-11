"use client";

import Reveal from "./Reveal";
import "./video-testimonials.css";

export default function VideoTestimonials({ items }) {
  return (
    <div className="video-testimonials-grid">
      {items.map((t, i) => (
        <Reveal as="div" key={t.name} delay={i * 0.1} className="video-testimonial-card">
          <video
            src={t.video}
            controls
            preload="metadata"
            playsInline
            className="video-testimonial-player"
          />
          <div className="video-testimonial-author">
            <strong>{t.name}</strong>
            <span>{t.role}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
