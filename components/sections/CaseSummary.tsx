import type { CaseSummaryData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: CaseSummaryData;
};

/** The case in three cards: problem, treatment, result. The last card (the result) is highlighted */
export const CaseSummary = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
      <div className={container}>
        <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-[3rem] lg:gap-[2.6rem]">
          {data.items.map((item, idx) => {
            const last = idx === data.items.length - 1;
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
  );
};
