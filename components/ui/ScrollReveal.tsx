"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/components/ui/motion";

/**
 * Gently reveals [data-reveal] elements below the viewport fold on first intersection.
 * Uses WAAPI paused animations so SSR HTML stays unstyled and accessible without JS.
 */
export const ScrollReveal = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const reveals = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          reveals.get(entry.target)?.play();
        }
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.1 },
    );

    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );

    for (const el of targets) {
      const reveal = el.animate(
        [
          { opacity: 0, translate: "0 1.4rem" },
          { opacity: 1, translate: "0 0" },
        ],
        {
          duration: 750,
          delay: Number(el.dataset.revealDelay ?? 0),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
      reveal.pause();
      reveals.set(el, reveal);
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const reveal of reveals.values()) {
        if (reveal.playState !== "finished") reveal.cancel();
      }
    };
  }, [pathname]);

  return null;
};
