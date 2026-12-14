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

      <div className="relative mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* Top Metadata Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#13221F]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#595D60]">
              PROJECTS · IN PROGRESS
            </span>
          </div>

          <span className="text-xs font-medium tracking-[0.02em] text-[#6E7275]">
            Hyderabad, PK · Status Update
          </span>
        </header>

        {/* Back Link & Title */}
        <div className="mt-10 sm:mt-12">

          <h1
            className={`${displayFont.className} mt-8 max-w-4xl text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-[#13221F] sm:text-[56px] lg:text-[64px]`}
          >
            Projects are{" "}
            <span className="font-normal text-[#595D60]">
              being gathered.
            </span>
          </h1>
        </div>

        {/* Main Note Card */}
        <section className="mt-12 rounded-2xl border border-[#E5E5E3] bg-[#FAF8F4] p-6 shadow-[0_8px_30px_rgba(19,34,31,0.03)] sm:mt-14 sm:p-10 lg:p-12">
          <div className="max-w-2xl space-y-5 text-[16px] leading-[1.75] text-[#2C3533] sm:text-[18px]">
            <p>
              Sorry for the inconvenience. Right now I am a student balancing
              my regular school studies alongside studying higher mathematics on
              weekends, physics, and working on web development.
            </p>
            <p>
              I am working through everything step by step and gathering all of
              my projects in one place. Soon I will build out this section with
              the full theme and lay everything out cleanly and in order.
            </p>
          </div>

          {/* Current Focus Breakdown */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E5E5E3] pt-8 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E5E5E3] bg-white p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                School &amp; Foundations
              </p>
              <p
                className={`${displayFont.className} mt-1.5 text-[16px] font-semibold text-[#13221F]`}
              >
                Regular School Studies
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#595D60]">
                Keeping up with core coursework and daily study routines.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E5E3] bg-white p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                Weekends &amp; Depth
              </p>
              <p
                className={`${displayFont.className} mt-1.5 text-[16px] font-semibold text-[#13221F]`}
              >
                Higher Maths &amp; Physics
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#595D60]">
                Diving deeper into higher math and physics concepts.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E5E3] bg-white p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                Next Up
              </p>
              <p
                className={`${displayFont.className} mt-1.5 text-[16px] font-semibold text-[#13221F]`}
              >
                Web &amp; Structured Archive
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#595D60]">
                Collecting projects to present them cleanly here soon.
              </p>
            </div>
          </div>

          {/* Sign-off & CTA */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#E5E5E3] pt-6 sm:flex-row sm:items-center">
            <div>
              <p
                className={`${displayFont.className} text-[17px] font-semibold tracking-[-0.02em] text-[#13221F]`}
              >
                — Bilal Baloch
              </p>
              <p className="text-xs text-[#6E7275]">
                Sorry for the inconvenience while this page comes together.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex w-fit items-center justify-center rounded-full bg-[#13221F] px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Return Home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}