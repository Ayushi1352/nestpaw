import Image from "next/image";
import type { StatsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data: StatsData;
  tone?: "main" | "tint";
  image?: string;
};

const ICONS = ["LuPawPrint", "LuClock", "LuMicroscope", "LuHeart"];

export const Stats = ({ data, image = "/images/common/why-care.jpg" }: Props) => (
  <section aria-label={data.label} className="relative isolate overflow-hidden bg-[var(--color-ink-deep)] py-16 lg:py-[6rem]">
    <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--color-ink-92)]/80" />
    <div className={container}>
      <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {data.items.map((item, idx) => (
          <div key={item.id} data-reveal data-reveal-delay={idx * 70} className="flex flex-col items-center text-center md:border-l md:border-[var(--color-chalk-14)] md:first:border-l-0">
            <span className="grid size-12 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-accent)] lg:size-[4rem]">
              <Icon name={ICONS[idx % ICONS.length]} className="size-5 lg:size-[1.4rem]" />
            </span>
            <dt className="mt-4 font-display text-[2.6rem] leading-none text-[var(--color-white)] lg:mt-[1.4rem] lg:text-[4.2rem]">{item.value}</dt>
            <dd className="mt-2 font-sans text-[0.86rem] text-[var(--color-chalk-75)] lg:text-[1.05rem]">{item.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
