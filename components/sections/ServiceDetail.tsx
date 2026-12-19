import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { buttonArrow, buttonClass, buttonSize, container, displayTitle, sectionSpace, textLink, leadText } from "@/components/ui/classes";

type Props = {
  service: ServiceItem;
  related: ServiceItem[];
  /** Rendered right after the "How the visit flows" section */
  afterProtocol?: ReactNode;
};

export const ServiceDetail = ({ service, related, afterProtocol }: Props) => (
  <>
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[5rem]`}>
        <div className="relative min-w-0">
          <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] lg:rounded-[2rem]`}>
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 1023px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-5 right-4 grid size-28 place-items-center rounded-full bg-[var(--color-accent)] text-center text-[var(--color-white)] lg:-bottom-[2rem] lg:right-[2rem] lg:size-[10rem]">
            <span>
              <span className="block font-display text-[1.3rem] leading-none lg:text-[2rem]">{service.duration}</span>
              <span className="mt-1 block font-sans text-[0.72rem] lg:text-[0.95rem]">{service.priceRange}</span>
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-soft)] px-3.5 py-1.5 font-sans text-[0.84rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1.1rem] lg:text-[1rem]">
            <Icon name={service.icon} className="size-4" />
            {service.categoryLabel}
          </span>
          <h2 className={`mt-4 lg:mt-[1.4rem] ${displayTitle} text-[var(--color-ink)]`}>{service.title}</h2>
          {service.overview[0] && (
            <p className={`mt-5 max-w-[36rem] text-[var(--color-text-soft)] lg:mt-[1.6rem] ${leadText}`}>
              {service.overview[0]}
            </p>
          )}

          <ul className="mt-7 flex flex-wrap gap-2 lg:mt-[2.2rem] lg:gap-[0.6rem]">
            {service.highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-tint)] px-4 py-2 font-sans text-[0.88rem] text-[var(--color-text)] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                <Icon name="LuCheck" className="size-4 shrink-0 text-[var(--color-brand)]" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-[2.6rem]">
            <Link href="/book-a-visit" className={`${buttonClass} ${buttonSize}`}>
              Book a Visit
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
            <Link href="/services" className={`${textLink} text-[1rem] lg:text-[1.15rem]`}>
              Services
              <Icon name="LuArrowUpRight" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className={`${sectionSpace} bg-[var(--color-ink)] text-[var(--color-chalk)]`}>
      <div className={container}>
        <h2 className={`${displayTitle} text-[var(--color-white)]`}>
          How the <em className="hl text-[var(--color-brand-light)]">visit flows</em>
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] bg-[var(--color-ink-line)] sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:rounded-[2rem]">
          {service.protocol.map((step) => (
            <li key={step.id} className="bg-[var(--color-ink)] p-6 lg:p-[2.4rem]">
              <span className="font-display text-[3rem] leading-none text-[var(--color-accent)] lg:text-[4.4rem]">{step.step}</span>
              <h3 className="mt-6 font-display text-[1.4rem] leading-tight text-[var(--color-white)] lg:mt-[2.4rem] lg:text-[1.75rem]">{step.title}</h3>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.55] text-[var(--color-chalk-75)] lg:text-[1.08rem]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {afterProtocol}

    {related.length > 0 && (
      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            Pairs <em className="hl text-[var(--color-brand)]">well with</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((item, idx) => (
              <ServiceCard key={item.id} item={item} detailsText="Service Details" index={idx} />
            ))}
          </div>
        </div>
      </section>
    )}
  </>
);
