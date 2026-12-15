"use client";

import React, { useEffect, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { X } from "lucide-react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
});

const RELOAD_PENDING_KEY = "bilalReloadOnlyWelcomeV1";
const INITIAL_FIRST_LOAD_KEY = "bilalWelcomeInitialDoneV1";

export function WelcomeLayer({
  durationMs = 4500,
  showOnFirstLoad = false,
}: {
  durationMs?: number;
  showOnFirstLoad?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const markBeforeUnload = () => {
      try {
        sessionStorage.setItem(RELOAD_PENDING_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    };

    window.addEventListener("pagehide", markBeforeUnload);
    window.addEventListener("beforeunload", markBeforeUnload);

    let shouldOpen = false;
    try {
      const wasReloaded = sessionStorage.getItem(RELOAD_PENDING_KEY) === "1";
      if (wasReloaded) {
        sessionStorage.removeItem(RELOAD_PENDING_KEY);
        shouldOpen = true;
      } else if (showOnFirstLoad) {
        const seenInitial = sessionStorage.getItem(INITIAL_FIRST_LOAD_KEY);
        if (!seenInitial) {
          sessionStorage.setItem(INITIAL_FIRST_LOAD_KEY, "1");
          shouldOpen = true;
        }
      }
    } catch {
      shouldOpen = false;
    }

    let showTimer: number | undefined;
    let exitTimer: number | undefined;
    let closeTimer: number | undefined;

    if (shouldOpen) {
      showTimer = window.setTimeout(() => setOpen(true), 60);
      exitTimer = window.setTimeout(
        () => setExiting(true),
        Math.max(500, durationMs - 400)
      );
      closeTimer = window.setTimeout(() => {
        setOpen(false);
        setExiting(false);
      }, durationMs);
    }

    return () => {
      window.removeEventListener("pagehide", markBeforeUnload);
      window.removeEventListener("beforeunload", markBeforeUnload);
      if (showTimer) window.clearTimeout(showTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [durationMs, showOnFirstLoad]);

  const dismiss = () => {
    setExiting(true);
    window.setTimeout(() => {
      setOpen(false);
      setExiting(false);
    }, 350);
  };

  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#13221F]/20 px-4 backdrop-blur-[3px] transition-opacity duration-300 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`relative w-full max-w-sm rounded-2xl border border-stone-200/90 bg-[#F8F6F1] p-6 text-center text-[#13221F] shadow-xl transition-all duration-500 ease-out sm:p-7 ${
          exiting
            ? "translate-y-3 scale-[0.98] opacity-0"
            : "translate-y-0 scale-100 opacity-100"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.14em] text-stone-500 uppercase">
            Bilal Baloch
          </span>

          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-stone-600 transition hover:border-stone-400 hover:text-[#13221F]"
          >
            <span>Skip</span>
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        {/* Animated Botanical Flower */}
        <div className="mx-auto mt-6 mb-5 flex h-20 w-20 items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="h-20 w-20 overflow-visible"
            style={{ animation: "flowerSpin 18s linear infinite" }}
            aria-hidden="true"
          >
            {[0, 60, 120, 180, 240, 300].map((angle, index) => (
              <g
                key={angle}
                transform={`translate(50, 50) rotate(${angle})`}
              >
                <ellipse
                  cx="0"
                  cy="-22"
                  rx="11"
                  ry="20"
                  fill={index % 2 === 0 ? "#486851" : "#13221F"}
                  fillOpacity={index % 2 === 0 ? "0.22" : "0.14"}
                  stroke="#13221F"
                  strokeWidth="1.2"
                  style={{
                    animation: `petalBloom 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${
                      index * 80
                    }ms both`,
                  }}
                />
              </g>
            ))}
            <circle
              cx="50"
              cy="50"
              r="7.5"
              fill="#13221F"
              style={{
                animation: "centerPop 0.7s ease-out 0.35s both",
              }}
            />
          </svg>
        </div>

        <h2
          className={`${font.className} text-2xl font-semibold tracking-[-0.025em] text-[#13221F]`}
          style={{ animation: "textFadeUp 0.7s ease-out 0.2s both" }}
        >
          Welcome
        </h2>

        <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-stone-200">
          <div
            className="h-full bg-[#13221F]"
            style={{
              animation: `layerProgress ${durationMs}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes petalBloom {
          from {
            opacity: 0;
            transform: scale(0.35);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes centerPop {
          from {
            opacity: 0;
            transform: scale(0.2);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes flowerSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes textFadeUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes layerProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default WelcomeLayer;