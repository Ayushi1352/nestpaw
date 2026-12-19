"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryData } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

const SHAPES = ["aspect-[4/3]"];

type Props = {
  data: GalleryData;
  tone?: "main" | "tint";
};

export const Gallery = ({ data, tone = "main" }: Props) => {
  const { filter, selectFilter, page, setPage, totalPages, visible, filtered } = usePagedFilter(
    data.items,
    (item, active) => item.category === active,
    6,
  );

  const [activeId, setActiveId] = useState<string | null>(null);
  // The lightbox steps through the selected filter only, across all of its pages
  const activeIdx = filtered.findIndex((item) => item.id === activeId);

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label={data.label}
            title={data.title}
            titleHighlight={data.titleHighlight}
            text={data.text}
          />
          <FilterPills
            options={data.filters}
            selected={filter}
            onSelect={selectFilter}
            label={data.filterLabel}
            allLabel={data.allLabel}
          />
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:mt-[2.6rem] lg:columns-3 lg:gap-[1.4rem]">
          {visible.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-label={`${data.openLabel}: ${item.title}`}
              data-reveal
              data-reveal-delay={(idx % 3) * 60}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] text-left lg:mb-[1.4rem] lg:rounded-[2rem]"
            >
              <div className={`relative w-full ${SHAPES[idx % SHAPES.length]}`}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 31vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(180deg,transparent_45%,var(--color-ink-92)_100%)] p-5 transition-opacity duration-500 lg:p-[1.8rem] lg:opacity-0 lg:group-hover:opacity-100">
                <h3 className="font-display text-[1.35rem] leading-tight text-[var(--color-white)] lg:text-[1.8rem]">{item.title}</h3>
                <p className="mt-1 font-sans text-[0.88rem] text-[var(--color-chalk-75)] lg:text-[1.04rem]">{item.caption}</p>
              </div>
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-[var(--color-glass)] text-[var(--color-ink)] lg:right-[1.3rem] lg:top-[1.3rem] lg:size-[3rem]">
                <Icon name="LuPlus" className="size-4 lg:size-[1.2rem]" />
              </span>
            </button>
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />
      </div>

      {activeIdx >= 0 && (
        <Lightbox
          items={filtered}
          index={activeIdx}
          onChange={(i) => setActiveId(i === null ? null : filtered[i].id)}
          labels={{ close: data.closeLabel, previous: data.previousLabel, next: data.nextLabel }}
        />
      )}
    </section>
  );
};
