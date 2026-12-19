import Link from "next/link";
import type { BeforeAfterData } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkSurfaceButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BeforeAfterData;
};

export const BeforeAfter = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-chalk)]`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[var(--color-brand)] opacity-25 blur-[120px]" />
      <div className={`${container} relative`}>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-[4rem]">
          <SectionHeading tone="dark" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <Link href={data.buttonUrl} className={`${darkSurfaceButtonClass} ${buttonSize} self-start lg:self-auto`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-[2.6rem] lg:grid-cols-[1.55fr_1fr] lg:gap-[2rem]">
          <div data-reveal className="min-w-0">
            <CompareSlider
              beforeImage={data.beforeImage}
              beforeAlt={data.beforeImageAlt}
              afterImage={data.afterImage}
              afterAlt={data.afterImageAlt}
              beforeLabel={data.beforeLabel}
              afterLabel={data.afterLabel}
              handleLabel={data.handleLabel}
            />
          </div>

          <div data-reveal data-reveal-delay={80} className="flex min-w-0 flex-col gap-4 lg:gap-[1.2rem]">
            <dl className="grid grid-cols-3 gap-3 lg:gap-[1rem]">
              {data.stats.map((stat) => (
                <div key={stat.id} className="rounded-[1.2rem] bg-[var(--color-ink-card)] p-4 lg:rounded-[1.4rem] lg:p-[1.4rem]">
                  <dt className="font-display text-[1.6rem] leading-none text-[var(--color-brand-light)] lg:text-[2.4rem]">{stat.value}</dt>
                  <dd className="mt-2 font-sans text-[0.76rem] leading-snug text-[var(--color-chalk-75)] lg:text-[0.95rem]">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-1 flex-col rounded-[1.5rem] border border-[var(--color-ink-line)] p-5 lg:rounded-[2rem] lg:p-[2rem]">
              <p className="font-display text-[1.3rem] text-[var(--color-white)] lg:text-[1.7rem]">{data.checklist.title}</p>
              <ul className="mt-4 flex flex-1 flex-col justify-between divide-y divide-[var(--color-ink-line)] lg:mt-[1.2rem]">
                {data.checklist.items.map((item, idx) => (
                  <li key={item} className="flex items-center gap-3 py-3 font-sans text-[0.96rem] text-[var(--color-chalk)] lg:gap-[1rem] lg:py-[0.95rem] lg:text-[1.15rem]">
                    <span className="font-sans text-[0.78rem] font-semibold text-[var(--color-accent)] lg:text-[0.95rem]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
