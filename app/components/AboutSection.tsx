// import React from "react";
// import { Plus_Jakarta_Sans } from "next/font/google";

// const displayFont = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["500", "600"],
// });

// export function AboutSection() {
//   return (
//     <section
//       id="about"
//       className="w-full border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
//     >
//       <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
//         {/* Section Header Line */}
//         <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
//           <div className="inline-flex items-center gap-2.5">
//             <span
//               aria-hidden="true"
//               className="h-2 w-2 rounded-full bg-[#13221F]"
//             />
//             <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#595D60]">
//               About
//             </span>
//           </div>
//           <span className="text-xs font-medium tracking-[0.06em] text-[#6E7275]">
//             Hyderabad, PK
//           </span>
//         </div>

//         {/* Editorial Grid */}
//         <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
//           {/* Left Column: Section Heading */}
//           <div className="lg:col-span-5">
//             <h2
//               className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
//             >
//               About{" "}
//               <mark className="rounded-[2px] bg-[#FEF08A] px-1.5 py-0.5 text-[#13221F]">
//                 Bilal Baloch
//               </mark>
//             </h2>
//             <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-[#595D60]">
//               A personal corner of the web for projects, reading lists, and
//               things I&apos;m actively learning.
//             </p>
//           </div>

//           {/* Right Column: Expanded Bio & Metadata */}
//           <div className="lg:col-span-7 lg:border-l lg:border-[#E5E5E3] lg:pl-12">
//             <div className="space-y-5 text-[16px] leading-[1.78] text-[#3E4346] sm:text-[17px]">
//               <p>
//                 I&apos;m Bilal Baloch, a student and web developer based in
//                 Hyderabad. I spend most of my time building full-stack web
//                 applications—going from a blank editor to a working interface,
//                 wiring up databases, and fixing the small layout and state bugs
//                 that make a site feel unfinished.
//               </p>
//               <p>
//                 Alongside coding, I&apos;m drawn to math and physics. Working
//                 through problems on paper has shaped how I write software: break
//                 things down into smaller pieces, check the assumptions, and keep
//                 the final solution as simple as it needs to be.
//               </p>
//               <p>
//                 When I&apos;m not studying or shipping a side project, I&apos;m
//                 usually reading, watching films, or listening to music. I built
//                 this site as a quiet, ad-free place to keep my work in one spot
//                 and document what I pick up along the way—nothing exaggerated,
//                 just an honest log of what I&apos;m building and exploring.
//               </p>
//             </div>

//             {/* Fact Row */}
//             <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E5E3] pt-6 sm:grid-cols-3">
//               <div>
//                 <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
//                   Focus
//                 </p>
//                 <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
//                   Full-Stack Web Apps &amp; Clean UI
//                 </p>
//               </div>

//               <div>
//                 <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
//                   Stack
//                 </p>
//                 <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
//                   Next.js, TypeScript, Tailwind &amp; Supabase
//                 </p>
//               </div>

            
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default AboutSection;


import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export function AboutSection() {
  return (
    <section
      id="about"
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

          {/* Right Column: Bio & Metadata */}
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

            {/* Fact Row */}
            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#E5E5E3] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                  Focus
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
                  Full-Stack Web Apps, Databases &amp; UI
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                  Stack
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#13221F]">
                  Next.js, TypeScript, Tailwind CSS &amp; Supabase
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;