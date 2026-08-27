"use client";

import { useEffect, useRef } from "react";

/**
 * Fires once when the element scrolls into view.
 *
 * The timeout is not decoration: if IntersectionObserver never reports — a
 * backgrounded tab, a prerender, a browser that throttles observers — the
 * callback still runs so the panel can never sit permanently empty. Anything
 * that animates on scroll must still resolve to a readable state on its own.
 */
export function useReveal<T extends HTMLElement>(
  onReveal: (animate: boolean) => void,
  { threshold = 0.3, fallbackMs = 4000 } = {}
) {
  const ref = useRef<T>(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fire = (animate: boolean) => {
      if (fired.current) return;
      fired.current = true;
      onReveal(animate && !reduced);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          fire(true);
        }
      },
      { threshold }
    );
    io.observe(el);

    const timer = setTimeout(() => fire(false), fallbackMs);

    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
