"use client";

import Image from "next/image";
import type { BookingData } from "@/types/templates.types";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { cardClass, container, sectionSpace } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data: BookingData;
  tone?: "main" | "tint";
};

export const BookingForm = ({ data, tone = "main" }: Props) => {
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-[2.4rem]`}>
        <div className={`${cardClass} p-6 sm:p-8 lg:p-[2.8rem]`}>
          <SectionHeading
            label={data.label}
            title={data.title}
            titleHighlight={data.titleHighlight}
            text={data.text}
          />

          <div className="mt-6 lg:mt-[2rem]">
            {submitted ? (
              <FormSuccess
                title={data.successTitle}
                message={data.successMessage}
                resetLabel={data.resetLabel}
                onReset={reset}
              />
            ) : (
              <form onSubmit={onSubmit} className="space-y-4 lg:space-y-[1.3rem]">
                <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.3rem]">
                  <FormField id="ownerName" field={data.fields.ownerName} />
                  <FormField id="phone" field={data.fields.phone} type="tel" />
                  <FormField id="petName" field={data.fields.petName} />
                  <FormField id="service" field={data.fields.service} type="select" options={data.serviceOptions} />
                  <div className="sm:col-span-2">
                    <FormField id="preferredDate" field={data.fields.preferredDate} type="date" />
                  </div>
                </div>
                <SubmitButton submitting={submitting} label={data.submitLabel} sendingLabel={data.sendingLabel} />
              </form>
            )}
          </div>
        </div>

        <aside className="overflow-hidden rounded-[1.75rem] bg-[var(--color-ink)] text-[var(--color-chalk)] lg:flex lg:flex-col lg:rounded-[2.2rem]">
          <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[12rem] lg:flex-1">
            <Image src="/images/hero/hero-vet-exam.jpg" alt="" fill sizes="(max-width: 1023px) 100vw, 36vw" className="object-cover" />
          </div>
          <div className="p-6 lg:p-[2rem]">
          <h3 className="font-display text-[1.6rem] text-[var(--color-white)] lg:text-[2.2rem]">
            {data.sideTitle}
          </h3>
          <div className="mt-5 space-y-4 lg:mt-[1.6rem] lg:space-y-[1.3rem]">
            {data.sideItems.map((item) => (
              <div key={item.id} className="flex gap-3.5 border-b border-[var(--color-ink-line)] pb-4 last:border-b-0 last:pb-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-ink-card)] text-[var(--color-brand-light)] lg:size-[3.2rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.45rem]" />
                </span>
                <div>
                  <h4 className="font-sans text-[0.96rem] font-bold text-[var(--color-white)] lg:text-[1.18rem]">
                    {item.title}
                  </h4>
                  <p className="mt-1 font-sans text-[0.86rem] leading-[1.55] text-[var(--color-chalk-75)] lg:text-[1.06rem]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-[1.1rem] bg-[var(--color-ink-card)] p-4 font-sans text-[0.86rem] leading-[1.55] text-[var(--color-chalk-75)] lg:mt-[1.6rem] lg:text-[1.06rem]">
            {data.sideNote}
          </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
