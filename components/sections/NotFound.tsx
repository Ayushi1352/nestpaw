import Link from "next/link";
import type { NotFoundData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buttonArrow, buttonClass, buttonSize, container, lightOutlineButtonClass, sectionSpace, leadText } from "@/components/ui/classes";

type Props = {
  data?: NotFoundData;
};

export const NotFound = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} flex flex-1 items-center bg-[var(--color-bg-main)]`}>
      <div className={`${container} text-center`}>
        <p className="font-display text-[7rem] leading-[0.85] tracking-[-0.03em] text-[var(--color-brand-soft)] lg:text-[12rem]">{data.code}</p>
        <div className="mt-4 flex justify-center lg:mt-[1.4rem]">
          <SectionLabel>{data.label}</SectionLabel>
        </div>
        <h1 className="mx-auto mt-4 max-w-[44rem] font-display text-[2.4rem] leading-[1.05] text-[var(--color-ink)] lg:text-[4.4rem]">
          {data.title} <em className="hl text-[var(--color-brand)]">{data.titleHighlight}</em>
        </h1>
        <p className={`mx-auto mt-4 max-w-[34rem] text-[var(--color-text-soft)] ${leadText}`}>{data.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
            {data.primaryButton.text}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
          <Link href={data.secondaryButton.url} className={`${lightOutlineButtonClass} ${buttonSize}`}>
            {data.secondaryButton.text}
          </Link>
        </div>
      </div>
    </section>
  );
};
