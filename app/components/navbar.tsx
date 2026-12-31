// "use client";

// import React, { useEffect, useState, useCallback, useRef } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { Plus_Jakarta_Sans } from "next/font/google";
// import {
//   BookOpen,
//   ExternalLink,
//   Film,
//   FolderGit2,
//   GripVertical,
//   Mail,
//   Menu,
//   Music,
//   User,
//   X,
//   type LucideIcon,
// } from "lucide-react";

// const headingFont = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["500", "600"],
// });

// export interface NavItem {
//   id: string;
//   label: string;
//   href: string;
//   icon: LucideIcon;
//   external?: boolean;
// }

// const DEFAULT_NAV_ITEMS: NavItem[] = [
//   { id: "about", label: "About", href: "#about", icon: User },
//   { id: "projects", label: "Projects", href: "/project", icon: FolderGit2 },
//   { id: "movies", label: "Movies", href: "/movie", icon: Film },
//   { id: "music", label: "Music", href: "/music", icon: Music },
//   { id: "books", label: "Books", href: "#books", icon: BookOpen },
//   { id: "contact", label: "Contact", href: "#contact", icon: Mail },
//   {
//     id: "github",
//     label: "GitHub",
//     href: "https://github.com/hellobilalbaloch",
//     icon: ExternalLink,
//     external: true,
//   },
// ];

// const PENDING_HASH_KEY = "pendingScrollHash";
// const NAV_ORDER_KEY = "bilalNavbarOrderV3";

// function scrollToHashTarget(hash: string, headerOffset = 72) {
//   const targetId = hash.startsWith("#") ? hash.slice(1) : hash;
//   const targetElement = document.getElementById(targetId);
//   if (!targetElement) return false;

//   const elementTop = targetElement.getBoundingClientRect().top + window.scrollY;
//   window.scrollTo({
//     top: Math.max(0, elementTop - headerOffset),
//     behavior: "smooth",
//   });
//   return true;
// }

// function reorderItems<T extends { id: string }>(
//   items: T[],
//   draggedId: string,
//   targetId: string
// ): T[] {
//   if (draggedId === targetId) return items;
//   const fromIndex = items.findIndex((item) => item.id === draggedId);
//   const toIndex = items.findIndex((item) => item.id === targetId);
//   if (fromIndex === -1 || toIndex === -1) return items;

//   const next = [...items];
//   const [moved] = next.splice(fromIndex, 1);
//   next.splice(toIndex, 0, moved);
//   return next;
// }

// export function Navbar({
//   initialItems = DEFAULT_NAV_ITEMS,
//   movable = false,
// }: {
//   initialItems?: NavItem[];
//   movable?: boolean;
// }) {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [navItems, setNavItems] = useState<NavItem[]>(initialItems);
//   const [draggedId, setDraggedId] = useState<string | null>(null);
//   const [dragOverId, setDragOverId] = useState<string | null>(null);
//   const [scrolled, setScrolled] = useState(false);

//   const headerRef = useRef<HTMLElement | null>(null);

//   const pathname = usePathname();
//   const router = useRouter();

//   // Track header scroll styling only (does not close mobile menu)
//   useEffect(() => {
//     const onScroll = () => {
//       setScrolled(window.scrollY > 8);
//     };

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close mobile drawer when clicking/tapping outside the navbar
//   useEffect(() => {
//     if (!mobileMenuOpen) return;

//     const handleOutsidePress = (e: MouseEvent | TouchEvent) => {
//       const target = e.target as Node | null;
//       if (headerRef.current && target && !headerRef.current.contains(target)) {
//         setMobileMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsidePress);
//     document.addEventListener("touchstart", handleOutsidePress, {
//       passive: true,
//     });

//     return () => {
//       document.removeEventListener("mousedown", handleOutsidePress);
//       document.removeEventListener("touchstart", handleOutsidePress);
//     };
//   }, [mobileMenuOpen]);

//   // Close mobile drawer on route change or Escape key
//   useEffect(() => {
//     setMobileMenuOpen(false);
//   }, [pathname]);

//   useEffect(() => {
//     if (!mobileMenuOpen) return;
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setMobileMenuOpen(false);
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [mobileMenuOpen]);

//   // Load saved drag order
//   useEffect(() => {
//     if (!movable) return;
//     try {
//       const savedOrder = localStorage.getItem(NAV_ORDER_KEY);
//       if (!savedOrder) return;
//       const parsedIds = JSON.parse(savedOrder) as string[];
//       if (!Array.isArray(parsedIds)) return;

//       const itemMap = new Map(initialItems.map((item) => [item.id, item]));
//       const ordered = parsedIds
//         .map((id) => itemMap.get(id))
//         .filter((item): item is NavItem => Boolean(item));
//       const remaining = initialItems.filter(
//         (item) => !parsedIds.includes(item.id)
//       );

