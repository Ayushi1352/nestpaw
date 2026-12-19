import Image from "next/image";
import Link from "next/link";
import type { BlogDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonSize, container, darkSurfaceButtonClass, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BlogDetailData;
};

/** One article: the photo, then the text on the left (its first letter is a drop cap) and the dark summary card on the right */
export const BlogDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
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
  );
};
