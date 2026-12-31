import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Footer() {
  return (
    <footer className={`${inter.className} bg-[#13221F] text-[#F8F6F1]`}>
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:px-10">
        {/* Top Grid: Logo + 3 Columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand Mark & Description */}
          <div>
            {/* Geometric Block Mark */}
            <div className="mb-6 flex items-center gap-1.5" aria-label="Bilal Baloch">
              <span className="h-8 w-8 bg-[#F8F6F1]" />
              <span className="h-8 w-8 bg-[#F8F6F1]" />
              <span className="flex h-8 w-11 flex-col justify-between">
                <span className="h-3 w-full bg-[#F8F6F1]" />
                <span className="h-3 w-full bg-[#F8F6F1]" />
              </span>
            </div>

            <p className="max-w-[260px] text-[15px] leading-relaxed text-[#F8F6F1]/65">
              Full-stack web apps, clean interfaces, and reliable systems built
              in Hyderabad, Pakistan.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#F8F6F1]">
              Pages
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-[#F8F6F1]/65">
              <li>
                <Link href="/#about" className="transition hover:text-[#F8F6F1]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/project" className="transition hover:text-[#F8F6F1]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#book" className="transition hover:text-[#F8F6F1]">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-[#F8F6F1]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#F8F6F1]">
              Shelf
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-[#F8F6F1]/65">
              <li>
                <Link href="/movies" className="transition hover:text-[#F8F6F1]">
                  Movies
                </Link>
              </li>
              <li>
                <Link href="/music" className="transition hover:text-[#F8F6F1]">
                  Music
                </Link>
              </li>
              <li>
                <Link href="/#book" className="transition hover:text-[#F8F6F1]">
                  Reading Log
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-[#F8F6F1]">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#F8F6F1]">
              Connect
            </h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-[#F8F6F1]/65">
              <li>
                <a
                  href="mailto:bilalbalochwork@gmail.com"
                  className="transition hover:text-[#F8F6F1]"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hellobilalbaloch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F8F6F1]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-[#F8F6F1]">
                  Hyderabad, PK
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Legal Row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F8F6F1]/12 pt-8 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[#F8F6F1]/55">
            © 2027 Bilal Baloch. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5 text-[#F8F6F1]/60">
            {/* GitHub Icon */}
            <a
              href="https://github.com/hellobilalbaloch"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:text-[#F8F6F1]"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.42-5.29 5.71.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
            </a>

            {/* Email Icon */}
            <a
              href="mailto:bilalbalochwork@gmail.com"
              aria-label="Email"
              className="transition hover:text-[#F8F6F1]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] stroke-current"
                fill="none"
                strokeWidth="1.9"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}