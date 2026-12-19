import Image from "next/image";
import Link from "next/link";
import type { CaseItem } from "@/types/templates.types";
import { CaseSummary } from "@/components/sections/CaseSummary";
import { Faq } from "@/components/sections/Faq";
import { CaseCard } from "@/components/ui/CaseCard";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, displayTitle, sectionSpace, textLink, leadText } from "@/components/ui/classes";

type Props = {
  item: CaseItem;
  related: CaseItem[];
};

export const CaseDetail = ({ item, related }: Props) => (
  <>
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={container}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:aspect-[16/10] lg:rounded-[2.4rem]">
          <Image src={item.image} alt={item.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-[2.8rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[5rem]">
          <div className="min-w-0">
            <p className="font-display text-[1.3rem] text-[var(--color-accent-deep)] lg:text-[1.6rem]">
              {item.patientName} <span className="font-sans text-[0.9rem] not-italic text-[var(--color-text-muted)] lg:text-[1.05rem]">/ {item.speciesBreed}</span>
            </p>
            <h2 className={`mt-3 ${displayTitle} text-[var(--color-ink)]`}>{item.title}</h2>
            <p className={`mt-5 text-[var(--color-text-soft)] lg:mt-[1.6rem] ${leadText}`}>{item.challenge}</p>
            <blockquote className="mt-8 border-l-2 border-[var(--color-accent)] pl-5 font-display text-[1.35rem] leading-[1.45] text-[var(--color-ink)] lg:mt-[2.4rem] lg:pl-[2rem] lg:text-[1.9rem]">
              {item.resultNote}
            </blockquote>
          </div>

          <div className="min-w-0 rounded-[1.5rem] bg-[var(--color-bg-tint)] p-6 lg:self-start lg:rounded-[2rem] lg:p-[2.6rem]">
            <h3 className="font-display text-[1.5rem] text-[var(--color-ink)] lg:text-[2rem]">Care plan</h3>
            <ol className="mt-5 space-y-4 lg:mt-[1.6rem] lg:space-y-[1.2rem]">
              {item.carePlan.map((step, idx) => (
                <li key={step} className="flex items-start gap-4 font-sans text-[0.96rem] leading-[1.55] text-[var(--color-text)] lg:text-[1.15rem]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] font-sans text-[0.8rem] font-semibold text-[var(--color-white)] lg:size-[2.4rem] lg:text-[0.95rem]">
                    {idx + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-4 lg:mt-[2.4rem]">
              <Link href="/book-a-visit" className={`${buttonClass} ${buttonSize} w-full`}>
                Book a Visit
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
              <Link href="/case-studies" className={`${textLink} self-center text-[1rem] lg:text-[1.12rem]`}>
                Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    {item.caseSummary && <CaseSummary data={item.caseSummary} />}
    {item.faq && <Faq data={item.faq} tone="main" />}

    {related.length > 0 && (
      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            More <em className="hl text-[var(--color-brand)]">happy endings</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((rel, idx) => (
              <CaseCard key={rel.id} item={rel} detailsText="Case Details" index={idx} />
            ))}
          </div>
        </div>
      </section>
    )}
  </>
);
