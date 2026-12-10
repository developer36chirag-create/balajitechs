import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import "../legal.css";

export const metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Balaji Technologies website and our web development, design, SEO and CRM services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        desc="The terms that govern your use of this website and your engagement with Balaji Technologies."
        crumbs={[{ label: "Terms of Service" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <Reveal className="legal-content">
            <p className="legal-updated">Last updated: December 2, 2026</p>

            <h2>1. Agreement to terms</h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your use of
              balajitechs.com (the &ldquo;Site&rdquo;) and any services you request from
              Balaji Technologies (&ldquo;we,&rdquo; &ldquo;us&rdquo; or
              &ldquo;our&rdquo;). By browsing the Site or submitting a request through our{" "}
              <Link href="/contact">Contact</Link> page, you agree to these Terms.
            </p>

            <h2>2. Use of this website</h2>
            <p>
              You may browse the Site and use our contact and scheduling forms for
              legitimate business inquiries. You agree not to misuse the Site — including
              submitting false information, attempting to interfere with its operation, or
              using it to transmit unlawful or harmful content.
            </p>

            <h2>3. Services we provide</h2>
            <p>
              Balaji Technologies offers web development, web design, SEO and digital
              marketing, and CRM/GoHighLevel management services, as described on our{" "}
              <Link href="/services">Services</Link> page. Any specific project — scope,
              timeline, deliverables and pricing — is agreed separately with each client in
              writing (by proposal, quote or signed agreement) before work begins. The
              content of this website is for informational purposes and does not itself
              constitute a binding service agreement.
            </p>

            <h2>4. Project engagements</h2>
            <p>For work we agree to carry out for you, unless otherwise stated in a signed agreement:</p>
            <ul>
              <li>An engagement begins once scope and payment terms are confirmed in writing.</li>
              <li>You&apos;ll own the final code and assets we deliver once the project is paid in full, as set out in your specific agreement.</li>
              <li>Timelines depend on timely feedback, content and approvals from your side.</li>
              <li>Any work outside the agreed scope is treated as a separate, additional request.</li>
            </ul>

            <h2>5. Intellectual property</h2>
            <p>
              The design, branding, text and code of this Site belong to Balaji
              Technologies unless otherwise credited. The projects shown on our{" "}
              <Link href="/portfolio">Portfolio</Link> page remain the property of their
              respective clients; we display them to showcase our work with permission.
            </p>

            <h2>6. Third-party tools</h2>
            <p>
              Parts of the Site rely on third-party tools — for example, Calendly for call
              scheduling on our <Link href="/schedule-a-call">Schedule a Call</Link> page.
              Your use of those tools is also subject to their own terms and privacy
              policies, which we encourage you to review.
            </p>

            <h2>7. No guarantee of results</h2>
            <p>
              While we build every project with care and apply industry best practices
              (performance, SEO, accessibility), we cannot guarantee specific business
              outcomes such as search rankings, traffic or sales, since these depend on
              many factors outside our control.
            </p>

            <h2>8. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, Balaji Technologies is not liable for
              indirect, incidental or consequential damages arising from your use of this
              Site or our services, beyond the amount paid for the specific engagement in
              question.
            </p>

            <h2>9. Changes to these terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the Site after
              changes are posted means you accept the updated Terms. The &ldquo;Last
              updated&rdquo; date above reflects the most recent revision.
            </p>

            <h2>10. Governing law</h2>
            <p>
              These Terms are governed by the laws of India, and any disputes will be
              subject to the jurisdiction of the courts in Rajkot, Gujarat.
            </p>

            <h2>11. Contact us</h2>
            <p>Questions about these Terms can be sent to:</p>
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
