"use client";

import Image from "next/image";
import Link from "next/link";
import type { AdoptionData, ProcessData, SectionTone } from "@/types/templates.types";
import { Process } from "@/components/sections/Process";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, headButton, headRow, headStack, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: AdoptionData;
  process?: ProcessData;
  tone?: SectionTone;
};

/** Card, icon, title and text colors, plus the desktop corner, of each card in turn */
const cards = [
  { place: "lg:col-start-1 lg:row-start-1", card: "bg-[var(--color-brand-soft)]", icon: "bg-[var(--color-white)] text-[var(--color-brand)]", title: "text-[var(--color-ink)]", text: "text-[var(--color-text-soft)]" },
  { place: "lg:col-start-3 lg:row-start-1", card: "bg-[var(--color-ink)]", icon: "bg-[var(--color-chalk-14)] text-[var(--color-accent)]", title: "text-[var(--color-white)]", text: "text-[var(--color-chalk-75)]" },
  { place: "lg:col-start-1 lg:row-start-2", card: "bg-[var(--color-brand)]", icon: "bg-[var(--color-white)] text-[var(--color-brand)]", title: "text-[var(--color-white)]", text: "text-[var(--color-chalk-75)]" },
  { place: "lg:col-start-3 lg:row-start-2", card: "bg-[var(--color-accent-soft)]", icon: "bg-[var(--color-white)] text-[var(--color-accent)]", title: "text-[var(--color-ink)]", text: "text-[var(--color-text-soft)]" },
];

/** The pets, with filter and pages on the adoption page; there, the visit steps and what every adoption includes follow under them */
export const Adoption = ({ data, process, tone = "main" }: Props) => {
  const { filter, selectFilter, page, setPage, totalPages, visible } = usePagedFilter(
    data?.items ?? [],
    6,
    (item, active) => item.species === active,
  );
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={`${container} ${headStack}`}>
          <div className={data.buttonUrl ? headRow : "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            {data.filters && data.filterLabel && <FilterPills options={data.filters} selected={filter} onSelect={selectFilter} label={data.filterLabel} />}
            {data.buttonUrl && (
              <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} ${headButton}`}>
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

      {process && <Process data={process} tone="tint" />}

      {data.includes && (
        <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
          <div className={`${container} ${headStack}`}>
            <div className={headRow}>
              <SectionHeading label={data.includes.label} title={data.includes.title} titleHighlight={data.includes.titleHighlight} text={data.includes.text} />
              <Link href={data.includes.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} ${headButton}`}>
                {data.includes.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>

            {/* Bento: photo in the middle, a card in each corner */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-[1fr_1.5fr_1fr] lg:grid-rows-2 lg:gap-[1.4rem]">
              <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:rounded-[2rem]">
                <Image src={data.includes.image} alt={data.includes.imageAlt} fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" />
              </div>

              {data.includes.items.map((item, idx) => {
                const style = cards[idx % cards.length];
                return (
                  <div
                    key={item.id}
                    data-reveal
                    data-reveal-delay={idx * 70}
                    className={`flex min-h-[14rem] flex-col rounded-[1.5rem] p-6 lg:min-h-[20rem] lg:rounded-[2rem] lg:p-[2.2rem] ${style.card} ${style.place}`}
                  >
                    <span className={`grid size-12 place-items-center rounded-full lg:size-[3.8rem] ${style.icon}`}>
                      <Icon name={item.icon} className="size-5 lg:size-[1.5rem]" />
                    </span>
                    <h3 className={`mt-auto pt-8 font-display text-[1.7rem] leading-[1.05] lg:text-[2.3rem] ${style.title}`}>{item.title}</h3>
                    <p className={`mt-2 font-sans text-[0.95rem] leading-[1.6] lg:mt-[0.7rem] lg:text-[1.12rem] ${style.text}`}>{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
