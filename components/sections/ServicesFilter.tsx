"use client";

import type { ServicesData } from "@/types/templates.types";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data: ServicesData;
  tone?: "main" | "tint";
};

export const ServicesFilter = ({ data, tone = "main" }: Props) => {
  const { page, setPage, totalPages, visible } = usePagedFilter(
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
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((item, idx) => (
            <ServiceCard key={item.id} item={item} detailsText={data.detailsText} index={idx} />
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />
      </div>
    </section>
  );
};
