import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="surface-dark"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "160px 24px 100px",
      }}
    >
      <div>
        <span className="eyebrow" style={{ justifyContent: "center" }}>404</span>
        <h1 style={{ color: "#fff", fontSize: "clamp(2rem, 5vw, 3.2rem)", marginBottom: 16 }}>
          This page wandered off
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 32 }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn-gold">
          Back to Home <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
