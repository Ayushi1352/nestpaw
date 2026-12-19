import type { ServiceStepsData } from "@/types/templates.types";
import { container, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ServiceStepsData;
};

/** How one service's visit goes: numbered steps on the dark background, four in a row from 1024px up */
export const ServiceSteps = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-ink)] text-[var(--color-chalk)]`}>
      <div className={container}>
        <h2 className={`${displayTitle} text-[var(--color-white)]`}>
          {data.title} <em className="hl text-[var(--color-brand-light)]">{data.titleHighlight}</em>
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] bg-[var(--color-ink-line)] sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:rounded-[2rem]">
          {data.steps.map((step, idx) => (
            <li key={step.id} className="bg-[var(--color-ink)] p-6 lg:p-[2.4rem]">
              <span className="font-display text-[3rem] leading-none text-[var(--color-accent)] lg:text-[4.4rem]">{String(idx + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-[1.4rem] leading-tight text-[var(--color-white)] lg:mt-[2.4rem] lg:text-[1.75rem]">{step.title}</h3>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.55] text-[var(--color-chalk-75)] lg:text-[1.08rem]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
