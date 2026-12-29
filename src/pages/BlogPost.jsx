import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import Seo from '../components/Seo';
import { Container } from '../components/ui';

function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.dateIso,
    author: {
      '@type': post.author === 'QR Gen Team' ? 'Organization' : 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'QR Gen',
      logo: {
        '@type': 'ImageObject',
        url: 'https://qr-generator.cloud/web-app-manifest-512x512.png',
      },
    },
    mainEntityOfPage: `https://qr-generator.cloud/blog/${post.slug}`,
  };

  return (
    <>
      <Seo
        title={post.title}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        image={post.image}
        jsonLd={articleJsonLd}
      />
      <article className="py-14 sm:py-20">
        <Container size="narrow" className="animate-fadeInUp">
          <Link
            to="/blog"
            className="tap-target inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={14} />
            Blog
          </Link>

          <header className="mt-8">
            <h1 className="text-display-lg text-balance">{post.title}</h1>
            {post.excerpt && <p className="mt-5 text-lg leading-relaxed text-fg-muted">{post.excerpt}</p>}
            <div className="mt-6 flex items-center gap-4 text-sm text-fg-subtle">
              <span className="inline-flex items-center gap-1.5">
                <User size={14} />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} />
                <time dateTime={post.dateIso}>{post.date}</time>
              </span>
            </div>
          </header>

          {post.image && (
            <img
              src={post.image}
              alt=""
              width="1200"
              height="630"
              loading="eager"
              className="mt-10 aspect-[1200/630] w-full rounded-2xl border border-line object-cover"
            />
          )}

          <div className="article mt-12" dangerouslySetInnerHTML={{ __html: post.content }} />

          <aside className="mt-16 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">Create your QR code</h2>
              <p className="mt-1 text-[15px] text-fg-muted">Free, no sign-up, print-ready in seconds.</p>
            </div>
            <Link to="/#generator" className="btn-primary shrink-0">
              Open the generator
            </Link>
          </aside>
        </Container>
      </article>
    </>
  );
}

export default BlogPost;
