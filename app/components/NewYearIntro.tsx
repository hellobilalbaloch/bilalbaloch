"use client";

import { useEffect, useRef, useState } from "react";

interface NewYearIntroProps {
  onComplete?: () => void;
}

interface TrailPoint {
  x: number;
  y: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: TrailPoint[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  drag: number;
  gravity: number;
  twinkle: boolean;
  trail: TrailPoint[];
}

const PALETTE = ["#D4AF37", "#E9D8A6", "#F8F6F1", "#8FB09A", "#E6C77A"];
const ONE_MINUTE_MS = 60_000;

export default function NewYearIntro({ onComplete }: NewYearIntroProps) {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [wishVisible, setWishVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [soundOn, setSoundOn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const openedRef = useRef(false);
  const dismissedRef = useRef(false);
  const soundOnRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalsRef = useRef<ReturnType<typeof setInterval>[]>([]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const playSoftBurstChime = () => {
    if (!soundOnRef.current || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const baseFreq = 520 + Math.random() * 260;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, now + 0.35);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    } catch {
      // Ignore audio restrictions
    }
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    intervalsRef.current.forEach(clearInterval);
    intervalsRef.current = [];
  };

  const finishDismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    clearAllTimers();
    document.body.style.overflow = "";
    setDismissed(true);
    onCompleteRef.current?.();
  };

  const handleSkip = () => {
    if (dismissedRef.current) return;
    clearAllTimers();
    setFadingOut(true);
    const t = setTimeout(finishDismiss, 450);
    timersRef.current.push(t);
  };

  const launchRocket = (customX?: number, customTargetY?: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const startX = customX ?? w * (0.14 + Math.random() * 0.72);
    const targetY = customTargetY ?? h * (0.16 + Math.random() * 0.32);
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];

    rocketsRef.current.push({
      x: startX,
      y: h + 12,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(9.5 + Math.random() * 4.2),
      targetY,
      color,
      trail: [],
    });
  };

  const detonate = (x: number, y: number, color: string, scale = 1) => {
    playSoftBurstChime();

    // Inner bright core flash
    sparksRef.current.push({
      x,
      y,
      vx: 0,
      vy: 0,
      alpha: 0.55,
      decay: 0.065,
      color: "#F8F6F1",
      size: 26 * scale,
      drag: 1,
      gravity: 0,
      twinkle: false,
      trail: [],
    });

    // Primary willow / chrysanthemum shell
    const count = Math.floor(68 * scale);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = (2.1 + Math.random() * 5.6) * scale;
      const sparkColor = Math.random() > 0.25 ? color : "#F8F6F1";

      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.01,
        color: sparkColor,
        size: 1.2 + Math.random() * 1.5,
        drag: 0.968,
        gravity: 0.095,
        twinkle: Math.random() > 0.55,
        trail: [],
      });
    }

    // Secondary gold glitter ring
    const glitterCount = 24;
    for (let i = 0; i < glitterCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (1.1 + Math.random() * 2.8) * scale;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 0.9,
        decay: 0.018 + Math.random() * 0.012,
        color: "#E9D8A6",
        size: 0.9 + Math.random() * 0.9,
        drag: 0.95,
        gravity: 0.05,
        twinkle: true,
        trail: [],
      });
    }
  };

  const handleOpen = () => {
    if (openedRef.current || dismissedRef.current) return;
    openedRef.current = true;
    setDoorsOpen(true);

    // Natural opening volley
    const w = window.innerWidth;
    const h = window.innerHeight;
    launchRocket(w * 0.5, h * 0.24);
    timersRef.current.push(
      setTimeout(() => launchRocket(w * 0.26, h * 0.28), 200),
      setTimeout(() => launchRocket(w * 0.74, h * 0.25), 380),
      setTimeout(() => launchRocket(w * 0.42, h * 0.19), 620),
      setTimeout(() => launchRocket(w * 0.62, h * 0.22), 820)
    );

    const revealTimer = setTimeout(() => {
      if (!dismissedRef.current) setWishVisible(true);
    }, 520);
    timersRef.current.push(revealTimer);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    let rafId = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
      if (e.key === "Enter" && !openedRef.current) handleOpen();
    };
    window.addEventListener("keydown", onKeyDown);

    // Initial natural rockets
    const w = window.innerWidth;
    const h = window.innerHeight;
    launchRocket(w * 0.74, h * 0.34);
    timersRef.current.push(
      setTimeout(() => launchRocket(w * 0.28, h * 0.3), 450),
      setTimeout(() => launchRocket(w * 0.55, h * 0.22), 950)
    );

    // Continuous natural fireworks loop
    const launchLoop = setInterval(() => {
      if (!dismissedRef.current) {
        launchRocket();
        if (Math.random() > 0.5) {
          const t = setTimeout(() => launchRocket(), 340);
          timersRef.current.push(t);
        }
      }
    }, 1750);
    intervalsRef.current.push(launchLoop);

    // 1-minute countdown display
    const startedAt = Date.now();
    const countdown = setInterval(() => {
      const rem = Math.max(
        0,
        Math.ceil((ONE_MINUTE_MS - (Date.now() - startedAt)) / 1000)
      );
      setSecondsLeft(rem);
    }, 500);
    intervalsRef.current.push(countdown);

    // Auto-close after 1 minute
    const autoClose = setTimeout(() => {
      setFadingOut(true);
      const t = setTimeout(finishDismiss, 700);
      timersRef.current.push(t);
    }, ONE_MINUTE_MS);
    timersRef.current.push(autoClose);

    const render = () => {
      if (canvas && ctx) {
        const cw = window.innerWidth;
        const ch = window.innerHeight;

        ctx.clearRect(0, 0, cw, ch);
        ctx.globalCompositeOperation = "lighter";

        const rockets = rocketsRef.current;
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy *= 0.985;

          if (r.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(r.trail[0].x, r.trail[0].y);
            for (let t = 1; t < r.trail.length; t++) {
              ctx.lineTo(r.trail[t].x, r.trail[t].y);
            }
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }

          ctx.fillStyle = "#F8F6F1";
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -1.6) {
            detonate(r.x, r.y, r.color, 0.9 + Math.random() * 0.35);
            rockets.splice(i, 1);
          }
        }

        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 7) s.trail.shift();

          s.x += s.vx;
          s.y += s.vy;
          s.vx *= s.drag;
          s.vy = s.vy * s.drag + s.gravity;
          s.alpha -= s.decay;

          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          const flicker = s.twinkle ? 0.65 + Math.random() * 0.35 : 1;
          const a = Math.max(0, s.alpha * flicker);

          if (s.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(s.trail[0].x, s.trail[0].y);
            for (let t = 1; t < s.trail.length; t++) {
              ctx.lineTo(s.trail[t].x, s.trail[t].y);
            }
            ctx.strokeStyle = s.color;
            ctx.globalAlpha = a * 0.55;
            ctx.lineWidth = s.size * 0.85;
            ctx.stroke();
          }

          ctx.fillStyle = s.color;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearAllTimers();
      document.body.style.overflow = "";
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(rafId);
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-700 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Left Split Stone Leaf */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#F8F6F1] transition-transform duration-[1150ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          doorsOpen ? "-translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Right Split Stone Leaf */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#F8F6F1] transition-transform duration-[1150ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          doorsOpen ? "translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Center Seam Hairline */}
      <div
        className={`pointer-events-none fixed inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[#13221F]/12 transition-opacity duration-500 ${
          doorsOpen ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Deep Forest Sky Wash After Opening */}
      <div
        className={`pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_50%_40%,#1B302B_0%,#13221F_75%)] transition-opacity duration-700 ${
          doorsOpen ? "opacity-95" : "opacity-0"
        }`}
      />

      {/* Natural Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />

      {/* Subtle Top Controls: Timer + Sound Toggle */}
      <div className="fixed top-5 right-6 z-40 flex items-center gap-4 text-[10px] uppercase tracking-[0.26em]">
        <button
          type="button"
          onClick={() => setSoundOn((prev) => !prev)}
          className={`cursor-pointer border-b pb-0.5 transition ${
            doorsOpen
              ? "border-[#F8F6F1]/35 text-[#F8F6F1]/75 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              : "border-[#13221F]/25 text-[#13221F]/60 hover:text-[#13221F]"
          }`}
        >
          {soundOn ? "Chime On" : "Chime Off"}
        </button>
        <span className={doorsOpen ? "text-[#F8F6F1]/55" : "text-[#13221F]/45"}>
          {secondsLeft}s
        </span>
      </div>

      {/* Initial Gate Screen (Before Open) */}
      <div
        className={`relative z-30 flex h-full flex-col items-center justify-center px-6 text-center transition-all duration-500 ${
          doorsOpen
            ? "pointer-events-none scale-95 opacity-0"
            : "scale-100 opacity-100"
        }`}
      >
        <span className="text-[11px] uppercase tracking-[0.42em] text-[#486851]">
          MMXXVII
        </span>

        <h1 className="mt-4 font-serif text-5xl font-normal tracking-[-0.02em] text-[#13221F] sm:text-7xl">
          Happy New Year
        </h1>

        <div className="my-6 h-px w-16 bg-[#13221F]/25" />

        <p className="max-w-sm font-serif text-base italic leading-relaxed text-[#13221F]/75 sm:text-lg">
          May this year bring clarity, craft, and quiet momentum.
        </p>

        <div className="mt-10 flex items-center gap-7">
          <button
            type="button"
            onClick={handleOpen}
            className="cursor-pointer border-b border-[#13221F] pb-1 text-[11px] uppercase tracking-[0.3em] text-[#13221F] transition hover:border-[#486851] hover:text-[#486851]"
          >
            Open
          </button>
          <button
            type="button"
            onClick={handleSkip}
            className="cursor-pointer pb-1 text-[11px] uppercase tracking-[0.3em] text-[#13221F]/45 transition hover:text-[#13221F]"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Frameless Editorial Wish From Bilal Baloch (After Open) */}
      {doorsOpen && (
        <div
          className={`fixed inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ${
            wishVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="text-[11px] uppercase tracking-[0.42em] text-[#D4AF37]">
            MMXXVII · From Bilal Baloch
          </span>

          <h2 className="mt-4 font-serif text-5xl font-normal tracking-[-0.02em] text-[#F8F6F1] sm:text-7xl">
            Happy New Year
          </h2>

          <div className="my-6 h-px w-16 bg-[#F8F6F1]/30" />

          <p className="max-w-md font-serif text-base italic leading-relaxed text-[#F8F6F1]/85 sm:text-xl">
            Wishing you a year of thoughtful builds, sharp curiosity, and quiet
            momentum.
          </p>

          <p className="mt-6 font-serif text-lg tracking-wide text-[#E9D8A6]">
            — Bilal Baloch
          </p>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-10 cursor-pointer border-b border-[#F8F6F1] pb-1 text-[11px] uppercase tracking-[0.3em] text-[#F8F6F1] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            Enter Website
          </button>
        </div>
      )}
    </div>
  );
}