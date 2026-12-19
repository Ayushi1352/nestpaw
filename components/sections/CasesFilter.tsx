"use client";

import type { CasesData } from "@/types/templates.types";
import { CaseCard } from "@/components/ui/CaseCard";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data: CasesData;
  tone?: "main" | "tint";
};

export const CasesFilter = ({ data, tone = "main" }: Props) => {
  const { filter, selectFilter, page, setPage, totalPages, visible } = usePagedFilter(
    data.items,
    (item, active) => item.category === active,
    6,
  );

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

        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((item, idx) => (
            <CaseCard key={item.id} item={item} detailsText={data.detailsText} index={idx} />
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />
      </div>
    </section>
  );
};
