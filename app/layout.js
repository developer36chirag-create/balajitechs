import { Inter, Fraunces } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata = {
  metadataBase: new URL("https://www.balajitechs.com"),
  title: {
    default: "Balaji Technologies | Web Development Company in Rajkot",
    template: "%s | Balaji Technologies",
  },
  description:
    "Balaji Technologies is a Rajkot-based web development, web design, SEO, CRM and GoHighLevel agency with 10+ years of IT expertise and 300+ projects delivered.",
  keywords: [
    "web development company in Rajkot",
    "website designing company in Rajkot",
    "web design services",
    "custom website development",
    "e-commerce website development",
    "CRM management services",
    "GoHighLevel services",
    "SEO services",
    "landing page development",
    "sales funnel development",
  ],
  openGraph: {
    title: "Balaji Technologies | Web Development & GoHighLevel Experts",
    description:
      "Smart, fast and affordable web development, design, SEO and CRM services from a Rajkot-based agency with 10+ years of IT expertise.",
    url: "https://www.balajitechs.com",
    siteName: "Balaji Technologies",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/assets/images/og-image.png", width: 1200, height: 630, alt: "Balaji Technologies — Web Development, Design, SEO & CRM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Balaji Technologies | Web Development & GoHighLevel Experts",
    description:
      "Smart, fast and affordable web development, design, SEO and CRM services from a Rajkot-based agency.",
    images: [{ url: "/assets/images/og-image.png", width: 1200, height: 630, alt: "Balaji Technologies — Web Development, Design, SEO & CRM" }],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Balaji Technologies",
  image: "https://www.balajitechs.com/icon.png",
  url: "https://www.balajitechs.com",
  telephone: "+91-8780290170",
  email: "info@balajitechs.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office-403,404, Possible Triangle, Mavdi Main Road, Opp. Haridarshan School",
    addressLocality: "Rajkot",
    addressRegion: "Gujarat",
    postalCode: "360004",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://in.linkedin.com/company/balaji-technologies-info",
    "https://www.instagram.com/balaji_techs_itservices/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Balaji Technologies",
  url: "https://www.balajitechs.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <CustomCursor />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
