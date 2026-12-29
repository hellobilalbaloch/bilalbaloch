"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Globe } from "lucide-react";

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
    image:
      "https://raw.githubusercontent.com/hellobilalbaloch/bilalbaloch/main/public/download.png",
    fallbackImage: "/download.png",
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

export default function ProjectsPage() {
  const [imgSrcMap, setImgSrcMap] = useState<Record<string, string>>({});

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F8F6F1] text-[#13221F] selection:bg-[#13221F] selection:text-[#F8F6F1]">
      {/* Subtle editorial graph paper grid matching the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(19,34,31,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(19,34,31,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_15%,#000_60%,transparent_100%)]"
      />

      <main className="relative mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
        {/* Editorial Header */}
        <header className="flex flex-col gap-4 border-b border-[#13221F]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#486851]">
              <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Work &amp; Projects</span>
            </div>
            <h1 className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-[#13221F] sm:text-[42px]">
              Projects.
            </h1>
            <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-[#13221F]/70 sm:text-[15px]">
              Software shipped in public—focused on clean interfaces,
              predictable state, and real database constraints.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#13221F]/15 bg-[#FAF9F6]/90 px-3.5 py-1.5 text-[12px] font-medium text-[#13221F] backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#486851]" />
            <span>{PROJECTS.length} Active</span>
          </div>
        </header>

        {/* Project Grid */}
        <section className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const currentImg = imgSrcMap[project.id] ?? project.image;

            return (
              <article
                key={project.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#13221F]/15 bg-[#FAF9F6]/95 shadow-[0_1px_0_rgba(19,34,31,0.04)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#13221F]/35 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(19,34,31,0.28)]"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#13221F]/10 bg-[#EFECE4]"
                >
                  <img
                    src={currentImg}
                    alt={`${project.name} preview`}
                    onError={() => {
                      if (currentImg !== project.fallbackImage) {
                        setImgSrcMap((prev) => ({
                          ...prev,
                          [project.id]: project.fallbackImage,
                        }));
                      }
                    }}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-[#13221F]/15 bg-[#F8F6F1]/95 px-2.5 py-0.5 text-[11px] font-medium text-[#13221F] backdrop-blur-xs">
                    {project.status}
                  </span>
                </a>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11.5px] text-[#13221F]/55">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{project.year}</span>
                    </div>

                    <h2 className="mt-2.5 text-[22px] font-semibold tracking-[-0.025em] text-[#13221F]">
                      {project.name}
                    </h2>

                    <p className="mt-1 text-[13px] font-medium text-[#486851]">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#13221F]/75">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#13221F]/12 bg-[#F8F6F1] px-2.5 py-1 text-[11px] font-medium text-[#13221F]/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-[1.25fr_1fr] gap-2 border-t border-[#13221F]/10 pt-4 sm:flex sm:items-center">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#13221F] px-3.5 text-[12.5px] font-medium text-[#F8F6F1] transition-colors hover:bg-[#233834] sm:px-4 sm:text-[13px]"
                    >
                      <Globe
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.8}
                      />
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
                      className="inline-flex h-10 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#13221F]/20 bg-white px-3.5 text-[12.5px] font-medium text-[#13221F] transition-colors hover:border-[#13221F]/40 hover:bg-[#F8F6F1] sm:px-4 sm:text-[13px]"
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
            );
          })}
        </section>
      </main>
    </div>
  );
}