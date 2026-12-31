"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Category = "Engineering" | "Security" | "AI" | "Design";

interface Article {
  slug: string;
  category: Category;
  title: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  minutes: number;
  cover?: string;
  featured?: boolean;
}

const CATEGORIES: Category[] = ["Engineering", "Security", "AI", "Design"];
const PAGE_SIZE = 6;

const ARTICLES: Article[] = [
  { slug: "account-alerts", category: "Security", featured: true, date: "2026-12-18", minutes: 12,
    title: "Designing account alerts people actually read",
    excerpt: "Most security warnings are ignored because they cry wolf. Here is how to rank suspicious sign-ins by risk and explain each one in plain language." },
  { slug: "gradient-descent", category: "AI", date: "2026-12-11", minutes: 9,
    title: "Gradient descent, one slope at a time",
    excerpt: "The calculus behind model training, built up from a single line and a single error." },
  { slug: "idempotent-apis", category: "Engineering", date: "2026-12-03", minutes: 7,
    title: "Idempotency keys and the double-charge problem",
    excerpt: "Networks retry. Your payment endpoint should not care how many times it hears a request." },
  { slug: "type-scale", category: "Design", date: "2026-11-24", minutes: 5,
    title: "A type scale you can defend",
    excerpt: "Choose a ratio, limit the steps, and let spacing carry the rest of the hierarchy." },
  { slug: "passkeys", category: "Security", date: "2026-11-15", minutes: 8,
    title: "What passkeys change about phishing",
    excerpt: "A credential bound to one site cannot be handed to a lookalike. Recovery is the hard part." },
  { slug: "small-models", category: "AI", date: "2026-11-02", minutes: 11,
    title: "Training a small classifier on your laptop",
    excerpt: "Start with a modest dataset, a baseline, and an honest test split." },
  { slug: "python-bytecode", category: "Engineering", date: "2026-10-21", minutes: 10,
    title: "From source to bytecode in CPython",
    excerpt: "Follow a short script through tokens, a syntax tree and the interpreter loop." },
  { slug: "empty-states", category: "Design", date: "2026-10-09", minutes: 4,
    title: "Empty states that give directions",
    excerpt: "Say what happened, then offer the one action that gets the reader moving again." },
  { slug: "rate-limits", category: "Security", date: "2026-09-28", minutes: 6,
    title: "Rate limiting the login form",
    excerpt: "Slow down credential stuffing without locking real people out of their accounts." },
  { slug: "evals", category: "AI", date: "2026-09-14", minutes: 8,
    title: "Write the evaluation before the prompt",
    excerpt: "A handful of real failure cases beats a vague sense that the output got better." },
];

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .format(new Date(iso));

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#486851]";

function Cover({ src, category }: { src?: string; category: Category }) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  // Catch images that failed before React hydrated.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-end bg-[#13221F] p-6 sm:p-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 31px, rgba(248,246,241,.09) 31px 32px)",
        }}
      >
        <span className="font-serif text-4xl text-[#F8F6F1] sm:text-5xl">{category}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt="" onError={() => setFailed(true)} className="h-full w-full object-cover" />
  );
}

function Meta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm tabular-nums text-[#595D60]">
      <span className="rounded-full border border-[#486851]/30 px-2.5 py-0.5 text-[#486851]">
        {article.category}
      </span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span>{article.minutes} min read</span>
    </div>
  );
}

// The ::after overlay makes the whole card clickable with a single link.
const stretched = "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";
const card =
  "group relative overflow-hidden rounded-xl border border-[#E5E5E3] bg-white transition duration-200 hover:border-[#486851]/50 hover:shadow-[0_12px_32px_-16px_rgba(19,34,31,0.25)] motion-safe:hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[#486851] focus-within:ring-offset-2 focus-within:ring-offset-[#F8F6F1]";

