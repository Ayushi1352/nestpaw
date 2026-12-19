import Image from "next/image";
import Link from "next/link";
import type { CaseItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: CaseItem;
  detailsText: string;
  index: number;
};

export const CaseCard = ({ item, detailsText, index }: Props) => (
  <article data-reveal data-reveal-delay={(index % 3) * 70} className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[var(--color-bg-card)] shadow-[0_2px_4px_var(--color-shadow-soft),0_18px_40px_-24px_var(--color-shadow)] ring-1 ring-[var(--color-border)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_var(--color-shadow)] lg:rounded-[1.6rem]">
    <Link href={item.url} className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 31vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
    </Link>

    <div className="flex flex-1 flex-col px-3 pb-3 pt-5 lg:px-[1rem] lg:pb-[1rem] lg:pt-[1.6rem]">
      <p className="font-sans text-[0.84rem] font-medium text-[var(--color-accent-deep)] lg:text-[1rem]">
        {item.categoryLabel} <span className="mx-1 text-[var(--color-border-strong)]">/</span> {item.duration}
      </p>
      <h3 className="mt-1.5 flex-1 font-display text-[1.4rem] leading-[1.18] text-[var(--color-ink)] lg:mt-[0.5rem] lg:text-[1.8rem]">
        <Link href={item.url} className="transition-colors hover:text-[var(--color-brand)]">{item.title}</Link>
      </h3>
      <Link href={item.url} className="mt-3 inline-flex items-center gap-2 font-sans text-[0.9rem] font-semibold text-[var(--color-brand)] lg:mt-[1rem] lg:text-[1.08rem]">
        {detailsText}
        <Icon name="LuArrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  </article>
);
