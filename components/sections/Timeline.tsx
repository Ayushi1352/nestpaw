import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: TimelineData;
  tone?: "main" | "tint";
};

export const Timeline = ({ data, tone = "main" }: Props) => (
  <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
    <div className={container}>
      <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

      <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:gap-[2rem]">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[0.55rem] hidden border-t border-dashed border-[var(--color-border-strong)] lg:block" />
        {data.items.map((item, idx) => (
          <li key={item.id} data-reveal data-reveal-delay={idx * 60} className="relative">
            <span className="relative block size-[1.1rem] rounded-full border-[3px] border-[var(--color-bg-main)] bg-[var(--color-accent)] ring-1 ring-[var(--color-accent)]" />
            <p className="mt-4 font-display text-[3rem] leading-none text-[var(--color-brand)] lg:mt-[1.4rem] lg:text-[4.2rem]">{item.year}</p>
            <h3 className="mt-3 font-display text-[1.35rem] text-[var(--color-ink)] lg:text-[1.7rem]">{item.title}</h3>
            <p className="mt-1.5 font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.1rem]">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
