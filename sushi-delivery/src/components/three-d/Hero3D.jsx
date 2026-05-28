"use client";

import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const Spline = lazy(() => import("@splinetool/react-spline"));

const FALLBACK_PLACEHOLDER = "https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode";

/**
 * Hero3D — Spline 3D wrapper with a cinematic CSS-art fallback.
 *
 * - Defers Spline load until the component is in view (IntersectionObserver).
 * - Skips Spline entirely under reduced motion or on small screens — both render
 *   the CSS atmospheric scene instead (much lighter, no GPU spend).
 * - Accepts a `sceneUrl` prop; defaults to NEXT_PUBLIC_SPLINE_SCENE_URL.
 * - Always renders the CSS scene first; Spline fades in on `onLoad`.
 */
export function Hero3D({ sceneUrl, className }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [splineReady, setSplineReady] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const prefersReduced = useReducedMotion();

  const url = sceneUrl
    || process.env.NEXT_PUBLIC_SPLINE_SCENE_URL
    || FALLBACK_PLACEHOLDER;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsWide(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setInView(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, []);

  const showSpline = inView && isWide && !prefersReduced;

  return (
    <div
      ref={containerRef}
      className={"relative isolate overflow-hidden " + (className || "")}
      aria-hidden
    >
      {/* CSS-art atmospheric scene — base layer */}
      <CinematicFallback active={!showSpline || !splineReady} />

      {showSpline && (
        <div
          className="absolute inset-0 transition-opacity duration-[var(--dur-slow)] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ opacity: splineReady ? 1 : 0 }}
        >
          <Suspense fallback={null}>
            <Spline
              scene={url}
              onLoad={() => setSplineReady(true)}
              style={{ width: "100%", height: "100%" }}
            />
          </Suspense>
        </div>
      )}

      {/* Soft vignette over both layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 50%, transparent 40%, oklch(11% 0.012 250 / 0.85) 100%)",
        }}
      />
    </div>
  );
}

/**
 * CinematicFallback — pure-CSS atmospheric scene.
 * A neon red sun rising over scanlines + grain, with a subtle drifting fog.
 * Self-contained: no images, no JS animation.
 */
function CinematicFallback({ active }) {
  return (
    <div
      className="absolute inset-0 scanlines"
      style={{
        opacity: active ? 1 : 0,
        transition: "opacity var(--dur-slow) var(--ease-out)",
      }}
    >
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 110%, oklch(20% 0.04 280) 0%, oklch(11% 0.012 250) 60%, oklch(8% 0.010 250) 100%)",
        }}
      />

      {/* Sun */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "18%",
          width: "min(54vmin, 540px)",
          aspectRatio: "1 / 1",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 50% 50%, oklch(78% 0.26 25) 0%, oklch(64% 0.24 25) 38%, oklch(48% 0.22 28 / 0.25) 70%, transparent 78%)",
          filter: "saturate(1.1)",
          boxShadow:
            "0 0 120px 30px oklch(64% 0.24 25 / 0.55), 0 0 280px 60px oklch(64% 0.24 25 / 0.25)",
        }}
      />

      {/* Horizon glow */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "16%",
          height: "2px",
          background:
            "linear-gradient(to right, transparent 0%, oklch(72% 0.28 22 / 0.8) 50%, transparent 100%)",
          filter: "blur(0.6px)",
        }}
      />

      {/* Distant cityscape silhouette */}
      <svg
        viewBox="0 0 1200 240"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 w-full"
        style={{ bottom: 0, height: "18%" }}
        aria-hidden
      >
        <defs>
          <linearGradient id="cityFade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(8% 0.014 250)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="oklch(8% 0.014 250)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#cityFade)"
          d="M0,240 L0,170 L40,170 L48,150 L78,150 L82,135 L120,135 L130,120 L168,120 L172,140 L210,140 L214,118 L250,118 L256,142 L292,142 L296,128 L334,128 L340,108 L370,108 L376,128 L412,128 L420,150 L452,150 L460,118 L498,118 L504,140 L536,140 L544,114 L582,114 L592,138 L626,138 L634,118 L670,118 L676,140 L708,140 L716,124 L754,124 L760,148 L796,148 L804,126 L840,126 L848,150 L884,150 L894,128 L928,128 L934,156 L968,156 L976,134 L1010,134 L1020,160 L1056,160 L1064,138 L1098,138 L1108,162 L1142,162 L1150,140 L1200,140 L1200,240 Z"
        />
        {/* Faint window flicker — single set of points */}
        {[120, 250, 380, 510, 640, 770, 900, 1050].map((x, i) => (
          <rect
            key={i}
            x={x}
            y={150 + (i % 2) * 10}
            width="2"
            height="2"
            fill="oklch(64% 0.24 25)"
            opacity="0.85"
          />
        ))}
      </svg>

      {/* Light fog band */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "14%",
          height: "16%",
          background:
            "linear-gradient(to top, oklch(20% 0.02 250 / 0.35), transparent)",
          filter: "blur(8px)",
        }}
      />

      {/* Drifting fog motes */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(8px 6px at 20% 30%, oklch(96% 0.005 80 / 0.08) 0%, transparent 60%), " +
            "radial-gradient(10px 8px at 80% 60%, oklch(96% 0.005 80 / 0.06) 0%, transparent 60%), " +
            "radial-gradient(6px 5px at 60% 80%, oklch(96% 0.005 80 / 0.05) 0%, transparent 60%)",
        }}
      />
    </div>
  );
}

export default Hero3D;
