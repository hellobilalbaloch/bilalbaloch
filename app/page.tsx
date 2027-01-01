import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900 flex items-center justify-center px-6">
      <div className="w-full max-w-xl">
        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
          Under Development
        </p>

        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight mb-4">
          This site is temporarily offline for a full rebuild.
        </h1>

        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-4">
          We are updating the entire page to resolve UI/layout issues and
          underlying technical problems. Recent updates were impacted by a broken
          API, so the live sections have been paused while we fix the data layer
          and interface.
        </p>

        <p className="text-sm text-neutral-500 leading-relaxed border-l border-neutral-300 pl-4 mb-6">
          Note: Thank you for your patience. Everything is being refactored for
          stability before the next release.
        </p>

        <Link
          href="mailto:hello@example.com"
          className="text-sm text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}