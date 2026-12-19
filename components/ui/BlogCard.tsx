import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: BlogArticle;
  readMoreText: string;
  index: number;
};

export const BlogCard = ({ item, readMoreText, index }: Props) => (
  <article data-reveal data-reveal-delay={(index % 3) * 70} className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[var(--color-bg-card)] shadow-[0_2px_4px_var(--color-shadow-soft),0_18px_40px_-24px_var(--color-shadow)] ring-1 ring-[var(--color-border)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_var(--color-shadow)] lg:rounded-[1.6rem]">
    <Link href={item.url} className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 31vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
    </Link>

    <div className="flex flex-1 flex-col px-3 pb-3 pt-5 lg:px-[1rem] lg:pb-[1rem] lg:pt-[1.6rem]">
      <p className="font-sans text-[0.84rem] text-[var(--color-text-muted)] lg:text-[1rem]">
        {item.date} · {item.readTime}
      </p>
      <h3 className="mt-1.5 font-display text-[1.4rem] leading-[1.18] text-[var(--color-ink)] lg:mt-[0.5rem] lg:text-[1.8rem]">
        <Link href={item.url} className="transition-colors hover:text-[var(--color-brand)]">{item.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-2 flex-1 font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.12rem]">
        {item.excerpt}
      </p>
      <div className="mt-4 flex items-center justify-between gap-2 lg:mt-[1.2rem]">
        <span className="font-sans text-[0.86rem] font-medium text-[var(--color-text)] lg:text-[1.02rem]">{item.author}</span>
        <Link href={item.url} aria-label={`${readMoreText}: ${item.title}`} className="grid size-10 place-items-center rounded-full bg-[var(--color-bg-tint)] text-[var(--color-ink)] transition-[background-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[3rem]">
          <Icon name="LuArrowRight" className="size-4 lg:size-[1.1rem]" />
        </Link>
      </div>
    </div>
  </article>
);
