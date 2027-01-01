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
