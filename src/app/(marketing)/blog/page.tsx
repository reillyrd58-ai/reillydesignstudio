import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { 
  title: "Blog | ReillyDesignStudio",
  description: "Thoughts on design, AI, embedded systems, and building things that work. Technical insights from 30+ years of engineering experience."
};

const posts = [
  { title: "How We Built 2x Faster AI Inference on Apple Silicon", date: "Mar 20, 2026", tag: "Open Source", slug: "momo-kibidango-faster-inference", hero: "🍑", excerpt: "Meet momo-kibidango: An open-source project that accelerates local AI on Mac with zero quality loss using speculative decoding.", featured: true },
  { title: "Speculative Decoding: Why GPU Inference Beats Local (And Why Token/Sec Is Misleading)", date: "Mar 2026", tag: "AI", slug: "speculative-decoding", hero: "⚡", excerpt: "Local inference on an M4 Mac mini is faster by tokens/second, but GPU inference wins on what actually matters: time to useful answer, quality, and cost.", featured: true },
  { title: "Secure Credit Card Storage for AI Assistants: A Developer's Guide", date: "Mar 2026", tag: "AI Security", slug: "secure-credit-card-storage", hero: "🔐", excerpt: "Enterprise-grade secure storage for payment automation with AI assistants. Hardware-backed encryption, multi-backend architecture, and PCI DSS aligned practices for developers.", featured: true },
  { title: "From JSON to Cloud: How I Achieved a 20x Performance Boost Migrating 2,000 Contacts to PostgreSQL + AWS", date: "Mar 2026", tag: "AI", slug: "contacts-migration-case-study", hero: "🚀", excerpt: "A real-world case study in enterprise database migration, cloud architecture, and AI assistant integration. Complete technical breakdown of achieving 20x faster searches.", featured: true },
  { title: "AI Implementation for DC Area Businesses: What Actually Works in 2026", date: "Mar 2026", tag: "AI", slug: "ai-implementation-dc-businesses", hero: "🚀", excerpt: "Practical AI implementation guide for DC Metro businesses. Real ROI examples, costs, and implementation framework from an MIT engineer with 30+ years experience.", featured: true },
  { title: "The Art of Embedded Board Bring-Up", date: "Mar 2026", tag: "Embedded", slug: "embedded-board-bring-up", hero: "🔧", excerpt: "What really happens when a new board arrives from the fab house. A practitioner's guide to the methodical (and occasionally profane) process of making hardware and software work together.", featured: false },
  { title: "What Is OpenClaw and How to Set It Up", date: "Mar 2026", tag: "AI", slug: "what-is-openclaw", hero: "🤖", excerpt: "A practical guide to setting up your own AI assistant that manages email, calendar, messaging, and more — from an engineer who uses it daily.", featured: false },
  { title: "How to Add AI to Your Small Business in 2026", date: "Mar 2026", tag: "AI", slug: "ai-for-small-business", hero: "💡", excerpt: "You don't need a data science team. Here's a no-nonsense guide to AI tools that actually deliver ROI for small businesses.", featured: false },
  { title: "RAG Pipelines Explained for Business Owners", date: "Mar 2026", tag: "AI", slug: "rag-pipelines-explained", hero: "📚", excerpt: "What retrieval-augmented generation actually is, why it matters, and how it lets AI answer questions about your own documents.", featured: false },
  { title: "Why White Space Is the Most Underrated Design Tool", date: "Feb 2026", tag: "Design Theory", slug: "white-space-design", hero: "◻️", excerpt: "A deep dive into the silent power of negative space.", featured: false },
  { title: "Building a Design System from Scratch in 2026", date: "Jan 2026", tag: "Process", slug: "design-system-2026", hero: "🧱", excerpt: "From token chaos to a coherent, scalable system.", featured: false },
  { title: "Typography Rules Every Designer Should Know", date: "Jan 2026", tag: "Typography", slug: "typography-rules", hero: "Aa", excerpt: "The fundamentals that never go out of style.", featured: false },
];

// Separate featured and regular posts
const featuredPosts = posts.filter(post => post.featured);
const regularPosts = posts.filter(post => !post.featured);

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-white mb-2">Blog</h1>
      <p className="text-zinc-500 mb-16">Thoughts on design, AI, and building things that work.</p>
      
      {featuredPosts.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold text-white mb-8">Featured Posts</h2>
          <div className="space-y-12 mb-16">
            {featuredPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex gap-5 items-start p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-600/10 border border-violet-500/20 flex items-center justify-center text-2xl transition-colors">
                  {post.hero}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-xs font-medium ${post.tag === "AI" || post.tag === "AI Security" ? "text-emerald-400" : post.tag === "Embedded" ? "text-amber-400" : "text-violet-400"}`}>{post.tag}</span>
                  <h2 className="text-xl font-semibold text-white mt-1 group-hover:text-violet-300 transition-colors">{post.title}</h2>
                  <p className="text-zinc-500 text-sm mt-2">{post.excerpt}</p>
                  <p className="text-zinc-600 text-xs mt-3">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
      
      {regularPosts.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold text-white mb-8">All Posts</h2>
          <div className="space-y-12">
            {regularPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex gap-5 items-start">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700 flex items-center justify-center text-2xl transition-colors">
                  {post.hero}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-xs font-medium ${post.tag === "AI" || post.tag === "AI Security" ? "text-emerald-400" : post.tag === "Embedded" ? "text-amber-400" : "text-violet-400"}`}>{post.tag}</span>
                  <h2 className="text-xl font-semibold text-white mt-1 group-hover:text-violet-300 transition-colors">{post.title}</h2>
                  <p className="text-zinc-500 text-sm mt-2">{post.excerpt}</p>
                  <p className="text-zinc-600 text-xs mt-3">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}// Vercel rebuild trigger 1773789767
