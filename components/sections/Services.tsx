"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PlansData, ServicesData } from "@/types/templates.types";
import { Plans } from "@/components/sections/Plans";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, outlineButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ServicesData;
  plans?: PlansData;
};

/** The services as panels that open on hover (swipe cards on phones), then the wellness plans */
export const Services = ({ data, plans }: Props) => {
  const [open, setOpen] = useState(0);
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} bg-[var(--color-ink)]`}>
        <div className={container}>
          <SectionHeading align="center" tone="dark" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          {/* Desktop: expanding panels */}
          <div className="mt-12 hidden h-[34rem] gap-[1rem] lg:mt-[2.8rem] lg:flex">
            {data.items.map((item, idx) => {
              const isOpen = idx === open;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setOpen(idx)}
                  className={`group relative overflow-hidden rounded-[1.6rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grow-[5]" : "grow"}`}
                  style={{ flexBasis: 0 }}
                >
                  <Image src={item.image} alt={item.imageAlt} fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-ink-deep-95)_0%,var(--color-ink-deep-25)_55%,transparent_100%)]" />

                  {/* Collapsed label */}
                  <span
                    className={`absolute bottom-[6rem] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-display text-[1.9rem] text-[var(--color-white)] transition-opacity duration-300 [writing-mode:vertical-rl] ${
                      isOpen ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className={`absolute bottom-[1.6rem] left-1/2 grid size-[3.2rem] -translate-x-1/2 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-white)] transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}>
                    <Icon name={item.icon} className="size-[1.2rem]" />
                  </span>

                  {/* Expanded content */}
                  <div className={`absolute inset-x-0 bottom-0 p-[2.2rem] transition-[opacity,transform] duration-500 ${isOpen ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-4 opacity-0"}`}>
                    <span className="grid size-[3.4rem] place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-white)]">
                      <Icon name={item.icon} className="size-[1.3rem]" />
                    </span>
                    <h3 className="mt-[1.2rem] font-display text-[2.6rem] leading-none text-[var(--color-white)]">{item.title}</h3>
                    <p className="mt-[0.8rem] max-w-[26rem] font-sans text-[1.08rem] leading-[1.55] text-[var(--color-chalk-75)]">{item.text}</p>
                    <Link href={item.url} className="mt-[1.2rem] inline-flex items-center gap-2 font-sans text-[1.05rem] font-semibold text-[var(--color-accent)] hover:text-[var(--color-white)]">
                      {data.detailsText}
                      <Icon name="LuArrowRight" className="size-[1.1rem]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile: swipe cards */}
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:hidden">
            {data.items.map((item) => (
              <Link key={item.id} href={item.url} className="relative block aspect-[4/3.6] w-[82%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] sm:w-[44%]">
                <Image src={item.image} alt={item.imageAlt} fill sizes="76vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-ink-deep-95)_0%,transparent_45%)] sm:bg-[linear-gradient(0deg,var(--color-ink-deep-95)_0%,transparent_60%)]" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-white)] sm:size-10">
                    <Icon name={item.icon} className="size-3.5 sm:size-4" />
                  </span>
                  <h3 className="mt-2 font-display text-[1.3rem] leading-tight text-[var(--color-white)] sm:mt-3 sm:text-[1.8rem] sm:leading-none">{item.title}</h3>
                  <p className="mt-1 font-sans text-[0.78rem] text-[var(--color-chalk-75)] sm:mt-1.5 sm:text-[0.86rem]">{item.duration} · {item.priceRange}</p>
                </div>
              </Link>
            ))}
          </div>

          {data.buttonUrl && (
            <div className="mt-10 flex justify-center lg:mt-[2.4rem]">
              <Link href={data.buttonUrl} className={`${outlineButtonClass} ${buttonSize}`}>
                {data.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {plans && <Plans data={plans} tone="main" />}
    </>
  );
};
