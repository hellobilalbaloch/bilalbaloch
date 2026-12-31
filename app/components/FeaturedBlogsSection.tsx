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
  label: string;
  title: string;
  publishedLabel: string;
  href: string;
  coverSrc?: string;
}

const LATEST_BLOGS: FeaturedBlog[] = [
  {
    id: "why-learn-things-outside-the-box",
    label: "Exploration",
    title: "Why Learn Things That Don't Seem to Make Sense?",
    publishedLabel: "Published on January 1",
    href: "/blog",
    coverSrc:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "concepts-are-stronger",
    label: "Learning",
    title: "Concepts Are Stronger: The Only Way You Should Study Anything",
    publishedLabel: "Published on January 1",
    href: "/blog",
    coverSrc:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
  },
];

function BlogThumbnail({
  title,
  coverSrc,
}: {
  title: string;
  coverSrc?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (!coverSrc || imgError) {
    return (
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#E5E5E3] bg-white text-[#486851] sm:h-28 sm:w-28">
        <BookOpen aria-hidden="true" className="h-6 w-6" />
      </div>
    );
  }

  return (
    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:h-28 sm:w-28">
      <img
        src={coverSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

export default function FeaturedBlogsSection() {
  return (
    <section
      id="featured-blogs"
      className="relative w-full scroll-mt-20 border-b border-[#E5E5E3] bg-[#F8F6F1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Row: Label + Circular Arrow */}
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
          <span className="text-sm font-medium text-[#6E7275]">
            Latest Blogs
          </span>
          <Link
            href="/blog"
            aria-label="View all blogs"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9C9C6] text-[#6E7275] transition-colors hover:border-[#13221F] hover:bg-[#13221F] hover:text-[#F8F6F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Compact Horizontal List */}
        <div className="mt-6 divide-y divide-[#E5E5E3]">
          {LATEST_BLOGS.map((blog) => (
            <Link
              key={blog.id}
              href={blog.href}
              className="group flex items-center gap-5 py-4 transition-opacity hover:opacity-90 sm:gap-6 sm:py-5"
            >
              <BlogThumbnail title={blog.title} coverSrc={blog.coverSrc} />

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7275]">
                  {blog.label} · {blog.publishedLabel}
                </p>
                <h3
                  className={`${displayFont.className} mt-1.5 text-[18px] font-bold leading-[1.28] tracking-[-0.02em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[22px]`}
                >
                  {blog.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
