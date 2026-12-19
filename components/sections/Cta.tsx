import Image from "next/image";
import Link from "next/link";
import type { CtaData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { accentButtonClass, buttonArrow, buttonSize, container, displayTitle, leadText, outlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: SectionTone;
};

export const Cta = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="relative isolate overflow-hidden rounded-[1.6rem] bg-[var(--color-ink)] px-6 py-16 text-center sm:px-12 lg:rounded-[2.4rem] lg:px-[6rem] lg:py-[7rem]">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1023px) 100vw, 90vw" className="-z-10 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--color-ink-deep-70)_0%,var(--color-ink-deep-95)_100%)]" />
          <SectionLabel tone="dark">{data.label}</SectionLabel>
          <h2 className={`mx-auto mt-5 max-w-[48rem] lg:mt-[1.6rem] ${displayTitle} text-[var(--color-white)]`}>
            {data.title} <em className="hl">{data.titleHighlight}</em>
          </h2>
          {data.text && (
            <p className={`mx-auto mt-4 max-w-[34rem] text-[var(--color-chalk-75)] lg:mt-[1.4rem] ${leadText}`}>{data.text}</p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-[2.6rem] lg:gap-[1rem]">
            <Link href={data.primaryButton.url} className={`${accentButtonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
              {data.secondaryButton.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
