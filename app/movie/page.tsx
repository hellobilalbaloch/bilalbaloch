"use client";

import React, { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Eye, Film, LayoutGrid, Link2, Loader2, Plus, Search, Shuffle, X } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700"] });

interface MovieEntry {
  id: string;
  year: string;
  releaseYear: string;
  title: string;
  director: string;
  genre: string;
  note: string;
  posterSrc?: string;
  series?: boolean;
}

interface TmdbItem {
  id: number;
  media_type: "movie" | "tv";
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
  poster_path?: string | null;
  genre_ids?: number[];
}

const FAVORITE_ID = "3-idiots";
const STORAGE_KEY = "movie-watchlist";
const WATCHED_KEY = "movie-watched";
const TMDB_IMG = "https://image.tmdb.org/t/p/w500";

const MOVIES: MovieEntry[] = [
  {
    id: "the-undeclared-war", year: "2027", releaseYear: "2022–2026", series: true,
    title: "The Undeclared War",
    director: "Peter Kosminsky, Paul McGuigan",
    genre: "Thriller · Cyber Drama",
    note: "High-pressure intelligence and cybersecurity tradecraft—sharp on how modern conflicts play out behind screens.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXoUuqVXAOXmptm_-TowVg8jZNiOKybMfyDmTC4oQetA&s=10",
  },
  {
    id: "avengers-doomsday", year: "2026", releaseYear: "2026",
    title: "Avengers: Doomsday",
    director: "Anthony Russo, Joe Russo",
    genre: "Action · Sci-Fi · Adventure",
    note: "Multiverse-scale stakes and ensemble tension—the kind of big-screen event that pulls the whole saga back into focus.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDyhZh8ttlcTCtFK8rwWbw9bxDi3p7hVHEPrDEei2_Gg&s=10",
  },
  {
    id: "interstellar", year: "2026", releaseYear: "2014",
    title: "Interstellar",
    director: "Christopher Nolan",
    genre: "Sci-Fi · Drama",
    note: "A reminder of how far curiosity, patience, and human persistence can carry us against impossible odds.",
    posterSrc: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX400_.jpg",
  },
  {
    id: "project-hail-mary", year: "2026", releaseYear: "2026",
    title: "Project Hail Mary",
    director: "Phil Lord, Christopher Miller",
    genre: "Sci-Fi · Adventure",
    note: "A lone astronaut wakes up light-years from Earth with no memory and has to piece together the science needed to save a dying sun.",
    posterSrc: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/261/2026/02/16155842/iOb2fjXLbpJgyQXe46n1WtGCnaa-scaled.jpg",
  },
  {
    id: "the-social-network", year: "2026", releaseYear: "2010",
    title: "The Social Network",
    director: "David Fincher",
    genre: "Biography · Drama",
    note: "Sharp dialogue and relentless momentum—captures the obsession of building software late at night from a dorm room.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_cubwdtd0Z1tzSaIjUm6etIusbiKM7_n1JSd9QcoRNanohxMikdmRLtle&s=10",
  },
  {
    id: "the-odyssey", year: "2026", releaseYear: "2026",
    title: "The Odyssey",
    director: "Christopher Nolan",
    genre: "Action · Adventure · Epic",
    note: "Homer’s mythic journey home reimagined on a massive practical scale—trials, endurance, and finding the way back against impossible odds.",
    posterSrc: "https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
  },
  {
    id: "stranger-things", year: "2025", releaseYear: "2016–2025", series: true,
    title: "Stranger Things",
    director: "The Duffer Brothers",
    genre: "Sci-Fi · Horror · Mystery",
    note: "A small town, 1980s synth atmosphere, and a group of friends unraveling a parallel dimension—great pacing and loyalty at the center of the story.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2-w3hDDVjy7rwwGFSRe_PecpijqLFTbPpIjgYx3kXOxrCALT69o5E9rV5WIipcUbInhj_-gO6G2B19Q9-BCQWtn42uYmig9v01cMcTDc&s=10",
  },
  {
    id: "breaking-bad", year: "2025", releaseYear: "2008–2013", series: true,
    title: "Breaking Bad",
    director: "Vince Gilligan",
    genre: "Crime · Drama · Thriller",
    note: "Every choice has weight and nothing happens by accident—one of the sharpest examples of long-form character writing and cause-and-effect storytelling.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOcWkpWG_NRrU2M8-WB8EbEcJk7smhdrY1eO0ttKXm0bo2ooOEWxk3zBSbsFrSgSJh2OEKOQ&s=10",
  },
  {
    id: "angrezi-medium", year: "2026", releaseYear: "2020",
    title: "Angrezi Medium",
    director: "Homi Adajania",
    genre: "Comedy · Drama",
    note: "Warm, funny, and quietly heartbreaking—Irrfan Khan anchors a story about sacrifice and chasing a bigger horizon.",
    posterSrc: "https://m.media-amazon.com/images/M/MV5BZWFlNGQ4YzAtZWE4Yi00MDUwLThjZDYtYWU1MGM4ZGYwN2Y0XkEyXkFqcGc@._V1_UX400_.jpg",
  },
  {
    id: "hindi-medium", year: "2026", releaseYear: "2017",
    title: "Hindi Medium",
    director: "Saket Chaudhary",
    genre: "Comedy · Drama",
    note: "Razor-sharp social satire with real heart—turns an absurd admissions race into a memorable family story.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2nbnwUw4kvU-RWstSCA0fN_mJWp8NbjcPUrxJlhF3iw&s=10",
  },
  {
    id: "3-idiots", year: "2023", releaseYear: "2009",
    title: "3 Idiots",
    director: "Rajkumar Hirani",
    genre: "Comedy · Drama",
    note: "Most recommended — my all-time favorite. A sharp, heartfelt reminder to chase real understanding and curiosity over blind memorization.",
    posterSrc: "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_UX400_.jpg",
  },
  {
    id: "how-to-rob-a-bank", year: "2027", releaseYear: "2026",
    title: "How to Rob a Bank",
    director: "David Leitch",
    genre: "Action · Crime · Thriller",
    note: "Bank robbers post their heists on social media while dodging the police.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXqeqXuTV0hh86ACm8o2n95McctMhmlozW_HKrKSeY5g&s",
  },
  {
    id: "karwaan", year: "2027", releaseYear: "2018",
    title: "Karwaan",
    director: "Akarsh Khurana",
    genre: "Comedy · Drama",
    note: "A road trip that starts with a mix-up over a body.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV6IErP1-duOKFqF0CiJXKz7i90fVrNFDgJUWSZgMiLQ&s=10",
  },
  {
    id: "train-to-busan", year: "2027", releaseYear: "2016",
    title: "Train to Busan",
    director: "Yeon Sang-ho",
    genre: "Action · Horror · Thriller",
    note: "Passengers fight to survive a zombie outbreak aboard a train.",
    posterSrc: "/posters/train-to-busan.jpg",
  },
  {
    id: "obsession", year: "2027", releaseYear: "2026",
    title: "Obsession",
    director: "Curry Barker",
    genre: "Horror",
    note: "A romantic wish comes true with frightening consequences.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Yr-Vq6c8QCXwJA2YG7xLNR84xtrHNkiRHvDRkxnYcGMxgVIDVYajhqoJ&s=10",
  },
  {
    id: "deadpool", year: "2027", releaseYear: "2016",
    title: "Deadpool",
    director: "Tim Miller",
    genre: "Action · Comedy",
    note: "A wisecracking mercenary hunts the man who changed his life.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4SJlWS82ZENHMfH7NUDjkKc9C6SOU6_CjXFSJ4srMZw&s=10",
  },
  {
    id: "bajrangi-bhaijaan", year: "2027", releaseYear: "2015",
    title: "Bajrangi Bhaijaan",
    director: "Kabir Khan",
    genre: "Comedy · Drama",
    note: "A devoted man sets out to take a lost girl home across the border.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnfIktzPdfyliTrPvHAX_B2bhPcEkwfv3YbrHljMvR7A&s=10",
  },
  {
    id: "avengers-endgame", year: "2027", releaseYear: "2019",
    title: "Avengers: Endgame",
    director: "Anthony Russo, Joe Russo",
    genre: "Action · Sci-Fi · Adventure",
    note: "The remaining Avengers try to undo Thanos’s damage.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBHuijcDqq1e-2kRx2RbZqHAItrnpksbsA7eK8rTdoow&s=10",
  },
  {
    id: "avengers-infinity-war", year: "2027", releaseYear: "2018",
    title: "Avengers: Infinity War",
    director: "Anthony Russo, Joe Russo",
    genre: "Action · Sci-Fi · Adventure",
    note: "The Avengers face Thanos as he gathers the Infinity Stones.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg2PUWO7Akl8W3xossqveJpnWOg6-ubLwsIuba-7v1Ug&s=10",
  },
  {
    id: "the-amazing-spider-man", year: "2027", releaseYear: "2012",
    title: "The Amazing Spider-Man",
    director: "Marc Webb",
    genre: "Action · Adventure",
    note: "Peter Parker gets his powers and looks into his parents’ past.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHF2jK6V8JgJOVdW5JXqQs_1d5etJjGOZH3oRWx2N8yHvCFEWsPDeHlhjUhdDAEznQNHfG&s=10",
  },
  {
    id: "the-amazing-spider-man-2", year: "2027", releaseYear: "2014",
    title: "The Amazing Spider-Man 2",
    director: "Marc Webb",
    genre: "Action · Adventure",
    note: "Peter juggles love, old secrets and new enemies.",
    posterSrc: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9957538_p_v12_ae.jpg",
  },
  {
    id: "spider-man-homecoming", year: "2027", releaseYear: "2017",
    title: "Spider-Man: Homecoming",
    director: "Jon Watts",
    genre: "Action · Comedy · Adventure",
    note: "A teenage Peter tries to prove himself against the Vulture.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjWR52SVwUyfhtwiGuKZRajFAsU0mChAxamZhq67N8BCtDqT1Bo8aG3zAq&s=10",
  },
  {
    id: "spider-man-no-way-home", year: "2027", releaseYear: "2021",
    title: "Spider-Man: No Way Home",
    director: "Jon Watts",
    genre: "Action · Sci-Fi · Adventure",
    note: "A spell gone wrong brings visitors from other universes.",
    posterSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1jWAWY8Ubx4I57hNIK83hVSsz-KZnJLErYfZi298Fz6Z1yIgbVxA0CLo&s=10",
  },
];

