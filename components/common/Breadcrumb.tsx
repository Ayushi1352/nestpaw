import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data: BreadcrumbData;
  globalUI: GlobalUIData;
};

export const Breadcrumb = ({ data, globalUI }: Props) => {
  const words = data.title.split(" ");
  const lastWord = words.length > 1 ? words.pop() : undefined;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink-deep)] text-[var(--color-white)]">
      <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-deep-95)_0%,var(--color-ink-deep-60)_60%,var(--color-ink-deep-30)_100%)]" />

      <div className={`${container} py-16 lg:py-[7rem]`}>
        <h1 className="max-w-[50rem] font-display text-[clamp(2.6rem,9vw,3.8rem)] leading-[1.04] [text-wrap:balance] lg:mt-[1.4rem] lg:text-[6rem]">
          {words.join(" ")} {lastWord && <em className="hl">{lastWord}</em>}
        </h1>

        <nav aria-label={globalUI.breadcrumbLabel} className="mt-8 inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-chalk-30)] px-3.5 py-2 font-sans text-[min(0.86rem,3.5vw)] max-[340px]:text-[3.2vw] sm:gap-2 sm:px-4 text-[var(--color-chalk-75)] backdrop-blur lg:mt-[2.4rem] lg:gap-[0.6rem] lg:px-[1.3rem] lg:py-[0.6rem] lg:text-[1rem]">
          {data.paths.map((item, idx) => (
            <span key={item.id} className="inline-flex items-center gap-1.5 sm:gap-2 lg:gap-[0.6rem]">
              {idx > 0 && <Icon name="LuChevronRight" className="size-3 shrink-0 sm:size-3.5 lg:size-[1rem]" />}
              {item.url ? (
                <Link href={item.url} className="transition-colors hover:text-[var(--color-white)]">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[var(--color-accent)]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
};
