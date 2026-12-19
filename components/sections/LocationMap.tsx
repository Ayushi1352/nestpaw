import type { LocationMapData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace, toneClass } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: LocationMapData;
  tone?: SectionTone;
};

export const LocationMap = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <a href={data.buttonUrl} {...external(data.buttonUrl)} className={`${buttonClass} ${buttonSize} self-start lg:self-auto`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] ring-1 ring-[var(--color-border)] lg:mt-[2.6rem] lg:rounded-[2rem]">
          <iframe
            src={data.map.url}
            title={data.map.title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[24rem] w-full border-0 lg:h-[38rem]"
          />
        </div>
      </div>
    </section>
  );
};
