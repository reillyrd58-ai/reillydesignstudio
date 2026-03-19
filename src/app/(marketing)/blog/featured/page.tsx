import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { 
  { 
    title: "Introducing momo-kiji: CUDA for Apple Neural Engine", 
    date: "Mar 2026", 
    tag: "Open Source", 
    slug: "introducing-momo-kiji", 
    hero: "🍑", 
    excerpt: "We're building an open-source SDK for Apple Neural Engine the way CUDA revolutionized GPU computing. Direct ANE access, unified API, compiler framework, and community-driven standards.", 
    featured: true, 
    readTime: "14 min read" 
  },
  title: "Featured Blog Posts | ReillyDesignStudio",
  description: "Our most popular and impactful blog posts on AI, security, and technical implementation."
};

const featuredPosts = [
  { 
    title: "Introducing momo-kiji: CUDA for Apple Neural Engine", 
    date: "Mar 18, 2026", 
    tag: "Open Source", 
    slug: "momo-kiji-cuda-for-ane", 
    hero: "🍑", 
    excerpt: "An open-source framework that brings clarity, control, and community to Apple Neural Engine development. Learn how momo-kiji democratizes ANE development the way CUDA revolutionized GPU computing.",
    featured: true,
    readTime: "12 min read",
    isFeatured: true
  },
  { 
    title: "Secure Credit Card Storage for AI Assistants: A Developer's Guide", 
    date: "Mar 7, 2026", 
    tag: "AI Security", 
    slug: "secure-credit-card-storage", 
    hero: "🔐", 
    excerpt: "Enterprise-grade secure storage for payment automation with AI assistants. Hardware-backed encryption, multi-backend architecture, and PCI DSS aligned practices for developers.",
    featured: true,
    readTime: "8 min read"
  },
  { 
    title: "From JSON to Cloud: How I Achieved a 20x Performance Boost Migrating 2,000 Contacts to PostgreSQL + AWS", 
    date: "Mar 2026", 
    tag: "AI", 
    slug: "contacts-migration-case-study", 
    hero: "🚀", 
    excerpt: "A real-world case study in enterprise database migration, cloud architecture, and AI assistant integration. Complete technical breakdown of achieving 20x faster searches.",
    featured: true,
    readTime: "12 min read"
  },
  { 
    title: "AI Implementation for DC Area Businesses: What Actually Works in 2026", 
    date: "Mar 2026", 
    tag: "AI", 
    slug: "ai-implementation-dc-businesses", 
    hero: "🚀", 
    excerpt: "Practical AI implementation guide for DC Metro businesses. Real ROI examples, costs, and implementation framework from an MIT engineer with 30+ years experience.",
    featured: true,
    readTime: "10 min read"
  }
];

export default function FeaturedBlogPage() {
  const leadPost = featuredPosts[0];
  const otherPosts = featuredPosts.slice(1);

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white text-sm mb-8 transition-colors">
          <ArrowRight size={14} className="rotate-180" />
          Back to Blog
        </Link>

        <h1 className="text-5xl font-bold text-white mb-4">Featured Posts</h1>
        <p className="text-xl text-zinc-400">
          Hand-picked articles on AI, security, infrastructure, and software engineering.
        </p>
      </div>

      {/* Lead Featured Post */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href={`/blog/${leadPost.slug}`}>
          <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 p-8 hover:border-amber-500/40 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
                {leadPost.tag}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
                ⭐ FEATURED
              </span>
              <span className="text-zinc-500 text-sm">{leadPost.date}</span>
            </div>

            <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
              {leadPost.title}
            </h2>

            <p className="text-lg text-zinc-300 mb-6 leading-relaxed">
              {leadPost.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-sm">{leadPost.readTime}</span>
              <span className="inline-flex items-center gap-2 text-amber-400 font-medium group-hover:translate-x-1 transition-transform">
                Read Article
                <ArrowRight size={16} />
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Other Featured Posts */}
      {otherPosts.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-white mb-8">More Posts</h2>
          <div className="space-y-6">
            {otherPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="group p-6 rounded-xl border border-zinc-700 hover:border-zinc-600 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                          {post.tag}
                        </span>
                        <span className="text-zinc-500 text-sm">{post.date}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-zinc-100 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-zinc-400 mb-4">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-sm">{post.readTime}</span>
                        <span className="inline-flex items-center gap-2 text-zinc-500 group-hover:text-zinc-300 font-medium transition-colors">
                          Read
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
