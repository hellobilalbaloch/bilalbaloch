// app/components/HomeScrollReset.tsx
"use client";

import { useEffect } from "react";

export function HomeScrollReset() {
  useEffect(() => {
    const unlock = () => {
      const html = document.documentElement;
      const body = document.body;

      html.style.overflow = "";
      html.style.overflowY = "";
      html.style.height = "";
      html.style.position = "";

      body.style.overflow = "";
      body.style.overflowY = "";
      body.style.height = "";
      body.style.position = "";
      body.style.top = "";
      body.style.width = "";
      body.removeAttribute("data-scroll-locked");
    };

    unlock();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    // Re-check briefly in case NewYearIntro locks overflow a tick later
    const t1 = window.setTimeout(unlock, 100);
    const t2 = window.setTimeout(unlock, 600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return null;
}
