import Link from "next/link";
import type { ProcessData, SectionTone, WhyData } from "@/types/templates.types";
import { Why } from "@/components/sections/Why";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ProcessData;
  why?: WhyData;
  tone?: SectionTone;
  showButton?: boolean;
};

/** The visit steps; on the how it works page the reasons to choose Nestpaw follow under them */
export const Process = ({ data, why, tone = "tint", showButton = true }: Props) => {
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={container}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            {showButton && (
              <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
                {data.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            )}
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:gap-[1.4rem]">
            {data.steps.map((item, idx) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={idx * 70}
                className={`relative flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] p-6 lg:min-h-[19rem] lg:rounded-[2rem] lg:p-[2.2rem] ${
                  idx === data.steps.length - 1 ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-card)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-4 font-display text-[4.5rem] leading-none lg:-right-2 lg:-top-6 lg:text-[10rem] ${
                    idx === data.steps.length - 1 ? "text-[var(--color-chalk-14)]" : "text-[var(--color-bg-tint)]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`relative grid size-12 place-items-center rounded-full lg:size-[3.8rem] ${
                    idx === data.steps.length - 1 ? "bg-[var(--color-white)] text-[var(--color-brand)]" : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                  }`}
                >
                  <Icon name={item.icon} className="size-5 lg:size-[1.5rem]" />
                </span>
                <h3 className={`relative mt-auto pt-8 font-display text-[1.45rem] leading-tight lg:text-[1.9rem] ${idx === data.steps.length - 1 ? "" : "text-[var(--color-ink)]"}`}>
                  {item.title}
                </h3>
                <p className={`relative mt-2 font-sans text-[0.95rem] leading-[1.6] lg:text-[1.12rem] ${idx === data.steps.length - 1 ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"}`}>
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {why && <Why data={why} tone="main" />}
    </>
  );
};
