import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import Seo from '../components/Seo';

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
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'QR Gen',
      logo: {
        '@type': 'ImageObject',
        url: 'https://qr-generator.digital/web-app-manifest-512x512.png',
      },
    },
    mainEntityOfPage: `https://qr-generator.digital/blog/${post.slug}`,
  };

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        image={post.image}
        jsonLd={articleJsonLd}
      />
      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="animate-fadeInUp max-w-4xl mx-auto">
          <div className="mb-8">
            <Link to="/blog" className="inline-flex items-center text-[#52525B] dark:text-[#A1A1AA] text-sm font-medium hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </div>

          <article className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] overflow-hidden shadow-card">
            <img src={post.image} alt={post.title} className="w-full h-64 md:h-96 object-cover" />
            <div className="p-6 md:p-10">
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight mb-4">
                {post.title}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-[#52525B] dark:text-[#A1A1AA] mb-8 pb-8 border-b border-[#E4E4E7] dark:border-white/[0.08]">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-1.5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5" />
                  <span>{post.date}</span>
                </div>
              </div>
              <div
                className="prose prose-lg max-w-none dark:prose-invert prose-p:text-[#52525B] dark:prose-p:text-[#A1A1AA] prose-h2:text-[#09090B] dark:prose-h2:text-[#FAFAFA] prose-h2:font-bold prose-h2:text-2xl prose-h2:mb-4 prose-h2:mt-8 prose-li:text-[#52525B] dark:prose-li:text-[#A1A1AA] prose-a:text-[#2563EB] dark:prose-a:text-[#FAFAFA] prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2 prose-strong:text-[#09090B] dark:prose-strong:text-[#FAFAFA]"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </article>
        </div>
      </div>
    </>
  );
}

export default BlogPost;
