// Save as: app/privacy/page.tsx
// Styling matches the site: warm off-white background, deep green-black ink,
// yellow marker highlight, hairline dividers, tracked uppercase eyebrows.
// Colors are taken from screenshots; swap them for your own theme tokens if you have them.
// Fonts: inherits your site font (no font is set here).

import type { Metadata } from "next";
import type { ReactNode } from "react";

const UPDATED = "December 19, 2026";
const EMAIL = "bilalbalochwork@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy | Bilal Baloch",
  description:
    "How bilalbaloch.vercel.app handles your data: what is collected, why, who else sees it, and how to ask for deletion.",
  alternates: { canonical: "/privacy" },
};

function Eyebrow({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 text-[13px] uppercase tracking-[0.2em] text-[#4A5550]">
      <span className="flex items-center gap-3">
        <span aria-hidden className="h-2 w-2 rounded-full bg-[#14201C]" />
        {children}
      </span>
      {right ? <span className="normal-case tracking-normal">{right}</span> : null}
    </div>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm bg-[#FBEF8E] px-2 py-0.5 [box-decoration-break:clone]">
      {children}
    </span>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[#E3E2DC] py-12">
      <h2 className="text-2xl font-medium tracking-tight text-[#14201C]">{title}</h2>
      <div className="mt-5 space-y-4 text-[17px] leading-8 text-[#4A5550]">{children}</div>
    </section>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="border-b border-[#14201C]/30 text-[#14201C] transition-colors hover:border-[#14201C]"
    >
      {children}
    </a>
  );
}

const toc = [
  ["summary", "In short"],
  ["who", "Who I am"],
  ["collect", "What I collect"],
  ["not-collected", "What I don't collect"],
  ["cookies", "Cookies"],
  ["third-parties", "Other services"],
  ["retention", "How long I keep it"],
  ["security", "Security"],
  ["rights", "Your choices"],
  ["children", "Children"],
  ["transfers", "Where data is processed"],
  ["changes", "Changes"],
  ["contact", "Contact"],
] as const;

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Eyebrow right={`Updated ${UPDATED}`}>Privacy</Eyebrow>

      <header className="mt-10 border-t border-[#E3E2DC] pt-12">
        <h1 className="text-5xl font-medium leading-[1.05] tracking-tight text-[#14201C] sm:text-6xl">
          Privacy <Mark>Policy</Mark>
        </h1>
        <p className="mt-8 text-xl leading-9 text-[#4A5550]">
          This is a personal project. I built it to share my work and what I'm learning,
          not to collect data about you. This page explains exactly what little data
          touches the site and what happens to it.
        </p>
      </header>

      {/* <nav aria-label="On this page" className="mt-12 border-t border-[#E3E2DC] pt-8">
        <p className="text-[13px] uppercase tracking-[0.2em] text-[#4A5550]">On this page</p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
          {toc.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="text-[#14201C] hover:underline underline-offset-4">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav> */}

      <div className="mt-12">
        <Section id="summary" title="In short">
          <ul className="space-y-3">
            {[
              "There are no accounts, sign-up forms, comments or payments on this site.",
              "I don't run ads, and I don't sell, rent or trade your data. Ever.",
              "I don't use cookies or trackers to follow you around the web.",
              "If you email me, I use your message only to reply to you.",
              "You can ask me to delete anything I hold about you, and I will.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-[14px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#14201C]" />
                <span className="text-[#14201C]">{t}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="who" title="Who I am">
          <p>
            This site (<span className="text-[#14201C]">bilalbaloch.vercel.app</span>
            ) is run by <span className="text-[#14201C]">Bilal Baloch</span>, an individual
            based in Hyderabad, Sindh, Pakistan. It is a personal, non-commercial project.
            I am the only person who decides how data on this site is used, and the person
            you can contact about it: <A href={`mailto:${EMAIL}`}>{EMAIL}</A>.
          </p>
        </Section>

        <Section id="collect" title="What I collect">
          <p>Only three things can involve your data, and none of them are hidden:</p>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-[#14201C]">1. Emails you send me</h3>
              <p className="mt-1">
                The contact links on this site open your own email app. If you send a
                message, I receive your email address, your name if you include it, and
                whatever you write. I use it to read and reply, and for nothing else.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#14201C]">2. Hosting logs</h3>
              <p className="mt-1">
                The site is hosted on Vercel. Like almost every web host, Vercel's servers
                automatically record technical details of each request, such as your IP
                address, browser type, the page requested and the time. This is used to
                deliver the site, keep it secure and fix problems. I don't use these logs
                to identify or profile individual visitors.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#14201C]">3. Images from other websites</h3>
              <p className="mt-1">
                Book covers and similar images are loaded from other websites. When your
                browser fetches them, those sites can see your IP address and browser
                details, under their own privacy policies. I receive none of that
                information.
              </p>
            </div>
          </div>
          {/* If you add analytics (e.g. Vercel Web Analytics) or store data in Supabase
              (forms, guestbook, likes), add a numbered item here describing exactly what
              is stored and why, and update the "Other services" and "Retention" sections. */}
        </Section>

        <Section id="not-collected" title="What I don't collect">
          <p>
            No passwords, payment details, government IDs, precise location, contacts,
            photos or health information. No advertising profiles. No fingerprinting. No
            data is collected from you just for browsing this site, beyond the hosting logs
            described above.
          </p>
        </Section>

        <Section id="cookies" title="Cookies">
          <p>
            I don't set cookies to track you, and I don't show cookie banners because
            there is nothing to consent to. The third-party sites that serve images (see
            below) are outside my control and may set their own cookies under their own
            policies.
          </p>
        </Section>

        <Section id="third-parties" title="Other services involved">
          <ul className="space-y-3">
            <li>
              <span className="text-[#14201C]">Vercel</span>: hosts and delivers this site and
              keeps technical logs.
            </li>
            <li>
              <span className="text-[#14201C]">Google (Gmail)</span>: receives and stores the
              emails you send me.
            </li>
            <li>
              <span className="text-[#14201C]">Image hosts</span>: sites such as Google, Amazon
              and Goodreads, and online bookshops serve the book covers shown here.
            </li>
            <li>
              <span className="text-[#14201C]">GitHub</span>: I link to my profile. Once you
              click through, GitHub's own policy applies.
            </li>
          </ul>
          <p>
            I don't give these services any data about you beyond what your browser or email
            app sends them as part of normal use. Links to other websites are not covered by
            this policy.
          </p>
        </Section>

        <Section id="retention" title="How long I keep it">
          <p>
            Emails are kept only as long as they are useful for the conversation, and
            generally no longer than 12 months after it ends, unless you ask me to delete
            them sooner. Hosting logs are kept by Vercel according to its own retention
            schedule.
          </p>
        </Section>

        <Section id="security" title="Security">
          <p>
            The site is served over HTTPS, and the only account that can read your emails
            is mine. I take reasonable care to protect it. No system is perfectly secure,
            but because I hold so little data, there is very little to lose.
          </p>
        </Section>

        <Section id="rights" title="Your choices">
          <p>Wherever you live, you can email me to:</p>
          <ul className="space-y-2">
            {[
              "ask what, if anything, I hold about you",
              "correct it if it's wrong",
              "have it deleted",
              "object to how I use it, or withdraw your consent",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-[14px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#14201C]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p>
            I'll reply within 30 days. I may need to confirm the request comes from the
            address I hold. Hosting logs are held by Vercel, so requests about those may
            need to go to Vercel directly.
          </p>
        </Section>

        <Section id="children" title="Children">
          <p>
            This site is not aimed at children under 13, and I don't knowingly collect
            their data. If a child has emailed me, a parent or guardian can write to the
            address below and I will delete it.
          </p>
        </Section>

        <Section id="transfers" title="Where data is processed">
          <p>
            I'm in Pakistan, but Vercel and Google run servers in several countries,
            including the United States. By using the site or emailing me, you understand
            that your data may be processed in those places.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            If I change how the site handles data, I'll update this page and the date at
            the top. For significant changes, such as adding analytics or a form, I'll
            update this page before the change goes live.
          </p>
        </Section>

        <Section id="contact" title="Contact">
          <p>
            Questions, requests or worries about your data? Write to{" "}
            <A href={`mailto:${EMAIL}?subject=Privacy%20request`}>{EMAIL}</A>. A real person
            reads it.
          </p>
        </Section>
      </div>
    </main>
  );
}
