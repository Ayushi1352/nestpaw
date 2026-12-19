import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CaseDetail } from "@/components/sections/CaseDetail";
import { Cta } from "@/components/sections/Cta";
import { slugsOf } from "@/components/ui/links";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

// One common detail page for every case: every card links to /case-studies/case-details, the only slug.
const bc = getCommon().breadcrumbs.caseDetail;
export const metadata = seoFromBreadcrumb(bc);

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf(getSections().Cases.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const common = getCommon();
  const s = getSections();
  const [item, ...others] = s.Cases.items;
  if (!item) notFound();

  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <CaseDetail item={item} related={others.slice(0, 3)} />
      <Cta data={s.Cta} tone="main" />
    </main>
  );
}
