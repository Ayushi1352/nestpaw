import type { DosDontsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data: DosDontsData;
};

export const DosDonts = ({ data }: Props) => {
  const lists = [
    { title: data.doTitle, items: data.dos, icon: "LuCheck", card: "bg-[var(--color-brand-soft)]", badge: "bg-[var(--color-brand)]" },
    { title: data.dontTitle, items: data.donts, icon: "LuX", card: "bg-[var(--color-accent-soft)]", badge: "bg-[var(--color-accent-deep)]" },
  ];

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={container}>
        <SectionHeading align="center" label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-[3rem] lg:gap-[1.4rem]">
          {lists.map((list, idx) => (
            <div key={list.title} data-reveal data-reveal-delay={idx * 80} className={`rounded-[1.5rem] p-6 sm:p-8 lg:rounded-[2rem] lg:p-[3rem] ${list.card}`}>
              <h3 className="font-display text-[1.9rem] leading-none text-[var(--color-ink)] lg:text-[2.6rem]">{list.title}</h3>
              <ul className="mt-6 space-y-4 lg:mt-[2rem] lg:space-y-[1.3rem]">
                {list.items.map((text) => (
                  <li key={text} className="flex items-start gap-3.5 font-sans text-[1rem] leading-[1.55] text-[var(--color-text)] lg:gap-[1.1rem] lg:text-[1.2rem]">
                    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[var(--color-white)] lg:mt-0 lg:size-[2rem] ${list.badge}`}>
                      <Icon name={list.icon} className="size-3.5 lg:size-[1.1rem]" />
                    </span>
                    {text}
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
