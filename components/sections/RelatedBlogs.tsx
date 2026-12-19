import type { BlogItem, RelatedBlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { container, displayTitle, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: RelatedBlogsData;
  blogs?: BlogItem[];
  readMoreText: string;
};

/** Other articles, picked by id: the title, then three cards in a row from 1024px up (two on tablets, one on phones) */
export const RelatedBlogs = ({ data, blogs = [], readMoreText }: Props) => {
  if (!data) return null;
  const items = data.blogIds.map((id) => blogs.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <section className={`${sectionSpace} bg-[var(--color-bg-tint)]`}>
      <div className={container}>
        <h2 className={`${displayTitle} text-[var(--color-ink)]`}>
          {data.title} <em className="hl text-[var(--color-brand)]">{data.titleHighlight}</em>
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-[2.6rem] lg:grid-cols-3 lg:gap-x-[1.8rem]">
          {items.map((item, idx) => (
            <BlogCard key={item.id} item={item} readMoreText={readMoreText} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
