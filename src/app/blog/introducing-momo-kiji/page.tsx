import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Introducing momo-kiji: CUDA for Apple Neural Engine",
  description: "We're building an open-source SDK for Apple Neural Engine the way CUDA revolutionized GPU computing.",
};

export default function MomoKijiPost() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Navigation */}
      <Link href="/blog" className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 mb-8 transition-colors">
        <ArrowLeft size={16} />
        Back to blog
      </Link>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">
            Open Source
          </span>
          <span className="text-xs text-zinc-500">Mar 2026</span>
          <span className="text-xs text-zinc-500">•</span>
          <span className="text-xs text-zinc-500">14 min read</span>
        </div>

        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Introducing momo-kiji: CUDA for Apple Neural Engine
        </h1>

        <p className="text-xl text-zinc-300 leading-relaxed">
          We're building the open-source SDK for Apple Neural Engine the way CUDA revolutionized GPU computing.
        </p>
      </header>

      {/* Content */}
      <div className="prose prose-invert max-w-none text-zinc-300">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">The Problem</h2>
          
          <p>
            Apple Neural Engine has been around since 2017. It powers every Mac since M1, every modern iPhone and iPad, every Apple TV.
          </p>

          <p>
            Yet there's still no official SDK to use it.
          </p>

          <p>
            Developers who want to harness ANE fall back to CoreML (a black box), reverse-engineer private APIs (undocumented and risky), or hope their models just work (they don't, consistently).
          </p>

          <p className="font-semibold text-white">We're fixing that. Today, we're introducing momo-kiji.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why This Matters</h2>
          
          <p>
            Imagine if NVIDIA released GPUs with no CUDA SDK. Developers would be frustrated, performance would be mysterious, and most of the GPU's potential would go untapped.
          </p>

          <p>That's the ANE situation today.</p>

          <h3 className="text-2xl font-bold text-white mt-8 mb-4">The Numbers Are Staggering</h3>
          <ul className="space-y-3 ml-4">
            <li>ANE is 10-100x more efficient than GPUs for inference</li>
            <li>Billions of Apple devices have ANE</li>
            <li>But developers have no standard way to use it</li>
          </ul>

          <h3 className="text-2xl font-bold text-white mt-8 mb-4">Why It Matters</h3>
          <ul className="space-y-3 ml-4">
            <li><strong>Efficiency:</strong> ANE can run inference models that would drain a GPU in seconds</li>
            <li><strong>Privacy:</strong> Models run locally, never leaving the device</li>
            <li><strong>Accessibility:</strong> Bring advanced ML to consumer hardware at scale</li>
            <li><strong>Economics:</strong> Inference is becoming a billion-dollar opportunity for on-device ML</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Introducing momo-kiji</h2>
          
          <p>
            momo-kiji is an open-source framework that brings clarity, control, and community to ANE development.
          </p>

          <p>
            We're building what Apple hasn't: <strong>a unified SDK for Apple Neural Engine</strong>, inspired by how CUDA revolutionized GPU computing.
          </p>

          <h3 className="text-2xl font-bold text-white mt-8 mb-4">What We're Building</h3>

          <div className="space-y-6 my-6">
            <div>
              <h4 className="font-bold text-white mb-2">High-Level API</h4>
              <p className="text-zinc-400">That's familiar to ML developers with Python-like syntax, compose models like PyTorch/TensorFlow, clear semantics.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-2">Open Intermediate Representation</h4>
              <p className="text-zinc-400">ANDK IL (Apple Neural Development Kit Intermediate Language), documented and open for community contributions, foundation for compiler optimization.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-2">Compiler Framework</h4>
              <p className="text-zinc-400">With transparency, learning from Orion's 5-pass design (latest research), custom optimization passes, clear error messages.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-2">Debugging Tools</h4>
              <p className="text-zinc-400">Profiler, constraint validator, memory analyzer, and performance prediction.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-2">Multiple Backends</h4>
              <p className="text-zinc-400">CoreML (reference, stable), custom (when compiler ready), MLX GPU (fallback), and future Metal neural engine.</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">The Roadmap</h2>
          
          <div className="space-y-4 my-6">
            <div className="border-l-2 border-violet-500 pl-4">
              <h4 className="font-bold text-white">Phase 1: Research & Design (Q1-Q2 2026)</h4>
              <p className="text-zinc-400 text-sm mt-1">← We are here</p>
              <ul className="text-zinc-400 text-sm space-y-1 mt-2">
                <li>• ANE landscape documented ✓</li>
                <li>• Design proposal in progress</li>
                <li>• Community engagement starting</li>
              </ul>
            </div>

            <div className="border-l-2 border-zinc-700 pl-4">
              <h4 className="font-bold text-white">Phase 2: Core Framework (Q3-Q4 2026)</h4>
              <ul className="text-zinc-400 text-sm space-y-1 mt-2">
                <li>• High-level API specification</li>
                <li>• Reference compiler</li>
                <li>• Multiple backends</li>
                <li>• Target: v0.1.0 (research-ready)</li>
              </ul>
            </div>

            <div className="border-l-2 border-zinc-700 pl-4">
              <h4 className="font-bold text-white">Phase 3: Production (2027)</h4>
              <ul className="text-zinc-400 text-sm space-y-1 mt-2">
                <li>• Framework optimization</li>
                <li>• Advanced tools</li>
                <li>• Training support</li>
                <li>• Framework integrations</li>
                <li>• Target: v1.0.0 (production-ready)</li>
              </ul>
            </div>

            <div className="border-l-2 border-zinc-700 pl-4">
              <h4 className="font-bold text-white">Phase 4: Industry Standard (2028+)</h4>
              <ul className="text-zinc-400 text-sm space-y-1 mt-2">
                <li>• Widespread adoption</li>
                <li>• M6+ hardware support</li>
                <li>• Enterprise features</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why Now?</h2>
          
          <p className="font-semibold text-white mb-4">Three things align right now:</p>

          <ol className="space-y-4 ml-4">
            <li>
              <strong>Research Just Published:</strong> The Orion paper (ArXiv 2603.06728) was published 2 weeks ago, revealing the most comprehensive ANE documentation ever
            </li>
            <li>
              <strong>Community Ready:</strong> Developers are hungry for better ANE tools (Reddit, HackerNews engagement is high)
            </li>
            <li>
              <strong>Opportunity Window:</strong> M5 just launched, M6 is coming, and the ANE story is just beginning
            </li>
          </ol>

          <h3 className="text-2xl font-bold text-white mt-8 mb-4">Inspired by CUDA</h3>

          <p>
            CUDA didn't just give developers access to GPUs. It created:
          </p>

          <ul className="space-y-2 ml-4 mt-3">
            <li>Clear abstractions ("kernels" made GPU programming understandable)</li>
            <li>Unified API across hardware</li>
            <li>Comprehensive documentation</li>
            <li>Standard tools for profiling & debugging</li>
            <li>An ecosystem</li>
          </ul>

          <p className="mt-4">
            <strong>momo-kiji applies this formula to ANE.</strong>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">The Dream</h2>
          
          <p>
            In five years, when developers want to optimize for ANE:
          </p>

          <ol className="space-y-2 ml-4 mt-4">
            <li>1. They google "ANE framework"</li>
            <li>2. They find momo-kiji</li>
            <li>3. They follow a tutorial</li>
            <li>4. They write an ANE kernel in Python</li>
            <li>5. They profile with our tools</li>
            <li>6. They see 10x speedup</li>
            <li>7. They thank the community</li>
            <li>8. They contribute back</li>
          </ol>

          <p className="mt-4 font-semibold text-white">That's the dream.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Get Involved</h2>
          
          <p>
            momo-kiji is MIT licensed and built in public from day one.
          </p>

          <h3 className="text-2xl font-bold text-white mt-8 mb-4">We're Looking For</h3>
          <ul className="space-y-2 ml-4">
            <li>Developers interested in ML infrastructure</li>
            <li>Researchers eager to explore ANE architecture</li>
            <li>Documentation writers who love clarity</li>
            <li>Community organizers</li>
          </ul>

          <p className="mt-6">
            All contributions welcome — from code to documentation to benchmarking.
          </p>
        </section>

        <section className="mb-12 bg-gradient-to-r from-violet-500/10 to-emerald-500/10 border border-violet-500/20 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Join?</h2>
          
          <p>
            Visit <strong>momo-kiji.dev</strong> to learn more, explore the research, and get involved.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <a href="https://momo-kiji.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-emerald-600 hover:from-violet-500 hover:to-emerald-500 text-white font-medium transition-colors">
              Visit momo-kiji.dev
            </a>
            <a href="https://github.com/ReillyDesignStudio/momo-kiji" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-violet-500/20 text-violet-400 hover:text-violet-300 hover:border-violet-500/40 font-medium transition-colors">
              GitHub
            </a>
            <a href="https://discord.gg/DHRbKbzr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-violet-500/20 text-violet-400 hover:text-violet-300 hover:border-violet-500/40 font-medium transition-colors">
              Discord
            </a>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">The Vision</h2>
          
          <blockquote className="border-l-4 border-violet-500 pl-6 italic text-zinc-300 my-6">
            "momo-kiji is the open-source SDK that enables developers to harness Apple Neural Engine the way CUDA enabled NVIDIA GPU development."
          </blockquote>

          <p>
            We believe ANE should be as accessible and understandable as GPUs. We're building the tools, documentation, and community to make that happen.
          </p>

          <p className="font-semibold text-white mt-4">
            Let's democratize ANE development together. 🍑
          </p>
        </section>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-zinc-800">
        <Link href="/blog" className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors">
          <ArrowLeft size={16} />
          Back to blog
        </Link>
      </div>
    </article>
  );
}
