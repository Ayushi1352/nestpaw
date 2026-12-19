import Link from "next/link";
import type { CareersData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: CareersData;
  tone?: "main" | "tint";
};

export const Careers = ({ data, tone = "main" }: Props) => (
  <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
    <div className={container}>
      <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-4 lg:gap-[1.2rem]">
        {data.perks.map((perk, idx) => (
          <li
            key={perk.id}
            data-reveal
            data-reveal-delay={idx * 60}
            className={`rounded-[1.5rem] p-6 lg:rounded-[2rem] lg:p-[2rem] ${idx % 2 ? "bg-[var(--color-accent-soft)]" : "bg-[var(--color-brand-soft)]"}`}
          >
            <Icon name={perk.icon} className={`size-7 lg:size-[2.2rem] ${idx % 2 ? "text-[var(--color-accent-deep)]" : "text-[var(--color-brand)]"}`} />
            <h3 className="mt-6 font-display text-[1.35rem] leading-tight text-[var(--color-ink)] lg:mt-[2.6rem] lg:text-[1.7rem]">{perk.title}</h3>
            <p className="mt-1.5 font-sans text-[0.92rem] leading-[1.55] text-[var(--color-text-soft)] lg:text-[1.08rem]">{perk.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 border-t border-[var(--color-ink)] lg:mt-[5rem]">
        {data.openings.map((role) => (
          <Link
            key={role.id}
            href={role.applyUrl}
            className="group grid items-center gap-3 border-b border-[var(--color-border-strong)] py-6 transition-colors hover:bg-[var(--color-bg-tint)] sm:grid-cols-[1fr_auto] lg:grid-cols-[1.4fr_1fr_auto] lg:gap-[2rem] lg:px-[1rem] lg:py-[2rem]"
          >
            <div className="min-w-0">
              <p className="font-sans text-[0.84rem] font-medium text-[var(--color-accent-deep)] lg:text-[1rem]">{role.department}</p>
              <h3 className="mt-1 font-display text-[1.55rem] leading-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:text-[2.2rem]">
                {role.title}
              </h3>
            </div>
            <p className="font-sans text-[0.92rem] text-[var(--color-text-soft)] lg:text-[1.12rem]">
              {role.type} · {role.location}
            </p>
            <span className="inline-flex items-center gap-2 font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] lg:text-[1.1rem]">
              {data.applyText}
              <span className="grid size-10 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-white)] transition-[transform,background-color] duration-300 group-hover:-rotate-45 group-hover:bg-[var(--color-brand)] lg:size-[3.2rem]">
                <Icon name="LuArrowRight" className="size-4 lg:size-[1.15rem]" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
