import Image from "next/image";
import Link from "next/link";
import type { CaseDetailData, CaseItem } from "@/types/templates.types";
import { Faq } from "@/components/sections/Faq";
import { CaseCard } from "@/components/ui/CaseCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, displayTitle, leadText, sectionSpace, textLink } from "@/components/ui/classes";

type Props = {
  data?: CaseDetailData;
  cases?: CaseItem[];
  detailsText: string;
};

/**
 * The whole case details page: the photo, the story with a quote beside the numbered care plan, the case in three cards
 * (problem, treatment and the highlighted result), the questions about it, then three other cases, picked by id.
 */
export const CaseDetail = ({ data, cases = [], detailsText }: Props) => {
  if (!data) return null;
  const related = data.related.caseIds.map((id) => cases.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <>
      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={container}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:aspect-[16/10] lg:rounded-[2.4rem]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="100vw" className="object-cover" />
          </div>

          <div className="mt-10 grid gap-10 lg:mt-[2.8rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[5rem]">
            <div className="min-w-0">
              <p className="font-display text-[1.3rem] text-[var(--color-accent-deep)] lg:text-[1.6rem]">
                {data.patientName} <span className="font-sans text-[0.9rem] not-italic text-[var(--color-text-muted)] lg:text-[1.05rem]">/ {data.speciesBreed}</span>
              </p>
              <h2 className={`mt-3 ${displayTitle} text-[var(--color-ink)]`}>{data.title}</h2>
              <p className={`mt-5 text-[var(--color-text-soft)] lg:mt-[1.6rem] ${leadText}`}>{data.text}</p>
              <blockquote className="mt-8 border-l-2 border-[var(--color-accent)] pl-5 font-display text-[1.35rem] leading-[1.45] text-[var(--color-ink)] lg:mt-[2.4rem] lg:pl-[2rem] lg:text-[1.9rem]">
                {data.quote}
              </blockquote>
            </div>

            <div className="min-w-0 rounded-[1.5rem] bg-[var(--color-bg-tint)] p-6 lg:self-start lg:rounded-[2rem] lg:p-[2.6rem]">
              <h3 className="font-display text-[1.5rem] text-[var(--color-ink)] lg:text-[2rem]">{data.plan.title}</h3>
              <ol className="mt-5 space-y-4 lg:mt-[1.6rem] lg:space-y-[1.2rem]">
                {data.plan.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-4 font-sans text-[0.96rem] leading-[1.55] text-[var(--color-text)] lg:text-[1.15rem]">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] font-sans text-[0.8rem] font-semibold text-[var(--color-white)] lg:size-[2.4rem] lg:text-[0.95rem]">
                      {idx + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-col gap-4 lg:mt-[2.4rem]">
                <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} w-full`}>
                  {data.primaryButton.text}
                  <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
                </Link>
                <Link href={data.secondaryButton.url} className={`${textLink} self-center text-[1rem] lg:text-[1.12rem]`}>
                  {data.secondaryButton.text}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <SectionHeading align="center" label={data.summary.label} title={data.summary.title} titleHighlight={data.summary.titleHighlight} text={data.summary.text} />

          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-[3rem] lg:gap-[2.6rem]">
            {data.summary.items.map((item, idx) => {
              const last = idx === data.summary.items.length - 1;
              return (
                <li key={item.id} className="relative">
                  <div
                    data-reveal
                    data-reveal-delay={idx * 80}
                    className={`flex h-full flex-col items-center rounded-[1.5rem] p-6 text-center sm:p-8 lg:rounded-[2rem] lg:p-[3rem] ${
                      last ? "bg-[var(--color-brand)]" : "bg-[var(--color-bg-card)]"
                    }`}
                  >
                    <span
                      className={`grid size-16 place-items-center rounded-full lg:size-[5.4rem] ${
                        last ? "bg-[var(--color-white)] text-[var(--color-brand)]" : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                      }`}
                    >
                      <Icon name={item.icon} className="size-7 lg:size-[2.2rem]" />
                    </span>
                    <h3 className={`mt-5 font-display text-[1.8rem] leading-tight lg:mt-[1.6rem] lg:text-[2.5rem] ${last ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
                      {item.title}
                    </h3>
                    <p className={`mt-2 font-sans text-[1rem] leading-[1.6] lg:mt-[0.8rem] lg:text-[1.2rem] ${last ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"}`}>
                      {item.text}
                    </p>
                  </div>

                  {/* Arrow to the next card: down on mobile, right from tablet up */}
                  {!last && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-5 left-1/2 z-10 grid size-10 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-white)] md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 lg:-right-[1.3rem] lg:size-[3.6rem]"
                    >
                      <Icon name="LuArrowRight" className="size-5 rotate-90 md:rotate-0 lg:size-[1.4rem]" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Faq data={data.faq} tone="main" />

      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            {data.related.title} <em className="hl text-[var(--color-brand)]">{data.related.titleHighlight}</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((item, idx) => (
              <CaseCard key={item.id} item={item} detailsText={detailsText} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
