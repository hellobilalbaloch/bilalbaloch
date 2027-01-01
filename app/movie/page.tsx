// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { Film } from "lucide-react";
// import { Plus_Jakarta_Sans } from "next/font/google";

// const displayFont = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["500", "600"],
// });

// type YearFilter = "all" | "2026" | "2025" | "2023";

// interface MovieEntry {
//   id: string;
//   year: string;
//   releaseYear: string;
//   title: string;
//   director: string;
//   genre: string;
//   note: string;
//   posterSrc?: string;
// }

// const FILTER_OPTIONS: { key: YearFilter; label: string }[] = [
//   { key: "all", label: "All" },
//   { key: "2026", label: "2026" },
//   { key: "2025", label: "2025" },
//   { key: "2023", label: "2023" },
// ];

// const MOVIES: MovieEntry[] = [
  
//   {
//     id: "the-undeclared-war",
//     year: "2027",
//     releaseYear: "2022–2026",
//     title: "The Undeclared War",
//     director: "Peter Kosminsky, Paul McGuigan",
//     genre: "Thriller · Cyber Drama",
//     note: "High-pressure intelligence and cybersecurity tradecraft—sharp on how modern conflicts play out behind screens.",
//     posterSrc:
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXoUuqVXAOXmptm_-TowVg8jZNiOKybMfyDmTC4oQetA&s=10"
//   },
//   {
//     id: "avengers-doomsday",
//     year: "2026",
//     releaseYear: "2026",
//     title: "Avengers: Doomsday",
//     director: "Anthony Russo, Joe Russo",
//     genre: "Action · Sci-Fi · Adventure",
//     note: "Multiverse-scale stakes and ensemble tension—the kind of big-screen event that pulls the whole saga back into focus.",
//     posterSrc:
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDyhZh8ttlcTCtFK8rwWbw9bxDi3p7hVHEPrDEei2_Gg&s=10"
//   },
//   {
//     id: "interstellar",
//     year: "2026",
//     releaseYear: "2014",
//     title: "Interstellar",
//     director: "Christopher Nolan",
//     genre: "Sci-Fi · Drama",
//     note: "A reminder of how far curiosity, patience, and human persistence can carry us against impossible odds.",
//     posterSrc:
//       "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
//   },
//   {
//     id: "project-hail-mary",
//     year: "2026",
//     releaseYear: "2026",
//     title: "Project Hail Mary",
//     director: "Phil Lord, Christopher Miller",
//     genre: "Sci-Fi · Adventure",
//     note: "A lone astronaut wakes up light-years from Earth with no memory and has to piece together the science needed to save a dying sun.",
//     posterSrc:
//       "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/261/2026/02/16155842/iOb2fjXLbpJgyQXe46n1WtGCnaa-scaled.jpg",
//   },
//   {
//     id: "the-social-network",
//     year: "2026",
//     releaseYear: "2010",
//     title: "The Social Network",
//     director: "David Fincher",
//     genre: "Biography · Drama",
//     note: "Sharp dialogue and relentless momentum—captures the obsession of building software late at night from a dorm room.",
//     posterSrc:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_cubwdtd0Z1tzSaIjUm6etIusbiKM7_n1JSd9QcoRNanohxMikdmRLtle&s=10",
//   },
//   {
//     id: "the-odyssey",
//     year: "2026",
//     releaseYear: "2026",
//     title: "The Odyssey",
//     director: "Christopher Nolan",
//     genre: "Action · Adventure · Epic",
//     note: "Homer’s mythic journey home reimagined on a massive practical scale—trials, endurance, and finding the way back against impossible odds.",
//     posterSrc:
//       "https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
//   },
//   {
//     id: "stranger-things",
//     year: "2025",
//     releaseYear: "2016–2025",
//     title: "Stranger Things",
//     director: "The Duffer Brothers",
//     genre: "Sci-Fi · Horror · Mystery",
//     note: "A small town, 1980s synth atmosphere, and a group of friends unraveling a parallel dimension—great pacing and loyalty at the center of the story.",
//     posterSrc:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2-w3hDDVjy7rwwGFSRe_PecpijqLFTbPpIjgYx3kXOxrCALT69o5E9rV5WIipcUbInhj_-gO6G2B19Q9-BCQWtn42uYmig9v01cMcTDc&s=10",
//   },
//   {
//     id: "breaking-bad",
//     year: "2025",
//     releaseYear: "2008–2013",
//     title: "Breaking Bad",
//     director: "Vince Gilligan",
//     genre: "Crime · Drama · Thriller",
//     note: "Every choice has weight and nothing happens by accident—one of the sharpest examples of long-form character writing and cause-and-effect storytelling.",
//     posterSrc:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOcWkpWG_NRrU2M8-WB8EbEcJk7smhdrY1eO0ttKXm0bo2ooOEWxk3zBSbsFrSgSJh2OEKOQ&s=10",
//   },
//   {
//     id: "angrezi-medium",
//     year: "2026",
//     releaseYear: "2020",
//     title: "Angrezi Medium",
//     director: "Homi Adajania",
//     genre: "Comedy · Drama",
//     note: "Warm, funny, and quietly heartbreaking—Irrfan Khan anchors a story about sacrifice and chasing a bigger horizon.",
//     posterSrc:
//     "https://m.media-amazon.com/images/M/MV5BZWFlNGQ4YzAtZWE4Yi00MDUwLThjZDYtYWU1MGM4ZGYwN2Y0XkEyXkFqcGc@._V1_.jpg"
//   },
//   {
//     id: "hindi-medium",
//     year: "2026",
//     releaseYear: "2017",
//     title: "Hindi Medium",
//     director: "Saket Chaudhary",
//     genre: "Comedy · Drama",
//     note: "Razor-sharp social satire with real heart—turns an absurd admissions race into a memorable family story.",
//     posterSrc:
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2nbnwUw4kvU-RWstSCA0fN_mJWp8NbjcPUrxJlhF3iw&s=10"
//   },
//   {
//     id: "3-idiots",
//     year: "2023",
//     releaseYear: "2009",
//     title: "3 Idiots",
//     director: "Rajkumar Hirani",
//     genre: "Comedy · Drama",
//     note: "Most recommended — my all-time favorite. A sharp, heartfelt reminder to chase real understanding and curiosity over blind memorization.",
//     posterSrc:
//       "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg",
//   },
// ];

