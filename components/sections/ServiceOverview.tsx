import Image from "next/image";
import Link from "next/link";
import type { ServiceOverviewData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, displayTitle, leadText, sectionSpace, textLink } from "@/components/ui/classes";

type Props = {
  data?: ServiceOverviewData;
};

/** One service: the photo with a round time and price badge on the left; the text, highlights and the two links on the right */
export const ServiceOverview = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[5rem]`}>
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:rounded-[2rem]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(max-width: 1023px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-5 right-4 grid size-28 place-items-center rounded-full bg-[var(--color-accent)] text-center text-[var(--color-white)] lg:-bottom-[2rem] lg:right-[2rem] lg:size-[10rem]">
            <span>
              <span className="block font-display text-[1.3rem] leading-none lg:text-[2rem]">{data.badge.value}</span>
              <span className="mt-1 block font-sans text-[0.72rem] lg:text-[0.95rem]">{data.badge.label}</span>
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-soft)] px-3.5 py-1.5 font-sans text-[0.84rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1.1rem] lg:text-[1rem]">
            <Icon name={data.icon} className="size-4" />
            {data.label}
          </span>
          <h2 className={`mt-4 lg:mt-[1.4rem] ${displayTitle} text-[var(--color-ink)]`}>{data.title}</h2>
          <p className={`mt-5 max-w-[36rem] text-[var(--color-text-soft)] lg:mt-[1.6rem] ${leadText}`}>{data.text}</p>

          <ul className="mt-7 flex flex-wrap gap-2 lg:mt-[2.2rem] lg:gap-[0.6rem]">
            {data.highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-tint)] px-4 py-2 font-sans text-[0.88rem] text-[var(--color-text)] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                <Icon name="LuCheck" className="size-4 shrink-0 text-[var(--color-brand)]" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-[2.6rem]">
            <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${textLink} text-[1rem] lg:text-[1.15rem]`}>
              {data.secondaryButton.text}
              <Icon name="LuArrowUpRight" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
