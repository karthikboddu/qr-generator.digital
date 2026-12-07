import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

function Blog() {
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'QR Gen Blog',
    url: 'https://qr-generator.digital/blog',
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `https://qr-generator.digital/blog/${post.slug}`,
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
      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto animate-fadeInUp">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Resources
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Guides &amp; Insights
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
              Practical workflows, design best practices, and campaign ideas from the QR Gen team.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-14">
            {[
              {
                title: 'Practical Guides',
                body: 'Learn when to use URL, Wi-Fi, UPI, and vCard QR codes across everyday and business workflows.',
              },
              {
                title: 'Design Best Practices',
                body: 'Tips on print sizing, color contrast, logo placement, and quiet zones for reliable scanning.',
              },
              {
                title: 'Use-Case Ideas',
                body: 'Examples for hospitality menus, packaging, events, business cards, and digital payments.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6">
                <h2 className="font-display text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA] mb-2">{card.title}</h2>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                to={`/blog/${post.slug}`}
                key={post.slug}
                className="group bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] rounded-[20px] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
              >
                <div className="h-48 overflow-hidden bg-[#FAFAFA] dark:bg-[#09090B]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#71717A] mb-2">
                      {post.date} • {post.author}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA] mb-2.5 group-hover:text-[#2563EB] dark:group-hover:text-[#A1A1AA] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-5 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] group-hover:text-[#2563EB] dark:group-hover:text-[#A1A1AA] transition-colors">
                    Read article
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;
