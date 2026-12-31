"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

const EMAIL = "bilalbalochwork@gmail.com";

const ELSEWHERE_LINKS = [
  {
    label: "GitHub",
    handle: "github.com/hellobilalbaloch",
    href: "https://github.com/hellobilalbaloch",
  },
];

export function ContactLinksSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-20 overflow-hidden border-b border-[#E5E5E3] bg-[#F8F6F1] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#486851]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E3] pb-4">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#13221F]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#595D60]">
              Contact
            </span>
          </div>
          <span className="rounded-full border border-[#E5E5E3] bg-white/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#595D60]">
            Hyderabad, PK
          </span>
        </div>

        {/* Main Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <h2
              className={`${displayFont.className} text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#13221F] sm:text-[40px] lg:text-[44px]`}
            >
              Get in{" "}
              <mark className="rounded-[2px] bg-[#FEF08A]/90 px-1.5 py-0.5 text-[#13221F]">
                touch
              </mark>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.65] text-[#595D60]">
              Questions about a project, notes, or anything else on the site?
              Email is the best way to reach me.
            </p>
          </div>

          {/* Right Column: Email & Elsewhere */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#E5E5E3] lg:pl-12">
            {/* Email Block */}
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}?subject=Hello`}
                  className="group inline-flex items-center gap-2 text-[19px] font-medium tracking-[-0.02em] text-[#13221F] underline decoration-[#486851]/45 underline-offset-4 transition-colors hover:text-[#486851] hover:decoration-[#486851] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 sm:text-[22px]"
                >
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#486851] transition-transform duration-200 group-hover:scale-105"
                  />
                  <span>{EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white/85 px-3 py-1.5 text-xs font-medium text-[#13221F] transition-all hover:border-[#13221F]/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
                >
                  {copied ? (
                    <>
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#486851]"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#595D60]"
                      />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-[14px] text-[#595D60]">
                Based in Hyderabad, Sindh, Pakistan.
              </p>
            </div>

            {/* Elsewhere Block */}
            <div className="mt-10 border-t border-[#E5E5E3] pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E7275]">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2.5">
                {ELSEWHERE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-lg border border-[#E5E5E3] bg-white/75 px-3.5 py-2 text-[14.5px] font-medium text-[#13221F] transition-all hover:-translate-y-0.5 hover:border-[#13221F]/25 hover:bg-white hover:shadow-[0_6px_18px_rgba(19,34,31,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
                    >
                      <span>{link.label}</span>
                      <span className="font-normal text-[#595D60]">
                        ({link.handle})
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#595D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#13221F]"
                      />
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactLinksSection;