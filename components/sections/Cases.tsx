import Image from "next/image";
import Link from "next/link";
import type { CasesData, SectionTone, StatsData } from "@/types/templates.types";
import { Stats } from "@/components/sections/Stats";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkSurfaceButtonClass, headButton, headRow, headStack, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CasesData;
  stats?: StatsData;
  tone?: SectionTone;
};

/** The results on the home page: the before and after slider, three case studies, then the numbers band */
export const Cases = ({ data, stats, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <>
      {data.beforeAfter && (
        <section className={`${sectionSpace} relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-chalk)]`}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[var(--color-brand)] opacity-25 blur-[120px]" />
          <div className={`${container} ${headStack} relative`}>
            <div className="max-lg:contents lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-[4rem]">
              <SectionHeading tone="dark" label={data.beforeAfter.label} title={data.beforeAfter.title} titleHighlight={data.beforeAfter.titleHighlight} text={data.beforeAfter.text} />
              <Link href={data.beforeAfter.buttonUrl} className={`${darkSurfaceButtonClass} ${buttonSize} ${headButton}`}>
                {data.beforeAfter.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:mt-[2.6rem] lg:grid-cols-[1.55fr_1fr] lg:gap-[2rem]">
              <div data-reveal className="min-w-0">
                <CompareSlider
                  beforeImage={data.beforeAfter.beforeImage}
                  beforeAlt={data.beforeAfter.beforeImageAlt}
                  afterImage={data.beforeAfter.afterImage}
                  afterAlt={data.beforeAfter.afterImageAlt}
                  beforeLabel={data.beforeAfter.beforeLabel}
                  afterLabel={data.beforeAfter.afterLabel}
                  handleLabel={data.beforeAfter.handleLabel}
                />
              </div>

              <div data-reveal data-reveal-delay={80} className="flex min-w-0 flex-col gap-4 lg:gap-[1.2rem]">
                <dl className="grid grid-cols-3 gap-3 lg:gap-[1rem]">
                  {data.beforeAfter.stats.map((stat) => (
                    <div key={stat.id} className="rounded-[1.2rem] bg-[var(--color-ink-card)] p-4 lg:rounded-[1.4rem] lg:p-[1.4rem]">
                      <dt className="font-display text-[1.6rem] leading-none text-[var(--color-brand-light)] lg:text-[2.4rem]">{stat.value}</dt>
                      <dd className="mt-2 font-sans text-[0.76rem] leading-snug text-[var(--color-chalk-75)] lg:text-[0.95rem]">{stat.label}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-1 flex-col rounded-[1.5rem] border border-[var(--color-ink-line)] p-5 lg:rounded-[2rem] lg:p-[2rem]">
                  <p className="font-display text-[1.3rem] text-[var(--color-white)] lg:text-[1.7rem]">{data.beforeAfter.checklist.title}</p>
                  <ul className="mt-4 flex flex-1 flex-col justify-between divide-y divide-[var(--color-ink-line)] lg:mt-[1.2rem]">
                    {data.beforeAfter.checklist.items.map((item, idx) => (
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
      )}

      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={`${container} ${headStack}`}>
          <div className={headRow}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            {data.buttonUrl && (
              <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} ${headButton}`}>
                {data.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            )}
          </div>

          {/* Bento: one tall story, two stacked */}
          <div className="mt-10 grid gap-4 lg:mt-[2.6rem] lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2 lg:gap-[1.4rem]">
            {data.items.map((item, idx) => {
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

      {stats && <Stats data={stats} />}
    </>
  );
};
