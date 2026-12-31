import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

interface SkillItem {
  name: string;
  renderIcon: () => React.ReactNode;
}

const SKILLS: SkillItem[] = [
  {
    name: "HTML",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <path fill="#E34F26" d="M19 114 9 0h110l-10 114-45 14-45-14Z" />
        <path fill="#EF652A" d="m64 117 36-10 9-98H64v108Z" />
        <path
          fill="#EBEBEB"
          d="M64 52H45l-1-14h20V25H30l3 39h31V52Zm0 36-15-4-1-11H35l2 22 27 8V88Z"
        />
        <path
          fill="#FFF"
          d="M64 52v12h17l-2 18-15 4v13l27-8 3-39H64Zm0-27v13h31l1-13H64Z"
        />
      </svg>
    ),
  },
  {
    name: "CSS",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <path fill="#1572B6" d="M19 114 9 0h110l-10 114-45 14-45-14Z" />
        <path fill="#33A9DC" d="m64 117 36-10 9-98H64v108Z" />
        <path
          fill="#FFF"
          d="M64 52h31l-3 39-28 8V86l16-4 1-14H64V52Zm0-27h33l-1 13H64V25Z"
        />
        <path
          fill="#EBEBEB"
          d="M64 52H45l1 12h18v14H51l1 6 12 3v13l-25-7-2-27h19l-1-5h21V52Zm0-27H30l1 13h33V25Z"
        />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <rect width="128" height="128" rx="16" fill="#F7DF1E" />
        <path
          d="M35.4 97.6 45 91.8c1.8 3.3 3.5 6 7.5 6 3.8 0 6.2-1.5 6.2-7.3V51h11.7v39.6c0 12-7 17.5-17.3 17.5-9.2 0-14.6-4.8-17.2-10.5Zm42.4-1.3 9.6-5.6c2.5 4.1 5.8 7.1 11.6 7.1 4.9 0 8-2.4 8-5.8 0-4-3.2-5.5-8.6-7.8l-3-1.3c-8.5-3.6-14.1-8.2-14.1-17.7 0-8.8 6.7-15.5 17.2-15.5 7.5 0 12.8 2.6 16.7 9.4l-9.1 5.8c-2-3.6-4.2-5-7.6-5-3.4 0-5.6 2.2-5.6 5 0 3.5 2.2 4.9 7.2 7.1l3 1.3c10 4.3 15.6 8.7 15.6 18.5 0 10.6-8.3 16.4-19.5 16.4-10.9 0-18-5.2-21.5-12Z"
          fill="#13221F"
        />
      </svg>
    ),
  },
  {
    name: "Next.js",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <circle cx="64" cy="64" r="64" fill="#13221F" />
        <path
          fill="#F8F6F1"
          d="M106.317 112.014L49.167 38H38v51.973h8.973V49.45l51.95 67.129a64.26 64.26 0 0 0 7.394-4.565ZM81.778 38h8.973v52h-8.973V38Z"
        />
      </svg>
    ),
  },
  {
    name: "React",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <circle cx="64" cy="64" r="11.4" fill="#087EA4" />
        <g stroke="#087EA4" strokeWidth="5.4" fill="none">
          <ellipse cx="64" cy="64" rx="56" ry="21.5" />
          <ellipse
            cx="64"
            cy="64"
            rx="56"
            ry="21.5"
            transform="rotate(60 64 64)"
          />
          <ellipse
            cx="64"
            cy="64"
            rx="56"
            ry="21.5"
            transform="rotate(120 64 64)"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "Python",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M63.4 9c-28.7 0-26.9 12.4-26.9 12.4l.03 12.9h27.4v3.9H25.7S9 36.3 9 62.6s14.6 25.4 14.6 25.4h8.7V75.8s-.5-14.6 14.3-14.6h24.6s13.8.2 13.8-13.4V25.2S87.1 9 63.4 9ZM48.1 18.1a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
        />
        <path
          fill="#FFD43B"
          d="M64.6 119c28.7 0 26.9-12.4 26.9-12.4l-.03-12.9H64.1v-3.9h38.2S119 91.7 119 65.4 104.4 40 104.4 40h-8.7v12.2s.5 14.6-14.3 14.6H56.8s-13.8-.2-13.8 13.4v22.6S40.9 119 64.6 119Zm15.3-9.1a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z"
        />
      </svg>
    ),
  },
  {
    name: "Supabase",
    renderIcon: () => (
      <svg viewBox="0 0 128 128" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#3ECF8E"
          d="M73.5 117.6c-2.6 3.3-7.9 1.5-8-2.7l-.9-60.4H105c7.2 0 11.2 8.3 6.8 14l-38.3 49.1Z"
        />
        <path
          fill="#24B47E"
          d="M54.5 10.4c2.6-3.3 7.9-1.5 8 2.7l.4 60.4H23c-7.2 0-11.2-8.3-6.8-14l38.3-49.1Z"
        />
      </svg>
    ),
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#13221F]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
              About
            </span>
          </div>
          <span className="text-xs font-medium tracking-[0.06em] text-[#6E7275]">
            Hyderabad, PK
          </span>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-5">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              About{" "}
              <mark className="rounded-[2px] bg-[#FEF08A] px-1.5 py-0.5 text-[#13221F]">
                Bilal Baloch
              </mark>
            </h2>
          </div>

          {/* Right Column: Bio & Skills Grid */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#E5E5E3] lg:pl-12">
            <div className="space-y-4 text-[16px] leading-[1.72] text-[#3E4346] sm:text-[17px]">
              <p>
                I&apos;m a student based in Hyderabad focused on building
                reliable web applications and clean user interfaces. Most of my
                time goes into shipping full-stack projects, sharpening my
                fundamentals in math and physics, and learning how systems behave
                in practice.
              </p>
              <p>
                Outside of coursework, I use this site to share finished work,
                keep track of books and notes, and document what I&apos;m
                figuring out along the way.
              </p>
            </div>

            {/* Stack & Tools */}
            <div className="mt-9 border-t border-[#E5E5E3] pt-6">
  <div className="mb-3.5 flex items-center justify-between gap-3">
    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E7275]">
      The Tech I Know
    </p>
  </div>

  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
    {SKILLS.map((skill) => (
      <div
        key={skill.name}
        className="group flex items-center gap-2.5 rounded-lg border border-[#E5E5E3] bg-white/80 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#13221F]/25 hover:bg-white hover:shadow-[0_6px_18px_rgba(19,34,31,0.05)]"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F8F6F1] ring-1 ring-[#E5E5E3]">
          {skill.renderIcon()}
        </span>
        <span className="truncate text-[13px] font-medium text-[#13221F]">
          {skill.name}
        </span>
      </div>
    ))}
  </div>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;