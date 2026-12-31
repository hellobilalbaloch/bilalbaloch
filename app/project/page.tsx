"use client";

import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowUpRight, FolderGit2, Globe } from "lucide-react";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

type Project = {
  id: string;
  name: string;
  tagline: string;
  status: string;
  year: string;
  image: string;
  fallbackImage: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
};

const PROJECTS: Project[] = [
  {
    id: "duedez",
    name: "DueDez",
    tagline: "Know what's owed. Never miss a due date.",
    status: "Open Source",
    year: "2026",
    image: "/download.png",
    fallbackImage:
      "https://raw.githubusercontent.com/hellobilalbaloch/bilalbaloch/main/public/download.png",
    summary:
      "Open-source invoice and payment-tracking micro-SaaS for freelancers and small teams. Built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase SSR with multi-tenant PostgreSQL Row Level Security.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase SSR",
      "Postgres RLS",
    ],
    liveUrl: "https://dezdue.vercel.app",
    repoUrl: "https://github.com/hellobilalbaloch/dezdue",
  },
];

function ProjectPreview({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [src, setSrc] = useState(project.image);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(project.image);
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
  }, [project.image]);

  const handleError = () => {
    if (src !== project.fallbackImage) {
      setSrc(project.fallbackImage);
      return;
    }
    setFailed(true);
  };

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noreferrer"
      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#13221F]/15 bg-[#13221F]"
    >
      {!failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={`${project.name} preview`}
          loading="eager"
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#13221F] text-xs font-medium text-[#F8F6F1]/75">
          {project.name} Preview
        </div>
      )}

      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-[#192D29] via-[#13221F] to-[#0D1816]"
        />
      )}

      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#13221F]/90 px-2.5 py-0.5 text-[11px] font-medium text-[#F8F6F1] backdrop-blur-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
        {project.status}
      </span>
    </a>
  );
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F8F6F1] text-[#13221F] selection:bg-[#13221F] selection:text-[#F8F6F1]">
      {/* Subtle forest grid & ambient dark-green glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(19,34,31,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(19,34,31,0.055)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_15%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 right-1/4 h-80 w-80 rounded-full bg-[#13221F]/[0.08] blur-3xl"
      />

      <main className="relative mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        {/* Section Header Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#13221F]/15 pb-4">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#13221F] ring-4 ring-[#13221F]/10"
            />
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#13221F]/75">
              <FolderGit2 className="h-3.5 w-3.5 text-[#13221F]" strokeWidth={1.8} />
              <span>Work &amp; Projects</span>
            </span>
          </div>

          <span className="rounded-full border border-[#13221F]/20 bg-[#13221F] px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#F8F6F1]">
            {PROJECTS.length} Active
          </span>
        </div>

        {/* Editorial Header */}
        <header className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mt-12">
          <div className="max-w-2xl">
            <h1
              className={`${displayFont.className} text-[36px] font-medium leading-[1.08] tracking-[-0.03em] text-[#13221F] sm:text-[46px] lg:text-[52px]`}
            >
              Projects{" "}
              <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">
                Shipped.
              </mark>
            </h1>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#13221F]/75 sm:text-[16px]">
              Software shipped in public—focused on clean interfaces,
              predictable state, and real database constraints.
            </p>
          </div>
        </header>

        {/* Project Grid */}
        <section className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#13221F]/20 bg-white/95 shadow-[0_8px_24px_rgba(19,34,31,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#13221F]/45 hover:shadow-[0_20px_42px_-20px_rgba(19,34,31,0.28)]"
            >
              <ProjectPreview project={project} priority={index === 0} />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11.5px] text-[#13221F]/60">
                    <span className="tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-md bg-[#13221F]/[0.06] px-2 py-0.5 text-[#13221F] tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <h2
                    className={`${displayFont.className} mt-2.5 text-[22px] font-semibold tracking-[-0.025em] text-[#13221F] transition-colors group-hover:text-[#1D3530]`}
                  >
                    {project.name}
                  </h2>

                  <p className="mt-1 text-[13px] font-medium text-[#1D3530]">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#13221F]/75">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#13221F]/15 bg-[#13221F]/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#13221F]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-[1.25fr_1fr] gap-2 border-t border-[#13221F]/12 pt-4 sm:flex sm:items-center">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#13221F] px-3.5 text-[12.5px] font-medium text-[#F8F6F1] transition-colors hover:bg-[#1E3631] sm:px-4 sm:text-[13px]"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                    <span>Live Preview</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.8}
                    />
                  </a>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#13221F]/25 bg-[#F8F6F1] px-3.5 text-[12.5px] font-medium text-[#13221F] transition-colors hover:border-[#13221F] hover:bg-[#13221F]/[0.08] sm:px-4 sm:text-[13px]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.8}
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}