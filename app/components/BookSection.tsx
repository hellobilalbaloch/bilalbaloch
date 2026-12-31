"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

type ReadingStatus = "reading" | "read" | "will-read";
type FilterOption = "all" | ReadingStatus;

interface BookEntry {
  id: string;
  year: string;
  readDate: string;
  status: ReadingStatus;
  title: string;
  author: string;
  note: string;
  coverSrc?: string;
  amazonUrl: string;
}

const STATUS_CONFIG: Record<
  ReadingStatus,
  {
    label: string;
    dotClass: string;
    badgeClass: string;
  }
> = {
  reading: {
    label: "Reading",
    dotClass: "bg-[#486851]",
    badgeClass: "border-[#486851]/25 bg-[#486851]/10 text-[#13221F]",
  },
  read: {
    label: "Read",
    dotClass: "bg-[#13221F]",
    badgeClass: "border-[#13221F]/15 bg-white text-[#13221F]",
  },
  "will-read": {
    label: "Will Read",
    dotClass: "bg-[#D4AF37]",
    badgeClass: "border-[#D4AF37]/35 bg-[#FEF08A]/35 text-[#13221F]",
  },
};

const FILTER_OPTIONS: { key: FilterOption; label: string }[] = [
  { key: "all", label: "All" },
  { key: "reading", label: "Reading" },
  { key: "read", label: "Read" },
  { key: "will-read", label: "Will Read" },
];

const BOOKS: BookEntry[] = [
  {
    id: "precalculus-sullivan",
    year: "2026",
    readDate: "2026",
    status: "read",
    title: "Precalculus",
    author: "Michael Sullivan",
    note: "Worked through functions, graphs, trigonometry, and analytic problem sets to build steady mathematical fluency.",
    coverSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFOugQ8Cgcvd5w-cYfm3D4OTW2i3cUgjTlyC7WHNl7k98Od-9wTh_uEY6v&s=10",
    amazonUrl: "https://www.amazon.com/s?k=Precalculus+Michael+Sullivan",
  },
  {
    id: "basic-mathematics-lang",
    year: "2026",
    readDate: "2026",
    status: "read",
    title: "Basic Mathematics",
    author: "Serge Lang",
    note: "Focused on core algebraic structure, geometry, and clear reasoning from foundational definitions.",
    coverSrc:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1388746522i/79781.jpg",
    amazonUrl: "https://www.amazon.com/s?k=Basic+Mathematics+Serge+Lang",
  },
  {
    id: "the-war-of-art-pressfield",
    year: "2026",
    readDate: "2026",
    status: "reading",
    title: "The War of Art",
    author: "Steven Pressfield",
    note: "Examining how internal resistance shows up as procrastination and distraction, and building the habit of sitting down to do the work anyway.",
    coverSrc:
      "https://book-shelf.pk/cdn/shop/products/the-war-of-art-by-steven-pressfield-bookshelfpk-pakistan-6107992.jpg?v=1763059911",
    amazonUrl: "https://www.amazon.com/s?k=The+War+of+Art+Steven+Pressfield",
  },
  {
    id: "ace-geometry-needham",
    year: "2026",
    readDate: "2026",
    status: "will-read",
    title: "Everything You Need to Ace Geometry",
    author: "Christy Needham",
    note: "Queued up for a clean visual review of proofs, angles, triangles, and geometric rules alongside denser math texts.",
    coverSrc:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1590954263i/49151025.jpg",
    amazonUrl:
      "https://www.amazon.com/s?k=Everything+You+Need+to+Ace+Geometry+Christy+Needham",
  },
];

