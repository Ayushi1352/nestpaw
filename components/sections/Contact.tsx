import type { CompanyData, ContactData, EnquiryFormData, SectionTone } from "@/types/templates.types";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, headButton, headRow, headStack, sectionSpace, toneClass } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
  tone?: SectionTone;
};

/** The whole contact page: the ways to reach us and the opening hours beside the form, then the map across the full width */
export const Contact = ({ data, form, company, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <>
      <section className={`${sectionSpace} ${toneClass(tone)}`}>
        <div className={`${container} grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[3.8rem]`}>
          <div className="space-y-5">
            <SectionHeading
              label={data.label}
              title={data.title}
              titleHighlight={data.titleHighlight}
              text={data.text}
            />

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {company.contactItems.map((item) => (
                <div key={item.id} className={`${cardClass} flex min-w-0 items-start gap-3.5 p-4 sm:last:odd:col-span-2 lg:p-[1.4rem] lg:last:odd:col-span-1`}>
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
                {data.hours.title}
              </h3>
              <dl className="mt-4 border-t border-[var(--color-ink-line)] max-sm:divide-y max-sm:divide-[var(--color-ink-line)] sm:space-y-2.5 sm:pt-4">
                {data.hours.items.map((row) => (
                  <div key={row.id} className="font-sans text-[0.88rem] max-sm:py-3 max-sm:last:pb-0 sm:flex sm:items-center sm:justify-between sm:gap-3 lg:text-[1.08rem]">
                    <dt className="min-w-0 font-semibold text-[var(--color-white)]">{row.day}</dt>
                    <dd className="shrink-0 whitespace-nowrap text-[var(--color-chalk-75)] max-sm:mt-0.5 sm:text-right">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className={`${cardClass} p-6 sm:p-8 lg:sticky lg:top-[9rem] lg:p-[3.4rem]`}>
            <EnquiryForm data={form} />
          </div>
        </div>
      </section>

      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={`${container} ${headStack}`}>
          <div className={headRow}>
            <SectionHeading label={data.location.label} title={data.location.title} titleHighlight={data.location.titleHighlight} text={data.location.text} />
            <a href={data.location.buttonUrl} {...external(data.location.buttonUrl)} className={`${buttonClass} ${buttonSize} ${headButton}`}>
              {data.location.buttonText}
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </a>
          </div>

          <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] ring-1 ring-[var(--color-border)] lg:mt-[2.6rem] lg:rounded-[2rem]">
            <iframe
              src={data.location.map.url}
              title={data.location.map.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[24rem] w-full border-0 lg:h-[38rem]"
            />
          </div>
        </div>
      </section>
    </>
  );
};
