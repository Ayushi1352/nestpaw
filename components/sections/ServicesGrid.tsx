"use client";

import type { SectionTone, ServicesData } from "@/types/templates.types";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: ServicesData;
  tone?: SectionTone;
};

export const ServicesGrid = ({ data, tone = "main" }: Props) => {
  const { page, setPage, totalPages, visible } = usePagedFilter(data?.items ?? [], 6);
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
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((item, idx) => (
            <ServiceCard key={item.id} item={item} detailsText={data.detailsText} index={idx} />
          ))}
        </div>

        {data.pagination && <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />}
      </div>
    </section>
  );
};
