import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS } from "@/lib/blog-posts";
import "./blog.css";

export const metadata = {
  title: "Blog",
  description:
    "Unlocking digital solutions — tips, trends and tutorials on web development, SEO, CRM and GoHighLevel from Balaji Technologies.",
  alternates: { canonical: "/blog" },
};

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Unlocking digital solutions"
        desc="Tips, trends and tutorials on web development, SEO, CRM and GoHighLevel."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section surface-cream">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post, i) => (
              <Reveal as="div" key={post.slug} delay={i * 0.06} className="blog-card surface-card">
                <div className="blog-card-media">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={200}
                    className="blog-card-image"
                  />
                  <span className="blog-card-category">{post.category}</span>
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-date">{formatDate(post.date)}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="btn-ghost blog-card-link" data-cursor-hover>
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
