"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type AnimatedCurrencyProps = {
  value: number;
  format: (value: number) => string;
  prefix?: string;
  durationMs?: number;
};

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

// Counts up to `value` when it mounts or `value` changes.
// Reuses the caller's `format` (e.g. the page's currency()) so output is identical at rest.
// Respects prefers-reduced-motion by snapping straight to the final value.
export function AnimatedCurrency({
  value,
  format,
  prefix = "",
  durationMs = 950,
}: AnimatedCurrencyProps) {
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(0);
  const fromRef = useRef(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduced) {
      return;
    }

    const from = fromRef.current;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1);
      const current = from + (value - from) * easeOutCubic(t);
      fromRef.current = current;
      setDisplay(current);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = value;
        setDisplay(value);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value, durationMs, reduced]);

  // When reduced motion is requested, skip the animation entirely and show the
  // final value (the effect above no-ops, so `display` is never advanced).
  const shown = reduced ? value : display;

  return (
    <span>
      {prefix}
      {format(shown)}
    </span>
  );
}
