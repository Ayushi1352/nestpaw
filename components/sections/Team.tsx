import Image from "next/image";
import type { SectionTone, TeamData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TeamData;
  tone?: SectionTone;
};

export const Team = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${sectionSpace} ${toneClass(tone)}`}>
      <div className={container}>
        <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-5 lg:mt-[3rem] lg:grid-cols-2 lg:gap-[1.6rem]">
          {data.items.map((member, idx) => (
            <article
              key={member.id}
              data-reveal
              data-reveal-delay={(idx % 2) * 80}
              className={`group grid overflow-hidden rounded-[1.5rem] sm:grid-cols-[0.8fr_1fr] lg:min-h-[24rem] lg:rounded-[2rem] ${
                tone === "tint" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-tint)]"
              }`}
            >
              <div className="relative aspect-[4/3.6] overflow-hidden bg-[var(--color-border)] sm:aspect-auto sm:min-h-[19rem]">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 22vw"
                  style={{ objectPosition: member.imagePosition ?? "50% 0%" }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex min-w-0 flex-col p-6 lg:p-[2.2rem]">
                <p className="font-sans text-[0.92rem] font-semibold text-[var(--color-accent-deep)] lg:text-[1.05rem]">{member.role}</p>
                <h3 className="mt-1 font-display text-[1.8rem] leading-[1.1] text-[var(--color-ink)] lg:text-[2.3rem]">{member.name}</h3>
                <p className="mt-3 font-sans text-[0.96rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.12rem]">{member.bio}</p>

                <ul className="mt-auto space-y-2 pt-6 font-sans text-[0.9rem] text-[var(--color-ink)] lg:space-y-[0.6rem] lg:text-[1.05rem]">
                  <li className="flex items-center gap-2.5 border-t border-[var(--color-border-strong)] pt-4">
                    <Icon name="LuPawPrint" className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.2rem]" />
                    {member.specialty}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Icon name="LuAward" className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.2rem]" />
                    {member.credentials}
                  </li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
