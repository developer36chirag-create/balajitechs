import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import "./footer.css";

const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image
            src="/assets/images/logo-white.png"
            alt="Balaji Technologies"
            width={190}
            height={50}
            className="footer-logo"
          />
          <p>
            Balaji Technologies is a Rajkot-based web development, design and
            GoHighLevel agency helping founders turn ambitious ideas into
            fast, high-converting digital products.
          </p>
          <div className="footer-social">
            <a
              href="https://in.linkedin.com/company/balaji-technologies-info"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Balaji Technologies on LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/balaji_techs_itservices/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Balaji Technologies on Instagram"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><Link href="/services/web-development">Web Development</Link></li>
            <li><Link href="/services/web-design">Web Design</Link></li>
            <li><Link href="/services/seo">SEO</Link></li>
            <li><Link href="/services/crm-management">CRM Management</Link></li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h3>Contact</h3>
          <ul>
            <li>
              <MapPin size={16} />
              <span>
                Office-403,404, Possible Triangle, Mavdi Main Road, Opp.
                Haridarshan School, Rajkot – 360004
              </span>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+918780290170">+91 87802 90170</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:info@balajitechs.com">info@balajitechs.com</a>
            </li>
            <li>
              <Clock size={16} />
              <span>Mon–Sat 10:00 AM–7:00 PM, Sun Closed</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {YEAR} Balaji Technologies. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/schedule-a-call">Schedule a Call</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