// function MoviePoster({
//   title,
//   director,
//   posterSrc,
//   priority = false,
// }: {
//   title: string;
//   director: string;
//   posterSrc?: string;
//   priority?: boolean;
// }) {
//   const imgRef = useRef<HTMLImageElement | null>(null);
//   const [imgError, setImgError] = useState(false);
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     setImgError(false);
//     setLoaded(false);

//     const img = imgRef.current;
//     if (img && img.complete && img.naturalWidth > 0) {
//       setLoaded(true);
//     }

//     const timeout = window.setTimeout(() => {
//       if (imgRef.current && imgRef.current.naturalWidth === 0) {
//         setImgError(true);
//       } else {
//         setLoaded(true);
//       }
//     }, 4500);

//     return () => window.clearTimeout(timeout);
//   }, [posterSrc]);

//   if (!posterSrc || imgError) {
//     return (
//       <div className="flex aspect-[2/3] w-full flex-col justify-between rounded-xl border border-[#E5E5E3] bg-white p-3.5 text-[#13221F] shadow-[0_6px_20px_rgba(19,34,31,0.05)]">
//         <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2">
//           <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
//             Film
//           </span>
//           <Film aria-hidden="true" className="h-3.5 w-3.5 text-[#486851]" />
//         </div>

//         <div className="my-auto py-2">
//           <p
//             className={`${displayFont.className} line-clamp-3 text-[14px] font-medium leading-snug tracking-[-0.015em] text-[#13221F]`}
//           >
//             {title}
//           </p>
//           <p className="mt-1 line-clamp-1 text-[11px] text-[#595D60]">
//             {director}
//           </p>
//         </div>

