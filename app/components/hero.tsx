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
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 72
      );
      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      window.history.pushState(null, "", href);
    }
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden border-b border-[#E5E5E3] bg-[#F8F6F1]"
    >
      {/* Subtle grid background + editorial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E5E5E34D_1px,transparent_1px),linear-gradient(to_bottom,#E5E5E34D_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-24 lg:pb-24">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#13221F]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#595D60]">
              Student &amp; Web Developer
            </span>
          </div>

          <span className="rounded-full border border-[#E5E5E3] bg-white/70 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60]">
            Hyderabad, PK
          </span>
        </div>

        {/* 12-Column Split */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Left 8 Columns: Primary Headline */}
          <div className="lg:col-span-8">
            <h1
              className={`${displayFont.className} text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-[#13221F] sm:text-[54px] lg:text-[62px] xl:text-[66px]`}
            >
              Meet Bilal Baloch.
            </h1>
            <p className="mt-4 max-w-2xl text-[18px] leading-[1.55] text-[#4C5653] sm:text-[20px]">
              Full-stack web apps, clean interfaces, and reliable systems—shaped
              by curiosity for math, physics, and how things work under the
              hood.
            </p>
          </div>

          {/* Right 4 Columns: Context & Actions */}
          <div className="flex flex-col justify-between border-t border-[#E5E5E3] pt-7 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="text-[15px] font-normal leading-[1.65] text-[#595D60] sm:text-[16px]">
              Student and developer who learns best by building. I skip rote
              study in favor of shipping software and writing down what broke
              along the way. You probably will not catch me in an 8 a.m.
              lecture, but I am usually at my desk by 4 p.m. working through a
              problem.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/project"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#13221F] px-6 text-[14px] font-medium text-[#F8F6F1] shadow-[0_1px_2px_rgba(19,34,31,0.12)] transition-all hover:bg-[#233834] hover:shadow-[0_6px_18px_rgba(19,34,31,0.16)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
              >
                <span>See Projects</span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>

              <Link
                href="#about"
                onClick={(e) => handleSmoothScroll(e, "#about")}
                className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D4D4D2] bg-white/85 px-6 text-[14px] font-medium text-[#13221F] backdrop-blur-xs transition-all hover:border-[#13221F] hover:bg-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
              >
                <span>More About Me</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#595D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#13221F]"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;