import Image from "next/image";
import Link from "next/link";
import type { CaseDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, displayTitle, leadText, sectionSpace, textLink } from "@/components/ui/classes";

type Props = {
  data?: CaseDetailData;
};

/** One case: the photo, then the story with a quote on the left and the numbered care plan with the two links on the right */
export const CaseDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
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
  );
};
