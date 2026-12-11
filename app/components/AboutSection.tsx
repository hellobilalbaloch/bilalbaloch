"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export function AboutSection() {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 72
      );
      window.scrollTo({ top, behavior: "smooth" });
      window.history.pushState(null, "", href);
    }
  };

  return (
    <section
      id="about"
      className="w-full border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#13221F]" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
              About Me
            </span>
          </div>
          <span className="text-xs font-medium tracking-[0.06em] text-[#6E7275]">
            Hyderabad, PK
          </span>
        </div>

        {/* Main Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Personal Headline */}
          <div className="lg:col-span-5">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              About{" "}
              <mark className="rounded-[2px] bg-[#FEF08A] px-1.5 py-0.5 text-[#13221F]">
                Bilal Baloch
              </mark>
            </h2>
          </div>

          {/* Right Column: Personal Bio & Key Metadata */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#E5E5E3] lg:pl-12">
            <div className="space-y-5 text-[16px] leading-[1.72] text-[#3E4346] sm:text-[17px]">
              <p>
                I&apos;m Bilal Baloch, a developer focused on building fast,
                structured, and reliable web applications. My work spans
                full-stack product architecture, relational data modeling, and
                clean user interfaces that stay out of the user&apos;s way.
              </p>

              <p>
                From structured study systems to practical workflow and
                productivity tools, I approach every build from first
                principles—prioritizing clarity, maintainability, and
                dependable execution over unnecessary complexity.
              </p>
            </div>

            {/* Quiet Two-Column Fact Row */}
            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#E5E5E3] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                  What I Do
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
                  Full-Stack Web Apps, Databases &amp; UI Architecture
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                  Core Stack
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
                  Next.js, TypeScript, Tailwind CSS &amp; Supabase
                </p>
              </div>
            </div>

          
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;