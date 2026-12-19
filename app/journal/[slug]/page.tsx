import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Newsletter } from "@/components/sections/Newsletter";
import { slugsOf } from "@/components/ui/links";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

// One common detail page for every article: every card links to /journal/journal-details, the only slug.
const bc = getCommon().breadcrumbs.journalDetail;
export const metadata = seoFromBreadcrumb(bc);

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf(getSections().Blogs.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const common = getCommon();
  const s = getSections();
  const [article, ...others] = s.Blogs.items;
  if (!article) notFound();

  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <BlogDetail article={article} related={others.slice(0, 3)} />
      <Newsletter data={s.Newsletter} tone="main" />
    </main>
  );
}
