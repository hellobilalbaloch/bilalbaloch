import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export default function ProjectPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#F8F6F1] text-[#13221F]">
      {/* Subtle Editorial Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(19,34,31,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(19,34,31,0.035)_1px,transparent_1px)] bg-[size:96px_96px]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1280px] flex-col justify-between px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* Top Metadata Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#13221F]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#595D60]">
              PROJECTS · IN PROGRESS
            </span>
          </div>

          <span className="text-xs font-medium tracking-[0.02em] text-[#6E7275]">
            Hyderabad, PK · Bilal Baloch
          </span>
        </header>

        {/* Main Message */}
        <section className="my-auto py-16 sm:py-24">
          <div className="max-w-3xl">
            <h1
              className={`${displayFont.className} text-[40px] font-medium leading-[1.08] tracking-[-0.035em] text-[#13221F] sm:text-[56px] lg:text-[64px]`}
            >
              Sorry for the inconvenience.{" "}
              <span className="font-normal text-[#595D60]">
                Projects are still being put together.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-[16px] leading-[1.75] text-[#4A4F52] sm:text-[18px]">
              I am a student balancing regular school studies alongside higher
              mathematics on weekends, physics, and web development. I am working
              through it all and gathering my projects so I can build out the
              theme and structure them cleanly here soon.
            </p>

            <p className="mt-6 text-[15px] font-medium text-[#13221F]">
              — Bilal Baloch
            </p>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#13221F] px-5 py-3 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom Hairline Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E3] pt-4 text-xs text-[#6E7275]">
          <span>Projects archive coming soon</span>
          <span>— Bilal Baloch</span>
        </footer>
      </div>
    </main>
  );
}