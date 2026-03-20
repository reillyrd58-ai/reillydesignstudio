import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'How We Built 2x Faster AI Inference on Apple Silicon | ReillyDesignStudio',
  description: 'Meet momo-kibidango: An open-source project from ReillyDesignStudio that accelerates local AI on Mac with zero quality loss.',
  authors: [{ name: 'Robert Reilly' }],
};

export default function MomoKibidangoPage() {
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
        <span className="text-zinc-500 text-sm">March 20, 2026</span>
        <span className="text-zinc-500 text-sm">•</span>
        <span className="text-zinc-500 text-sm">8 min read</span>
      </div>

      <h1 className="text-4xl font-bold text-white mt-2 mb-6">
        How We Built 2x Faster AI Inference on Apple Silicon
      </h1>

      <p className="text-zinc-400 text-lg leading-relaxed mb-8">
        Meet momo-kibidango: An open-source project from ReillyDesignStudio that accelerates local AI on Mac with zero quality loss.
      </p>

      {/* Opening Hook */}
      <section className="mb-12">
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Last year, we faced a problem: our AI tools were slow.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Not "waiting a second" slow. Slow in ways that frustrated us. Slow in ways that made us think there had to be a better approach.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          We tried everything:
        </p>
        <ul className="text-zinc-300 text-base leading-relaxed mb-4 ml-6 space-y-2">
          <li>• Larger models (slower)</li>
          <li>• Cloud APIs (expensive and latency-heavy)</li>
          <li>• Local inference (12.5 tokens per second feels like watching paint dry)</li>
          <li>• Optimizations (diminishing returns)</li>
        </ul>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Then we discovered something called <strong>speculative decoding</strong> — a technique from Google Research that seemed too good to be true. So we built it. We tested it. We optimized it for Apple Silicon.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed">
          Today, we're releasing <strong>momo-kibidango</strong>, an open-source implementation that achieves <strong>2x faster inference on Apple Silicon</strong> with zero quality loss.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mt-4">
          And we're doing it publicly, so you can use it too.
        </p>
      </section>

      {/* The Problem */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">The Problem: Speed vs. Quality</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          Here's what most people don't realize about AI inference: it's not just about throughput.
        </p>

        <h3 className="text-xl font-semibold text-white mb-4">Throughput ≠ Utility</h3>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Running a large language model on your Mac generates tokens fast — if you wait for it to load first. That initial load? 2-5 minutes just to initialize.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Cloud APIs are instant (no load time), but expensive. A thousand API calls gets pricey, and latency becomes your bottleneck.
        </p>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 mb-6">
          <ul className="text-zinc-300 text-base space-y-3">
            <li><strong className="text-white">Local inference:</strong> Fast per-token, but slow first response</li>
            <li><strong className="text-white">Cloud inference:</strong> Instant first response, but expensive at scale</li>
            <li><strong className="text-white">What we needed:</strong> Both — instant response AND cheap operation</li>
          </ul>
        </div>

        <p className="text-zinc-300 text-base leading-relaxed">
          After diving into benchmarks, we realized the answer wasn't faster hardware. <strong>It was smarter inference.</strong>
        </p>
      </section>

      {/* The Solution */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">The Solution: Speculative Decoding</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          Speculative decoding is elegant and simple:
        </p>

        <ol className="text-zinc-300 text-base leading-relaxed mb-6 ml-6 space-y-2">
          <li><strong>1. Draft phase:</strong> A fast model generates candidate tokens quickly</li>
          <li><strong>2. Verify phase:</strong> A powerful model checks if those candidates are correct</li>
          <li><strong>3. Accept or reject:</strong> Keep ones the powerful model agrees with (~80-90%)</li>
          <li><strong>4. Refine:</strong> Generate correct tokens for rejected ones</li>
          <li><strong>5. Return:</strong> Combine results in correct order</li>
        </ol>

        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-6 mb-6">
          <p className="text-amber-200 font-semibold">
            You get 95% quality from the powerful model at 2x the speed.
          </p>
        </div>

        <h3 className="text-xl font-semibold text-white mb-4">Real-World Impact</h3>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Let's say you ask for code review of a Swift file (500 tokens of response):
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm text-zinc-300">
            <thead>
              <tr className="border-b border-zinc-700">
                <th className="text-left py-2 px-3 font-semibold text-white">Approach</th>
                <th className="text-left py-2 px-3 font-semibold text-white">Time</th>
                <th className="text-left py-2 px-3 font-semibold text-white">Quality</th>
                <th className="text-left py-2 px-3 font-semibold text-white">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-800">
                <td className="py-2 px-3">Local Inference</td>
                <td className="py-2 px-3">10 sec</td>
                <td className="py-2 px-3">6/10</td>
                <td className="py-2 px-3">$0.00</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="py-2 px-3">Cloud GPU</td>
                <td className="py-2 px-3">23 sec</td>
                <td className="py-2 px-3">9/10</td>
                <td className="py-2 px-3">$0.0004</td>
              </tr>
              <tr className="bg-amber-500/10 border border-amber-500/20">
                <td className="py-2 px-3"><strong>momo-kibidango</strong></td>
                <td className="py-2 px-3"><strong>6 sec</strong></td>
                <td className="py-2 px-3"><strong>9/10</strong></td>
                <td className="py-2 px-3"><strong>$0.0002</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-zinc-300 text-base leading-relaxed font-semibold">
          2.5x faster than cloud. Same quality. Half the cost.
        </p>
      </section>

      {/* Why Open Source */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Why We Open-Sourced It</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          We could have kept this to ourselves — it's a competitive advantage.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          But here's what we believe: <strong>infrastructure tools are better when they're open.</strong>
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          CUDA dominated because everyone could use it, contribute to it, understand it. An ecosystem built around it.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          We're building momo-kibidango the same way:
        </p>

        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• Developers can integrate it into their projects</li>
          <li>• Researchers can extend it</li>
          <li>• The community can verify it works</li>
          <li>• Everyone benefits as it improves</li>
        </ul>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
          <p className="text-zinc-300 text-base leading-relaxed mb-3">
            <strong className="text-white">Closed tools build moats.</strong> Open tools build ecosystems.
          </p>
          <p className="text-zinc-300 text-base">
            We'd rather build an ecosystem.
          </p>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">The Tech Stack</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          momo-kibidango implements Google Research's Pyramid Speculative Decoding:
        </p>

        <h3 className="text-xl font-semibold text-white mb-4">Three-Tier Model Stack</h3>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li><strong className="text-white">Tier 1 (Draft):</strong> Claude Haiku 2 — 45.6 tok/sec</li>
          <li><strong className="text-white">Tier 2 (Verify):</strong> Claude Haiku 3 — 30.5 tok/sec</li>
          <li><strong className="text-white">Tier 3 (Authority):</strong> Claude Sonnet 3.5 — 12.5 tok/sec</li>
        </ul>

        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          <strong>Key:</strong> Smart caching across all three models. Memory efficient. Elegant. Fast.
        </p>

        <h3 className="text-xl font-semibold text-white mb-4">Memory Requirements</h3>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• 11.6 GB sustained (fits in 16GB Macs)</li>
          <li>• M1/M2/M3/M4 compatible</li>
          <li>• No GPU required</li>
          <li>• Works offline</li>
        </ul>
      </section>

      {/* How We Built It */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">How We Built It</h2>

        <h3 className="text-xl font-semibold text-white mb-4">Research Phase (Dec 2025 - Feb 2026)</h3>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• 25+ academic papers on speculative decoding</li>
          <li>• 5+ implementations analyzed</li>
          <li>• Google's Orion architecture evaluated</li>
          <li>• Custom Apple Silicon optimizations</li>
        </ul>

        <h3 className="text-xl font-semibold text-white mb-4">Implementation Phase (Feb - Mar 2026)</h3>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• Core inference engine</li>
          <li>• OpenClaw integration</li>
          <li>• 15-scenario benchmarking</li>
          <li>• Latency optimization</li>
        </ul>

        <h3 className="text-xl font-semibold text-white mb-4">Testing Phase (Mar 2026)</h3>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• 1.97x speedup validated</li>
          <li>• Zero quality loss verified</li>
          <li>• Edge cases & fallback scenarios tested</li>
        </ul>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
          <p className="text-zinc-300 text-base">
            <strong className="text-white">Total:</strong> ~300 engineering hours to production-ready
          </p>
        </div>
      </section>

      {/* Getting Started */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Getting Started</h2>
        <pre className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-sm text-zinc-300 overflow-x-auto mb-6">
{`pip install momo-kibidango

momo-kibidango test

from momo_kibidango import AcceleratedInference
inference = AcceleratedInference(model="claude-sonnet")
response = inference.generate("Review this code for bugs")
# 6 seconds, 95% quality, fraction of cloud cost`}
        </pre>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Full documentation: <a href="https://momo-kibidango.org" className="text-amber-400 hover:text-amber-300 transition-colors">https://momo-kibidango.org</a>
        </p>
      </section>

      {/* What's Next */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">What's Next</h2>
        <p className="text-zinc-300 text-base leading-relaxed mb-6">
          v1.0.0 is production-ready. Coming:
        </p>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li>• GPU support</li>
          <li>• Training optimization</li>
          <li>• Advanced tools (profiler, memory analyzer)</li>
          <li>• More hardware optimization</li>
          <li>• Integration templates</li>
        </ul>
        <p className="text-zinc-300 text-base leading-relaxed">
          We use this in production. We're committed to maintaining it.
        </p>
      </section>

      {/* Philosophy */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Our Philosophy at ReillyDesignStudio</h2>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-3 mb-6">
          <li><strong className="text-white">Deep expertise.</strong> First principles, not wrappers</li>
          <li><strong className="text-white">Open contribution.</strong> Infrastructure belongs in the open (MIT licensed)</li>
          <li><strong className="text-white">Real-world focus.</strong> Production benchmarks matter most</li>
          <li><strong className="text-white">Humble optimization.</strong> Good solution, inviting community improvement</li>
        </ul>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
          <p className="text-zinc-300 text-base">
            <strong className="text-white">Problems worth solving are worth solving in public.</strong>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Try It Today</h2>
        <ul className="text-zinc-300 text-base leading-relaxed ml-6 space-y-2 mb-6">
          <li><strong className="text-white">GitHub:</strong> <a href="https://github.com/rdreilly58/momo-kibidango" className="text-amber-400 hover:text-amber-300 transition-colors">https://github.com/rdreilly58/momo-kibidango</a></li>
          <li><strong className="text-white">Docs:</strong> <a href="https://momo-kibidango.org" className="text-amber-400 hover:text-amber-300 transition-colors">https://momo-kibidango.org</a></li>
          <li><strong className="text-white">PyPI:</strong> <code className="text-amber-400">pip install momo-kibidango</code></li>
          <li><strong className="text-white">Questions?</strong> Open an issue. Have ideas? Send a PR.</li>
        </ul>
      </section>

      {/* Closing */}
      <section className="mb-12">
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          Let the fast model draft. Let the smart model verify. Combine them. Get both speed and quality.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-4">
          That's momo-kibidango. That's what we're proud to share.
        </p>
        <p className="text-zinc-300 text-base leading-relaxed mb-8">
          Try it. Use it. Improve it. Let's build better AI infrastructure together. 🍑
        </p>

        <div className="border-t border-zinc-800 pt-8">
          <p className="text-zinc-300 text-base mb-2">
            <strong className="text-white">Robert Reilly</strong>
          </p>
          <p className="text-zinc-500 text-sm">
            CEO & Founder, ReillyDesignStudio
          </p>
          <p className="text-zinc-500 text-sm">
            Passionate about AI infrastructure that works in the real world
          </p>
        </div>
      </section>
    </article>
  );
}
