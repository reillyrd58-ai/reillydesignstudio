import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Introducing momo-kiji: CUDA for Apple Neural Engine | ReillyDesignStudio',
  description: 'An open-source framework that brings clarity, control, and community to Apple Neural Engine development. Learn how momo-kiji democratizes ANE development the way CUDA revolutionized GPU computing.',
  authors: [{ name: 'Bob Reilly' }],
};

export default function MomoKijiPage() {
  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft size={14} />
        Back to Blog
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
          Open Source
        </span>
        <span className="text-zinc-500 text-sm">March 18, 2026</span>
        <span className="text-zinc-500 text-sm">•</span>
        <span className="text-zinc-500 text-sm">12 min read</span>
      </div>

      <h1 className="text-4xl font-bold text-white mt-2 mb-6">
        Introducing momo-kiji: CUDA for Apple Neural Engine
      </h1>

      <p className="text-zinc-400 text-lg leading-relaxed mb-8">
        We're building the open-source SDK for Apple Neural Engine the way CUDA revolutionized GPU computing.
      </p>

      {/* Opening Hook */}
      <section className="mb-12">
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Apple Neural Engine has been around since 2017. It powers:
        </p>
        <ul className="text-zinc-300 text-base leading-relaxed mb-4 ml-6 space-y-2">
          <li>• Every Mac since M1</li>
          <li>• Every modern iPhone and iPad</li>
          <li>• Every Apple TV</li>
        </ul>
        <p className="text-zinc-300 text-base leading-relaxed">
          Yet there's still no official SDK to use it.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mt-4">
          Developers who want to harness ANE fall back to CoreML (a black box), reverse-engineer private APIs (undocumented and risky), or hope their models just work (they don't, consistently).
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mt-4 font-semibold text-white">
          We're fixing that. Today, we're introducing momo-kiji.
        </p>
      </section>

      {/* The Problem */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">The Problem</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Imagine if NVIDIA released GPUs with no CUDA SDK. Developers would be frustrated, performance would be mysterious, and most of the GPU's potential would go untapped.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed font-semibold mb-4">
          That's the ANE situation today.
        </p>

        <h3 className="text-lg font-semibold text-white mb-3 mt-6">The numbers are staggering:</h3>
        <ul className="text-zinc-300 text-base leading-relaxed mb-6 ml-6 space-y-2">
          <li>• ANE is 10-100x more efficient than GPUs for inference</li>
          <li>• Billions of Apple devices have ANE</li>
          <li>• But developers have no standard way to use it</li>
        </ul>

        <h3 className="text-lg font-semibold text-white mb-3">Why This Matters</h3>
        <ol className="text-zinc-300 text-base leading-relaxed mb-6 ml-6 space-y-2">
          <li><strong className="text-white">Efficiency:</strong> ANE can run inference models that would drain a GPU in seconds</li>
          <li><strong className="text-white">Privacy:</strong> Models run locally, never leaving the device</li>
          <li><strong className="text-white">Accessibility:</strong> Bring advanced ML to consumer hardware at scale</li>
          <li><strong className="text-white">Economics:</strong> Inference is becoming a billion-dollar opportunity for on-device ML</li>
        </ol>

        <h3 className="text-lg font-semibold text-white mb-3">The Current State</h3>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Today, developing for ANE is like the wild west:
        </p>
        <ul className="text-zinc-300 text-base leading-relaxed mb-6 ml-6 space-y-2">
          <li>• CoreML gives you limited control (it's a black box)</li>
          <li>• Power users reverse-engineer private APIs (against the terms of service)</li>
          <li>• Researchers publish findings scattered across papers and GitHub repos</li>
          <li>• Performance varies wildly (20x difference, no one knows why)</li>
        </ul>
        <p className="text-zinc-300 text-base leading-relaxed font-semibold text-white">
          This is unacceptable.
        </p>
      </section>

      {/* Introducing momo-kiji */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">Introducing momo-kiji</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          momo-kiji is an open-source framework that brings clarity, control, and community to ANE development.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4 font-semibold text-white">
          We're building what Apple hasn't: a unified SDK for Apple Neural Engine, inspired by how CUDA revolutionized GPU computing.
        </p>

        <h3 className="text-lg font-semibold text-white mb-3 mt-6">What We're Building</h3>
        
        <div className="space-y-4 mb-6">
          <div>
            <h4 className="text-white font-semibold mb-2">High-Level API</h4>
            <p className="text-zinc-300 text-base leading-relaxed ml-4">
              that's familiar to ML developers
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2">Open Intermediate Representation</h4>
            <p className="text-zinc-300 text-base leading-relaxed ml-4">
              for ANE with documented standards
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2">Compiler Framework</h4>
            <p className="text-zinc-300 text-base leading-relaxed ml-4">
              with transparency and optimization passes
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2">Debugging & Profiling Tools</h4>
            <p className="text-zinc-300 text-base leading-relaxed ml-4">
              built-in for understanding performance
            </p>
          </div>
        </div>
      </section>

      {/* Why Now */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">Why Now</h2>
        <ul className="text-zinc-300 text-base leading-relaxed space-y-3 ml-6">
          <li><strong className="text-white">Latest Research:</strong> The Orion paper reveals ANE internals in unprecedented detail</li>
          <li><strong className="text-white">Community Hunger:</strong> Developers want better tools and clear documentation</li>
          <li><strong className="text-white">Hardware Evolution:</strong> M5 with distributed accelerators changes the game</li>
          <li><strong className="text-white">Market Timing:</strong> On-device AI is exploding</li>
        </ul>
      </section>

      {/* The Dream */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">The Dream</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          In 5 years, developers can write ANE kernels in Python, profile with standard tools, and achieve 10x speedup.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed">
          Just like CUDA users do today.
        </p>
      </section>

      {/* Call to Action */}
      <section className="mb-12 p-6 rounded-lg bg-amber-500/5 border border-amber-500/20">
        <h2 className="text-xl font-bold text-white mb-3">Getting Involved</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          This is Phase 1 (research & documentation). We're publishing everything — specs, design proposals, and roadmaps.
        </p>
        <div className="mt-6">
          <a 
            href="https://github.com/rdreilly58/momo-kiji" 
            className="inline-block px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <section className="border-t border-zinc-700 pt-8 mt-12">
        <p className="text-zinc-400 text-sm">
          <strong className="text-white">Bob Reilly</strong> created momo-kiji to democratize Apple Neural Engine development.
        </p>
      </section>
    </article>
  );
}