const GENRE_MAP: Record<number, string> = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
  99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
  27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
  10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western",
  10759: "Action", 10762: "Kids", 10765: "Sci-Fi · Fantasy", 10768: "War · Politics",
};

const toCatalogEntry = (item: TmdbItem): MovieEntry => {
  const title = item.title || item.name || "Untitled";
  const releaseDate = item.release_date || item.first_air_date || "";
  const genres = (item.genre_ids ?? [])
    .map((gid) => GENRE_MAP[gid])
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");
  return {
    id: `tmdb-${item.media_type}-${item.id}`,
    year: "Catalog",
    releaseYear: releaseDate ? releaseDate.slice(0, 4) : "—",
    title,
    director: item.media_type === "tv" ? "TV Series" : "TMDB Catalog",
    genre: genres || "Other",
    note: item.overview || "From the global TMDB catalog.",
    posterSrc: item.poster_path ? `${TMDB_IMG}${item.poster_path}` : undefined,
    series: item.media_type === "tv",
  };
};

const ALL_YEARS = (list: MovieEntry[]) => Array.from(new Set(list.map((m) => m.year))).sort().reverse();
const ALL_GENRES = (list: MovieEntry[]) => Array.from(new Set(list.flatMap((m) => m.genre.split(" · ")))).sort();
const startYear = (m: MovieEntry) => parseInt(m.releaseYear, 10) || 0;

