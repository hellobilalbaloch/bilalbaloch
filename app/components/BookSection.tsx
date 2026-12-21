"use client";

import React, { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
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
    dotClass: "bg-[#15803D]",
    badgeClass: "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]",
  },
  read: {
    label: "Read",
    dotClass: "bg-[#13221F]",
    badgeClass: "border-[#E5E5E3] bg-white text-[#13221F]",
  },
  "will-read": {
    label: "Will Read",
    dotClass: "bg-[#CA8A04]",
    badgeClass: "border-[#FDE047] bg-[#FEFCE8] text-[#854D0E]",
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
      <div className="flex aspect-[2/3] w-full flex-col justify-between rounded-lg border border-[#E5E5E3] bg-white p-3.5 text-[#13221F] shadow-[0_4px_16px_rgba(19,34,31,0.04)]">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
            Book
          </span>
          <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[#595D60]" />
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
            className="block h-1 w-7 rounded-full bg-[#FEF08A]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="group aspect-[2/3] w-full overflow-hidden rounded-lg border border-[#E5E5E3] bg-white shadow-[0_4px_16px_rgba(19,34,31,0.04)] transition-transform duration-200 hover:-translate-y-0.5">
      <img
        src={coverSrc}
        alt={`${title} by ${author}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function BooksSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredBooks = useMemo(() => {
    if (activeFilter === "all") return BOOKS;
    return BOOKS.filter((book) => book.status === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="books"
      className="w-full border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#13221F]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
              Books
            </span>
          </div>
          <span className="text-xs font-medium tracking-[0.06em] text-[#6E7275]">
            Reading Log ({BOOKS.length})
          </span>
        </div>

        {/* Heading & Filter Controls */}
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-14">
          <div className="max-w-2xl">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              Books I&apos;ve read.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#595D60]">
              Math foundations, practical habits, and notes on what I&apos;m
              working through.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter books by reading status"
            className="inline-flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const selected = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveFilter(opt.key)}
                  aria-pressed={selected}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 ${
                    selected
                      ? "bg-[#13221F] text-[#F8F6F1]"
                      : "border border-[#E5E5E3] bg-white text-[#595D60] hover:border-[#13221F]/40 hover:text-[#13221F]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Reading List */}
        {filteredBooks.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#E5E5E3] bg-white/70 px-6 py-12 text-center lg:mt-14">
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
                  className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-12 sm:items-start sm:gap-6 lg:py-9"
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
                          className="hidden w-[1.5px] bg-[#D4D4D2] sm:block"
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

                  {/* Metadata, Status, Title, Author & Note */}
                  <div className="sm:col-span-8 sm:pl-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#6E7275]">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-3 w-[1.5px] bg-[#A3A7AA]"
                        />
                        <span>{book.readDate}</span>
                      </div>
                      <StatusBadge status={book.status} />
                    </div>

                    <h3
                      className={`${displayFont.className} mt-2.5 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#13221F] sm:text-[22px]`}
                    >
                      {book.title}
                    </h3>

                    <p className="mt-1 text-[14px] font-medium text-[#595D60]">
                      {book.author}
                    </p>

                    <p className="mt-3 max-w-2xl text-[14px] leading-[1.65] text-[#4A4F52] sm:text-[15px]">
                      {book.note}
                    </p>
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