//       if (ordered.length > 0) setNavItems([...ordered, ...remaining]);
//     } catch {
//       // Ignore storage errors
//     }
//   }, [initialItems, movable]);

//   // Restore hash scroll when returning to "/"
//   useEffect(() => {
//     if (pathname !== "/") return;
//     const savedHash = sessionStorage.getItem(PENDING_HASH_KEY);
//     if (!savedHash) return;

//     sessionStorage.removeItem(PENDING_HASH_KEY);
//     window.history.replaceState(null, "", savedHash);

//     let attempts = 0;
//     const tryScroll = () => {
//       attempts += 1;
//       if (!scrollToHashTarget(savedHash) && attempts < 20) {
//         requestAnimationFrame(tryScroll);
//       }
//     };

//     const timer = setTimeout(() => requestAnimationFrame(tryScroll), 80);
//     return () => clearTimeout(timer);
//   }, [pathname]);

//   const persistOrder = useCallback((updated: NavItem[]) => {
//     setNavItems(updated);
//     try {
//       localStorage.setItem(
//         NAV_ORDER_KEY,
//         JSON.stringify(updated.map((item) => item.id))
//       );
//     } catch {
//       // Ignore quota errors
//     }
//   }, []);

//   const handleHashNavigation = (
//     e: React.MouseEvent<HTMLAnchorElement>,
//     href: string,
//     fromMobileMenu: boolean
//   ) => {
//     if (!href.startsWith("#")) return;
//     e.preventDefault();

//     const targetId = href.slice(1);
//     const targetElement = document.getElementById(targetId);
//     setMobileMenuOpen(false);

//     if (pathname === "/" && targetElement) {
//       window.history.pushState(null, "", href);
//       const runScroll = () => scrollToHashTarget(href);
//       if (fromMobileMenu) {
//         requestAnimationFrame(() => setTimeout(runScroll, 180));
//       } else {
//         runScroll();
//       }
//       return;
//     }

//     sessionStorage.setItem(PENDING_HASH_KEY, href);
//     const navigate = () => router.push(`/${href}`);
//     if (fromMobileMenu) {
//       requestAnimationFrame(() => setTimeout(navigate, 160));
//     } else {
//       navigate();
//     }
//   };

//   const renderNavLink = (item: NavItem, fromMobileMenu: boolean) => {
//     const Icon = item.icon;
//     const isRoute = item.href.startsWith("/");
//     const isActive = isRoute && pathname === item.href;

//     const baseClasses = `relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 ${
//       fromMobileMenu ? "w-full justify-center py-2.5 text-[15px]" : ""
//     }`;

//     if (item.external) {
//       return (
//         <a
//           href={item.href}
//           target="_blank"
//           rel="noopener noreferrer"
//           onClick={() => setMobileMenuOpen(false)}
//           className={`${baseClasses} text-stone-600 hover:bg-stone-200/50 hover:text-[#13221F]`}
//         >
//           <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
//           <span>{item.label}</span>
//           <span className="sr-only"> (opens in new tab)</span>
//         </a>
//       );
//     }

//     return (
//       <Link
//         href={isRoute ? item.href : `/${item.href}`}
//         aria-current={isActive ? "page" : undefined}
//         onClick={(e) => handleHashNavigation(e, item.href, fromMobileMenu)}
//         className={`${baseClasses} ${
//           isActive
//             ? "bg-[#13221F]/[0.07] text-[#13221F]"
//             : "text-stone-600 hover:bg-stone-200/50 hover:text-[#13221F]"
//         }`}
//       >
//         <Icon
//           className={`h-4 w-4 shrink-0 ${
//             isActive ? "text-[#13221F]" : "opacity-70"
//           }`}
//           aria-hidden="true"
//         />
//         <span>{item.label}</span>
//       </Link>
//     );
//   };

//   return (
//     <header
//       ref={headerRef}
//       className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ${
//         scrolled
//           ? "border-stone-200 bg-[#F8F6F1]/95 shadow-[0_1px_8px_rgba(19,34,31,0.04)] backdrop-blur-md"
//           : "border-stone-200/60 bg-[#F8F6F1]/85 backdrop-blur-sm"
//       }`}
//     >
//       <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         <Link
//           href="/"
//           onClick={() => setMobileMenuOpen(false)}
//           className={`${headingFont.className} rounded-md text-lg font-medium tracking-[-0.03em] text-[#13221F] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 sm:text-xl`}
//         >
//           Bilal Baloch
//         </Link>

//         {/* Desktop Nav */}
//         <nav
//           aria-label="Primary navigation"
//           className="hidden items-center gap-1 md:flex"
//         >
//           {navItems.map((item) => {
//             const isDragging = draggedId === item.id;
//             const isDragTarget = dragOverId === item.id && draggedId !== item.id;

