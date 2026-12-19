import Link from "next/link";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: TestimonialsData;
  tone?: "main" | "tint";
  limit?: number;
};

const initials = (name: string) =>
  name
    .split(/\s|&/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

export const Testimonials = ({ data, tone = "main", limit }: Props) => {
  const items = limit ? data.items.slice(0, limit) : data.items;
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          {limit && data.viewAllButton && (
            <Link href={data.viewAllButton.url} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
              {data.viewAllButton.text}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          )}
        </div>

        {/* Lead quote */}
        <figure data-reveal className="mt-10 rounded-[2rem] bg-[var(--color-ink)] p-6 sm:p-10 lg:rounded-[3rem] lg:mt-[2.6rem] lg:rounded-[2.4rem] lg:p-[4rem]">
          <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-auto text-[var(--color-accent)] lg:h-[3.4rem]" fill="currentColor">
            <path d="M0 36V22C0 9.6 6.4 2.2 19.2 0l2 4.4C14 6.4 10.4 10.6 10.4 17H20v19H0Zm27 0V22C27 9.6 33.4 2.2 46.2 0l1.8 4.4C41 6.4 37.4 10.6 37.4 17H47v19H27Z" />
          </svg>
          <blockquote className="mt-5 max-w-[70rem] font-display text-[1.7rem] leading-[1.2] tracking-[-0.02em] text-[var(--color-white)] [text-wrap:pretty] lg:mt-[2rem] lg:text-[3rem]">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-7 flex flex-wrap items-center gap-4 lg:mt-[2.6rem] lg:gap-[1.2rem]">
            <span className="grid size-12 place-items-center rounded-full bg-[var(--color-accent)] font-display text-[1.1rem] text-[var(--color-white)] lg:size-[4rem] lg:text-[1.4rem]">
              {initials(lead.author)}
            </span>
            <span>
              <span className="block font-sans text-[1rem] font-semibold text-[var(--color-white)] lg:text-[1.2rem]">{lead.author}</span>
            </span>
            <span className="ml-auto flex items-center gap-3">
              <Stars rating={lead.rating} />
              <span className="rounded-full bg-[var(--color-chalk-14)] px-3 py-1 font-sans text-[0.8rem] font-medium text-[var(--color-brand-light)] lg:px-[1rem] lg:text-[0.98rem]">
                {lead.service}
              </span>
            </span>
          </figcaption>
        </figure>

        {rest.length > 0 && (
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-[1.4rem] lg:grid-cols-[repeat(auto-fit,minmax(24rem,1fr))] lg:gap-[1.4rem]">
            {rest.map((item, idx) => (
              <figure
                key={item.id}
                data-reveal
                data-reveal-delay={(idx % 3) * 70}
                className={`flex flex-col rounded-[1.75rem] p-6 lg:rounded-[2.2rem] lg:p-[2.4rem] ${
                  "bg-[var(--color-bg-card)] ring-1 ring-[var(--color-border)]"
                }`}
              >
                <Stars rating={item.rating} />
                <blockquote className="mt-4 flex-1 font-sans text-[1rem] leading-[1.65] text-[var(--color-text)] lg:mt-[1.2rem] lg:text-[1.2rem]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-ink)]/10 pt-4 lg:mt-[1.6rem] lg:gap-[0.9rem] lg:pt-[1.2rem]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] font-display text-[0.95rem] text-[var(--color-brand-deep)] lg:size-[3.2rem] lg:text-[1.15rem]">
                    {initials(item.author)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-sans text-[0.94rem] font-semibold text-[var(--color-ink)] lg:text-[1.1rem]">{item.author}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