export default function BlogPage() {
  const [active, setActive] = useState<Category | "All">("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const matches = ARTICLES.filter((a) => active === "All" || a.category === active);
  const featured = matches.find((a) => a.featured);
  const rest = matches.filter((a) => a !== featured);
  const shown = rest.slice(0, visible);

  const select = (next: Category | "All") => {
    setActive(next);
    setVisible(PAGE_SIZE);
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#13221F] antialiased">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <header>
          <p className="mb-4 text-sm font-medium text-[#486851]">Field notes</p>
          <h1 className="max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">
            Writing on building{" "}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_62%,#FEF08A_62%)] px-1">
              useful
            </span>{" "}
            software
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[#595D60]">
            Practical essays on engineering, security, AI and design.
          </p>
        </header>

        <div
          role="group"
          aria-label="Filter articles by category"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto border-b border-[#E5E5E3] px-5 pb-5 pt-1 [scrollbar-width:none] sm:mx-0 sm:px-1 [&::-webkit-scrollbar]:hidden"
        >
          {(["All", ...CATEGORIES] as const).map((name) => {
            const pressed = active === name;
            const count = name === "All" ? ARTICLES.length : ARTICLES.filter((a) => a.category === name).length;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={pressed}
                onClick={() => select(name)}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${focusRing} ${
                  pressed
                    ? "border-[#13221F] bg-[#13221F] text-white"
                    : "border-[#E5E5E3] bg-white hover:border-[#486851]"
                }`}
              >
                {name}
                <span className={`ml-2 tabular-nums ${pressed ? "text-white/70" : "text-[#595D60]"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">{matches.length} articles shown</p>

        {featured && (
          <section aria-label="Featured article" className="mt-10">
            <article className={`${card} grid grid-cols-1 lg:grid-cols-12`}>
              <div className="aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <Cover src={featured.cover} category={featured.category} />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
                <Meta article={featured} />
                <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
                  <Link href={`/blog/${featured.slug}`} className={stretched}>{featured.title}</Link>
                </h2>
                <p className="mt-4 line-clamp-2 leading-relaxed text-[#595D60]">{featured.excerpt}</p>
                <span aria-hidden="true" className="mt-8 text-sm font-medium text-[#486851] underline-offset-4 group-hover:underline">
                  Read article
                </span>
              </div>
            </article>
          </section>
        )}

        {matches.length === 0 ? (
          <section className="mt-10 rounded-xl border border-[#E5E5E3] bg-white px-6 py-16 text-center">
            <h2 className="font-serif text-2xl">No articles in this category yet</h2>
            <p className="mt-2 text-[#595D60]">Browse everything else in the meantime.</p>
            <button
              type="button"
              onClick={() => select("All")}
              className={`mt-6 min-h-11 rounded-full bg-[#13221F] px-6 text-sm font-medium text-white ${focusRing}`}
            >
              Show all articles
            </button>
          </section>
        ) : (
          <section aria-label="Articles" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {shown.map((article) => (
              <article key={article.slug} className={`${card} flex flex-col p-6`}>
                <Meta article={article} />
                <h3 className="mt-5 font-serif text-2xl leading-snug transition-colors group-hover:text-[#486851]">
                  <Link href={`/blog/${article.slug}`} className={stretched}>{article.title}</Link>
                </h3>
                <p className="mt-3 line-clamp-3 leading-relaxed text-[#595D60]">{article.excerpt}</p>
              </article>
            ))}
          </section>
        )}

        {rest.length > 0 && (
          <footer className="mt-14 flex flex-col items-center gap-4 border-t border-[#E5E5E3] pt-8">
            <p className="text-sm tabular-nums text-[#595D60]">
              Showing {shown.length + (featured ? 1 : 0)} of {matches.length} articles
            </p>
            {shown.length < rest.length && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className={`min-h-11 rounded-full border border-[#E5E5E3] bg-white px-6 text-sm font-medium hover:border-[#486851] ${focusRing}`}
              >
                Load more
              </button>
            )}
          </footer>
        )}
      </div>
    </main>
  );
}


