import Image from "next/image";
import Link from "next/link";
import type { AboutUsData, SectionTone, StatsData } from "@/types/templates.types";
import { Stats } from "@/components/sections/Stats";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { accentButtonClass, buttonArrow, buttonSize, container, displayTitle, leadText, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: AboutUsData;
  stats?: StatsData;
  tone?: SectionTone;
  showButton?: boolean;
};

/** The about text with its photos; on the about page the numbers band follows under it */
export const AboutUs = ({ data, stats, tone = "tint", showButton = true }: Props) => {
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={container}>
          {/* Intro row */}
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-[5rem]">
            <div data-reveal>
              <SectionLabel>{data.label}</SectionLabel>
              <h2 className={`mt-4 lg:mt-[1.4rem] ${displayTitle} text-[var(--color-ink)]`}>
                {data.title} <em className="hl">{data.titleHighlight}</em>
              </h2>
              <p className={`mt-4 max-w-[38rem] text-[var(--color-text-soft)] lg:mt-[1.4rem] ${leadText}`}>{data.text}</p>
            </div>
            {showButton && (
              <div data-reveal data-reveal-delay={80}>
                <div className="flex lg:justify-end">
                  <Link href={data.buttonUrl} className={`${accentButtonClass} ${buttonSize}`}>
                    {data.buttonText}
                    <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Photo bento */}
          <div className="mt-8 grid gap-4 lg:mt-[3rem] lg:grid-cols-12 lg:items-stretch lg:gap-[1.4rem]">
            <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:col-span-7 lg:rounded-[2rem]">
              <Image src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(max-width: 1023px) 100vw, 56vw" className="object-cover" />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-[1.4rem]">
              <div data-reveal data-reveal-delay={80} className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:aspect-auto lg:min-h-[10rem] lg:flex-1 lg:rounded-[2rem]">
                <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" />
              </div>

              <div data-reveal data-reveal-delay={160} className="rounded-[1.5rem] bg-[var(--color-ink)] p-6 text-[var(--color-chalk)] lg:rounded-[2rem] lg:p-[1.8rem]">
                <div className="flex items-end gap-4 border-b border-[var(--color-ink-line)] pb-5 lg:gap-[1.2rem] lg:pb-[1.1rem]">
                  <span className="font-display text-[3rem] leading-none text-[var(--color-accent)] lg:text-[3.8rem]">{data.badge.value}</span>
                  <span className="pb-1 font-sans text-[0.86rem] uppercase tracking-[0.16em] text-[var(--color-chalk-75)] lg:text-[1rem]">{data.badge.label}</span>
                </div>
                <ul className="mt-5 space-y-3 lg:mt-[1.1rem] lg:space-y-[0.7rem]">
                  {data.features.map((feature) => (
                    <li key={feature.id} className="flex items-center gap-3 lg:gap-[1rem]">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--color-ink-card)] text-[var(--color-accent)] lg:size-[2.8rem]">
                        <Icon name={feature.icon} className="size-4 lg:size-[1.15rem]" />
                      </span>
                      <span>
                        <span className="block font-display text-[1.2rem] leading-tight text-[var(--color-white)] lg:text-[1.35rem]">{feature.title}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {stats && <Stats data={stats} />}
    </>
  );
};
