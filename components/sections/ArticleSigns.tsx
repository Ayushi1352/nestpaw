import Link from "next/link";
import type { ArticleSignsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentButtonClass, buttonArrow, buttonSize, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ArticleSignsData;
};

/** Numbered signs, followed by a booking card that fills the last grid cell */
export const ArticleSigns = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.4rem]">
          {data.items.map((item, idx) => (
            <div key={item.id} data-reveal data-reveal-delay={(idx % 3) * 70} className="rounded-[1.5rem] bg-[var(--color-bg-card)] p-6 lg:rounded-[2rem] lg:p-[2.4rem]">
              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand-soft)] font-display text-[1.5rem] text-[var(--color-brand-deep)] lg:size-[4rem] lg:text-[2rem]">
                {idx + 1}
              </span>
              <h3 className="mt-5 font-display text-[1.5rem] leading-tight text-[var(--color-ink)] lg:mt-[1.8rem] lg:text-[2rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.98rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.15rem]">{item.text}</p>
            </div>
          ))}

          <div data-reveal className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-[var(--color-ink)] p-6 lg:rounded-[2rem] lg:p-[2.4rem]">
            <div>
              <h3 className="font-display text-[1.7rem] leading-tight text-[var(--color-white)] lg:text-[2.3rem]">{data.help.title}</h3>
              <p className="mt-2 font-sans text-[0.98rem] leading-[1.6] text-[var(--color-chalk-75)] lg:text-[1.15rem]">{data.help.text}</p>
            </div>
            <Link href={data.help.buttonUrl} className={`${accentButtonClass} ${buttonSize}`}>
              {data.help.buttonText}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
