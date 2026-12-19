"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { GalleryItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  items: GalleryItem[];
  index: number;
  onChange: (index: number | null) => void;
  labels: { close: string; previous: string; next: string };
};

const navButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] lg:size-[3.6rem]";

export const Lightbox = ({ items, index, onChange, labels }: Props) => {
  const item = items[index];
  const count = items.length;
  const step = (delta: number) => onChange((index + delta + count) % count);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, count, onChange]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={() => onChange(null)}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[var(--color-ink-deep-95)] p-4 backdrop-blur-sm lg:gap-[1.6rem] lg:p-[3rem]"
    >
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-label={labels.close}
        className={`${navButton} absolute right-4 top-4 lg:right-[2rem] lg:top-[2rem]`}
      >
        <Icon name="LuX" className="size-5" />
      </button>

      <div className="flex w-full items-center justify-center gap-4 lg:gap-[2rem]" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className={`${navButton} hidden sm:grid`}>
          <Icon name="LuChevronLeft" className="size-5" />
        </button>

        <figure className="w-full max-w-[80rem]">
          <div className="relative mx-auto aspect-[4/3] max-h-[72vh] w-full overflow-hidden rounded-[1.2rem] bg-[var(--color-ink)] lg:rounded-[1.6rem]" style={{ maxWidth: "calc(72vh * 4 / 3)" }}>
            <Image key={item.id} src={item.image} alt={item.imageAlt} fill sizes="90vw" quality={90} className="animate-[fade-up_0.4s_ease-out] object-contain" />
          </div>
          <figcaption className="mx-auto mt-4 flex max-w-[60rem] items-start justify-between gap-4 text-[var(--color-chalk)] lg:mt-[1.4rem]">
            <span>
              <span className="block font-display text-[1.4rem] leading-tight text-[var(--color-white)] lg:text-[2rem]">{item.title}</span>
              <span className="mt-1 block font-sans text-[0.9rem] text-[var(--color-chalk-75)] lg:text-[1.08rem]">{item.caption}</span>
            </span>
            <span className="shrink-0 font-sans text-[0.9rem] font-semibold text-[var(--color-accent)] lg:text-[1.05rem]">
              {index + 1} / {count}
            </span>
          </figcaption>
        </figure>

        <button type="button" onClick={() => step(1)} aria-label={labels.next} className={`${navButton} hidden sm:grid`}>
          <Icon name="LuChevronRight" className="size-5" />
        </button>
      </div>

      {/* Mobile controls */}
      <div className="flex gap-3 sm:hidden" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className={navButton}>
          <Icon name="LuChevronLeft" className="size-5" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label={labels.next} className={navButton}>
          <Icon name="LuChevronRight" className="size-5" />
        </button>
      </div>
    </div>
  );
};
