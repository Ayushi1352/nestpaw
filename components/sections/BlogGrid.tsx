"use client";

import type { BlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data: BlogsData;
  tone?: "main" | "tint";
};

export const BlogGrid = ({ data, tone = "main" }: Props) => {
  const { page, setPage, totalPages, visible } = usePagedFilter(
    data.items,
    (item, active) => item.category === active,
    6,
  );

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem] lg:gap-y-[3.4rem]">
          {visible.map((item, idx) => (
            <BlogCard key={item.id} item={item} readMoreText={data.readMoreText} index={idx} />
          ))}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} labels={data.pagination} />
      </div>
    </section>
  );
};
