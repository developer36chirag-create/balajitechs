import ServiceDetail from "@/components/ServiceDetail";

export const metadata = {
  title: "CRM Management Services | GoHighLevel Experts",
  description:
    "CRM management services from Balaji Technologies — HubSpot, ActiveCampaign and GoHighLevel systems optimized to streamline processes and maximize ROI.",
  alternates: { canonical: "/services/crm-management" },
};

const data = {
  title: "CRM Management",
  heroDesc:
    "GoHighLevel, HubSpot & ActiveCampaign management — streamline your processes, automate tasks and improve efficiency.",
  subhead: "A CRM your sales team will actually use",
  intro:
    "Managing customer relationships is crucial for the success of any business. Our CRM management services help you streamline your processes, automate tasks and improve efficiency. Whether you're using platforms like HubSpot, ActiveCampaign or GoHighLevel, we help you optimize your CRM system to maximize your ROI and drive growth.",
  benefits: [
    "GoHighLevel setup & automation",
    "HubSpot & ActiveCampaign management",
    "Sales funnel design & build",
    "Pipeline & workflow automation",
    "Email & SMS sequence setup",
    "Reporting dashboards that matter",
  ],
  image: "/assets/images/crm-dashboard.jpg",
  tools: ["GoHighLevel", "HubSpot", "ActiveCampaign", "Zapier", "Twilio"],
  portfolioCategories: ["GoHighLevel"],
  processTitle: "CRM systems that match how your team sells",
  process: [
    { title: "Map", desc: "We document your current sales process and where leads fall through the cracks." },
    { title: "Configure", desc: "Pipelines, automations and funnels built inside GoHighLevel, HubSpot or ActiveCampaign." },
    { title: "Integrate", desc: "Forms, calendars and ad platforms connected so no lead goes untracked." },
    { title: "Train & Support", desc: "Your team trained on the system, with ongoing support as you scale." },
  ],
  related: [
    { href: "/services/seo", title: "SEO & Digital Marketing", desc: "Fill the top of the funnel the CRM is built to manage." },
    { href: "/services/web-development", title: "Web Development", desc: "Connect your website forms directly into the CRM." },
    { href: "/services/web-design", title: "Web Design", desc: "High-converting landing pages for every funnel stage." },
  ],
  faq: [
    { q: "Do you build sales funnels inside GoHighLevel?", a: "Yes — sales funnel design, landing pages and automation inside GoHighLevel are a core part of our CRM management services." },
    { q: "Can you manage a CRM we already use?", a: "Yes — we regularly take over and optimize existing HubSpot, ActiveCampaign and GoHighLevel accounts rather than rebuilding from scratch." },
    { q: "Do you provide training for our team?", a: "Yes, every CRM engagement includes training so your team can run day-to-day operations confidently." },
  ],
  ctaTitle: "Ready for a CRM that drives growth?",
  ctaDesc: "Tell us which platform you're on (or want to move to) and we'll propose a plan.",
};

export default function CrmManagementPage() {
  return <ServiceDetail data={data} />;
}
