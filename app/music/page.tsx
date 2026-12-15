import type { Metadata } from "next";
import Link from "next/link";
import {
  MUSIC_RECOMMENDATIONS,
  type MusicRecommendation,
} from "@/app/data/music";

export const metadata: Metadata = {
  title: "Bilal Baloch - Music",
  description: "Music and sounds I listen to and recommend.",
};

function MusicCard({ item }: { item: MusicRecommendation }) {
  return (
    <article className="grid grid-cols-1 gap-6 border-b border-stone-200/90 py-10 last:border-b-0 sm:grid-cols-[88px_1fr] md:grid-cols-[110px_200px_1fr] md:gap-8">
      <div className="flex items-start">
        <span className="border-r border-stone-300 pr-4 font-mono text-sm tracking-wide text-stone-500">
          {item.year}
        </span>
      </div>

      <div className="flex w-44 items-center justify-center overflow-hidden rounded-md border border-stone-200 bg-stone-100 p-1.5 shadow-xs sm:w-48 md:w-full">
        <img
          src={item.coverUrl}
          alt={item.coverAlt}
          className="h-auto max-h-64 w-full object-contain transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-col justify-center space-y-2">
        <p className="text-xs font-medium tracking-wide text-stone-500">
          <span className="mr-2 text-stone-300">|</span>
          {item.releaseYear} · {item.genre}
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
          {item.title}
        </h2>

        <p className="text-sm font-medium text-stone-600">{item.artist}</p>

        <p className="max-w-xl pt-2 text-sm leading-relaxed text-stone-600">
          {item.note}
        </p>

        {item.listenUrl && (
          <div className="pt-2">
            <a
              href={item.listenUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-800"
            >
              Listen <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export default function MusicPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-stone-900 [background-image:linear-gradient(to_right,rgba(28,25,23,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(28,25,23,0.035)_1px,transparent_1px)] [background-size:64px_64px]">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 text-xs tracking-[0.14em] text-stone-600 uppercase">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-stone-900" />
            <span>MUSIC</span>
          </div>
        </header>

        <section className="border-b border-stone-200 py-10 md:py-12">
          <h1 className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Music I listen to, I recommend.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            The random sounds, loops, and tracks I actually listen to.
          </p>
        </section>

        <section aria-label="Music recommendations">
          {MUSIC_RECOMMENDATIONS.map((item) => (
            <MusicCard key={item.id} item={item} />
          ))}
        </section>
      </div>
    </main>
  );
}