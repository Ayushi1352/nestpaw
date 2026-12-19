import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/types/templates.types";
import { ArticleSigns } from "@/components/sections/ArticleSigns";
import { DosDonts } from "@/components/sections/DosDonts";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonSize, container, darkSurfaceButtonClass, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  article: BlogArticle;
  related: BlogArticle[];
};

export const BlogDetail = ({ article, related }: Props) => (
  <>
    <article className={`${sectionSpace} bg-[var(--color-bg-main)]`}>
      <div className={container}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-tint)] sm:aspect-[16/10] lg:rounded-[2.4rem]">
          <Image src={article.image} alt={article.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>

        {/* Both columns share the photo's left and right edges */}
        <div className="mt-10 grid gap-10 lg:mt-[2.8rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[5rem]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.9rem] text-[var(--color-text-muted)] lg:gap-x-[1.2rem] lg:text-[1.05rem]">
              <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-semibold text-[var(--color-brand-deep)]">{article.categoryLabel}</span>
              <span>
                <span className="font-semibold text-[var(--color-ink)]">{article.author}</span>, {article.authorRole}
              </span>
              <span>{article.date} · {article.readTime}</span>
            </div>
            <h2 className={`mt-5 lg:mt-[1.6rem] ${displayTitle} text-[var(--color-ink)]`}>{article.title}</h2>

            {article.sections.map((sec, idx) => (
              <section key={sec.heading} className="mt-8 lg:mt-[2.2rem]">
                <h3 className="font-display text-[1.6rem] leading-[1.15] text-[var(--color-ink)] lg:text-[2.1rem]">{sec.heading}</h3>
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
            <h3 className="font-display text-[1.6rem] text-[var(--color-white)] lg:text-[2.1rem]">In short</h3>
            <ul className="mt-4 space-y-3 lg:mt-[1.4rem]">
              {article.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-[0.98rem] lg:text-[1.15rem]">
                  <Icon name="LuPawPrint" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand-light)] lg:size-[1.2rem]" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/book-a-visit" className={`${darkSurfaceButtonClass} ${buttonSize} mt-7 lg:mt-[2rem]`}>
              Book a Visit
              <Icon name="LuArrowRight" className={`${buttonArrow} size-4 lg:size-[1.2rem]`} />
            </Link>
          </div>
        </div>
      </div>
    </article>

    {article.signs && <ArticleSigns data={article.signs} />}
    {article.dosDonts && <DosDonts data={article.dosDonts} />}

    {related.length > 0 && (
      <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
        <div className={container}>
          <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
            Keep <em className="hl text-[var(--color-brand)]">reading</em>
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
            {related.map((item, idx) => (
              <BlogCard key={item.id} item={item} readMoreText="Journal Details" index={idx} />
            ))}
          </div>
        </div>
      </section>
    )}
  </>
);
