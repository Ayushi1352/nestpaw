import Image from "next/image";
import type { TeamData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: TeamData;
  tone?: "main" | "tint";
  limit?: number;
};

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s+/, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

export const Team = ({ data, tone = "main", limit }: Props) => {
  const visible = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${sectionSpace} ${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"}`}>
      <div className={container}>
        <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-5 lg:mt-[3rem] lg:grid-cols-2 lg:gap-[1.6rem]">
          {visible.map((member, idx) => (
            <article
              key={member.id}
              data-reveal
              data-reveal-delay={(idx % 2) * 80}
              className={`group grid overflow-hidden rounded-[1.5rem] sm:grid-cols-[0.8fr_1fr] lg:min-h-[24rem] lg:rounded-[2rem] ${
                tone === "tint" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-tint)]"
              }`}
            >
              <div className={`relative aspect-[4/3.6] overflow-hidden sm:aspect-auto sm:min-h-[19rem] ${member.image ? "bg-[var(--color-border)]" : "bg-[var(--color-brand)]"}`}>
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 22vw"
                    style={{ objectPosition: member.imagePosition ?? "50% 0%" }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-[5rem] text-[var(--color-white)] lg:text-[6.5rem]">
                    {initials(member.name)}
                  </span>
                )}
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
