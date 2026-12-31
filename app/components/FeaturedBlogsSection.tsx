"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface FeaturedBlog {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  href: string;
  coverSrc?: string;
}

const LATEST_BLOGS: FeaturedBlog[] = [
  {
    id: "concepts-are-stronger",
    title: "Concepts Are Stronger: The Only Way You Should Study Anything",
    excerpt:
      "When you memorize a formula or a definition, you borrow an answer. When you understand the concept, you can rebuild the answer from scratch whenever you need it.",
    author: "Bilal Baloch",
    publishedAt: "1 Jan 2027",
    href: "/blog",
    coverSrc:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1400&q=80",
  },
];

function FeaturedCover({
  title,
  coverSrc,
}: {
  title: string;
  coverSrc?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (!coverSrc || imgError) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-[#E5E5E3] bg-white p-5 text-[#13221F] shadow-[0_6px_20px_rgba(19,34,31,0.05)]">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6E7275]">
            Latest Essay
          </span>
          <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[#486851]" />
        </div>
        <p
          className={`${displayFont.className} my-auto py-3 text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[#13221F]`}
        >
          {title}
        </p>
        <span
          aria-hidden="true"
          className="block h-1 w-9 rounded-full bg-[#D4AF37]"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E5E3] bg-white shadow-[0_6px_20px_rgba(19,34,31,0.05)] ring-1 ring-black/[0.03]">
      <img
        src={coverSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export default function FeaturedBlogsSection() {
  return (
    <section
      id="featured-blogs"
      className="relative w-full scroll-mt-20 overflow-x-clip border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#13221F]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#595D60]">
              Featured Blogs
            </span>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60] transition-colors hover:border-[#13221F] hover:text-[#13221F]"
          >
            <span>All Blogs ({LATEST_BLOGS.length})</span>
          </Link>
        </div>

        {/* Heading */}
        <div className="mt-12 max-w-2xl lg:mt-14">
          <h2
            className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
          >
            Latest{" "}
            <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">
              writing.
            </mark>
          </h2>
          <p className="mt-2.5 text-[15px] text-[#595D60]">
            Recent essays on study habits, mathematical thinking, and building
            real understanding.
          </p>
        </div>

        {/* Latest Blogs List */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12">
          {LATEST_BLOGS.map((blog) => (
            <Link
              key={blog.id}
              href={blog.href}
              className="group grid grid-cols-1 gap-6 rounded-2xl border border-[#E5E5E3] bg-white/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#13221F]/25 hover:bg-white hover:shadow-[0_12px_32px_rgba(19,34,31,0.06)] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
            >
              <div className="lg:col-span-5">
                <FeaturedCover title={blog.title} coverSrc={blog.coverSrc} />
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.04em] text-[#6E7275] tabular-nums">
                  Published on {blog.publishedAt}
                </p>

                <h3
                  className={`${displayFont.className} mt-3 text-[22px] font-semibold leading-[1.22] tracking-[-0.025em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[28px]`}
                >
                  {blog.title}
                </h3>

                <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-[#4A4F52]">
                  {blog.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E3] pt-4">
                  <span className="text-xs font-medium text-[#595D60]">
                    Published by{" "}
                    <span className="text-[#13221F]">{blog.author}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 border-b border-[#13221F] pb-1 text-xs font-semibold tracking-[0.04em] text-[#13221F] transition-colors group-hover:border-[#486851] group-hover:text-[#486851]">
                    <span>Read article</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
