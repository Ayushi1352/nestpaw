import Image from "next/image";
import type { SectionTone, WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: WhyData;
  tone?: SectionTone;
};

export const Why = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[6rem]`}>
        <div data-reveal className="relative">
          <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:rounded-[2rem]`}>
            <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-5 -right-3 -z-0 hidden size-28 lg:block rounded-full bg-[var(--color-accent-soft)] lg:-bottom-[2rem] lg:-right-[2rem] lg:size-[10rem]" />
        </div>

        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-[3rem] lg:gap-x-[3rem] lg:gap-y-[2.4rem]">
            {data.items.map((item, idx) => (
              <li key={item.id} data-reveal data-reveal-delay={idx * 60} className="border-t border-[var(--color-border-strong)] pt-5 lg:pt-[1.6rem]">
                <Icon name={item.icon} className="size-6 text-[var(--color-brand)] lg:size-[1.8rem]" />
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight text-[var(--color-ink)] lg:mt-[1rem] lg:text-[1.7rem]">{item.title}</h3>
                <p className="mt-1.5 font-sans text-[0.95rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.12rem]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
