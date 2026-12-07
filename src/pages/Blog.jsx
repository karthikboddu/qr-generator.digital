import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { Container, PageHero } from '../components/ui';

function Blog() {
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'QR Gen Blog',
    url: 'https://qr-generator.cloud/blog',
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `https://qr-generator.cloud/blog/${post.slug}`,
      datePublished: post.dateIso,
      author: {
        '@type': 'Person',
        name: post.author,
      },
    })),
  };

  return (
    <>
      <Seo
        title="Blog | QR Gen"
        description="Read QR code guides, marketing strategies, payment tips, and print best practices from QR Gen."
        path="/blog"
        type="blog"
        jsonLd={blogJsonLd}
      />
      <PageHero
        eyebrow="Blog"
        title="Guides for QR codes that get scanned."
        description="Practical advice on design, printing, payments, menus and events from the QR Gen team."
      />
      <section className="pb-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                to={`/blog/${post.slug}`}
                key={post.slug}
                className="group bg-surface border border-line hover:border-line-strong rounded-2xl overflow-hidden transition-colors duration-200 flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-line bg-subtle">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-fg-subtle mb-2">
                      {post.date} • {post.author}
                    </p>
                    <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-fg mb-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-fg-muted mb-5 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-medium text-fg group-hover:text-brand transition-colors">
                    Read article
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Blog;
