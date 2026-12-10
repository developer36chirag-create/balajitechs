import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import "../legal.css";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Balaji Technologies collects, uses and protects information submitted through our website, contact form and scheduling tools.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        desc="How we collect, use and protect the information you share with us through this website."
        crumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="legal-content">
            <p className="legal-updated">Last updated: December 2, 2026</p>

            <h2>1. Who we are</h2>
            <p>
              This Privacy Policy explains how Balaji Technologies (&ldquo;we,&rdquo;
              &ldquo;us&rdquo; or &ldquo;our&rdquo;), a web development, web design, SEO and
              CRM/GoHighLevel agency based in Rajkot, Gujarat, India, collects and uses
              information when you visit balajitechs.com (the &ldquo;Site&rdquo;),
              submit our contact form, or book a call through our scheduling tool.
            </p>

            <h2>2. Information we collect</h2>
            <p>When you use the Site, we may collect:</p>
            <ul>
              <li>
                <strong>Contact form details</strong> — your name, email address, phone
                number, the service you&apos;re interested in, and the message you send us
                via the form on our <Link href="/contact">Contact</Link> page.
              </li>
              <li>
                <strong>Scheduling details</strong> — when you book a call through the
                Calendly widget on our <Link href="/schedule-a-call">Schedule a Call</Link>{" "}
                page, Calendly collects the information you provide (such as name, email and
                selected time) under its own privacy policy, which we encourage you to review.
              </li>
              <li>
                <strong>Usage data</strong> — standard technical information such as
                browser type, device type, pages visited and approximate location, typically
                collected automatically by hosting and analytics infrastructure.
              </li>
            </ul>

            <h2>3. How we use your information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to inquiries submitted through our contact form</li>
              <li>Schedule and prepare for calls you book with us</li>
              <li>Understand how visitors use the Site so we can improve it</li>
              <li>Send project-related communication if you become a client</li>
            </ul>
            <p>
              We do not sell your personal information, and we do not use contact form
              submissions for unrelated marketing without your consent.
            </p>

            <h2>4. How we share information</h2>
            <p>
              We don&apos;t share the information you submit with third parties except
              where necessary to operate the Site and respond to you — for example, our
              email delivery provider (to send and receive contact form messages) and
              Calendly (to manage call bookings). These providers process data only to
              perform that specific function on our behalf.
            </p>

            <h2>5. Portfolio and case studies</h2>
            <p>
              Our <Link href="/portfolio">Portfolio</Link> page showcases websites we have
              built for clients, including screenshots and links to their live sites. These
              are shown to demonstrate our work; all trademarks, brand names and site content
              shown there belong to their respective owners.
            </p>

            <h2>6. Cookies</h2>
            <p>
              The Site may use essential cookies required for basic functionality, and may
              use analytics tools to understand aggregate traffic patterns. These do not
              identify you personally. You can disable cookies in your browser settings at
              any time, though some parts of the Site may not function as intended.
            </p>

            <h2>7. Data retention</h2>
            <p>
              We retain contact form submissions and related correspondence for as long as
              needed to respond to your inquiry and for a reasonable period afterward for
              our business records, unless you ask us to delete it sooner.
            </p>

            <h2>8. Your rights</h2>
            <p>
              You can ask us to access, correct or delete the personal information we hold
              about you at any time by emailing{" "}
              <a href="mailto:info@balajitechs.com">info@balajitechs.com</a>. We&apos;ll
              respond as quickly as we reasonably can.
            </p>

            <h2>9. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes to our
              practices or for legal reasons. We&apos;ll update the &ldquo;Last updated&rdquo;
              date above whenever we do.
            </p>

            <h2>10. Contact us</h2>
            <p>
              If you have questions about this Privacy Policy or how we handle your
              information, reach out:
            </p>
            <ul>
              <li>Email: <a href="mailto:info@balajitechs.com">info@balajitechs.com</a></li>
              <li>Phone: <a href="tel:+918780290170">+91 87802 90170</a></li>
              <li>
                Office: Office-403,404, Possible Triangle, Mavdi Main Road, Opp. Haridarshan
                School, Rajkot &ndash; 360004, Gujarat, India
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
