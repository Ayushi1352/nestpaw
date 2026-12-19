import Link from "next/link";
import type { SitemapData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: SitemapData;
};

export const Sitemap = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={container}>
        <SectionHeading
          label={data.label}
          title={data.title}
          titleHighlight={data.titleHighlight}
          text={data.text}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:gap-[1.4rem]">
          {data.groups.map((group) => (
            <div key={group.id} className="rounded-[1.5rem] bg-[var(--color-bg-tint)] p-6 lg:rounded-[2rem] lg:p-[2.2rem]">
              <div className="flex items-center gap-3 border-b border-[var(--color-border-strong)] pb-4">
                <span className="grid size-10 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[2.9rem]">
                  <Icon name={group.icon} className="size-4.5 lg:size-[1.3rem]" />
                </span>
                <h2 className="font-display text-[1.35rem] text-[var(--color-ink)] lg:text-[1.75rem]">
                  {group.title}
                </h2>
              </div>

              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.url}
                      className="inline-flex items-center gap-1.5 font-sans text-[0.92rem] font-medium text-[var(--color-text-soft)] transition-colors hover:text-[var(--color-brand)] lg:text-[1.12rem]"
                    >
                      <Icon name="LuChevronRight" className="size-3.5 text-[var(--color-brand)]" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
