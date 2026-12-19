import Image from "next/image";
import Link from "next/link";
import type { BlogsData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, headButton, headRow, headStack, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BlogsData;
  tone?: SectionTone;
};

export const Blogs = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={`${container} ${headStack}`}>
        <div className={headRow}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} ${headButton}`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-x-5 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.8rem]">
          {data.items.map((article, idx) => (
            <Link key={article.id} href={article.url} data-reveal data-reveal-delay={idx * 80} className="group block md:max-lg:last:odd:col-span-2 md:max-lg:last:odd:grid md:max-lg:last:odd:grid-cols-2 md:max-lg:last:odd:items-center md:max-lg:last:odd:gap-5">
              <div className="relative overflow-hidden bg-[var(--color-bg-card)] aspect-[16/10] rounded-[1.5rem] lg:rounded-[2rem]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 31vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div>
                <div className="mt-4 flex items-center gap-2 font-sans text-[0.84rem] text-[var(--color-text-muted)] lg:mt-[1.4rem] lg:text-[1rem]">
                  <span className="font-semibold text-[var(--color-accent-deep)]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-[1.45rem] leading-[1.18] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:text-[1.9rem]">
                  {article.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-2 font-sans text-[0.9rem] font-semibold text-[var(--color-ink)] lg:mt-[1rem] lg:text-[1.08rem]">
                  {data.readMoreText}
                  <Icon name="LuArrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
