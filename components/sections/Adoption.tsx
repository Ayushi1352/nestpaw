"use client";

import Image from "next/image";
import Link from "next/link";
import type { AdoptionData, SectionTone } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: AdoptionData;
  tone?: SectionTone;
};

export const Adoption = ({ data, tone = "main" }: Props) => {
  const { filter, selectFilter, page, setPage, totalPages, visible } = usePagedFilter(
    data?.items ?? [],
    6,
    (item, active) => item.species === active,
  );
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          {data.filters && data.filterLabel && <FilterPills options={data.filters} selected={filter} onSelect={selectFilter} label={data.filterLabel} />}
          {data.buttonUrl && (
            <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((pet, idx) => (
            <article key={pet.id} data-reveal data-reveal-delay={(idx % 3) * 70} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:rounded-[2rem]">
                <Image
                  src={pet.image}
                  alt={pet.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 31vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 flex-col px-1 pt-4 lg:pt-[1.4rem]">
                <h3 className="font-display text-[1.8rem] leading-none text-[var(--color-ink)] lg:text-[2.4rem]">{pet.name}</h3>
                <p className="mt-2 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:text-[1.06rem]">
                  {pet.breed} · {pet.age} · {pet.weight}
                </p>
                <p className="mt-2 line-clamp-2 font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.1rem]">{pet.bio}</p>
                <Link
                  href={data.linkUrl}
                  className="mt-4 inline-flex items-center gap-2 self-start font-sans text-[0.95rem] font-semibold text-[var(--color-brand)] transition-colors hover:text-[var(--color-ink)] lg:mt-[1.2rem] lg:text-[1.1rem]"
                >
                  {data.linkText}
                  <Icon name="LuArrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {data.pagination && <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />}
      </div>
    </section>
  );
};
