import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: ServiceItem;
  detailsText: string;
  index: number;
};

export const ServiceCard = ({ item, detailsText, index }: Props) => (
  <article data-reveal data-reveal-delay={(index % 3) * 70} className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[var(--color-bg-card)] shadow-[0_2px_4px_var(--color-shadow-soft),0_18px_40px_-24px_var(--color-shadow)] ring-1 ring-[var(--color-border)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_var(--color-shadow)] lg:rounded-[1.6rem]">
    <Link href={item.url} className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 31vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] transition-[transform,background-color,color] duration-300 group-hover:-rotate-45 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:bottom-[1.3rem] lg:right-[1.3rem] lg:size-[3.4rem]">
        <Icon name="LuArrowRight" className="size-4 lg:size-[1.2rem]" />
        <span className="sr-only">{detailsText}</span>
      </span>
    </Link>

    <div className="flex flex-1 flex-col px-3 pb-3 pt-5 lg:px-[1rem] lg:pb-[1rem] lg:pt-[1.6rem]">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[1.5rem] leading-[1.15] text-[var(--color-ink)] lg:text-[2rem]">
          <Link href={item.url} className="transition-colors hover:text-[var(--color-brand)]">{item.title}</Link>
        </h3>
        <span className="shrink-0 font-display text-[1rem] text-[var(--color-accent-deep)] lg:text-[1.2rem]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-2 line-clamp-2 font-sans text-[0.95rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.15rem]">
        {item.summary}
      </p>
      <p className="mt-3 font-sans text-[0.86rem] font-medium text-[var(--color-text-muted)] lg:mt-[0.8rem] lg:text-[1.02rem]">
        {item.duration} <span className="mx-1.5 text-[var(--color-border-strong)]">/</span> {item.priceRange}
      </p>
    </div>
  </article>
);
