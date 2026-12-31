// app/blog/page.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tag: string;
  coverImage: string;
  fallbackImage?: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "memorization-fades-concepts-stay",
    title: "Memorization fades, concepts stay",
    excerpt:
      "Rote recall expires the moment a problem shifts its setup. Real concepts stay usable because you can rebuild them from scratch.",
    date: "1 January 2027",
    author: "Bilal Baloch",
    tag: "Essays",
    coverImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIClvwN0dMKqYWvPabTCqhE9wwnl7qMX8edtF8zs5OGLUGm4ZE58b0rg&s=10",
    fallbackImage: "/download.png",
    content: [
      "Memorization feels fast on a quiet Tuesday night. You read a formula, repeat the steps, and convince yourself you know the chapter because you can trace the lines on the page.",
      "Then the wording changes. A parameter becomes zero, a sign flips, or a question asks why a rule holds instead of where to plug in numbers. Memorized steps do not survive that shift—they only leave you guessing which line you forgot.",
      "Concepts work differently. When you understand what a definition actually restricts and why a relationship behaves the way it does, forgetting a detail is temporary. You can reconstruct the path from what is still true.",
      "That is why I keep coming back to first principles in study notes and software alike: fewer shortcuts to recite, more structure to reason through.",
    ],
  },
];

function CardThumbnail({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [src, setSrc] = useState(post.coverImage);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(post.coverImage);
    setLoaded(false);
    setFailed(false);

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }

    const timer = window.setTimeout(() => {
      if (imgRef.current && imgRef.current.naturalWidth > 0) {
        setLoaded(true);
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [post.coverImage]);

  const handleError = () => {
    if (post.fallbackImage && src !== post.fallbackImage) {
      setSrc(post.fallbackImage);
      return;
    }
    setFailed(true);
  };

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#13221F]/12 bg-[#EFECE4]">
      {!failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={post.title}
          loading="eager"
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs font-medium text-[#595D60]">
          {post.title}
        </div>
      )}

      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-[#E5E2D9]"
        />
      )}
    </div>
  );
}

export default function BlogPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activePost = useMemo(() => {
    if (!activeSlug) return null;
    return BLOG_POSTS.find((p) => p.slug === activeSlug) ?? null;
  }, [activeSlug]);

  useEffect(() => {
    if (!activePost) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [activePost]);

  if (activePost) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] text-[#13221F] selection:bg-[#13221F] selection:text-[#F8F6F1]">
        <article className="mx-auto max-w-[960px] px-5 py-10 sm:px-8 sm:py-14">
          <div className="flex items-center justify-between border-b border-[#13221F]/12 pb-5">
            <button
              type="button"
              onClick={() => setActiveSlug(null)}
              className="inline-flex items-center gap-2 rounded-full border border-[#13221F]/15 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-[#13221F] transition-colors hover:border-[#13221F] hover:bg-[#13221F] hover:text-[#F8F6F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Blog</span>
            </button>

            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#595D60]">
              {activePost.tag}
            </span>
          </div>

          <header className="mt-10 max-w-3xl">
            <h1
              className={`${displayFont.className} text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#13221F] sm:text-[48px]`}
            >
              {activePost.title}
            </h1>

            <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.12em] text-[#595D60]">
              Published by {activePost.author} &middot; {activePost.date}
            </p>
          </header>

          <figure className="mt-8 overflow-hidden rounded-xl border border-[#13221F]/12 bg-[#EFECE4]">
            <img
              src={activePost.coverImage}
              alt={activePost.title}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>

          <div className="mx-auto mt-10 max-w-[66ch] space-y-6 text-[17px] leading-[1.82] text-[#26332F] sm:text-[18px]">
            <p className="font-medium text-[#13221F]">{activePost.excerpt}</p>
            {activePost.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#13221F] selection:bg-[#13221F] selection:text-[#F8F6F1]">
      <main className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
        <header className="flex flex-col gap-4 border-b border-[#13221F]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#595D60] transition-colors hover:text-[#13221F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <h1
              className={`${displayFont.className} mt-2 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#13221F] sm:text-[48px]`}
            >
              Blog.
            </h1>
          </div>

          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#595D60]">
            {BLOG_POSTS.length} Published
          </span>
        </header>

        <section className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => setActiveSlug(post.slug)}
              className="group flex min-w-0 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
            >
              <CardThumbnail post={post} priority={idx === 0} />

              <p className="mt-4 text-[12px] text-[#595D60]">
                Published by {post.author} &middot; {post.date}
              </p>

              <h2
                className={`${displayFont.className} mt-1.5 text-[20px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#13221F] transition-colors group-hover:text-[#486851]`}
              >
                {post.title}
              </h2>

              <p className="mt-2 line-clamp-3 text-[14px] leading-[1.65] text-[#4C5653]">
                {post.excerpt}
              </p>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#13221F]">
                <span>Read article</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}