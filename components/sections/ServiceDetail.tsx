import Image from "next/image";
import Link from "next/link";
import type { ServiceDetailData, ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { accentButtonClass, buttonArrow, buttonClass, buttonSize, container, displayTitle, leadText, sectionSpace, textLink } from "@/components/ui/classes";

type Props = {
  data?: ServiceDetailData;
  services?: ServiceItem[];
  detailsText: string;
};

/**
 * The whole service details page: the photo with a round time and price badge beside the text, the numbered steps of the
 * visit on the dark background, everything the visit includes with its time and price in the bar below, then three other
 * services, picked by id.
 */
export const ServiceDetail = ({ data, services = [], detailsText }: Props) => {
  if (!data) return null;
  const related = data.related.serviceIds.map((id) => services.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <>
      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[5rem]`}>
          <div className="relative min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:rounded-[2rem]">
              <Image src={data.image} alt={data.imageAlt} fill priority sizes="(max-width: 1023px) 100vw, 42vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-4 right-3 grid size-20 place-items-center sm:-bottom-5 sm:right-4 sm:size-28 rounded-full bg-[var(--color-accent)] text-center text-[var(--color-white)] lg:-bottom-[2rem] lg:right-[2rem] lg:size-[10rem]">
              <span>
                <span className="block font-display text-[1rem] leading-none sm:text-[1.3rem] lg:text-[2rem]">{data.badge.value}</span>
                <span className="mt-0.5 block font-sans text-[0.6rem] sm:mt-1 sm:text-[0.72rem] lg:text-[0.95rem]">{data.badge.label}</span>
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

      <section className={`${sectionSpace} bg-[var(--color-ink)] text-[var(--color-chalk)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-white)]`}>
            {data.flow.title} <em className="hl text-[var(--color-brand-light)]">{data.flow.titleHighlight}</em>
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] bg-[var(--color-ink-line)] sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:rounded-[2rem]">
            {data.flow.steps.map((step, idx) => (
              <li key={step.id} className="bg-[var(--color-ink)] p-6 lg:p-[2.4rem]">
                <span className="font-display text-[3rem] leading-none text-[var(--color-accent)] lg:text-[4.4rem]">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-[1.4rem] leading-tight text-[var(--color-white)] lg:mt-[2.4rem] lg:text-[1.75rem]">{step.title}</h3>
                <p className="mt-2 font-sans text-[0.92rem] leading-[1.55] text-[var(--color-chalk-75)] lg:text-[1.08rem]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <SectionHeading align="center" label={data.includes.label} title={data.includes.title} titleHighlight={data.includes.titleHighlight} text={data.includes.text} />

          <div data-reveal className="mt-10 overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-card)] lg:mt-[3rem] lg:rounded-[2rem]">
            <ul className="grid gap-x-8 gap-y-7 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3 lg:gap-x-[3rem] lg:gap-y-[2.8rem] lg:p-[3.4rem]">
              {data.includes.items.map((item) => (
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
                {data.includes.facts.map((fact) => (
                  <div key={fact.id}>
                    <dt className="font-sans text-[0.88rem] text-[var(--color-chalk-75)] lg:text-[1.02rem]">{fact.label}</dt>
                    <dd className="mt-1 font-display text-[1.7rem] leading-none lg:text-[2.3rem]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={data.includes.buttonUrl} className={`${accentButtonClass} ${buttonSize}`}>
                {data.includes.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            {data.related.title} <em className="hl text-[var(--color-brand)]">{data.related.titleHighlight}</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((item, idx) => (
              <ServiceCard key={item.id} item={item} detailsText={detailsText} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
