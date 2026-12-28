"use client";

import { useState } from "react";
import { ArrowUpRight, Globe, Sparkles } from "lucide-react";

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
    <div className="min-h-screen bg-[#F8FAFC] text-[#202124] selection:bg-[#D3E3FD] selection:text-[#041E49]">
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Google-style Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0E3E7] pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F0FE] text-[#1A73E8]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h1 className="text-[20px] font-medium tracking-[-0.015em] text-[#202124]">
                Projects
              </h1>
              <p className="text-[12.5px] text-[#5F6368]">
                Selected builds &amp; open-source workspaces
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3.5 py-1 text-[12px] font-medium text-[#3C4043]">
            <span className="h-2 w-2 rounded-full bg-[#1E8E3E]" />
            {PROJECTS.length} active
          </span>
        </div>

        {/* Project Cards Grid */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const currentImg = imgSrcMap[project.id] ?? project.image;

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E0E3E7] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2D7FA] hover:shadow-[0_12px_32px_rgba(26,115,232,0.08)]"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F3F4]"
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
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[#E8F0FE]/95 px-3 py-1 text-[11px] font-medium text-[#1967D2] backdrop-blur-sm">
                    {project.status}
                  </span>
                </a>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-[12px] font-medium text-[#5F6368]">
                      <span>0{index + 1}</span>
                      <span>{project.year}</span>
                    </div>

                    <h2 className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-[#202124]">
                      {project.name}
                    </h2>

                    <p className="mt-1 text-[13.5px] font-medium text-[#1A73E8]">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#5F6368]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#F1F3F4] px-3 py-1 text-[11.5px] font-medium text-[#3C4043]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1A73E8] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1557B0]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Live Preview
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#DADCE0] bg-white px-4 text-[13px] font-medium text-[#202124] transition-colors hover:bg-[#F8FAFC]"
                    >
                   
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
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