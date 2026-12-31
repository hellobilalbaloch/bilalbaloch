"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700"] });

interface Article {
  id: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverSrc?: string;
}

const ARTICLES: Article[] = [
  {
    id: "concepts-are-stronger",
    categoryLabel: "Learning",
    title: "Concepts Are Stronger: The Only Way You Should Study Anything",
    subtitle: "Why understanding the root idea outlasts cramming—and how memorization quietly fools us into thinking we know something.",
    excerpt: "When you memorize a formula or a definition, you borrow an answer. When you understand the concept, you can rebuild the answer from scratch whenever you need it.",
    author: "Bilal Baloch",
    publishedAt: "1 Jan 2027",
    readTime: "6 min read",
    coverSrc: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1400&q=80",
  },
];

function resetPageScroll() {
  if (typeof window === "undefined") return;
  const html = document.documentElement;
  const body = document.body;

  html.style.overflow = "";
  html.style.overflowY = "";
  html.style.height = "";
  body.style.overflow = "";
  body.style.overflowY = "";
  body.style.height = "";
  body.style.position = "";
  body.style.top = "";
  body.style.width = "";

  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  body.scrollTop = 0;

  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prevBehavior;
  });
}

function ArticleCover({ title, categoryLabel, coverSrc }: { title: string; categoryLabel: string; coverSrc?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!coverSrc || imgError) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-[#E5E5E3] bg-white p-6 text-[#13221F] shadow-[0_6px_20px_rgba(19,34,31,0.05)] sm:p-7">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E7275]">{categoryLabel}</span>
          <BookOpen aria-hidden="true" className="h-4 w-4 text-[#486851]" />
        </div>
        <div className="my-auto py-4">
          <p className={`${displayFont.className} max-w-md text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#13221F] sm:text-[26px]`}>{title}</p>
          <p className="mt-2.5 text-xs font-medium tracking-[0.04em] text-[#595D60]">Notes on deep understanding vs. rote memory</p>
        </div>
        <div className="flex items-center justify-between border-t border-[#E5E5E3] pt-3">
          <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-[#D4AF37]" />
          <span className="text-[11px] font-medium text-[#6E7275]">Bilal Baloch</span>
        </div>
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
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}

function ArticleReader({ article, onBack }: { article: Article; onBack: () => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F8F6F1] py-12 sm:py-18 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <article className="mx-auto max-w-[68ch]">
          <div className="mb-8 flex items-center justify-between border-b border-[#E5E5E3] pb-4">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to blogs"
              className="group inline-flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3] bg-white text-[#13221F] transition-colors group-hover:border-[#13221F] group-hover:bg-[#13221F] group-hover:text-[#F8F6F1]">
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#595D60] transition-colors group-hover:text-[#13221F]">
                Blogs
              </span>
            </button>
          </div>

          <header>
            <p className="text-xs font-medium tracking-[0.04em] text-[#6E7275] tabular-nums">
              Published on {article.publishedAt}
            </p>
            <h1 className={`${displayFont.className} mt-4 text-[30px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#13221F] sm:text-[42px]`}>{article.title}</h1>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#4A4F52] sm:text-[18px]">{article.subtitle}</p>
            <div className="mt-6 flex items-center gap-3 border-t border-b border-[#E5E5E3] py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#13221F] text-xs font-semibold text-[#F8F6F1]">BB</div>
              <div>
                <p className="text-sm font-medium text-[#13221F]">Published by {article.author}</p>
                <p className="text-xs text-[#6E7275] tabular-nums">Published on {article.publishedAt}</p>
              </div>
            </div>
          </header>

          {article.coverSrc && !imgError && (
            <figure className="mt-8 overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white shadow-[0_10px_28px_rgba(19,34,31,0.06)]">
              <img
                src={article.coverSrc}
                alt={article.title}
                decoding="async"
                onError={() => setImgError(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          )}

          <div className="mt-9 space-y-6 text-[16px] leading-[1.8] text-[#2B3331] sm:text-[17px]">
            <p>Most of us were taught to study the same way: read the page, highlight half of it, repeat the definition until it sounds familiar, and hope it stays in your head until the exam is over. It feels productive while you&apos;re doing it. You close the book thinking, <em>&ldquo;Yeah, I know this.&rdquo;</em></p>
            <p>And then a week later—or even during the test, when a question is phrased slightly differently—everything goes blank.</p>
            <p>That&apos;s not because your memory is bad. It&apos;s because <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1 py-0.5 text-[#13221F]">memorization literally fools us.</mark></p>

            <h2 className={`${displayFont.className} pt-4 text-[22px] font-semibold tracking-[-0.02em] text-[#13221F] sm:text-[26px]`}>How memorization fools you</h2>
            <p>Memorization creates the illusion of understanding. When you repeat a formula ten times or stare at your notes until every sentence looks familiar, your brain confuses <strong>recognition</strong> with <strong>mastery</strong>.</p>
            <p>Recognizing an answer when it&apos;s sitting in front of you is easy. Being able to actually use it, explain why it works, or apply it to a brand-new problem is completely different. Rote memory stores isolated facts like loose files dumped in a folder with no labels. The moment the question changes shape—even a little—the memorized script breaks down.</p>

            <blockquote className="my-8 border-l-2 border-[#486851] pl-5 text-[16px] italic leading-[1.75] text-[#13221F]">
              When you memorize, you are renting an answer. When you understand a concept, you own it—and you can rebuild the answer even if you forget the exact words.
            </blockquote>

            <h2 className={`${displayFont.className} pt-4 text-[22px] font-semibold tracking-[-0.02em] text-[#13221F] sm:text-[26px]`}>Why concepts are stronger</h2>
            <p>Concepts are the engine underneath the facts. Whether I&apos;m working through Precalculus, reading foundational math, or trying to understand any new skill, the moment I stop chasing the answer and ask <em>&ldquo;Why does this actually work?&rdquo;</em>, everything gets lighter.</p>
            <ul className="list-disc space-y-3 pl-5 marker:text-[#486851]">
              <li>
                <strong className="text-[#13221F]">Concepts compress information.</strong> Instead of memorizing ten separate formulas, one clear concept lets you derive all ten whenever you need them.
              </li>
              <li>
                <strong className="text-[#13221F]">They actually transfer.</strong> A memorized fact only works for the exact question it came from. A real concept works on problems you have never seen before.
              </li>
              <li>
                <strong className="text-[#13221F]">They don&apos;t expire after the exam.</strong> Cramming disappears in days. Understanding changes how you think, so it sticks around for years and makes the next topic easier to learn.
              </li>
            </ul>

            <h2 className={`${displayFont.className} pt-4 text-[22px] font-semibold tracking-[-0.02em] text-[#13221F] sm:text-[26px]`}>The only way you should study anything</h2>
            <p>Studying for concepts feels slower at the beginning. You can&apos;t just skim a chapter and pretend you&apos;re done. You have to sit with the idea, struggle through a few problems without peeking at the solution, and test yourself until you can explain it in plain language.</p>
            <p>A simple rule I use is this: if you can&apos;t explain a topic simply—without leaning on fancy words or memorized lines—you don&apos;t know it yet. Go back to the foundation, find the missing link, and build it up properly.</p>
            <p>It takes more honesty up front, because you have to admit when you&apos;re just recognizing words instead of truly understanding them. But once you switch from memorizing answers to building concepts, studying stops feeling like a fragile guessing game. It becomes solid ground.</p>
          </div>
        </article>
      </div>
    </main>
  );
}

export default function BlogPage() {
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);

  useEffect(() => {
    resetPageScroll();
    return () => {
      resetPageScroll();
    };
  }, []);

  useEffect(() => {
    resetPageScroll();
  }, [openArticleId]);

  const openArticle = useMemo(
    () => ARTICLES.find((a) => a.id === openArticleId) ?? null,
    [openArticleId]
  );

  if (openArticle) {
    return (
      <ArticleReader
        article={openArticle}
        onBack={() => setOpenArticleId(null)}
      />
    );
  }

  return (
    <section id="blog" className="relative min-h-screen w-full overflow-x-clip bg-[#F8F6F1] py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#13221F]" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#595D60]">Blog</span>
          </div>
          <span className="rounded-full border border-[#E5E5E3] bg-white/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60] tabular-nums">Articles ({ARTICLES.length})</span>
        </div>

        <div className="mt-12 max-w-2xl lg:mt-14">
          <h1 className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}>
            Blogs &amp; <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">articles.</mark>
          </h1>
          <p className="mt-2.5 text-[15px] text-[#595D60]">Honest writing on how to learn deeply, think clearly, and build real understanding.</p>
        </div>

        <div className="mt-12 lg:mt-14">
          {ARTICLES.map((article) => (
            <article key={article.id} onClick={() => setOpenArticleId(article.id)} className="group grid cursor-pointer grid-cols-1 gap-6 rounded-2xl border border-[#E5E5E3] bg-white/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#13221F]/25 hover:bg-white hover:shadow-[0_12px_32px_rgba(19,34,31,0.06)] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8">
              <div className="lg:col-span-5">
                <ArticleCover title={article.title} categoryLabel={article.categoryLabel} coverSrc={article.coverSrc} />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.04em] text-[#6E7275] tabular-nums">
                  Published on {article.publishedAt}
                </p>
                <h2 className={`${displayFont.className} mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[30px]`}>{article.title}</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-[#4A4F52]">{article.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E3] pt-4">
                  <span className="text-xs font-medium text-[#595D60]">Published by <span className="text-[#13221F]">{article.author}</span></span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenArticleId(article.id);
                    }}
                    className="group/btn inline-flex items-center gap-2 border-b border-[#13221F] pb-1 text-xs font-semibold tracking-[0.04em] text-[#13221F] transition-colors hover:border-[#486851] hover:text-[#486851] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
