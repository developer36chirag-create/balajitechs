import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TestimonialSwitcher from "@/components/TestimonialSwitcher";
import VideoTestimonials from "@/components/VideoTestimonials";
import { FEATURED_TESTIMONIALS, CLIENT_REVIEWS, ALL_TESTIMONIALS } from "@/lib/testimonials";
import "./testimonials.css";

export const metadata = {
  title: "Testimonials",
  description:
    "What clients say about working with Balaji Technologies — real feedback from businesses in Canada, the US, Australia and beyond.",
  alternates: { canonical: "/testimonials" },
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Balaji Technologies",
  review: ALL_TESTIMONIALS.map((t) => ({
    "@type": "Review",
    reviewBody: t.quote,
    author: { "@type": "Person", name: t.name },
  })),
};

export default function TestimonialsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <PageHero
        eyebrow="Testimonials"
        title="Our client's say..."
        desc="Discover how our clients' experiences reflect our commitment to quality."
        crumbs={[{ label: "Testimonials" }]}
      />

      <section className="section surface-dark text-light">
        <div className="container">
          <Reveal>
            <TestimonialSwitcher items={FEATURED_TESTIMONIALS} />
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Hear It From Them</span>
            <h2>Real clients, real video testimonials</h2>
          </Reveal>
          <VideoTestimonials items={FEATURED_TESTIMONIALS} />
        </div>
      </section>

      <section className="section surface-cream section-pt-0">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">More feedback</span>
            <h2>See what our clients are saying</h2>
          </Reveal>
          <div className="reviews-grid">
            {CLIENT_REVIEWS.map((r, i) => (
              <Reveal as="div" key={r.name} delay={i * 0.05} className="review-card surface-card">
                <p className="review-card-quote">&ldquo;{r.quote}&rdquo;</p>
                <div className="review-card-author">
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
