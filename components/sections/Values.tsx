import type { SectionTone, ValuesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ValuesData;
  tone?: SectionTone;
};

export const Values = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[5rem]`}>
        <div className="lg:sticky lg:top-[10rem] lg:self-start">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        </div>

        <ol className="border-t border-[var(--color-border-strong)]">
          {data.items.map((item, idx) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={idx * 60}
              className="group grid grid-cols-[auto_1fr] items-start gap-x-5 border-b border-[var(--color-border-strong)] py-6 lg:grid-cols-[5rem_1fr_auto] lg:gap-x-[2rem] lg:py-[2.2rem]"
            >
              <span className="font-display text-[1.4rem] text-[var(--color-accent)] lg:text-[2rem]">{String(idx + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-[1.5rem] leading-tight text-[var(--color-ink)] lg:text-[2.3rem]">{item.title}</h3>
                <p className="mt-1.5 max-w-[34rem] font-sans text-[0.96rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.18rem]">{item.text}</p>
              </div>
              <span className="hidden size-[3.6rem] place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:grid">
                <Icon name={item.icon} className="size-[1.4rem]" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
