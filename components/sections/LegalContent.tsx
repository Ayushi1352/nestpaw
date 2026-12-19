import type { LegalContentData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalContentData;
};

export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={`${container} max-w-[64rem]`}>
        <p className="inline-block rounded-full bg-[var(--color-accent-soft)] px-4 py-1.5 font-sans text-[0.86rem] font-semibold text-[var(--color-accent-deep)] lg:text-[1.04rem]">
          {data.updated}
        </p>

        <div className="mt-6 border-t border-[var(--color-ink)] lg:mt-[1.8rem]">
          {data.items.map((item) => (
            <article key={item.id} className="border-b border-[var(--color-border-strong)] py-5 lg:py-[1.5rem]">
              <h2 className="font-display text-[1.6rem] leading-tight text-[var(--color-ink)] lg:text-[2.4rem]">
                {item.title}
              </h2>
              <div className="mt-2 space-y-2 lg:mt-[0.5rem]">
                {item.paragraphs.map((p) => (
                  <p key={p} className="font-sans text-[0.94rem] leading-[1.65] text-[var(--color-text-soft)] lg:text-[1.15rem]">
                    {p}
                  </p>
                ))}
              </div>
              {item.points && (
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 font-sans text-[0.92rem] text-[var(--color-text)] lg:text-[1.12rem]">
                      <Icon name="LuCheck" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
