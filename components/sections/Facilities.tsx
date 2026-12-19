import Image from "next/image";
import type { FacilitiesData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FacilitiesData;
  tone?: SectionTone;
};

export const Facilities = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-[3rem] lg:gap-[1.8rem]">
          {data.items.map((item, idx) => (
            <article
              key={item.id}
              data-reveal
              data-reveal-delay={(idx % 2) * 80}
              className={`group flex flex-col overflow-hidden rounded-[1.5rem] lg:rounded-[2rem] ${
                tone === "tint" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-tint)]"
              }`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-border)] lg:aspect-[2/1]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 46vw"
                  className="object-cover object-[50%_60%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 lg:p-[2.6rem]">
                <p className="font-sans text-[0.92rem] font-semibold text-[var(--color-accent-deep)] lg:text-[1.1rem]">{item.zone}</p>
                <h3 className="mt-1.5 font-display text-[1.9rem] leading-[1.1] text-[var(--color-ink)] lg:mt-[0.5rem] lg:text-[2.8rem]">{item.title}</h3>
                <p className="mt-3 font-sans text-[1.02rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.28rem]">{item.text}</p>

                <ul className="mt-auto grid gap-3 pt-6 font-sans text-[0.98rem] font-medium text-[var(--color-ink)] lg:gap-[0.9rem] lg:pt-[2rem] lg:text-[1.2rem]">
                  {item.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-3 lg:gap-[0.9rem]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[1.8rem]">
                        <Icon name="LuCheck" className="size-3.5 lg:size-[1rem]" />
                      </span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
