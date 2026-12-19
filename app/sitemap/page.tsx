import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Sitemap } from "@/components/sections/Sitemap";
import { getCommon, getSections, seoFromBreadcrumb } from "@/lib/data";

const common = getCommon();
const bc = common.breadcrumbs.sitemap;
export const metadata = seoFromBreadcrumb(bc);

export default function SitemapPage() {
  const s = getSections();
  return (
    <main className="flex-1">
      <Breadcrumb data={bc} globalUI={common.globalUI} />
      <Sitemap data={s.Sitemap} />
    </main>
  );
}
