"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export function HeroSection() {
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
      id="top"
      className="relative w-full overflow-hidden border-b border-[#E5E5E3] bg-[#F8F6F1]"
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E5E5E34D_1px,transparent_1px),linear-gradient(to_bottom,#E5E5E34D_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-24 lg:pb-24">
        {/* Top Metadata Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#13221F]" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
              Web Developer &amp; Building Real-World Solutions
            </span>
          </div>

          <span className="hidden text-xs font-medium tracking-[0.06em] text-[#6E7275] sm:inline-block">
            Based in Hyderabad, PK · Available for select projects
          </span>
        </div>

        {/* Desktop 12-Column Split (Mobile stays single-column vertical flow) */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Left 8 Columns: Display Headline */}
          <div className="lg:col-span-8">
            <h1
              className={`${displayFont.className} text-[42px] font-medium leading-[1.06] tracking-[-0.035em] text-[#13221F] sm:text-[56px] lg:text-[64px] xl:text-[68px]`}
            >
              Meet Bilal Baloch.
              <span className="mt-2 block text-[#4C5653]">
                Turning complex ideas into clear, dependable software.
              </span>
            </h1>
          </div>

          {/* Right 4 Columns: Bio & Action Buttons */}
          <div className="flex flex-col justify-between border-t border-[#E5E5E3] pt-7 lg:col-span-4 lg:border-t-0 lg:border-l lg:border-[#E5E5E3] lg:pt-0 lg:pl-8">
            <p className="text-[16px] font-normal leading-[1.65] text-[#595D60] sm:text-[17px]">
              Hi there — I&apos;m a student, developer, and problem solver
              focused on full-stack web engineering, clean system architecture,
              and building fast, resilient tools that solve real-world problems.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "#projects")}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#13221F] px-6 text-[14px] font-medium text-[#F8F6F1] transition-all hover:bg-[#233834]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="#about"
                onClick={(e) => handleSmoothScroll(e, "#about")}
                className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D4D4D2] bg-white/80 px-6 text-[14px] font-medium text-[#13221F] transition-colors hover:border-[#13221F] hover:bg-white"
              >
                <span>About Me</span>
                <ArrowUpRight className="h-4 w-4 text-[#595D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#13221F]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;