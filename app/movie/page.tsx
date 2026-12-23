"use client";

import React, { useMemo, useState } from "react";
import { Film } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

type YearFilter = "all" | "2026" | "2025" | "2023";

interface MovieEntry {
  id: string;
  year: string;
  releaseYear: string;
  title: string;
  director: string;
  genre: string;
  note: string;
  posterSrc?: string;
}

const FILTER_OPTIONS: { key: YearFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "2026", label: "2026" },
  { key: "2025", label: "2025" },
  { key: "2023", label: "2023" },
];

const MOVIES: MovieEntry[] = [
  {
    id: "interstellar",
    year: "2026",
    releaseYear: "2014",
    title: "Interstellar",
    director: "Christopher Nolan",
    genre: "Sci-Fi · Drama",
    note: "A reminder of how far curiosity, patience, and human persistence can carry us against impossible odds.",
    posterSrc:
      "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  },
{
    id: "Angrezi Medium",
    year: "2020",
    releaseYear: "2020",
    title: "Angrezi Medium",
    director: "Homi Adajania",
    genre: "Comedy · Drama",
    note: "A humble sweet-shop owner from Udaipur goes to extraordinary lengths to fulfill his daughter's dream of studying in London, sparking a series of hilarious and heartwarming misadventures.",
    posterSrc:
      "https://www.google.com/search?client=ms-android-oppo-terr1-rso2&hs=m0tB&sca_esv=ae5c3902509b40ff&sxsrf=AKL5yDg8s45wYZusZXvKZ2may3k6TZgtug:1798033653888&udm=2&fbs=ACAhTvwdifjn2dKXmjtOfBxVFl_k7xB_bJXhWBZp-REbIUHBWIg8GSjBZ3dMYB4c0i9BkbFe6yDP1nhXUkJHtigGF2uR4xMwYwl616UNJUBvd5lCtDYukXIjBl-62KJFCanYF1Fhd0FYkDSg1GoZ03_MzahuDVQqSIz80fAfvCc2jroRRWLryuiYBt8XcfzMaLJWtYJ3QhBX&q=angrezi+medium&sa=X&sqi=2&ved=2ahUKEwjog--p1emYAxVT0gIHHcnQC84QtKgLegQIERAB#sv=CAMSZBoyKhBlLUQzNU51cjhKOWprSzlNMg5EMzVOdXI4Sjlqa0s5TToOMWxSamJWS2lRYnluSk0gBCokCg5uWjIxakhGVkJ4RmZWTRIQZS1EMzVOdXI4Sjlqa0s5TRgAMAFKBAgBEAIYByDN6PHiAUoIEAIYASACKAE",
  },

  {
    id: "Project Hail Mary",
    year: "2026",
    releaseYear: "2026",
    title: "Project Hail Mary",
    director: "Phil Lord, Christopher Miller",
    genre: "Sci-Fi · Adventure",
    note: "A lone astronaut wakes up light-years from Earth with no memory and has to piece together the science needed to save a dying sun.",
    posterSrc:
      "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/261/2026/02/16155842/iOb2fjXLbpJgyQXe46n1WtGCnaa-scaled.jpg",
  },
  {
    id: "the-social-network",
    year: "2026",
    releaseYear: "2010",
    title: "The Social Network",
    director: "David Fincher",
    genre: "Biography · Drama",
    note: "Sharp dialogue and relentless momentum—captures the obsession of building software late at night from a dorm room.",
    posterSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_cubwdtd0Z1tzSaIjUm6etIusbiKM7_n1JSd9QcoRNanohxMikdmRLtle&s=10",
  },
  {
    id: "The Odyssey",
    year: "2026",
    releaseYear: "2026",
    title: "The Odyssey",
    director: "Christopher Nolan",
    genre: "Action · Adventure · Epic",
    note: "Homer’s mythic journey home reimagined on a massive practical scale—trials, endurance, and finding the way back against impossible odds.",
    posterSrc:
      "https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
  },
  {
    id: "Stranger Things",
    year: "2025",
    releaseYear: "2016–2025",
    title: "Stranger Things",
    director: "The Duffer Brothers",
    genre: "Sci-Fi · Horror · Mystery",
    note: "A small town, 1980s synth atmosphere, and a group of friends unraveling a parallel dimension—great pacing and loyalty at the center of the story.",
    posterSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2-w3hDDVjy7rwwGFSRe_PecpijqLFTbPpIjgYx3kXOxrCALT69o5E9rV5WIipcUbInhj_-gO6G2B19Q9-BCQWtn42uYmig9v01cMcTDc&s=10",
  },
  {
    id: "Breaking Bad",
    year: "2025",
    releaseYear: "2008–2013",
    title: "Breaking Bad",
    director: "Vince Gilligan",
    genre: "Crime · Drama · Thriller",
    note: "Every choice has weight and nothing happens by accident—one of the sharpest examples of long-form character writing and cause-and-effect storytelling.",
    posterSrc:
      "data:image/jpeg;base64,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"
  },
  {
    id: "3-idiots",
    year: "2023",
    releaseYear: "2009",
    title: "3 Idiots",
    director: "Rajkumar Hirani",
    genre: "Comedy · Drama",
    note: "Most recommended — my all-time favorite. A sharp, heartfelt reminder to chase real understanding and curiosity over blind memorization.",
    posterSrc:
      "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg",
  },
];

function MoviePoster({
  title,
  director,
  posterSrc,
}: {
  title: string;
  director: string;
  posterSrc?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (!posterSrc || imgError) {
    return (
      <div className="flex aspect-[2/3] w-full flex-col justify-between rounded-lg border border-[#E5E5E3] bg-white p-3.5 text-[#13221F] shadow-[0_4px_16px_rgba(19,34,31,0.04)]">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
            Film
          </span>
          <Film className="h-3.5 w-3.5 text-[#595D60]" />
        </div>

        <div className="my-auto py-2">
          <p
            className={`${displayFont.className} line-clamp-3 text-[14px] font-medium leading-snug tracking-[-0.015em] text-[#13221F]`}
          >
            {title}
          </p>
          <p className="mt-1 line-clamp-1 text-[11px] text-[#595D60]">
            {director}
          </p>
        </div>

        <div className="border-t border-[#E5E5E3] pt-2">
          <span className="block h-1 w-7 rounded-full bg-[#13221F]" />
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[2/3] w-full overflow-hidden rounded-lg border border-[#E5E5E3] bg-white shadow-[0_4px_16px_rgba(19,34,31,0.04)]">
      <img
        src={posterSrc}
        alt={`${title} directed by ${director}`}
        onError={() => setImgError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function MoviesSection() {
  const [activeYear, setActiveYear] = useState<YearFilter>("all");

  const filteredMovies = useMemo(() => {
    if (activeYear === "all") return MOVIES;
    return MOVIES.filter((movie) => movie.year === activeYear);
  }, [activeYear]);

  return (
    <section
      id="movies"
      className="w-full border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#13221F]" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
              Movies
            </span>
          </div>
          <span className="text-xs font-medium tracking-[0.06em] text-[#6E7275]">
            Watchlist &amp; Picks
          </span>
        </div>

        {/* Heading & Year Filter */}
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-14">
          <div className="max-w-2xl">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              Movies and Drama, I recommend.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter movies by year"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const selected = activeYear === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveYear(opt.key)}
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

        {/* Timeline Movie List */}
        <div className="mt-12 divide-y divide-[#E5E5E3] border-t border-b border-[#E5E5E3] lg:mt-14">
          {filteredMovies.map((movie, idx) => {
            const showYear =
              idx === 0 || filteredMovies[idx - 1].year !== movie.year;

            return (
              <article
                key={movie.id}
                className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-12 sm:items-start sm:gap-6 lg:py-9"
              >
                {/* Left Year Column with Vertical Hairline */}
                <div className="sm:col-span-2">
                  {showYear ? (
                    <div className="flex items-center gap-3 sm:items-stretch">
                      <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#13221F]">
                        {movie.year}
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

                {/* Movie Poster */}
                <div className="w-28 sm:col-span-2 sm:w-full">
                  <MoviePoster
                    title={movie.title}
                    director={movie.director}
                    posterSrc={movie.posterSrc}
                  />
                </div>

                {/* Metadata, Title, Director & Note */}
                <div className="sm:col-span-8 sm:pl-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E7275]">
                    <span className="h-3 w-[1.5px] bg-[#A3A7AA]" />
                    <span>{movie.releaseYear}</span>
                    <span>·</span>
                    <span>{movie.genre}</span>
                  </div>

                  <h3
                    className={`${displayFont.className} mt-2 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#13221F] sm:text-[22px]`}
                  >
                    {movie.title}
                  </h3>

                  <p className="mt-1 text-[14px] font-medium text-[#595D60]">
                    Directed by {movie.director}
                  </p>

                  <p className="mt-3 max-w-2xl text-[14px] leading-[1.65] text-[#4A4F52] sm:text-[15px]">
                    {movie.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MoviesSection;
