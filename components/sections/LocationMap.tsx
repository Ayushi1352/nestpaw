import type { LocationMapData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: LocationMapData;
  tone?: "main" | "tint";
};

export const LocationMap = ({ data, tone = "main" }: Props) => {
  const query = encodeURIComponent(data.address);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <a href={directionsUrl} {...external(directionsUrl)} className={`${buttonClass} ${buttonSize} self-start lg:self-auto`}>
            {data.directionsText}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] ring-1 ring-[var(--color-border)] lg:mt-[2.6rem] lg:rounded-[2rem]">
          <iframe
            src={`https://www.google.com/maps?q=${query}&z=14&output=embed`}
            title={data.mapTitle}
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
