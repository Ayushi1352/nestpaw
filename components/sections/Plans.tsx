import Link from "next/link";
import type { FaqData, PlansData, SectionTone } from "@/types/templates.types";
import { Faq } from "@/components/sections/Faq";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, darkSurfaceButtonClass, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: PlansData;
  faq?: FaqData;
  tone?: SectionTone;
};

/** The plan cards; on the wellness plans page the first three questions follow under them */
export const Plans = ({ data, faq, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={container}>
          <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <div className="mt-10 grid items-stretch gap-4 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.4rem]">
            {data.items.map((plan, idx) => {
              const featured = Boolean(plan.featured);
              return (
                <article
                  key={plan.id}
                  data-reveal
                  data-reveal-delay={idx * 80}
                  className={`relative flex min-w-0 flex-col rounded-[1.75rem] p-6 md:last:odd:col-span-2 lg:rounded-[2.2rem] lg:last:odd:col-span-1 lg:p-[2.4rem] ${
                    featured
                      ? "bg-[var(--color-ink)] text-[var(--color-chalk)] lg:-my-[1.4rem]"
                      : "bg-[var(--color-bg-tint)] text-[var(--color-text)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`whitespace-nowrap font-sans text-[0.86rem] font-medium lg:text-[1.04rem] ${featured ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-muted)]"}`}>
                      {plan.audience}
                    </span>
                    {plan.badge && (
                      <span className="rounded-full bg-[var(--color-accent)] px-3 py-1 font-sans text-[0.74rem] font-semibold text-[var(--color-white)] lg:px-[1rem] lg:text-[0.9rem]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className={`mt-4 font-display text-[1.9rem] leading-none lg:mt-[1.4rem] lg:text-[2.6rem] ${featured ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
                    {plan.name}
                  </h3>

                  <p className="mt-5 flex items-baseline gap-1.5 lg:mt-[1.8rem]">
                    <span className={`font-display text-[3.2rem] leading-none tracking-[-0.03em] lg:text-[4.8rem] ${featured ? "text-[var(--color-brand-light)]" : "text-[var(--color-ink)]"}`}>
                      {plan.price}
                    </span>
                    <span className={`font-sans text-[0.9rem] lg:text-[1.1rem] ${featured ? "text-[var(--color-chalk-55)]" : "text-[var(--color-text-muted)]"}`}>
                      {plan.cadence}
                    </span>
                  </p>

                  <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 lg:mt-[2rem] lg:space-y-[0.9rem] lg:pt-[1.8rem] ${featured ? "border-[var(--color-ink-line)]" : "border-[var(--color-border-strong)]"}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 font-sans text-[0.96rem] lg:text-[1.14rem]">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full lg:size-[1.5rem] ${featured ? "bg-[var(--color-brand-light)] text-[var(--color-ink)]" : "bg-[var(--color-brand)] text-[var(--color-white)]"}`}>
                          <Icon name="LuCheck" className="size-3 lg:size-[0.9rem]" />
                        </span>
                        <span className={featured ? "text-[var(--color-chalk)]" : "text-[var(--color-text-soft)]"}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.buttonUrl}
                    className={`${featured ? darkSurfaceButtonClass : idx === 0 ? lightOutlineButtonClass : buttonClass} ${buttonSize} mt-7 w-full lg:mt-[2.2rem]`}
                  >
                    {plan.buttonText}
                    <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-10 max-w-[40rem] text-center font-sans text-[0.88rem] text-[var(--color-text-muted)] lg:mt-[2.4rem] lg:text-[1.05rem]">
            {data.note}
          </p>
        </div>
      </section>

      {faq && <Faq data={faq} tone="tint" limit={3} />}
    </>
  );
};
