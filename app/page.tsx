import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#13221F] flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl border border-[#13221F]/15 bg-white/80 backdrop-blur-sm p-8 sm:p-12 shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-[#13221F]/10 pb-5 mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#13221F]/70">
            <span className="h-2 w-2 rounded-full bg-amber-600 animate-pulse" />
            Status: Under Development
          </span>
          <span className="text-xs font-mono text-[#13221F]/55">2027</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-4">
          This site is currently under active development.
        </h1>

        <p className="text-base leading-relaxed text-[#13221F]/80 mb-6">
          We are rebuilding and updating the entire page to resolve UI/layout
          issues alongside underlying technical fixes. Following recent updates,
          the live experience was disrupted by a broken API integration, so the
          standard sections have been temporarily taken offline to ensure a
          stable release.
        </p>

        <blockquote className="border-l-2 border-[#13221F] pl-4 py-1 text-sm leading-relaxed text-[#13221F]/75 mb-8">
          <strong className="font-medium text-[#13221F]">Note:</strong>{" "}
          Thank you for your patience. Architecture, data fetching, and
          interface components are being refactored from the ground up so the
          next deployment ships reliably without regressions.
        </blockquote>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#13221F]/10 text-sm">
          <span className="text-[#13221F]/65">
            Affected modules: Hero, Editorial Feed, Books &amp; API Layer
          </span>
          <Link
            href="mailto:hello@example.com"
            className="font-medium underline underline-offset-4 hover:text-[#13221F]/70 transition-colors"
          >
            Contact Maintainer
          </Link>
        </div>
      </section>
    </main>
  );
}