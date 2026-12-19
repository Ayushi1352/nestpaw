import Link from "next/link";
import type { ServiceAreasData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: ServiceAreasData;
  tone?: "main" | "tint";
};

export const ServiceAreas = ({ data, tone = "main" }: Props) => (
  <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
    <div className={container}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <Link href={data.button.url} className={`${buttonClass} ${buttonSize} self-start lg:self-auto`}>
          {data.button.text}
          <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.4rem]">
        {data.zones.map((zone, idx) => (
          <article
            key={zone.id}
            data-reveal
            data-reveal-delay={idx * 70}
            className="relative overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] p-6 lg:rounded-[2rem] lg:p-[2.2rem]"
          >
            <div aria-hidden="true" className="absolute -right-10 -top-10 size-36 rounded-full border-[18px] border-[var(--color-brand-soft)] lg:size-[11rem]" />
            <Icon name="LuMapPin" className="relative size-6 text-[var(--color-brand)] lg:size-[1.8rem]" />
            <h3 className="relative mt-4 font-display text-[1.7rem] leading-tight text-[var(--color-ink)] lg:mt-[1.2rem] lg:text-[2.2rem]">{zone.zoneName}</h3>
            <p className="relative mt-1 font-display text-[1.05rem] text-[var(--color-accent-deep)] lg:text-[1.3rem]">{zone.responseTime}</p>
            <ul className="relative mt-5 flex flex-wrap gap-2 lg:mt-[1.6rem]">
              {zone.neighborhoods.map((place) => (
                <li key={place} className="rounded-full bg-[var(--color-bg-card)] px-3 py-1 font-sans text-[0.84rem] text-[var(--color-text)] lg:px-[0.95rem] lg:py-[0.35rem] lg:text-[1rem]">
                  {place}
                </li>
              ))}
            </ul>
            <p className="relative mt-6 flex items-center gap-2 font-sans text-[0.86rem] font-semibold text-[var(--color-ok)] lg:mt-[1.8rem] lg:text-[1.04rem]">
              <Icon name="LuTruck" className="size-4 shrink-0 lg:size-[1.15rem]" />
              {zone.mobileVetAvailable ? "Mobile vet & pet shuttle" : "Priority clinic intake"}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-6 font-sans text-[0.9rem] text-[var(--color-text-muted)] lg:mt-[2rem] lg:text-[1.08rem]">{data.shuttleNote}</p>
    </div>
  </section>
);
