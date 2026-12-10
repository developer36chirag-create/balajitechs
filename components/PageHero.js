import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SplitReveal from "./SplitReveal";

export default function PageHero({ eyebrow, title, desc, crumbs = [] }) {
  return (
    <section className="page-hero surface-dark">
      <span className="page-hero-field" aria-hidden="true" />
      <div className="container">
        <div className="fade-in-up">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/" data-cursor-hover>Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ChevronRight size={13} />
                {c.href ? <Link href={c.href} data-cursor-hover>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          {eyebrow && <span className="chip" style={{ marginTop: 22 }}>{eyebrow}</span>}
          <h1 style={{ marginTop: 18 }}>
            <SplitReveal text={title} />
          </h1>
          {desc && <p>{desc}</p>}
        </div>
      </div>
    </section>
  );
}
