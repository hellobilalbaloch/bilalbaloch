import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/app/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const UPDATED = "1 January 2027";
const EMAIL = "bilalbalochwork@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy | Bilal Baloch",
  description:
    "Privacy policy, terms, legal notice, and license for bilalbaloch.vercel.app.",
  alternates: { canonical: "/privacy" },
};

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="underline decoration-[#13221F]/35 underline-offset-4 transition hover:decoration-[#13221F]"
    >
      {children}
    </a>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[16px] leading-7 text-[#13221F]/80">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <div
      className={`${jakarta.className} min-h-screen scroll-smooth bg-[#F8F6F1] text-[#13221F]`}
    >
      <style>{`html { scroll-behavior: smooth; }`}</style>


      <main className="mx-auto max-w-2xl px-6 pt-28 pb-24 sm:pt-36">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-2.5 text-sm text-[#13221F]/55">
          Updated on {UPDATED}
        </p>

        <p className="mt-7 text-[17px] leading-8 text-[#13221F]/80">
          This site (<span className="text-[#13221F]">bilalbaloch.vercel.app</span>)
          is a personal project run by Bilal Baloch in Hyderabad, Pakistan. It
          exists to share notes, books, and software—not to track visitors. This
          page explains what touches the site, plus the basic terms and license.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            The short version
          </h2>
          <Bullets
            items={[
              "No accounts, sign-ups, comments, ads, tracking cookies, or analytics.",
              <>
                If you email <A href={`mailto:${EMAIL}`}>{EMAIL}</A>, I only use
                your message to reply.
              </>,
              "Vercel hosting logs keep basic request data (IP, browser, time) for delivery and security.",
              "External book covers or links follow their own sites' privacy rules.",
              "Ask anytime to see, fix, or delete an email thread; I'll reply within 30 days.",
            ]}
          />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            Terms of use
          </h2>
          <Bullets
            items={[
              'Everything here is provided "as is" for personal reading and reference.',
              "Don't scrape aggressively, disrupt hosting, or misrepresent work on this site.",
              "External links (such as GitHub) are governed by their own terms.",
            ]}
          />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            Legal &amp; license
          </h2>
          <Bullets
            items={[
              <>
                © 2027 Bilal Baloch. Original writing and
                layout are all rights reserved unless noted otherwise.
              </>,
              "Feel free to link to any page or quote short excerpts with attribution.",
              "Linked open-source repositories follow the license inside each repo.",
              <>
                Legal or privacy questions:{" "}
                <A href={`mailto:${EMAIL}?subject=Site%20inquiry`}>{EMAIL}</A>.
              </>,
            ]}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}