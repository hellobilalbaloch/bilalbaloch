"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Menu, X } from "lucide-react";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500"],
});

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
    { label: "Movies", href: "/movie" },
  { label: "Books", href: "#books" },
  { label: "Contact", href: "#contact" },
  { label: "GitHub", href: "https://github.com/hellobilalbaloch", external: true },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (href: string, fromMobileMenu: boolean) => {
    if (!href.startsWith("#")) return;

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    setMobileMenuOpen(false);
    window.history.pushState(null, "", href);

    const runScroll = () => {
      const headerOffset = 72;
      const elementTop =
        targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementTop - headerOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    };

    if (fromMobileMenu) {
      requestAnimationFrame(() => {
        setTimeout(runScroll, 180);
      });
    } else {
      runScroll();
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fromMobileMenu: boolean
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    scrollToSection(href, fromMobileMenu);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#F8F6F1]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Heading */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`${headingFont.className} text-lg font-medium tracking-[-0.03em] text-[#13221F] focus:outline-none sm:text-xl`}
        >
          Bilal Baloch
        </Link>

        {/* Right: Desktop Navigation Links (No Buttons) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-stone-600 transition-colors hover:text-[#13221F]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href, false)}
                className="text-sm font-medium text-stone-600 transition-colors hover:text-[#13221F]"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-[#13221F] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5 transition-transform duration-200" />
          ) : (
            <Menu className="h-5 w-5 transition-transform duration-200" />
          )}
        </button>
      </div>

      {/* Smooth Collapsible Mobile Drawer — Centered Links */}
      <div
        id="mobile-nav-drawer"
        className={`grid overflow-hidden border-t bg-[#F8F6F1] transition-[grid-template-rows,opacity,border-color] duration-300 ease-out md:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] border-stone-200/80 opacity-100"
            : "grid-rows-[0fr] border-transparent opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col items-center space-y-3.5 px-4 py-5 text-center"
          >
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-[#13221F]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, true)}
                  className="block w-full py-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-[#13221F]"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;