//         <div className="border-t border-[#E5E5E3] pt-2">
//           <span
//             aria-hidden="true"
//             className="block h-1 w-7 rounded-full bg-[#D4AF37]"
//           />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-[#E5E5E3] bg-[#ECEAE4] shadow-[0_6px_20px_rgba(19,34,31,0.05)] ring-1 ring-black/[0.03] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_28px_rgba(19,34,31,0.1)]">
//       <img
//         ref={imgRef}
//         src={posterSrc}
//         alt={`${title} directed by ${director}`}
//         loading="eager"
//         fetchPriority={priority ? "high" : "auto"}
//         decoding="async"
//         onLoad={() => setLoaded(true)}
//         onError={() => setImgError(true)}
//         className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
//       />
//       {!loaded && (
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-[#EFECE4] via-[#F8F6F1] to-[#E5E2D9]"
//         />
//       )}
//     </div>
//   );
// }

// export function MoviesSection() {
//   const [activeYear, setActiveYear] = useState<YearFilter>("all");

//   const yearCounts = useMemo(() => {
//     return MOVIES.reduce(
//       (acc, movie) => {
//         const key = movie.year as Exclude<YearFilter, "all">;
//         if (acc[key] !== undefined) acc[key] += 1;
//         return acc;
//       },
//       { "2026": 0, "2025": 0, "2023": 0 }
//     );
//   }, []);

//   const filteredMovies = useMemo(() => {
//     if (activeYear === "all") return MOVIES;
//     return MOVIES.filter((movie) => movie.year === activeYear);
//   }, [activeYear]);

//   return (
//     <section
//       id="movies"
//       className="relative w-full scroll-mt-20 overflow-hidden border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl"
//       />

//       <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
//         {/* Section Header Line */}
//         <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
//           <div className="inline-flex items-center gap-3">
//             <span
//               aria-hidden="true"
//               className="h-2.5 w-2.5 rounded-full bg-[#13221F]"
//             />
//             <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#595D60]">
//               Movies
//             </span>
//           </div>
//           <span className="rounded-full border border-[#E5E5E3] bg-white/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60]">
//             Watchlist &amp; Picks ({MOVIES.length})
//           </span>
//         </div>

//         {/* Heading & Year Filter */}
//         <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-14">
//           <div className="max-w-2xl">
//             <h2
//               className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
//             >
//               Movies and Drama, I{" "}
//               <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">
//                 recommend.
//               </mark>
//             </h2>
//           </div>

//           <div
//             role="group"
//             aria-label="Filter movies by year"
//             className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white/70 p-1 backdrop-blur-xs"
//           >
//             {FILTER_OPTIONS.map((opt) => {
//               const selected = activeYear === opt.key;
//               const count =
//                 opt.key === "all" ? MOVIES.length : yearCounts[opt.key];

//               return (
//                 <button
//                   key={opt.key}
//                   type="button"
//                   onClick={() => setActiveYear(opt.key)}
//                   aria-pressed={selected}
//                   className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 ${
//                     selected
//                       ? "bg-[#13221F] text-[#F8F6F1] shadow-[0_2px_8px_rgba(19,34,31,0.14)]"
//                       : "text-[#595D60] hover:bg-white hover:text-[#13221F]"
//                   }`}
//                 >
//                   <span>{opt.label}</span>
//                   <span
//                     className={`text-[10px] tabular-nums ${
//                       selected ? "text-[#F8F6F1]/70" : "text-[#6E7275]"
//                     }`}
//                   >
//                     {count}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Timeline Movie List */}
//         <div className="mt-12 divide-y divide-[#E5E5E3] border-t border-b border-[#E5E5E3] lg:mt-14">
//           {filteredMovies.map((movie, idx) => {
//             const showYear =
//               idx === 0 || filteredMovies[idx - 1].year !== movie.year;

//             return (
//               <article
//                 key={movie.id}
//                 className="group grid grid-cols-1 gap-5 rounded-xl px-2 py-8 transition-colors hover:bg-white/55 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3 lg:py-9"
//               >
//                 {/* Left Year Column with Vertical Hairline */}
//                 <div className="sm:col-span-2">
//                   {showYear ? (
//                     <div className="flex items-center gap-3 sm:items-stretch">
//                       <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#13221F]">
//                         {movie.year}
//                       </span>
//                       <span
//                         aria-hidden="true"
//                         className="hidden w-[1.5px] bg-[#486851]/45 sm:block"
//                       />
//                     </div>
//                   ) : (
//                     <div className="hidden h-full sm:flex sm:pl-[38px]">
//                       <span
//                         aria-hidden="true"
//                         className="block h-full w-[1.5px] bg-[#E5E5E3]"
//                       />
//                     </div>
//                   )}
//                 </div>

//                 {/* Movie Poster */}
//                 <div className="w-28 sm:col-span-2 sm:w-full">
//                   <MoviePoster
//                     title={movie.title}
//                     director={movie.director}
//                     posterSrc={movie.posterSrc}
//                     priority={idx === 0}
//                   />
//                 </div>

//                 {/* Metadata, Title, Director & Note */}
//                 <div className="sm:col-span-8 sm:pl-2">
//                   <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E7275]">
//                     <span
//                       aria-hidden="true"
//                       className="h-3 w-[1.5px] bg-[#486851]/50"
//                     />
//                     <span>{movie.releaseYear}</span>
//                     <span>·</span>
//                     <span className="rounded-full border border-[#E5E5E3] bg-white/80 px-2.5 py-0.5 text-[11px] text-[#13221F]">
//                       {movie.genre}
//                     </span>
//                   </div>

//                   <h3
//                     className={`${displayFont.className} mt-2.5 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[22px]`}
//                   >
//                     {movie.title}
//                   </h3>

//                   <p className="mt-1 text-[14px] font-medium text-[#595D60]">
//                     Directed by {movie.director}
//                   </p>

//                   <p className="mt-3 max-w-2xl text-[14px] leading-[1.65] text-[#4A4F52] sm:text-[15px]">
//                     {movie.note}
//                   </p>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default MoviesSection;


"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, Film, Search, Shuffle, X } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700"] });

