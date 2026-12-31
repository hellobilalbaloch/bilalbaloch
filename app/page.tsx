"use client";

import { useEffect } from "react";
import NewYearIntro from "./components/NewYearIntro";
import { HeroSection } from "./components/hero";
import AboutSection from "./components/AboutSection";
import BooksSection from "./components/BookSection";
import ContactLinksSection from "./components/ContactLinksSection";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    // Clear any leftover scroll locks (e.g. from NewYearIntro or mobile menu)
    html.style.overflow = "";
    html.style.overflowY = "";
    html.style.height = "";
    body.style.overflow = "";
    body.style.overflowY = "";
    body.style.height = "";
    body.style.position = "";
    body.style.top = "";
    body.style.width = "";

    // Force scroll back to top on return from /blog
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    body.scrollTop = 0;

    const raf = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.style.scrollBehavior = prevBehavior;
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <NewYearIntro />
      <HeroSection />
      <AboutSection />
      <BooksSection />
      <ContactLinksSection />
      <Footer />
    </div>
  );
}
