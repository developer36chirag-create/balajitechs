import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import "./contact.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Balaji Technologies — Office-403,404, Possible Triangle, Mavdi Main Road, Rajkot. Call +91 87802 90170 or email info@balajitechs.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's start a conversation"
        desc="Whether you have questions about our services, want to discuss a potential project, or simply want to say hello — we're here to help."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section surface-cream">
        <div className="container contact-grid">
          <Reveal className="contact-form-card surface-card">
            <h2 style={{ fontSize: "1.6rem", marginBottom: 6 }}>Send us a message</h2>
            <p style={{ color: "var(--slate)", marginBottom: 20 }}>
              One of our team members will get back to you as soon as possible.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="contact-info-card">
            <div className="contact-info-item">
              <span className="icon-wrap"><Mail size={19} /></span>
              <div>
                <strong>Email</strong>
                <a href="mailto:info@balajitechs.com" data-cursor-hover>info@balajitechs.com</a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="icon-wrap"><Phone size={19} /></span>
              <div>
                <strong>Call Now</strong>
                <a href="tel:+918780290170" data-cursor-hover>+91 87802 90170</a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="icon-wrap"><MapPin size={19} /></span>
              <div>
                <strong>Address</strong>
                <p>Office-403,404, Possible Triangle, Mavdi Main Road, Opp. Haridarshan School, Rajkot – 360004</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="icon-wrap"><Clock size={19} /></span>
              <div>
                <strong>Visit Hours</strong>
                <p>Mon–Sat: 10 AM–7 PM · Sun: Closed</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
