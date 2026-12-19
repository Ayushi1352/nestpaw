"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/components/ui/motion";
import { accentButtonClass, buttonArrow, buttonSize, container, outlineButtonClass, leadText } from "@/components/ui/classes";

type Props = {
  data?: HeroData;
};

export const HeroSection = ({ data }: Props) => {
  const [active, setActive] = useState(0);
  const count = data?.slides.length ?? 0;

  useEffect(() => {
    if (count < 2 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), 6500);
    return () => window.clearInterval(timer);
  }, [count, active]);

  const slide = data?.slides[active];
  if (!data || !slide) return null;

  return (
    <section className="relative isolate flex min-h-[36rem] flex-col justify-center overflow-hidden bg-[var(--color-ink-deep)] text-[var(--color-white)] lg:min-h-[46rem]">
      {data.slides.map((s, idx) => (
        <Image
          key={s.id}
          src={s.primaryImage}
          alt={idx === active ? s.primaryImageAlt : ""}
          fill
          priority={idx === 0}
          sizes="100vw"
          className={`-z-10 object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
            idx === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
          }`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-deep-95)_0%,var(--color-ink-deep-55)_50%,var(--color-ink-deep-15)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(0deg,var(--color-ink-deep)_0%,var(--color-ink-deep-60)_35%,transparent_100%)]" />

      <div className={`${container} grid w-full gap-10 pb-16 pt-12 lg:grid-cols-[1fr_auto] lg:items-center lg:pb-[3rem] lg:pt-[3rem]`}>
        <div key={slide.id} className="max-w-[46rem] animate-[fade-up_0.9s_ease-out]">
          <p className="inline-flex items-center gap-3 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)] before:h-px before:w-8 before:bg-current lg:text-[0.95rem]">
            {slide.label}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.9rem,10vw,4.4rem)] leading-[1.02] lg:mt-[1.6rem] lg:text-[7rem]">
            {slide.title} <em className="hl">{slide.titleHighlight}</em>
          </h1>
          <p className={`mt-5 max-w-[32rem] text-[var(--color-chalk-75)] lg:mt-[1.6rem] ${leadText}`}>{slide.text}</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-[2.4rem] lg:gap-[1rem]">
            <Link href={data.primaryButton.url} className={`${accentButtonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
              {data.secondaryButton.text}
            </Link>
          </div>
        </div>

        {/* Slide index */}
        <div className="flex gap-3 lg:flex-col lg:gap-[1.1rem] lg:rounded-[1.6rem] lg:bg-[var(--color-ink-92)] lg:p-[1.4rem] lg:pr-[2rem] lg:shadow-[0_30px_60px_-25px_var(--color-black-60)] lg:backdrop-blur-md">
          {data.slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`${data.showLabel} ${idx + 1}`}
              aria-current={idx === active}
              className={`group flex items-center gap-3 text-left transition-opacity lg:gap-[1rem] ${idx === active ? "opacity-100" : "opacity-75 hover:opacity-100"}`}
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--color-accent)] lg:size-[4rem]">
                <Image src={s.secondaryImage} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="hidden lg:block">
                <span className={`block font-display text-[1.55rem] leading-none ${idx === active ? "italic text-[var(--color-accent)]" : "text-[var(--color-white)]"}`}>{s.label}</span>
                <span className="mt-1 block font-sans text-[0.92rem] text-[var(--color-chalk-75)]">{s.detail}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
