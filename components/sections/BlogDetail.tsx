import Image from "next/image";
import Link from "next/link";
import type { BlogDetailData, BlogItem } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentButtonClass, buttonArrow, buttonSize, container, darkSurfaceButtonClass, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BlogDetailData;
  blogs?: BlogItem[];
  readMoreText: string;
};

/**
 * The whole journal details page: the photo, the text (its first letter is a drop cap) beside the dark summary card, the
 * numbered signs with a booking card in the last cell, the do's and don'ts, then three other articles, picked by id.
 */
export const BlogDetail = ({ data, blogs = [], readMoreText }: Props) => {
  if (!data) return null;
  const lists = [
    { ...data.dosDonts.dos, icon: "LuCheck", card: "bg-[var(--color-brand-soft)]", badge: "bg-[var(--color-brand)]" },
    { ...data.dosDonts.donts, icon: "LuX", card: "bg-[var(--color-accent-soft)]", badge: "bg-[var(--color-accent-deep)]" },
  ];
  const related = data.related.blogIds.map((id) => blogs.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <>
      <article className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={container}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:aspect-[16/10] lg:rounded-[2.4rem]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="100vw" className="object-cover" />
          </div>

          {/* Both columns share the photo's left and right edges */}
          <div className="mt-10 grid gap-10 lg:mt-[2.8rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[5rem]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.9rem] text-[var(--color-text-muted)] lg:gap-x-[1.2rem] lg:text-[1.05rem]">
                <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-semibold text-[var(--color-brand-deep)]">{data.category}</span>
                <span>
                  <span className="font-semibold text-[var(--color-ink)]">{data.author.name}</span>, {data.author.role}
                </span>
                <span>{data.date} · {data.readTime}</span>
              </div>
              <h2 className={`mt-5 lg:mt-[1.6rem] ${displayTitle} text-[var(--color-ink)]`}>{data.title}</h2>

              {data.sections.map((sec, idx) => (
                <section key={sec.id} className="mt-8 lg:mt-[2.2rem]">
                  <h3 className="font-display text-[1.6rem] leading-[1.15] text-[var(--color-ink)] lg:text-[2.1rem]">{sec.title}</h3>
                  <div className="mt-4 space-y-4 lg:mt-[1.2rem]">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={p}
                        className={`font-sans text-[1.02rem] leading-[1.75] text-[var(--color-text-soft)] lg:text-[1.25rem] ${
                          idx === 0 && pIdx === 0
                            ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[3.6rem] first-letter:leading-[0.85] first-letter:text-[var(--color-brand)] lg:first-letter:text-[5rem]"
                            : ""
                        }`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="min-w-0 rounded-[1.5rem] bg-[var(--color-ink)] p-6 text-[var(--color-chalk)] lg:self-start lg:rounded-[2rem] lg:p-[2.6rem]">
              <h3 className="font-display text-[1.6rem] text-[var(--color-white)] lg:text-[2.1rem]">{data.summary.title}</h3>
              <ul className="mt-4 space-y-3 lg:mt-[1.4rem]">
                {data.summary.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-sans text-[0.98rem] lg:text-[1.15rem]">
                    <Icon name="LuPawPrint" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand-light)] lg:size-[1.2rem]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={data.summary.buttonUrl} className={`${darkSurfaceButtonClass} ${buttonSize} mt-7 lg:mt-[2rem]`}>
                {data.summary.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <SectionHeading label={data.signs.label} title={data.signs.title} titleHighlight={data.signs.titleHighlight} text={data.signs.text} />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-[1.4rem]">
            {data.signs.items.map((item, idx) => (
              <div key={item.id} data-reveal data-reveal-delay={(idx % 3) * 70} className="rounded-[1.5rem] bg-[var(--color-bg-card)] p-6 lg:rounded-[2rem] lg:p-[2.4rem]">
                <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand-soft)] font-display text-[1.5rem] text-[var(--color-brand-deep)] lg:size-[4rem] lg:text-[2rem]">
                  {idx + 1}
                </span>
                <h3 className="mt-5 font-display text-[1.5rem] leading-tight text-[var(--color-ink)] lg:mt-[1.8rem] lg:text-[2rem]">{item.title}</h3>
                <p className="mt-2 font-sans text-[0.98rem] leading-[1.6] text-[var(--color-text-soft)] lg:text-[1.15rem]">{item.text}</p>
              </div>
            ))}

            <div data-reveal className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-[var(--color-ink)] p-6 lg:rounded-[2rem] lg:p-[2.4rem]">
              <div>
                <h3 className="font-display text-[1.7rem] leading-tight text-[var(--color-white)] lg:text-[2.3rem]">{data.signs.help.title}</h3>
                <p className="mt-2 font-sans text-[0.98rem] leading-[1.6] text-[var(--color-chalk-75)] lg:text-[1.15rem]">{data.signs.help.text}</p>
              </div>
              <Link href={data.signs.help.buttonUrl} className={`${accentButtonClass} ${buttonSize}`}>
                {data.signs.help.buttonText}
                <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
        <div className={container}>
          <SectionHeading align="center" label={data.dosDonts.label} title={data.dosDonts.title} titleHighlight={data.dosDonts.titleHighlight} text={data.dosDonts.text} />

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

      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            {data.related.title} <em className="hl text-[var(--color-brand)]">{data.related.titleHighlight}</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((item, idx) => (
              <BlogCard key={item.id} item={item} readMoreText={readMoreText} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
