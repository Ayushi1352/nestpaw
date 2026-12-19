import Link from "next/link";
import type { ServiceIncludesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentButtonClass, buttonArrow, buttonSize, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: ServiceIncludesData;
  duration: string;
  price: string;
};

/** Everything the visit includes, with its time and price in the bar below */
export const ServiceIncludes = ({ data, duration, price }: Props) => (
  <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
    <div className={container}>
      <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

      <div data-reveal className="mt-10 overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-card)] lg:mt-[3rem] lg:rounded-[2rem]">
        <ul className="grid gap-x-8 gap-y-7 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3 lg:gap-x-[3rem] lg:gap-y-[2.8rem] lg:p-[3.4rem]">
          {data.items.map((item) => (
            <li key={item.id} className="flex items-start gap-4 lg:gap-[1.3rem]">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[4rem]">
                <Icon name={item.icon} className="size-5 lg:size-[1.6rem]" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[1.4rem] leading-tight text-[var(--color-ink)] lg:text-[1.8rem]">{item.title}</h3>
                <p className="mt-1 font-sans text-[0.95rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.1rem]">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6 bg-[var(--color-brand)] p-6 text-[var(--color-white)] sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:px-[3.4rem] lg:py-[2rem]">
          <dl className="flex gap-10 lg:gap-[4rem]">
            {[
              [data.durationLabel, duration],
              [data.priceLabel, price],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-sans text-[0.88rem] text-[var(--color-chalk-75)] lg:text-[1.02rem]">{label}</dt>
                <dd className="mt-1 font-display text-[1.7rem] leading-none lg:text-[2.3rem]">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href={data.button.url} className={`${accentButtonClass} ${buttonSize}`}>
            {data.button.text}
            <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);
