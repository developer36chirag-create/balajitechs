import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Schedule a Call",
  description:
    "Book a free call with Balaji Technologies to discuss your web development, design, SEO or CRM project.",
  alternates: { canonical: "/schedule-a-call" },
};

export default function ScheduleCallPage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule a Call"
        title="Let's start a conversation"
        desc="Pick a time that works for you — we'll use the call to understand your goals and map out next steps."
        crumbs={[{ label: "Schedule a Call" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="surface-card" style={{ padding: 0, overflow: "hidden", borderRadius: "var(--radius-lg)" }}>
            <iframe
              src="https://calendly.com/pipaliyachirag75/meeting?embed_domain=balajitechs.com&embed_type=Inline"
              title="Schedule a call with Balaji Technologies"
              width="100%"
              height="780"
              style={{ border: "none", display: "block" }}
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