//             return (
//               <div
//                 key={item.id}
//                 draggable={movable}
//                 onDragStart={(e) => {
//                   if (!movable) return;
//                   setDraggedId(item.id);
//                   e.dataTransfer.effectAllowed = "move";
//                   e.dataTransfer.setData("text/plain", item.id);
//                 }}
//                 onDragOver={(e) => {
//                   if (!movable) return;
//                   e.preventDefault();
//                   e.dataTransfer.dropEffect = "move";
//                   if (dragOverId !== item.id) setDragOverId(item.id);
//                 }}
//                 onDrop={(e) => {
//                   if (!movable) return;
//                   e.preventDefault();
//                   const sourceId =
//                     draggedId ?? e.dataTransfer.getData("text/plain");
//                   if (sourceId && sourceId !== item.id) {
//                     persistOrder(reorderItems(navItems, sourceId, item.id));
//                   }
//                   setDraggedId(null);
//                   setDragOverId(null);
//                 }}
//                 onDragEnd={() => {
//                   setDraggedId(null);
//                   setDragOverId(null);
//                 }}
//                 className={`group flex items-center rounded-md transition-all ${
//                   movable ? "cursor-grab active:cursor-grabbing" : ""
//                 } ${isDragging ? "opacity-40" : "opacity-100"} ${
//                   isDragTarget ? "ring-1 ring-[#13221F]/30" : ""
//                 }`}
//               >
//                 {movable && (
//                   <GripVertical
//                     aria-hidden="true"
//                     className="-mr-1 h-3.5 w-3.5 text-stone-400 opacity-0 transition-opacity group-hover:opacity-80"
//                   />
//                 )}
//                 {renderNavLink(item, false)}
//               </div>
//             );
//           })}
//         </nav>

//         {/* Mobile Trigger */}
//         <button
//           type="button"
//           onClick={() => setMobileMenuOpen((prev) => !prev)}
//           aria-expanded={mobileMenuOpen}
//           aria-controls="mobile-nav-drawer"
//           aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//           className="inline-flex h-9 w-9 items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-[#13221F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 md:hidden"
//         >
//           {mobileMenuOpen ? (
//             <X className="h-5 w-5" aria-hidden="true" />
//           ) : (
//             <Menu className="h-5 w-5" aria-hidden="true" />
//           )}
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       <div
//         id="mobile-nav-drawer"
//         className={`grid overflow-hidden border-t bg-[#F8F6F1] transition-[grid-template-rows,opacity,border-color] duration-250 ease-out md:hidden ${
//           mobileMenuOpen
//             ? "grid-rows-[1fr] border-stone-200/80 opacity-100"
//             : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0"
//         }`}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <nav
//             aria-label="Mobile navigation"
//             className="flex flex-col items-center gap-1 px-4 py-4"
//           >
//             {navItems.map((item) => (
//               <div key={item.id} className="w-full max-w-xs">
//                 {renderNavLink(item, true)}
//               </div>
//             ))}
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Navbar;
"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BookMarked,
  ExternalLink,
  Film,
  FolderGit2,
  GripVertical,
  Menu,
  Music,
  Shield,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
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
  { id: "projects", label: "Projects", href: "/project", icon: FolderGit2 },
  { id: "blog", label: "Blog", href: "/blog", icon: BookMarked },
  { id: "movies", label: "Movies", href: "/movie", icon: Film },
  { id: "music", label: "Music", href: "/music", icon: Music },
  { id: "privacy", label: "Privacy", href: "/privacy", icon: Shield },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/hellobilalbaloch",
    icon: ExternalLink,
    external: true,
  },
];

const PENDING_HASH_KEY = "pendingScrollHash";
const NAV_ORDER_KEY = "bilalNavbarOrderV5";

