"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BookOpen,
  ExternalLink,
  Film,
  GripVertical,
  Mail,
  Menu,
  Music,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500"],
});

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "movies", label: "Movies", href: "/movie", icon: Film },
  { id: "music", label: "Music", href: "/music", icon: Music },
  { id: "books", label: "Books", href: "#books", icon: BookOpen },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/hellobilalbaloch",
    icon: ExternalLink,
    external: true,
  },
];

const PENDING_HASH_KEY = "pendingScrollHash";
const NAV_ORDER_KEY = "bilalNavbarOrderV2";

function scrollToHashTarget(hash: string, headerOffset = 72) {
  const targetId = hash.startsWith("#") ? hash.slice(1) : hash;
  const targetElement = document.getElementById(targetId);
  if (!targetElement) return false;

  const elementTop =
    targetElement.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(0, elementTop - headerOffset);

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
  return true;
}

function reorderItems<T extends { id: string }>(
  items: T[],
  draggedId: string,
  targetId: string
): T[] {
  if (draggedId === targetId) return items;
  const fromIndex = items.findIndex((item) => item.id === draggedId);
  const toIndex = items.findIndex((item) => item.id === targetId);
  if (fromIndex === -1 || toIndex === -1) return items;

  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function Navbar({
  initialItems = DEFAULT_NAV_ITEMS,
  movable = true,
}: {
  initialItems?: NavItem[];
  movable?: boolean;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>(initialItems);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!movable) return;
    try {
      const savedOrder = localStorage.getItem(NAV_ORDER_KEY);
      if (!savedOrder) return;
      const parsedIds = JSON.parse(savedOrder) as string[];
      if (!Array.isArray(parsedIds)) return;

      const itemMap = new Map(initialItems.map((item) => [item.id, item]));
      const ordered = parsedIds
        .map((id) => itemMap.get(id))
        .filter((item): item is NavItem => Boolean(item));

      const remaining = initialItems.filter(
        (item) => !parsedIds.includes(item.id)
      );

      if (ordered.length > 0) {
        setNavItems([...ordered, ...remaining]);
      }
    } catch {
      // Ignore storage parse issues
    }
  }, [initialItems, movable]);

  useEffect(() => {
    if (pathname !== "/") return;

    const savedHash = sessionStorage.getItem(PENDING_HASH_KEY);
    if (!savedHash) return;

    sessionStorage.removeItem(PENDING_HASH_KEY);
    window.history.replaceState(null, "", savedHash);

    let attempts = 0;
    const maxAttempts = 20;

    const tryScroll = () => {
      attempts += 1;
      const scrolled = scrollToHashTarget(savedHash);
      if (!scrolled && attempts < maxAttempts) {
        requestAnimationFrame(tryScroll);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(tryScroll);
    }, 80);

    return () => clearTimeout(timer);
  }, [pathname]);

  const persistOrder = (updated: NavItem[]) => {
    setNavItems(updated);
    try {
      localStorage.setItem(
        NAV_ORDER_KEY,
        JSON.stringify(updated.map((item) => item.id))
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleHashNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fromMobileMenu: boolean
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    setMobileMenuOpen(false);

    if (pathname === "/" && targetElement) {
      window.history.pushState(null, "", href);

      const runScroll = () => {
        scrollToHashTarget(href);
      };

      if (fromMobileMenu) {
        requestAnimationFrame(() => {
          setTimeout(runScroll, 180);
        });
      } else {
        runScroll();
      }
      return;
    }

    sessionStorage.setItem(PENDING_HASH_KEY, href);

    const navigate = () => {
      router.push(`/${href}`);
    };

    if (fromMobileMenu) {
      requestAnimationFrame(() => {
        setTimeout(navigate, 160);
      });
    } else {
      navigate();
    }
  };

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    id: string
  ) => {
    if (!movable) return;
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    targetId: string
  ) => {
    if (!movable) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverId !== targetId) {
      setDragOverId(targetId);
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetId: string
  ) => {
    if (!movable) return;
    e.preventDefault();
    const sourceId = draggedId ?? e.dataTransfer.getData("text/plain");
    if (sourceId && sourceId !== targetId) {
      const updated = reorderItems(navItems, sourceId, targetId);
      persistOrder(updated);
    }
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const renderNavContent = (item: NavItem, fromMobileMenu: boolean) => {
    const Icon = item.icon;

    if (item.external) {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          className={`inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-[#13221F] ${
            fromMobileMenu ? "justify-center py-1.5" : ""
          }`}
        >
          <Icon className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
          <span>{item.label}</span>
        </a>
      );
    }

    const isRoute = item.href.startsWith("/");
    const isActive = isRoute && pathname === item.href;

    return (
      <Link
        href={isRoute ? item.href : `/${item.href}`}
        onClick={(e) => handleHashNavigation(e, item.href, fromMobileMenu)}
        className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
          fromMobileMenu ? "justify-center py-1.5" : ""
        } ${
          isActive
            ? "text-[#13221F]"
            : "text-stone-600 hover:text-[#13221F]"
        }`}
      >
        <Icon className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
        <span>{item.label}</span>
      </Link>
    );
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

        {/* Right: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 md:flex lg:gap-5"
        >
          {navItems.map((item) => {
            const isDragging = draggedId === item.id;
            const isDragTarget = dragOverId === item.id && draggedId !== item.id;

            return (
              <div
                key={item.id}
                draggable={movable}
                onDragStart={(e) => handleDragStart(e, item.id)}
                onDragOver={(e) => handleDragOver(e, item.id)}
                onDrop={(e) => handleDrop(e, item.id)}
                onDragEnd={handleDragEnd}
                className={`group flex items-center gap-1 rounded-md px-1.5 py-1 transition-all ${
                  movable ? "cursor-grab active:cursor-grabbing" : ""
                } ${isDragging ? "opacity-50" : "opacity-100"} ${
                  isDragTarget ? "bg-stone-200/70 ring-1 ring-stone-400/60" : ""
                }`}
              >
                {movable && (
                  <GripVertical
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-stone-400 opacity-60 transition-opacity group-hover:opacity-100"
                  />
                )}
                {renderNavContent(item, false)}
              </div>
            );
          })}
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
            className="flex flex-col items-center space-y-2.5 px-4 py-5 text-center"
          >
            {navItems.map((item) => (
              <div key={item.id} className="w-full">
                {renderNavContent(item, true)}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;