interface MovieEntry {
  id: string;
  year: string; // year you added it to the list
  releaseYear: string;
  title: string;
  director: string;
  genre: string;
  note: string;
  posterSrc?: string;
  series?: boolean;
}

const FAVORITE_ID = "3-idiots";
const STORAGE_KEY = "movie-watchlist";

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
    posterSrc: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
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
    posterSrc: "https://m.media-amazon.com/images/M/MV5BZWFlNGQ4YzAtZWE4Yi00MDUwLThjZDYtYWU1MGM4ZGYwN2Y0XkEyXkFqcGc@._V1_.jpg",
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
    posterSrc: "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg",
  },
];

// Filter options come from the data, so a new year or genre appears by itself.
const YEARS = Array.from(new Set(MOVIES.map((m) => m.year))).sort().reverse();
const GENRES = Array.from(new Set(MOVIES.flatMap((m) => m.genre.split(" · ")))).sort();
const startYear = (m: MovieEntry) => parseInt(m.releaseYear, 10);

const control =
  "rounded-xl border border-[#E5E5E3] bg-white px-3.5 py-2.5 text-sm text-[#13221F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#486851]";

function Poster({ movie }: { movie: MovieEntry }) {
  const [failed, setFailed] = useState(false);

  if (!movie.posterSrc || failed) {
    return (
      <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#E5E2D9] p-3 text-center text-[#13221F]">
        <Film className="h-6 w-6" aria-hidden="true" />
        <span className="text-sm font-medium">{movie.title}</span>
      </div>
    );
  }

  return (
    <img
      // Catches images that failed before React attached onError.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      src={movie.posterSrc}
      alt={`${movie.title} poster`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[2/3] w-full rounded-xl bg-[#E5E2D9] object-cover"
    />
  );
}

export function MoviesSection() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [genre, setGenre] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("mine");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<MovieEntry | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(stored)) setSaved(stored);
    } catch {
      // Storage blocked or corrupted: start with an empty watchlist.
    }
  }, []);

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  const toggleSaved = (id: string) => {
    const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The watchlist still works until the page is closed.
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MOVIES.filter(
      (m) =>
        (!q || `${m.title} ${m.director}`.toLowerCase().includes(q)) &&
        (year === "all" || m.year === year) &&
        (genre === "all" || m.genre.split(" · ").includes(genre)) &&
        (type === "all" || Boolean(m.series) === (type === "series")) &&
        (!savedOnly || saved.includes(m.id))
    );
    if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "newest") list.sort((a, b) => startYear(b) - startYear(a));
    return list;
  }, [query, year, genre, type, sort, savedOnly, saved]);

  const reset = () => {
    setQuery("");
    setYear("all");
    setGenre("all");
    setType("all");
    setSavedOnly(false);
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

  return (
    <section id="movies" className="w-full scroll-mt-20 bg-[#F8F6F1] py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <h2 className={`${displayFont.className} text-4xl font-bold tracking-tight text-[#13221F] sm:text-5xl`}>
          Movies and drama I recommend
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          <label className="relative min-w-[220px] flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#6E7275]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or director"
              aria-label="Search title or director"
              className={`${control} w-full pl-10`}
            />
          </label>
          {select("Type", type, setType, [["all", "Movies and series"], ["movie", "Movies"], ["series", "Series"]])}
          {select("Genre", genre, setGenre, [["all", "All genres"], ...GENRES.map((g): [string, string] => [g, g])])}
          {select("Year added", year, setYear, [["all", "All years"], ...YEARS.map((y): [string, string] => [y, `Added ${y}`])])}
          {select("Sort", sort, setSort, [["mine", "My order"], ["newest", "Newest release"], ["title", "A to Z"]])}
          <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}
            className={`${control} ${savedOnly ? "!bg-[#13221F] !text-white" : ""}`}>
            Watchlist ({saved.length})
          </button>
          <button type="button" disabled={!results.length}
            onClick={() => setSelected(results[Math.floor(Math.random() * results.length)])}
            className={`${control} inline-flex items-center gap-2 disabled:opacity-40`}>
            <Shuffle className="h-4 w-4" aria-hidden="true" /> Pick for me
          </button>
        </div>

        <p aria-live="polite" className="mt-5 text-sm text-[#6E7275]">
          Showing {results.length} of {MOVIES.length}
        </p>

        {results.length === 0 ? (
          <div className="mt-10 text-center text-[#595D60]">
            <p>{savedOnly && !saved.length ? "Your watchlist is empty. Tap a bookmark to save a title." : "Nothing matches these filters."}</p>
            <button type="button" onClick={reset} className={`${control} mt-4`}>Clear filters</button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
            {results.map((m) => (
              <li key={m.id} className="relative">
                <button type="button" onClick={() => setSelected(m)}
                  className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#486851] focus-visible:ring-offset-4">
                  <Poster movie={m} />
                  <span className={`${displayFont.className} mt-3 block font-semibold leading-snug text-[#13221F] group-hover:underline`}>
                    {m.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#6E7275]">
                    {m.releaseYear}{m.series && ", series"}
                  </span>
                  {m.id === FAVORITE_ID && (
                    <span className="mt-2 inline-block rounded-full bg-[#FEF08A] px-2.5 py-0.5 text-xs font-medium text-[#13221F]">
                      My all-time favorite
                    </span>
                  )}
                </button>
                <button type="button" onClick={() => toggleSaved(m.id)}
                  aria-pressed={saved.includes(m.id)} aria-label={`Save ${m.title} to watchlist`}
                  className="absolute right-2 top-2 rounded-full bg-[#13221F]/85 p-2 text-white">
                  <Bookmark className={`h-4 w-4 ${saved.includes(m.id) ? "fill-current" : ""}`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="movie-title"
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(92vw,640px)] rounded-2xl bg-white p-0 backdrop:bg-black/60"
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
              <button type="button" onClick={() => toggleSaved(selected.id)} className={`${control} mt-5`}>
                {saved.includes(selected.id) ? "Remove from watchlist" : "Add to watchlist"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default MoviesSection;
