import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Tag, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog-posts";
import "../blog.css";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

// All slugs are pre-rendered via generateStaticParams, so this route never
// needs to read `params` dynamically at request time; opting out of the
// "instant shell" requirement avoids a dev-only advisory with no effect on
// real users (every page below is already a static export).
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Balaji Technologies" },
    publisher: { "@type": "Organization", name: "Balaji Technologies" },
    description: post.excerpt,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.balajitechs.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.balajitechs.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />

      <section className="section surface-cream" style={{ paddingBottom: 0 }}>
        <div className="container article-wrap">
          <Reveal className="article-featured-media">
            <Image
              src={post.image}
              alt={post.title}
              width={760}
              height={420}
            />
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container article-wrap">
          <Reveal>
            <div className="article-meta">
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Calendar size={15} /> {formatDate(post.date)}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Tag size={15} /> {post.category}
              </span>
            </div>
            <div className="article-body">
              <p className="article-lead">{post.excerpt}</p>
              {post.content?.map((section) => (
                <div key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>
            <div className="article-note">
              Have a project in mind, or want to talk through how this applies
              to your business? {" "}
              <Link href="/contact" style={{ textDecoration: "underline" }} data-cursor-hover>
                Get in touch
              </Link>{" "}
              and our team will walk you through it.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section surface-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Keep Reading</span>
            <h2>More from the blog</h2>
          </Reveal>
          <div className="related-posts-grid">
            {related.map((p) => (
              <div className="surface-card" style={{ padding: 24 }} key={p.slug}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: 8 }}>{p.title}</h4>
                <Link href={`/blog/${p.slug}`} className="btn-ghost" data-cursor-hover>
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
