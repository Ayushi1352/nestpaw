"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { GalleryData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: GalleryData;
  tone?: SectionTone;
};

export const PhotoMosaic = ({ data, tone = "main" }: Props) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} />
          {data.buttonUrl && (
            <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.2rem]">
          {data.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpenIdx(idx)}
              aria-label={`${data.openLabel}: ${item.title}`}
              data-reveal
              data-reveal-delay={(idx % 3) * 70}
              className={`group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[var(--color-bg-tint)] lg:rounded-[1.8rem] ${idx === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 1023px) 50vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 grid place-items-center bg-[var(--color-ink-92)]/0 transition-colors duration-300 group-hover:bg-[var(--color-ink-92)]/40">
                <span className="grid size-12 scale-75 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100 lg:size-[3.6rem]">
                  <Icon name="LuPlus" className="size-5 lg:size-[1.3rem]" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {openIdx !== null && (
        <Lightbox
          items={data.items}
          index={openIdx}
          onChange={setOpenIdx}
          labels={{ close: data.closeLabel, previous: data.previousLabel, next: data.nextLabel }}
        />
      )}
    </section>
  );
};
