"use client";

import type { CompanyData, ContactData } from "@/types/templates.types";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { cardClass, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data: ContactData;
  company: CompanyData;
  tone?: "main" | "tint";
};

export const Contact = ({ data, company, tone = "main" }: Props) => {
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[3.8rem]`}>
        <div className="space-y-5">
          <SectionHeading
            label={data.label}
            title={data.title}
            titleHighlight={data.titleHighlight}
            text={data.text}
          />

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
            {company.contactItems.map((item) => (
              <div key={item.id} className={`${cardClass} flex items-start gap-3.5 p-4 lg:p-[1.4rem]`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[3.2rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.4rem]" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[0.76rem] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)] lg:text-[0.95rem]">
                    {item.title}
                  </p>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className="mt-0.5 block break-words font-sans text-[0.94rem] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] lg:text-[1.15rem]">
                      {item.lines.join(" · ")}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-sans text-[0.94rem] font-semibold text-[var(--color-ink)] lg:text-[1.15rem]">
                      {item.lines.join(" · ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[1.5rem] bg-[var(--color-ink)] p-6 text-[var(--color-chalk)] lg:rounded-[2rem] lg:p-[2rem]">
            <h3 className="font-display text-[1.4rem] text-[var(--color-white)] lg:text-[1.8rem]">
              {data.hoursTitle}
            </h3>
            <dl className="mt-4 space-y-2.5 border-t border-[var(--color-ink-line)] pt-4">
              {data.hoursList.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-3 font-sans text-[0.88rem] lg:text-[1.08rem]">
                  <dt className="font-semibold text-[var(--color-white)]">{row.day}</dt>
                  <dd className="text-[var(--color-chalk-75)]">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className={`${cardClass} p-6 sm:p-8 lg:sticky lg:top-[9rem] lg:p-[3.4rem]`}>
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
                <FormField id="name" field={data.fields.name} />
                <FormField id="email" field={data.fields.email} type="email" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.3rem]">
                <FormField id="phone" field={data.fields.phone} type="tel" />
                <FormField id="subject" field={data.fields.subject} />
              </div>
              <FormField id="message" field={data.fields.message} type="textarea" />
              <SubmitButton submitting={submitting} label={data.submitLabel} sendingLabel={data.sendingLabel} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