function scrollToHashTarget(hash: string, headerOffset = 72) {
  const targetId = hash.startsWith("#") ? hash.slice(1) : hash;
  const targetElement = document.getElementById(targetId);
  if (!targetElement) return false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const elementTop = targetElement.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, elementTop - headerOffset),
    behavior: reducedMotion ? "auto" : "smooth",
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
  movable = false,
}: {
  initialItems?: NavItem[];
  movable?: boolean;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>(initialItems);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  // Track header scroll styling only (does not close mobile menu)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer when clicking/tapping outside the navbar
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutsidePress = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsidePress);
    document.addEventListener("touchstart", handleOutsidePress, {
      passive: true,
    });

    return () => {
      document.removeEventListener("mousedown", handleOutsidePress);
      document.removeEventListener("touchstart", handleOutsidePress);
    };
  }, [mobileMenuOpen]);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  // Load saved drag order (merges any newly added items cleanly)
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

      if (ordered.length > 0) setNavItems([...ordered, ...remaining]);
    } catch {
      // Ignore storage errors
    }
  }, [initialItems, movable]);

  // Restore hash scroll when returning to "/"
  useEffect(() => {
    if (pathname !== "/") return;
    const savedHash = sessionStorage.getItem(PENDING_HASH_KEY);
    if (!savedHash) return;

    sessionStorage.removeItem(PENDING_HASH_KEY);
    window.history.replaceState(null, "", savedHash);

    let attempts = 0;
    const tryScroll = () => {
      attempts += 1;
      if (!scrollToHashTarget(savedHash) && attempts < 20) {
        requestAnimationFrame(tryScroll);
      }
    };

    const timer = setTimeout(() => requestAnimationFrame(tryScroll), 80);
    return () => clearTimeout(timer);
  }, [pathname]);

  const persistOrder = useCallback((updated: NavItem[]) => {
    setNavItems(updated);
    try {
      localStorage.setItem(
        NAV_ORDER_KEY,
        JSON.stringify(updated.map((item) => item.id))
      );
    } catch {
      // Ignore quota errors
    }
  }, []);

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
      const runScroll = () => scrollToHashTarget(href);
      if (fromMobileMenu) {
        requestAnimationFrame(() => setTimeout(runScroll, 180));
      } else {
        runScroll();
      }
      return;
    }

    sessionStorage.setItem(PENDING_HASH_KEY, href);
    const navigate = () => router.push(`/${href}`);
    if (fromMobileMenu) {
      requestAnimationFrame(() => setTimeout(navigate, 160));
    } else {
      navigate();
    }
  };

  const renderNavLink = (item: NavItem, fromMobileMenu: boolean) => {
    const Icon = item.icon;
    const isRoute = item.href.startsWith("/");
    const isActive =
      isRoute &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`));

    const baseClasses = `relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 ${
      fromMobileMenu ? "w-full justify-center py-2.5 text-[15px]" : ""
    }`;

    if (item.external) {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          className={`${baseClasses} text-stone-600 hover:bg-stone-200/50 hover:text-[#13221F]`}
        >
          <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
          <span>{item.label}</span>
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      );
    }

    return (
      <Link
        href={isRoute ? item.href : `/${item.href}`}
        aria-current={isActive ? "page" : undefined}
        onClick={(e) => handleHashNavigation(e, item.href, fromMobileMenu)}
        className={`${baseClasses} ${
          isActive
            ? "bg-[#13221F]/[0.07] text-[#13221F]"
            : "text-stone-600 hover:bg-stone-200/50 hover:text-[#13221F]"
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 ${
            isActive ? "text-[#13221F]" : "opacity-70"
          }`}
          aria-hidden="true"
        />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "border-stone-200 bg-[#F8F6F1]/95 shadow-[0_1px_8px_rgba(19,34,31,0.04)] backdrop-blur-md"
          : "border-stone-200/60 bg-[#F8F6F1]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`${headingFont.className} whitespace-nowrap rounded-md text-lg font-medium tracking-[-0.03em] text-[#13221F] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 sm:text-xl`}
        >
          Bilal Baloch
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navItems.map((item) => {
            const isDragging = draggedId === item.id;
            const isDragTarget = dragOverId === item.id && draggedId !== item.id;

            return (
              <div
                key={item.id}
                draggable={movable}
                onDragStart={(e) => {
                  if (!movable) return;
                  setDraggedId(item.id);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", item.id);
                }}
                onDragOver={(e) => {
                  if (!movable) return;
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  if (dragOverId !== item.id) setDragOverId(item.id);
                }}
                onDrop={(e) => {
                  if (!movable) return;
                  e.preventDefault();
                  const sourceId =
                    draggedId ?? e.dataTransfer.getData("text/plain");
                  if (sourceId && sourceId !== item.id) {
                    persistOrder(reorderItems(navItems, sourceId, item.id));
                  }
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                onDragEnd={() => {
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                className={`group flex items-center rounded-md transition-all ${
                  movable ? "cursor-grab active:cursor-grabbing" : ""
                } ${isDragging ? "opacity-40" : "opacity-100"} ${
                  isDragTarget ? "ring-1 ring-[#13221F]/30" : ""
                }`}
              >
                {movable && (
                  <GripVertical
                    aria-hidden="true"
                    className="-mr-1 h-3.5 w-3.5 text-stone-400 opacity-0 transition-opacity group-hover:opacity-80"
                  />
                )}
                {renderNavLink(item, false)}
              </div>
            );
          })}
        </nav>

        {/* Mobile / Tablet Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-[#13221F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`grid overflow-hidden border-t bg-[#F8F6F1] transition-[grid-template-rows,opacity,border-color] duration-250 ease-out lg:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] border-stone-200/80 opacity-100"
            : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col items-center gap-1 px-4 py-4"
          >
            {navItems.map((item) => (
              <div key={item.id} className="w-full max-w-xs">
                {renderNavLink(item, true)}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;