const control =
  "rounded-xl border border-[#DDD9CE] bg-white px-3.5 py-2.5 text-sm text-[#13221F] transition hover:border-[#13221F] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#486851]";

function useStored<T>(key: string) {
  const [value, setValue] = useState<T[]>([]);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(stored)) setValue(stored);
    } catch {}
  }, [key]);
  const update = useCallback(
    (change: (old: T[]) => T[]) =>
      setValue((old) => {
        const next = change(old);
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {}
        return next;
      }),
    [key]
  );
  return [value, update] as const;
}

const flip = (id: string) => (list: string[]) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

function Poster({ movie }: { movie: MovieEntry }) {
  const [failed, setFailed] = useState(false);

  if (!movie.posterSrc || failed) {
    return (
      <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#ECE9E1] p-3 text-center text-[#13221F]">
        <Film className="h-6 w-6" aria-hidden="true" />
        <span className="text-sm font-medium">{movie.title}</span>
      </div>
    );
  }

  return (
    <img
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      src={movie.posterSrc}
      alt={`${movie.title} poster`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-[2/3] w-full rounded-xl bg-[#ECE9E1] object-cover"
    />
  );
}

const Card = memo(function Card({
  movie: m,
  isSaved,
  isWatched,
  isInMine,
  canAddToMine,
  onOpen,
  onSave,
  onWatch,
  onAddMine,
}: {
  movie: MovieEntry;
  isSaved: boolean;
  isWatched: boolean;
  isInMine: boolean;
  canAddToMine: boolean;
  onOpen: (movie: MovieEntry) => void;
  onSave: (id: string) => void;
  onWatch: (id: string) => void;
  onAddMine: (movie: MovieEntry) => void;
}) {
  return (
    <li className="group/card relative [content-visibility:auto] [contain-intrinsic-size:auto_360px]">
      <button type="button" onClick={() => onOpen(m)}
        className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#486851] focus-visible:ring-offset-4">
        <span className="block overflow-hidden rounded-xl border border-[#DDD9CE] transition group-hover/card:border-[#13221F]">
          <Poster movie={m} />
        </span>
        <span className={`${displayFont.className} mt-3 block font-semibold leading-snug text-[#13221F] group-hover:underline`}>
          {m.title}
        </span>
        <span className="mt-1 block text-xs text-[#6E7275]">
          {m.releaseYear}{m.series && ", series"}
        </span>
        {m.id === FAVORITE_ID && (
          <span className="mt-2 inline-block rounded-full bg-[#FEF08A] px-2.5 py-0.5 text-xs font-medium text-black">
            My all-time favorite
          </span>
        )}
      </button>
      <div className="absolute right-2 top-2 flex flex-col gap-2">
        {[
          { on: isSaved, toggle: () => onSave(m.id), Icon: isSaved ? Check : Plus, label: "Watchlist" },
          { on: isWatched, toggle: () => onWatch(m.id), Icon: Eye, label: "Watched" },
        ].map(({ on, toggle, Icon, label }) => (
          <button key={label} type="button" title={label} aria-label={`${label}: ${m.title}`}
            aria-pressed={on} onClick={toggle}
            className={`rounded-full border border-white/30 p-2 ${on ? "bg-white text-black" : "bg-black/70 text-white opacity-0 transition hover:bg-white hover:text-black focus-visible:opacity-100 group-hover/card:opacity-100 group-focus-within/card:opacity-100 [@media(hover:none)]:opacity-100"}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        ))}
        {canAddToMine && (
          <button
            type="button"
            title={isInMine ? "In your library" : "Add to your library"}
            aria-label={`Add to library: ${m.title}`}
            disabled={isInMine}
            onClick={() => onAddMine(m)}
            className={`rounded-full border border-white/30 px-2 py-1 text-[11px] font-medium ${
              isInMine
                ? "bg-[#486851] text-white"
                : "bg-black/75 text-white opacity-0 transition hover:bg-white hover:text-black focus-visible:opacity-100 group-hover/card:opacity-100 group-focus-within/card:opacity-100 [@media(hover:none)]:opacity-100"
            }`}
          >
            {isInMine ? "Saved" : "+ Lib"}
          </button>
        )}
      </div>
    </li>
  );
});

export function MoviesSection() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [era, setEra] = useState("all");
  const [genre, setGenre] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("mine");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useStored<string>(STORAGE_KEY);
  const [watched, setWatched] = useStored<string>(WATCHED_KEY);
  const [mine, setMine] = useStored<MovieEntry>("movie-library");
  const [tab, setTab] = useState<"picks" | "catalog" | "mine">("picks");

  const [catalog, setCatalog] = useState<MovieEntry[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const sentinelRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const search = useDeferredValue(query);
  const toggleSaved = useCallback((id: string) => setSaved(flip(id)), [setSaved]);
  const toggleWatched = useCallback((id: string) => setWatched(flip(id)), [setWatched]);
  const addToMine = useCallback((movie: MovieEntry) => {
    setMine((old) => {
      const entry: MovieEntry = { ...movie, id: `mine-${movie.id}`, year: String(new Date().getFullYear()) };
      return old.some((m) => m.id === entry.id) ? old : [entry, ...old];
    });
  }, [setMine]);

  const [selected, setSelected] = useState<MovieEntry | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [compact, setCompact] = useState(false);
  const [copied, setCopied] = useState("");

  const fetchCatalogPage = useCallback(async (nextPage: number, replace: boolean) => {
    if (replace) abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoadingMore(true);
    setCatalogError("");
    try {
      const params = new URLSearchParams({
        page: String(nextPage),
        type,
        era,
        ...(search.trim() ? { q: search.trim() } : {}),
      });
      const res = await fetch(`/api/movies/search?${params.toString()}`, {
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      const mapped: MovieEntry[] = (data.results ?? []).map(toCatalogEntry);
      setCatalog((prev) => {
        const base = replace ? [] : prev;
        const seen = new Set(base.map((m) => m.id));
        return [...base, ...mapped.filter((m) => !seen.has(m.id))];
      });
      setPage(data.page ?? nextPage);
      setTotalPages(data.totalPages ?? 1);
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      setCatalogError(err instanceof Error ? err.message : "Could not load catalog pages.");
    } finally {
      if (abortRef.current === controller) setLoadingMore(false);
    }
  }, [search, type, era]);

  useEffect(() => {
    if (tab !== "catalog") return;
    setCatalog([]);
    setPage(0);
    setTotalPages(1);
    fetchCatalogPage(1, true);
    return () => abortRef.current?.abort();
  }, [tab, type, era, search, fetchCatalogPage]);

  useEffect(() => {
    if (tab !== "catalog") return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loadingMore && page < totalPages && page > 0) {
          fetchCatalogPage(page + 1, false);
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [tab, loadingMore, page, totalPages, fetchCatalogPage]);

  const source = tab === "mine" ? mine : tab === "catalog" ? catalog : MOVIES;

  useEffect(() => {
    const linked = MOVIES.find((m) => m.id === window.location.hash.slice(1));
    if (linked) setSelected(linked);

    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, select, dialog");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const share = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(id);
    } catch {
      window.location.hash = id;
    }
  };

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  const results = useMemo(() => {
    const q = tab === "catalog" ? "" : search.trim().toLowerCase();
    const list = source.filter(
      (m) =>
        (!q || `${m.title} ${m.director}`.toLowerCase().includes(q)) &&
        (year === "all" || m.year === year) &&
        (genre === "all" || m.genre.split(" · ").includes(genre)) &&
        (tab === "catalog" || type === "all" || Boolean(m.series) === (type === "series")) &&
        (!savedOnly || saved.includes(m.id))
    );
    if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "newest") list.sort((a, b) => startYear(b) - startYear(a));
    return list;
  }, [tab, source, search, year, genre, type, sort, savedOnly, saved]);

  const reset = () => {
    setQuery("");
    setYear("all");
    setEra("all");
    setGenre("all");
    setType("all");
    setSavedOnly(false);
  };

  const step = (dir: number) => {
    if (!selected || !results.length) return;
    const i = results.findIndex((m) => m.id === selected.id);
    setSelected(results[(i + dir + results.length) % results.length]);
  };

  const removeMovie = (id: string) => {
    setMine((old) => old.filter((m) => m.id !== id));
    setSaved((old) => old.filter((x) => x !== id));
    setWatched((old) => old.filter((x) => x !== id));
    dialogRef.current?.close();
  };

  const select = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    options: [string, string][]
  ) => (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={control}>
      {options.map(([v, text]) => (
        <option key={v} value={v}>{text}</option>
      ))}
    </select>
  );

  const mineIds = useMemo(() => new Set(mine.map((m) => m.id)), [mine]);
  const catalogTabLabel = type === "tv" ? "10,000+ series" : "10,000+ movies";

  return (
    <section id="movies" className="w-full scroll-mt-20 bg-[#F8F6F1] py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <h2 className={`${displayFont.className} text-4xl font-bold tracking-tight text-[#13221F] sm:text-5xl`}>
          Movies and drama I recommend
        </h2>

        <div className="mt-6 flex flex-wrap gap-2">
          {([
            ["picks", `My picks (${MOVIES.length})`],
            ["catalog", catalogTabLabel],
            ["mine", `Your library (${mine.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => {
                setTab(key);
                reset();
                if (key === "catalog") setType("movie");
              }}
              className={`${control} ${tab === key ? "!bg-[#13221F] !text-white" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <label className="relative min-w-[220px] flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#6E7275]" aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tab === "catalog" ? "Search 10,000+ movies & series ( / )" : "Search title or director ( / )"}
              aria-label="Search title or director"
              className={`${control} w-full pl-10`}
            />
          </label>
          {select("Type", type, setType, [["all", "Movies and series"], ["movie", "Movies"], ["series", "Series"]])}
          {tab === "catalog" &&
            !search.trim() &&
            type !== "all" &&
            select("Era", era, setEra, [
              ["all", "All eras"],
              ["2020s", "2020s"],
              ["2010s", "2010s"],
              ["2000s", "2000s"],
              ["1990s", "1990s"],
              ["classic", "Classic (pre-1990)"],
            ])}
          {select("Genre", genre, setGenre, [["all", "All genres"], ...ALL_GENRES(source).map((g): [string, string] => [g, g])])}
          {tab !== "catalog" && select("Year added", year, setYear, [["all", "All years"], ...ALL_YEARS(source).map((y): [string, string] => [y, `Added ${y}`])])}
          {select("Sort", sort, setSort, [["mine", "My order"], ["newest", "Newest release"], ["title", "A to Z"]])}
          <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}
            className={`${control} ${savedOnly ? "!bg-[#13221F] !text-white" : ""}`}>
            Watchlist ({saved.length})
          </button>
          <button type="button" aria-pressed={compact} onClick={() => setCompact(!compact)}
            className={`${control} inline-flex items-center gap-2`}>
            <LayoutGrid className="h-4 w-4" aria-hidden="true" /> {compact ? "Large" : "Compact"}
          </button>
          <button type="button" disabled={!results.length}
            onClick={() => setSelected(results[Math.floor(Math.random() * results.length)])}
            className={`${control} inline-flex items-center gap-2 disabled:opacity-40`}>
            <Shuffle className="h-4 w-4" aria-hidden="true" /> Pick for me
          </button>
        </div>

        <p aria-live="polite" className="mt-5 text-sm text-[#6E7275]">
          {tab === "catalog"
            ? `Loaded ${results.length} titles (page ${page} of ${totalPages} · up to ${(totalPages * 20).toLocaleString()}+). Scroll for more.`
            : `Showing ${results.length} of ${source.length}. Watched ${source.filter((m) => watched.includes(m.id)).length}.`}
        </p>

        {catalogError && <p className="mt-4 text-sm text-red-700">{catalogError}</p>}

        {results.length === 0 && !loadingMore ? (
          <div className="mt-10 text-center text-[#595D60]">
            <p>
              {savedOnly && !saved.length
                ? "Your watchlist is empty. Tap + to save a title."
                : tab === "mine" && !mine.length
                  ? `Your library is empty. Open ${catalogTabLabel} and tap + Lib to save titles here.`
                  : "Nothing matches these filters."}
            </p>
            <button type="button" onClick={reset} className={`${control} mt-4`}>Clear filters</button>
          </div>
        ) : (
          <ul className={`mt-6 grid gap-3 sm:gap-5 ${compact ? "grid-cols-3 sm:grid-cols-5 lg:grid-cols-7" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"}`}>
            {results.map((m) => (
              <Card
                key={m.id}
                movie={m}
                isSaved={saved.includes(m.id)}
                isWatched={watched.includes(m.id)}
                isInMine={mineIds.has(`mine-${m.id}`)}
                canAddToMine={tab === "catalog"}
                onOpen={setSelected}
                onSave={toggleSaved}
                onWatch={toggleWatched}
                onAddMine={addToMine}
              />
            ))}
          </ul>
        )}

        {tab === "catalog" && (
          <div ref={sentinelRef} className="mt-10 flex flex-col items-center gap-3">
            {loadingMore && (
              <span className="inline-flex items-center gap-2 text-sm text-[#6E7275]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading more titles...
              </span>
            )}
            {!loadingMore && page < totalPages && (
              <button type="button" onClick={() => fetchCatalogPage(page + 1, false)} className={control}>
                Load page {page + 1}
              </button>
            )}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="movie-title"
        onClose={() => { setSelected(null); setCopied(""); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(92vw,640px)] rounded-2xl max-h-[90vh] overflow-y-auto border border-[#DDD9CE] bg-[#FBFAF7] p-0 text-[#13221F] backdrop:bg-black/50"
      >
        {selected && (
          <div className="grid gap-6 p-6 sm:grid-cols-[200px_1fr]">
            <div className="mx-auto w-40 sm:w-full">
              <Poster key={selected.id} movie={selected} />
            </div>
            <div className="text-[#13221F]">
              <div className="flex items-start justify-between gap-3">
                <h3 id="movie-title" className={`${displayFont.className} text-2xl font-bold`}>{selected.title}</h3>
                <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-sm text-[#6E7275]">{selected.releaseYear}, {selected.genre}</p>
              <p className="mt-1 text-sm text-[#595D60]">Directed by {selected.director}</p>
              <p className="mt-4 leading-relaxed">{selected.note}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => toggleSaved(selected.id)} className={control}>
                  {saved.includes(selected.id) ? "Remove from watchlist" : "Add to watchlist"}
                </button>
                {selected.id.startsWith("tmdb-") && (
                  <button
                    type="button"
                    disabled={mineIds.has(`mine-${selected.id}`)}
                    onClick={() => addToMine(selected)}
                    className={`${control} ${mineIds.has(`mine-${selected.id}`) ? "opacity-60" : "!bg-[#13221F] !text-white"}`}
                  >
                    {mineIds.has(`mine-${selected.id}`) ? "In your library" : "Add to your library"}
                  </button>
                )}
                {selected.id.startsWith("mine-") && (
                  <button type="button" onClick={() => removeMovie(selected.id)} className={`${control} !text-red-700`}>Delete</button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" aria-pressed={watched.includes(selected.id)} onClick={() => toggleWatched(selected.id)} className={`${control} inline-flex items-center gap-2`}>
                  <Eye className="h-4 w-4" aria-hidden="true" /> {watched.includes(selected.id) ? "Watched" : "Mark watched"}
                </button>
                <button type="button" onClick={() => share(selected.id)} className={`${control} inline-flex items-center gap-2`}>
                  <Link2 className="h-4 w-4" aria-hidden="true" /> {copied === selected.id ? "Link copied" : "Copy link"}
                </button>
                <button type="button" aria-label="Previous title" onClick={() => step(-1)} className={control}><ChevronLeft className="h-4 w-4" /></button>
                <button type="button" aria-label="Next title" onClick={() => step(1)} className={control}><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default MoviesSection;