function StatusBadge({ status }: { status: ReadingStatus }) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.02em] ${config.badgeClass}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`}
      />
      {config.label}
    </span>
  );
}

function BookCover({
  title,
  author,
  coverSrc,
}: {
  title: string;
  author: string;
  coverSrc?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (!coverSrc || imgError) {
    return (
      <div className="flex aspect-[2/3] w-full flex-col justify-between rounded-xl border border-[#E5E5E3] bg-white p-3.5 text-[#13221F] shadow-[0_6px_20px_rgba(19,34,31,0.05)]">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
            Book
          </span>
          <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[#486851]" />
        </div>

        <div className="my-auto py-2">
          <p
            className={`${displayFont.className} line-clamp-3 text-[14px] font-medium leading-snug tracking-[-0.015em] text-[#13221F]`}
          >
            {title}
          </p>
          <p className="mt-1 line-clamp-1 text-[11px] text-[#595D60]">
            {author}
          </p>
        </div>

        <div className="border-t border-[#E5E5E3] pt-2">
          <span
            aria-hidden="true"
            className="block h-1 w-7 rounded-full bg-[#D4AF37]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[2/3] w-full overflow-hidden rounded-xl border border-[#E5E5E3] bg-white shadow-[0_6px_20px_rgba(19,34,31,0.05)] ring-1 ring-black/[0.03] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_28px_rgba(19,34,31,0.1)]">
      <img
        src={coverSrc}
        alt={`${title} by ${author}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function BooksSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const statusCounts = useMemo(() => {
    return BOOKS.reduce(
      (acc, book) => {
        acc[book.status] += 1;
        return acc;
      },
      { reading: 0, read: 0, "will-read": 0 } as Record<ReadingStatus, number>
    );
  }, []);

  const filteredBooks = useMemo(() => {
    if (activeFilter === "all") return BOOKS;
    return BOOKS.filter((book) => book.status === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="books"
      className="relative w-full scroll-mt-20 overflow-hidden border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl"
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
              Books
            </span>
          </div>
          <span className="rounded-full border border-[#E5E5E3] bg-white/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60]">
            Reading Log ({BOOKS.length})
          </span>
        </div>

        {/* Heading & Filter Controls */}
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-14">
          <div className="max-w-2xl">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              Books I&apos;ve{" "}
              <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">
                read.
              </mark>
            </h2>
            <p className="mt-2.5 text-[15px] text-[#595D60]">
              Math foundations, practical habits, and notes on what I&apos;m
              working through.
            </p>
          </div>

          <div className="w-full sm:w-auto sm:shrink-0">
            <div
              role="group"
              aria-label="Filter books by reading status"
              className="flex w-full items-center gap-1 overflow-x-auto rounded-full border border-[#E5E5E3] bg-white/70 p-1 backdrop-blur-xs [scrollbar-width:none] sm:inline-flex sm:w-auto sm:gap-1.5 [&::-webkit-scrollbar]:hidden"
            >
              {FILTER_OPTIONS.map((opt) => {
                const selected = activeFilter === opt.key;
                const count =
                  opt.key === "all" ? BOOKS.length : statusCounts[opt.key];

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setActiveFilter(opt.key)}
                    aria-pressed={selected}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 sm:px-3.5 ${
                      selected
                        ? "bg-[#13221F] text-[#F8F6F1] shadow-[0_2px_8px_rgba(19,34,31,0.14)]"
                        : "text-[#595D60] hover:bg-white hover:text-[#13221F]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        selected ? "text-[#F8F6F1]/70" : "text-[#6E7275]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timeline Reading List */}
        {filteredBooks.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#E5E5E3] bg-white/75 px-6 py-12 text-center lg:mt-14">
            <p className="text-sm font-medium text-[#13221F]">
              No books in this status yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-3 text-xs font-medium text-[#595D60] underline underline-offset-4 hover:text-[#13221F]"
            >
              Show all books
            </button>
          </div>
        ) : (
          <div className="mt-12 divide-y divide-[#E5E5E3] border-t border-b border-[#E5E5E3] lg:mt-14">
            {filteredBooks.map((book, idx) => {
              const showYear =
                idx === 0 || filteredBooks[idx - 1].year !== book.year;

              return (
                <article
                  key={book.id}
                  className="group grid grid-cols-1 gap-5 rounded-xl px-2 py-8 transition-colors hover:bg-white/55 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3 lg:py-9"
                >
                  {/* Left Year Column with Vertical Hairline */}
                  <div className="sm:col-span-2">
                    {showYear ? (
                      <div className="flex items-center gap-3 sm:items-stretch">
                        <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#13221F]">
                          {book.year}
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden w-[1.5px] bg-[#486851]/45 sm:block"
                        />
                      </div>
                    ) : (
                      <div className="hidden h-full sm:flex sm:pl-[38px]">
                        <span
                          aria-hidden="true"
                          className="block h-full w-[1.5px] bg-[#E5E5E3]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Book Cover */}
                  <div className="w-28 sm:col-span-2 sm:w-full">
                    <BookCover
                      title={book.title}
                      author={book.author}
                      coverSrc={book.coverSrc}
                    />
                  </div>

                  {/* Metadata, Status, Title, Author, Note & Amazon Link */}
                  <div className="sm:col-span-8 sm:pl-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#6E7275]">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-3 w-[1.5px] bg-[#486851]/50"
                        />
                        <span>{book.readDate}</span>
                      </div>
                      <StatusBadge status={book.status} />
                    </div>

                    <h3
                      className={`${displayFont.className} mt-2.5 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[22px]`}
                    >
                      {book.title}
                    </h3>

                    <p className="mt-1 text-[14px] font-medium text-[#595D60]">
                      {book.author}
                    </p>

                    <p className="mt-3 max-w-2xl text-[14px] leading-[1.65] text-[#4A4F52] sm:text-[15px]">
                      {book.note}
                    </p>

                    <div className="mt-4">
                      <a
                        href={book.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#13221F] transition-colors hover:border-[#13221F] hover:bg-[#13221F] hover:text-[#F8F6F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
                      >
                        <span>Buy on Amazon</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default BooksSection;
