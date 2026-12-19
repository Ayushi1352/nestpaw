"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { radius } from "@/components/ui/classes";

type Props = {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
};

export const CompareSlider = ({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  beforeLabel,
  afterLabel,
  handleLabel,
}: Props) => {
  const [pos, setPos] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div
      ref={frameRef}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === "touch") updateFromClientX(e.clientX);
      }}
      className={`relative w-full select-none overflow-hidden bg-[var(--color-bg-tint)] touch-none ${
        "aspect-[4/3]"
      } ${radius}`}
    >
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        sizes="(max-width: 1023px) 100vw, 44vw"
        className="object-cover"
      />

      <div
        aria-hidden="true"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        className="absolute inset-0"
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 44vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[var(--color-ink-92)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white)] lg:left-[1.2rem] lg:top-[1.2rem] lg:px-[1rem] lg:py-[0.45rem] lg:text-[0.95rem]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white)] lg:right-[1.2rem] lg:top-[1.2rem] lg:px-[1rem] lg:py-[0.45rem] lg:text-[0.95rem]">
        {afterLabel}
      </span>

      <div
        style={{ left: `${pos}%` }}
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[var(--color-white)] shadow-[0_0_12px_rgba(0,0,0,0.35)]"
      >
        <div className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] shadow-lg lg:size-[3.2rem]">
          <Icon name="LuChevronLeft" className="size-3.5 -translate-x-1.5 lg:size-[1.1rem]" />
          <Icon name="LuChevronRight" className="absolute size-3.5 translate-x-1.5 lg:size-[1.1rem]" />
        </div>
      </div>

      <input
        type="range"
        min={8}
        max={92}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={handleLabel}
        className="sr-only"
      />
    </div>
  );
};
