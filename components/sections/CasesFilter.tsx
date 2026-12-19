"use client";

import type { CasesData, SectionTone } from "@/types/templates.types";
import { CaseCard } from "@/components/ui/CaseCard";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: CasesData;
  tone?: SectionTone;
};

export const CasesFilter = ({ data, tone = "main" }: Props) => {
  const { filter, selectFilter, page, setPage, totalPages, visible } = usePagedFilter(
    data?.items ?? [],
    6,
    (item, active) => item.category === active,
  );
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label={data.label}
            title={data.title}
            titleHighlight={data.titleHighlight}
            text={data.text}
          />
          {data.filters && data.filterLabel && (
            <FilterPills options={data.filters} selected={filter} onSelect={selectFilter} label={data.filterLabel} />
          )}
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((item, idx) => (
            <CaseCard key={item.id} item={item} detailsText={data.detailsText} index={idx} />
          ))}
        </div>

        {data.pagination && <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />}
      </div>
    </section>
  );
};
