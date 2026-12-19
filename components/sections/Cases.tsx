import Image from "next/image";
import Link from "next/link";
import type { CasesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: CasesData;
  tone?: "main" | "tint";
  limit?: number;
};

export const Cases = ({ data, tone = "tint", limit = 3 }: Props) => {
  const items = data.items.slice(0, limit);
  if (!items.length) return null;

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <Link href={data.viewAllUrl} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
            {data.viewAllText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
        </div>

        {/* Bento: one tall story, two stacked */}
        <div className="mt-10 grid gap-4 lg:mt-[2.6rem] lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2 lg:gap-[1.4rem]">
          {items.map((item, idx) => {
            const lead = idx === 0;
            return (
              <Link
                key={item.id}
                href={item.url}
                data-reveal
                data-reveal-delay={idx * 80}
                className={`group relative block overflow-hidden rounded-[1.5rem] bg-[var(--color-ink)] lg:rounded-[2rem] ${
                  lead ? "aspect-[4/4.4] sm:aspect-[16/12] lg:row-span-2 lg:aspect-auto" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={lead ? "(max-width: 1023px) 100vw, 52vw" : "(max-width: 1023px) 100vw, 42vw"}
                  className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,var(--color-ink-deep-95)_100%)]" />


                <div className="absolute inset-x-0 bottom-0 p-5 text-[var(--color-white)] lg:p-[2rem]">
                  <p className="font-sans text-[0.84rem] text-[var(--color-chalk-75)] lg:text-[1rem]">
                    <span className="font-display text-[1.05rem] text-[var(--color-brand-light)] lg:text-[1.3rem]">{item.patientName}</span>
                    <span className="mx-2 opacity-50">/</span>
                    {item.speciesBreed}
                  </p>
                  <h3 className={`mt-2 max-w-[34rem] font-display leading-[1.12] ${lead ? "text-[1.7rem] lg:text-[2.7rem]" : "text-[1.4rem] lg:text-[1.8rem]"}`}>
                    {item.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 font-sans text-[0.9rem] font-semibold lg:mt-[1.2rem] lg:text-[1.08rem]">
                    {data.detailsText}
                    <Icon name="LuArrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
