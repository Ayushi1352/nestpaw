import Image from "next/image";
import Link from "next/link";
import type { AdoptionIncludesData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: AdoptionIncludesData;
  tone?: SectionTone;
};

/** Card, icon, title and text colors, plus the desktop corner, of each card in turn */
const cards = [
  { place: "lg:col-start-1 lg:row-start-1", card: "bg-[var(--color-brand-soft)]", icon: "bg-[var(--color-white)] text-[var(--color-brand)]", title: "text-[var(--color-ink)]", text: "text-[var(--color-text-soft)]" },
  { place: "lg:col-start-3 lg:row-start-1", card: "bg-[var(--color-ink)]", icon: "bg-[var(--color-chalk-14)] text-[var(--color-accent)]", title: "text-[var(--color-white)]", text: "text-[var(--color-chalk-75)]" },
  { place: "lg:col-start-1 lg:row-start-2", card: "bg-[var(--color-brand)]", icon: "bg-[var(--color-white)] text-[var(--color-brand)]", title: "text-[var(--color-white)]", text: "text-[var(--color-chalk-75)]" },
  { place: "lg:col-start-3 lg:row-start-2", card: "bg-[var(--color-accent-soft)]", icon: "bg-[var(--color-white)] text-[var(--color-accent)]", title: "text-[var(--color-ink)]", text: "text-[var(--color-text-soft)]" },
];

export const AdoptionIncludes = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} self-start lg:self-auto`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
        </div>

        {/* Bento: photo in the middle, a card in each corner */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-[1fr_1.5fr_1fr] lg:grid-rows-2 lg:gap-[1.4rem]">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:rounded-[2rem]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" />
          </div>

          {data.items.map((item, idx) => {
            const style = cards[idx % cards.length];
            return (
              <div
                key={item.id}
                data-reveal
                data-reveal-delay={idx * 70}
                className={`flex min-h-[14rem] flex-col rounded-[1.5rem] p-6 lg:min-h-[20rem] lg:rounded-[2rem] lg:p-[2.2rem] ${style.card} ${style.place}`}
              >
                <span className={`grid size-12 place-items-center rounded-full lg:size-[3.8rem] ${style.icon}`}>
                  <Icon name={item.icon} className="size-5 lg:size-[1.5rem]" />
                </span>
                <h3 className={`mt-auto pt-8 font-display text-[1.7rem] leading-[1.05] lg:text-[2.3rem] ${style.title}`}>{item.title}</h3>
                <p className={`mt-2 font-sans text-[0.95rem] leading-[1.6] lg:mt-[0.7rem] lg:text-[1.12rem] ${style.text}`}>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
